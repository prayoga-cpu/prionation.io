import { getWidgetText, type WidgetSlug } from "@/lib/content/widgets";
import { BuildVsBuyCalculator } from "./BuildVsBuyCalculator";
import { PodVsHireCalculator } from "./PodVsHireCalculator";
import { BuildReadinessChecklist } from "./BuildReadinessChecklist";
import { SellingPriceTool } from "./SellingPriceTool";
import { ManualWorkTool } from "./ManualWorkTool";
import { SoftwareComparisonTool } from "./SoftwareComparisonTool";
import { InvoiceTool } from "./InvoiceTool";
import { SafetyStockTool } from "./SafetyStockTool";
import { SkuTool } from "./SkuTool";

const WIDGET_SLUGS = new Set<string>([
  "invoice-generator",
  "safety-stock-calculator",
  "sku-generator",
  "selling-price-calculator",
  "manual-work-cost-calculator",
  "software-comparison-tool",
  "ai-build-vs-buy-calculator",
  "pod-vs-hire-cost-model",
  "8-week-build-readiness-checklist",
]);

export function hasWidget(slug: string): boolean {
  return WIDGET_SLUGS.has(slug);
}

// Server component: picks the interactive widget for a framework slug and feeds
// it only the active locale's strings (logic config is imported by the widgets).
export function FrameworkWidget({
  slug,
  locale,
}: {
  slug: WidgetSlug | string;
  locale: string;
}) {
  const text = getWidgetText(locale);
  switch (slug) {
    case "ai-build-vs-buy-calculator":
      return <BuildVsBuyCalculator t={text.buildVsBuy} />;
    case "pod-vs-hire-cost-model":
      return <PodVsHireCalculator t={text.podVsHire} locale={locale} />;
    case "8-week-build-readiness-checklist":
      return <BuildReadinessChecklist t={text.readiness} />;
    case "selling-price-calculator":
      return <SellingPriceTool locale={locale} />;
    case "manual-work-cost-calculator":
      return <ManualWorkTool locale={locale} />;
    case "software-comparison-tool":
      return <SoftwareComparisonTool locale={locale} />;
    case "invoice-generator":
      return <InvoiceTool locale={locale} />;
    case "safety-stock-calculator":
      return <SafetyStockTool locale={locale} />;
    case "sku-generator":
      return <SkuTool locale={locale} />;
    default:
      return null;
  }
}
