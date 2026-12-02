import { requireInternal } from "@/lib/outreach/session";
import { listSearches } from "@/lib/outreach/notion";
import { AUDIENCE_LABEL } from "@/lib/outreach/types";
import { Shell } from "../components/Shell";
import { PageTitle, btnGhostCls, stackCls, tableWrapCls, tdCls, thCls } from "../components/ui";

export const dynamic = "force-dynamic";

export default async function SearchesPage({ searchParams }: { searchParams: Promise<{ client?: string }> }) {
  const user = await requireInternal("/outreach/searches");
  const { client } = await searchParams;
  const all = await listSearches();
  const searches = all.filter((s) => !client || s.client === client);

  return (
    <Shell role={user.role}>
      <PageTitle title="Searches" sub="Saved searches for finding leads. Open one, pick the good profiles, and add them under Leads. Searching and connecting stay manual: LinkedIn, Instagram and Facebook do not allow tools to do it.">
        <nav className="flex flex-wrap gap-2 text-[13px]" aria-label="Filter by client">
          {["", "PRIONATION", "Epidom"].map((c) => (
            <a key={c} href={c ? `/outreach/searches?client=${c}` : "/outreach/searches"} className={`${btnGhostCls} ${(client ?? "") === c ? "!text-white !border-accent" : ""}`}>
              {c || "All"}
            </a>
          ))}
        </nav>
      </PageTitle>
      <div className={tableWrapCls}>
        <table className={stackCls}>
          <thead><tr className="border-b border-line">
            <th className={thCls}>ID</th><th className={thCls}>Audience</th><th className={thCls}>Market</th><th className={thCls}>Where</th>
            <th className={thCls}>Search</th><th className={thCls}>Per week</th><th className={thCls}></th>
          </tr></thead>
          <tbody>
            {searches.map((s) => (
              <tr key={s.id} className="border-b border-line last:border-0">
                <td data-label="ID" className={`${tdCls} text-white`}>{s.code}</td>
                <td data-label="Audience" className={tdCls} title={AUDIENCE_LABEL[s.audience]}>{s.audience} · {s.product}</td>
                <td data-label="Market" className={tdCls}>{s.market}</td>
                <td data-label="Where" className={tdCls}>{s.platform}</td>
                <td data-wide data-label="Search" className={`${tdCls} md:max-w-[420px]`}><span className="block text-white">{s.query}</span><span className="mt-1 block text-muted">{s.filters}</span></td>
                <td data-label="Per week" className={tdCls}>{s.weeklyTarget}</td>
                <td data-nolabel data-wide className={tdCls}>{s.link && <a href={s.link} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>Open ↗</a>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}
