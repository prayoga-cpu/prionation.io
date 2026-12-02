// PRIONATION's own products, shown in the homepage Lab dock
// (components/sections/Lab.tsx) and on their showcase page. These are NOT
// client work: client projects live in SelectedWork. Copy for each app is in
// messages/*.json → Lab.apps.<id>; screenshots come from SHOWCASE_IMAGES
// (lib/content/pages.ts) under `showcaseSlug`.
//
// `embedUrl` is loaded in an iframe only after the visitor asks for it. The app
// must allow this site as a frame ancestor (Clipbored does so in its own
// next.config.mjs → Content-Security-Policy: frame-ancestors).
export type LabApp = {
  id: string;
  name: string;
  icon: string;
  url: string;
  embedUrl: string;
  showcaseSlug: string;
};

export const LAB_APPS: readonly LabApp[] = [
  {
    id: "clipbored",
    name: "Clipbored",
    icon: "/lab/clipbored-icon.png",
    url: "https://clip.prionation.io/?utm_source=prionation.io&utm_medium=lab",
    embedUrl: "https://clip.prionation.io/",
    showcaseSlug: "clipbored",
  },
];

export function getLabApp(id: string): LabApp | undefined {
  return LAB_APPS.find((a) => a.id === id);
}
