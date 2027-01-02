import { templateLimits } from "@/lib/content/template-limits";
import { useTranslations } from "next-intl";
import { NextStepButtons } from "./NextStepButtons";

// Under the free file or online tool: three things it cannot do, what a system of your own does
// instead, and the two ways to ask for it.
export function TemplateNextStep({ section, slug, locale }: { section: string; slug: string; locale: string }) {
  const t = useTranslations("Book");
  const rows = templateLimits(slug, locale);
  if (rows.length === 0) return null;
  const kind = section === "templates" ? "limits" : "tool_limits";
  return (
    <section aria-labelledby="next-step-title" className="mt-4 sm:mt-6 bg-card border border-accent/30 rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 id="next-step-title" className="m-0 font-sans font-bold text-white text-[16px] sm:text-[20px] tracking-[-0.01em] leading-snug">
        {t(`${kind}_title`)}
      </h2>
      <p className="mt-1 mb-3 sm:mb-4 text-soft text-[14px] leading-[1.6]">{t(`${kind}_intro`)}</p>
      <table className="w-full text-left text-[13px] sm:text-[14px] leading-[1.45]">
        <thead>
          <tr>
            <th scope="col" className="w-[42%] pr-3 pb-2 font-semibold text-muted text-[12px]">{t(`${kind}_file`)}</th>
            <th scope="col" className="pb-2 font-semibold text-white text-[12px]">{t("limits_own")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([cannot, can]) => (
            <tr key={cannot} className="border-t border-line-soft align-top">
              <td className="pr-3 py-2 text-muted">{cannot}</td>
              <td className="py-2 text-white">{can}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <NextStepButtons from={`${section}/${slug}`} place="limits" className="mt-3 sm:mt-5" />
      <p className="mt-2 mb-0 text-[12px] leading-snug text-muted">{t(`${kind}_note`)}</p>
    </section>
  );
}
