import "server-only";
import { createActivity } from "./notion";
import type { ActivityInput } from "./types";

/**
 * Writes one line of the Claude activity log (Notion "Claude activity", shown
 * on /outreach/activity). It never throws: a log that cannot be written must
 * not undo or hide the change it describes.
 */
export async function logActivity(entry: Partial<ActivityInput> & Pick<ActivityInput, "action" | "summary" | "by">): Promise<void> {
  try {
    await createActivity({ result: "Done", leadId: "", sourceUrl: "", details: "", ...entry, summary: entry.summary.slice(0, 300) });
  } catch (e) {
    console.error("[outreach] could not write the activity log", e);
  }
}
