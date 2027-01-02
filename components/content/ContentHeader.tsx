import { bookHref } from "@/lib/content/next-step";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import { HUBS, hubLocale } from "@/lib/content/hubs";

// Header for standalone content pages (cluster/anchor). Unlike the homepage
// Header, nav targets are real routes/anchors (not in-page scroll), so links
// work from any page. Wordmark -> home, CTA -> homepage form.
export function ContentHeader() {
  const t = useTranslations("Header");
  const hubs = HUBS[hubLocale(useLocale())];

  return (
    <header className="pn-chrome-top fixed top-0 w-full z-50 flex items-center justify-between px-page-x py-[14px] backdrop-blur-[8px] bg-[linear-gradient(180deg,rgba(8,9,13,0.9),rgba(8,9,13,0.6)_40%,transparent)] shadow-md">
      <Link
        href="/"
        aria-label="PRIONATION.io"
        className="inline-flex items-center max-sm:min-h-8 transition-transform duration-fast hover:scale-[1.03]"
      >
        <span className="flex items-center border-2 border-white rounded-full pl-[14px] pr-1 py-0.5 gap-1.5 text-white font-sans font-extrabold leading-none tracking-[-0.025em] text-[19px]">
          PRIONATION
          <span className="bg-white text-black rounded-full pt-[3px] px-[7px] pb-[1px] font-bold tracking-[-0.02em] leading-none text-[12px]">
            .io
          </span>
        </span>
      </Link>

      {/* Readers arriving from search land here, not on the homepage: show
          what we build and what we have built. */}
      <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 gap-5 xl:gap-7 text-[13px] text-soft items-center">
        {(["systems", "showcases", "guides", "templates"] as const).map((hub) => (
          <Link key={hub} href={`/${hub}`} className={`transition-colors duration-fast hover:text-white ${hub === "templates" ? "hidden xl:inline" : ""}`}>
            {hubs[hub].label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <div className="hidden sm:block">
          <LocaleSwitcher />
        </div>
        <Link
          href={bookHref("quote")}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-[9px] rounded-full bg-white text-[#08090d] font-semibold text-[12px] sm:text-[13px] whitespace-nowrap transition-all duration-fast hover:bg-[#e6e6f0]"
        >
          {t("cta")} <span className="text-[12px] opacity-80">→</span>
        </Link>
      </div>
    </header>
  );
}
