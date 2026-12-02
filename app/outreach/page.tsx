import { redirect } from "next/navigation";
import { getFinanceSession } from "@/lib/finance/auth/requireSession";
import { OutreachHeader } from "./components/OutreachHeader";

export const dynamic = "force-dynamic";

// What the workspace needs before each part can be switched on. Read from the
// environment so the page tells the truth about what is connected.
function setupSteps() {
  return [
    {
      label: "Shared login",
      detail: "Same emailed code and session as Finance.",
      done: true,
    },
    {
      label: "Notion databases",
      detail: "Leads, Touches, Templates, Searches and Posts.",
      done: Boolean(process.env.NOTION_OUTREACH_TOKEN),
    },
    {
      label: "Claude connection",
      detail: "Each person connects their own Claude account.",
      done: false,
    },
  ];
}

export default async function OutreachHome() {
  // proxy.ts already gates this route; this is the second check, as on Finance.
  const session = await getFinanceSession();
  if (!session) redirect("/finance/login?next=/outreach");

  const steps = setupSteps();

  return (
    <main className="max-w-[1100px] mx-auto px-5 sm:px-8 pb-20">
      <OutreachHeader role={session.role} />

      <section className="pt-10">
        <h1 className="font-sans font-extrabold text-[28px] sm:text-[36px] tracking-[-0.02em] leading-[1.1]">
          Outreach
        </h1>
        <p className="mt-3 max-w-[62ch] text-soft text-[15px] leading-[1.6]">
          Leads, messages and posts for PRIONATION and Epidom in one place. The workspace is being set up; this page
          shows what is connected so far.
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.label} className="rounded-2xl border border-line bg-card p-5">
              <p
                className={`font-pixel text-[8px] tracking-[0.12em] uppercase ${s.done ? "text-accent" : "text-muted"}`}
              >
                {s.done ? "Connected" : "Not connected yet"}
              </p>
              <p className="mt-3 font-sans font-semibold text-[16px]">{s.label}</p>
              <p className="mt-1 text-soft text-[13px] leading-[1.5]">{s.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
