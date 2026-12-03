import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

// The phone standard: a form field is never under 16px below 640px, or iOS
// Safari zooms the page in when it is focused. This reads every <input>,
// <select> and <textarea> in app/ and components/, resolves its class string
// (shared constants included) and checks the size that applies on a phone:
// a `max-sm:` size if there is one, else the unprefixed one.

const ROOT = join(__dirname, "..");
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : p.endsWith(".tsx") || p.endsWith(".ts") ? [p] : [];
  });
const SOURCES = [...files(join(ROOT, "app")), ...files(join(ROOT, "components"))].map((p) => ({ p, src: readFileSync(p, "utf8") }));

// String constants holding class names, e.g. `const INPUT_CLS = "..."` or `export const inputCls = ...`.
const CONSTS = new Map<string, string>();
for (const { src } of SOURCES) {
  for (const m of src.matchAll(/(?:export\s+)?const\s+([A-Za-z_][\w]*)\s*=\s*(?:\/\/[^\n]*\n\s*)*(["`])([^"`]*)\2/g)) CONSTS.set(m[1], m[3]);
}
const resolve = (cls: string, depth = 0): string =>
  depth > 4 ? cls : cls.replace(/\$\{\s*([A-Za-z_][\w]*)\s*\}/g, (_, name: string) => resolve(CONSTS.get(name) ?? "", depth + 1));

// The full JSX opening tag starting at `start`, skipping `>` inside {...} and strings.
function tagAt(src: string, start: number): string {
  let depth = 0;
  let quote = "";
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === quote && src[i - 1] !== "\\") quote = "";
    } else if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === ">" && depth === 0) return src.slice(start, i + 1);
  }
  return src.slice(start);
}

const PX: Record<string, number> = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 30 };
const size = (token: string) => {
  const m = token.match(/^text-(?:\[(\d+(?:\.\d+)?)px\]|(xs|sm|base|lg|xl|2xl|3xl))$/);
  return m ? (m[1] ? Number(m[1]) : PX[m[2]]) : null;
};

type Field = { where: string; tag: string; phonePx: number | null; classes: string };
const FIELDS: Field[] = [];
for (const { p, src } of SOURCES) {
  for (const m of src.matchAll(/<(input|select|textarea)\b/g)) {
    const tag = tagAt(src, m.index!);
    // Not typed into, or never shown (honeypots for bots).
    if (/type="(hidden|checkbox|radio|file|range)"/.test(tag) || /display:\s*"none"/.test(tag) || /aria-hidden="true"/.test(tag)) continue;
    const literal = tag.match(/className=(?:"([^"]*)"|\{`([^`]*)`\}|\{([A-Za-z_][\w]*)\})/);
    const raw = literal ? literal[1] ?? literal[2] ?? `\${${literal[3]}}` : "";
    const classes = resolve(raw).replace(/\$\{[^}]*\}/g, " ");
    const tokens = classes.split(/\s+/);
    const phone = tokens.filter((t) => t.startsWith("max-sm:")).map((t) => size(t.slice(7))).find((v) => v !== null);
    const base = tokens.map(size).filter((v): v is number => v !== null).pop();
    FIELDS.push({ where: `${relative(ROOT, p)}:${src.slice(0, m.index).split("\n").length}`, tag: m[1], phonePx: phone ?? base ?? null, classes });
  }
}

describe("form fields on a phone", () => {
  it("finds the site's fields", () => {
    expect(FIELDS.length).toBeGreaterThan(30);
  });

  it("are 16px or more below 640px", () => {
    const small = FIELDS.filter((f) => f.phonePx !== null && f.phonePx < 16).map((f) => `${f.where} <${f.tag}> ${f.phonePx}px`);
    expect(small).toEqual([]);
  });

  it("say their size, unless globals.css sets it (the hero's .pio-input / .pio-select)", () => {
    const css = readFileSync(join(ROOT, "app/globals.css"), "utf8");
    const phoneBlock = css.slice(css.indexOf("@media (max-width: 639.98px)"));
    expect(phoneBlock).toMatch(/\.pio-input\s*\{\s*font-size:\s*16px\s*!important;/);
    expect(phoneBlock).toMatch(/\.pio-select\s*\{[^}]*font-size:\s*16px\s*!important;/);
    const unsized = FIELDS.filter((f) => f.phonePx === null && !/\bpio-(input|select)\b/.test(f.classes) && !/fieldStyle/.test(f.classes));
    expect(unsized.map((f) => `${f.where} <${f.tag}>`)).toEqual([]);
  });
});
