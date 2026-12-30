import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Dot } from "../ui/Atoms";
import { hubLocale } from "@/lib/content/hubs";
import { HOME_SYSTEMS, SYSTEM_PAGES } from "@/lib/content/systems";

/** Homepage links to the /systems pages, right after the proof. Render-only:
 *  ships no JavaScript of its own. No price here (homepage rule). */
export function SystemsStrip() {
  const loc = hubLocale(useLocale());
  const pages = useTranslations("Pages.systems");
  const copy = HOME_SYSTEMS[loc];

  return (
    <section id="systems" className="relative px-page-x py-14 sm:py-[100px]">
      <div className="max-w-max-w mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-12">
          <div>
            <div className="text-muted font-pixel text-[10px] tracking-[0.15em] mb-4 flex items-center gap-2.5 uppercase">
              <Dot className="shadow-[0_0_10px_var(--c-accent)]" />
              {copy.eyebrow}
            </div>
            <h2 className="font-sans font-extrabold text-[clamp(28px,3.6vw,48px)] leading-[1.06] tracking-[-0.03em] text-white uppercase max-w-[22ch] m-0">
              {copy.title}
            </h2>
          </div>
          <Link
            href="/systems"
            className="shrink-0 self-start md:self-auto inline-flex items-center gap-2 text-[13px] text-soft border-b border-line-soft pb-1 max-sm:pt-2 max-sm:-mt-2 hover:text-white hover:border-white transition-colors"
          >
            {copy.link} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 sm:gap-5">
          {Object.entries(SYSTEM_PAGES).map(([slug, system]) => (
            <li key={slug}>
              <Link
                href={`/systems/${slug}`}
                className="group flex sm:flex-col gap-3 sm:gap-0 h-full bg-card border border-line-soft rounded-[16px] sm:rounded-[20px] p-3 sm:p-0 overflow-hidden hover:bg-card-soft hover:border-soft transition-colors duration-fast"
              >
                <Image
                  src={system.image}
                  alt=""
                  width={1280}
                  height={800}
                  sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 96px"
                  className="w-24 h-[60px] sm:w-full sm:h-auto sm:aspect-[16/10] object-cover object-left-top shrink-0 rounded-[8px] sm:rounded-none sm:border-b border-line-soft"
                />
                <span className="flex flex-col gap-1 sm:gap-2 sm:p-5 min-w-0">
                  <span className="font-sans font-bold text-white text-[14px] sm:text-[17px] leading-snug group-hover:text-accent transition-colors">
                    {pages(`${slug}.navLabel`)}
                  </span>
                  <span className="text-muted text-[12px] sm:text-[13px] leading-[1.5]">{copy.lines[slug]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
