import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import config from "@/tailwind.config";

// The theme colours are bare var()s (tailwind.config.ts), and Tailwind 3 cannot
// put an opacity on those: `bg-bg/95` compiles to nothing. The Outreach tab bar
// had exactly that, so it had no background and the list scrolled visibly
// under its 11px labels (3.26.0 review). A bar that sits over the page —
// the bars that give way on scroll and the sticky tabs — must have a background
// that exists.

const ROOT = join(__dirname, "..");
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : p.endsWith(".tsx") ? [p] : [];
  });

const colours = (config.theme?.extend?.colors ?? {}) as Record<string, string>;
const VAR_COLOURS = Object.keys(colours).filter((k) => String(colours[k]).startsWith("var("));
const DEAD = new RegExp(`(?:^|\\s)(?:[a-z-]+:)*(?:bg|from|via|to)-(?:${VAR_COLOURS.join("|")})/\\d+(?=\\s|$)`);

const BARS: { where: string; classes: string }[] = [];
for (const p of [...files(join(ROOT, "app")), ...files(join(ROOT, "components"))]) {
  const src = readFileSync(p, "utf8");
  for (const m of src.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g)) {
    const classes = m[1] ?? m[2];
    if (!/\bpn-chrome-(?:top|bottom)\b|\bsticky\b/.test(classes)) continue;
    BARS.push({ where: `${relative(ROOT, p)}:${src.slice(0, m.index).split("\n").length}`, classes });
  }
}

describe("bars over the page", () => {
  it("knows the theme colours that cannot take an opacity", () => {
    expect(VAR_COLOURS).toContain("bg");
    expect(VAR_COLOURS).toContain("card");
  });

  it("finds the phone bars, including the Outreach tab bar", () => {
    expect(BARS.some((b) => b.where.startsWith("app/outreach/components/NavTabs.tsx") && /pn-chrome-bottom/.test(b.classes))).toBe(true);
    expect(BARS.filter((b) => /pn-chrome-top/.test(b.classes)).length).toBeGreaterThanOrEqual(2);
  });

  it("never set their background as a theme var colour with an opacity", () => {
    expect(BARS.filter((b) => DEAD.test(b.classes)).map((b) => `${b.where}: ${b.classes.match(DEAD)![0].trim()}`)).toEqual([]);
  });

  it("would catch the old Outreach bar", () => {
    expect(DEAD.test("pn-chrome-bottom fixed border-t border-line bg-bg/95 backdrop-blur md:hidden")).toBe(true);
    expect(DEAD.test("sticky top-0 hidden bg-bg/90 md:flex")).toBe(true);
    expect(DEAD.test("pn-chrome-bottom bg-[rgba(8,9,13,0.95)]")).toBe(false);
  });
});
