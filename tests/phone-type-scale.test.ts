import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

// The phone standard's type scale, read from source (below 640px):
// - a page title (<h1>) is 20px, except a landing page's display headline;
// - nothing set in the body font is under 12px (meta is 12, body 14). Text in
//   the pixel font is exempt: globals.css turns it into 12px Rubik on a phone.
// The size that applies on a phone is a `max-sm:` size if there is one, else
// the unprefixed one; a clamp() counts as its minimum.

const ROOT = join(__dirname, "..");
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : p.endsWith(".tsx") ? [p] : [];
  });
const read = (p: string) => readFileSync(p, "utf8");
const at = (p: string, src: string, index: number) => `${relative(ROOT, p)}:${src.slice(0, index).split("\n").length}`;

const PX: Record<string, number> = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 30 };
const size = (token: string) => {
  const m = token.match(/^text-(?:\[(\d+(?:\.\d+)?)px\]|\[clamp\((\d+(?:\.\d+)?)px,[^\]]*\)\]|(xs|sm|base|lg|xl|2xl|3xl))$/);
  if (!m) return null;
  return m[1] ? Number(m[1]) : m[2] ? Number(m[2]) : PX[m[3]];
};
const phoneSize = (classes: string) => {
  const tokens = classes.split(/\s+/);
  const phone = tokens.filter((t) => t.startsWith("max-sm:")).map((t) => size(t.slice(7))).find((v) => v !== null);
  return phone ?? tokens.map(size).find((v) => v !== null) ?? null;
};

// Landing pages whose headline is a display face scaled to the screen, not a
// page title: the home hero (inline-styled), /start, the pillar page and the
// Blueprint Sprint page.
const DISPLAY_HEADLINES = ["components/sales/SalesPage.tsx", "components/content/AnchorPage.tsx", "components/blueprint/BlueprintSprintPage.tsx"];

describe("page titles on a phone", () => {
  const titles: { where: string; px: number | null }[] = [];
  for (const p of [...files(join(ROOT, "app")), ...files(join(ROOT, "components"))]) {
    if (DISPLAY_HEADLINES.includes(relative(ROOT, p))) continue;
    const src = read(p);
    for (const m of src.matchAll(/<h1\b[^>]*className="([^"]*)"/g)) titles.push({ where: at(p, src, m.index!), px: phoneSize(m[1]) });
  }

  it("finds the titles", () => {
    expect(titles.length).toBeGreaterThan(10);
  });

  it("are 20px", () => {
    expect(titles.filter((t) => t.px !== 20).map((t) => `${t.where} ${t.px}px`)).toEqual([]);
  });
});

// Below a 20px title, a section heading is 16px at most (an item title 14), so
// no heading on a content page outranks the page's own title.
describe("section headings on the content pages", () => {
  const pages = [
    ...files(join(ROOT, "components/content")).filter((p) => !DISPLAY_HEADLINES.includes(relative(ROOT, p))),
    ...["privacy", "mentions-legales", "changelog"].map((r) => join(ROOT, `app/[locale]/${r}/page.tsx`)),
  ];
  const headings: { where: string; px: number | null }[] = [];
  for (const p of pages) {
    const src = read(p);
    for (const m of src.matchAll(/<h[23]\b[^>]*className="([^"]*)"/g)) {
      if (/\bfont-pixel\b/.test(m[1])) continue;
      headings.push({ where: at(p, src, m.index!), px: phoneSize(m[1]) });
    }
  }

  it("finds the headings", () => {
    expect(headings.length).toBeGreaterThan(15);
  });

  it("are 16px or less below 640px", () => {
    expect(headings.filter((h) => h.px === null || h.px > 16).map((h) => `${h.where} ${h.px}px`)).toEqual([]);
  });
});

// Every className string in `src` that is not in the pixel font, with its phone size.
const classStrings = (src: string) =>
  [...src.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g)]
    .map((m) => ({ index: m.index!, classes: (m[1] ?? m[2]).replace(/\$\{[^}]*\}/g, " ") }))
    .filter((c) => !/\bfont-pixel\b/.test(c.classes))
    .map((c) => ({ ...c, px: phoneSize(c.classes) }));

describe("body-font text on a phone is 12px or more", () => {
  it("in the Engage tabs (diagnostic, meet us, careers)", () => {
    const small = files(join(ROOT, "components/sections/engage")).flatMap((p) => {
      const src = read(p);
      return classStrings(src)
        .filter((c) => c.px !== null && c.px < 12)
        .map((c) => `${at(p, src, c.index)} ${c.px}px`);
    });
    expect(small).toEqual([]);
  });

  it("in Finance's phone-only card lists and the detail modal", () => {
    const dir = join(ROOT, "app/finance/components");
    const small: string[] = [];
    for (const name of ["BudgetVsActual.tsx", "ReceivablesTable.tsx", "ProfitSplitPanel.tsx", "LedgerTable.tsx", "DetailModal.tsx"]) {
      const p = join(dir, name);
      const src = read(p);
      // A `sm:hidden` block only ever renders on a phone; the modal renders at every width.
      const start = name === "DetailModal.tsx" ? 0 : src.indexOf('className="sm:hidden space-y-2"');
      expect(start, `${name} has a phone card list`).toBeGreaterThanOrEqual(0);
      const end = name === "DetailModal.tsx" ? src.length : src.indexOf("Desktop", start);
      for (const c of classStrings(src.slice(start, end))) {
        if (c.px !== null && c.px < 12) small.push(`${at(p, src, start + c.index)} ${c.px}px`);
        // Item titles and the amount beside them are 14px.
        if (/\btext-white\b/.test(c.classes) && c.px !== null && c.px < 14) small.push(`${at(p, src, start + c.index)} title ${c.px}px`);
      }
    }
    expect(small).toEqual([]);
  });
});
