import "server-only";
import { redirect } from "next/navigation";
import { getFinanceSession } from "@/lib/finance/auth/requireSession";
import { ownerOf, type Owner } from "./types";

// The Outreach area uses the internal session that Finance issues (same
// emailed code, same cookie). proxy.ts gates the pages; this is the check each
// page and each server action makes for itself.
export type InternalUser = { role: "ceo" | "cro"; email: string; owner: Owner };

export async function requireInternal(next = "/outreach"): Promise<InternalUser> {
  const session = await getFinanceSession();
  if (!session) redirect(`/finance/login?next=${next}`);
  return { ...session, owner: ownerOf(session.role) };
}
