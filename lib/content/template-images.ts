import images from "./template-images.json";

// Pictures of each free workbook, drawn from the file itself
// (scripts/make-template-images.py). All are 1200 px wide.
export type TemplateImage = { src: string; sheet: string; height: number };

export function templateImages(slug: string, locale: string): TemplateImage[] {
  return (images as Record<string, Record<string, TemplateImage[]>>)[slug]?.[locale] ?? [];
}
