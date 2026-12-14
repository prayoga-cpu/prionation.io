// Canonical team-size values sent by every locale (labels are translated
// client-side). Kept apart from ./schemas so client components can import it
// without pulling zod into the browser bundle.
export const TEAM_SIZES = ['Under 20', '20–50', '50–200', '200+'] as const;
