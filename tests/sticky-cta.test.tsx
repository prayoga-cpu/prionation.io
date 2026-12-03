import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { StickyCta } from "@/components/sales/StickyCta";

// The /start WhatsApp bar shows only once the hero button has scrolled up out of
// view, that is while the reader scrolls down, when the bars that give way on
// scroll are hidden. Made one of them, it never showed to a reader who only
// scrolls down (3.26.0 review), so it must stay out of that set.
describe("/start WhatsApp bar", () => {
  const html = renderToStaticMarkup(<StickyCta message="Hello" refLabel="ref." locale="en" waLabel="WhatsApp" />);
  const bar = html.slice(0, html.indexOf(">") + 1);

  it("does not give way on scroll like the header", () => {
    expect(html).not.toMatch(/pn-chrome-(top|bottom)/);
  });

  it("is a phone bar, inert until the hero button has scrolled away", () => {
    expect(bar).toMatch(/\bmd:hidden\b/);
    expect(bar).toMatch(/\binert=""/);
    expect(bar).toMatch(/translate-y-\[130%\]/);
  });

  it("keeps its WhatsApp link a direct wa.me link", () => {
    expect(html).toMatch(/href="https:\/\/wa\.me\//);
  });
});
