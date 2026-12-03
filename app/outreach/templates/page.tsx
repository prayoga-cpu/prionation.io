import { requireInternal } from "@/lib/outreach/session";
import { listTemplates } from "@/lib/outreach/notion";
import { CONNECT_NOTE_LIMIT, isConnectNote, placeholders } from "@/lib/outreach/logic";
import { AUDIENCES, AUDIENCE_LABEL } from "@/lib/outreach/types";
import { saveTemplateAction } from "../actions";
import { Shell } from "../components/Shell";
import { Badge, Notice, PageTitle, btnGhostCls, checkCls, inputCls } from "../components/ui";
import { SubmitButton } from "../components/SubmitButton";

export const dynamic = "force-dynamic";

export default async function TemplatesPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const user = await requireInternal("/outreach/templates");
  const sp = await searchParams;
  const templates = await listTemplates();

  return (
    <Shell role={user.role}>
      <PageTitle title="Messages" sub="The saved messages, by audience, in sending order. [Brackets] are filled from the lead where possible; the rest you replace by hand before sending." />
      <Notice text={sp.msg} />
      <Notice text={sp.error} tone="bad" />
      {AUDIENCES.map((a) => {
        const mine = templates.filter((t) => t.audience === a).sort((x, y) => x.order - y.order);
        if (mine.length === 0) return null;
        return (
          <section key={a} className="mb-10">
            <h2 className="mb-3 font-sans font-bold text-[16px] sm:text-[18px]">{a} · {AUDIENCE_LABEL[a]}</h2>
            <div className="flex flex-col gap-3">
              {mine.map((t) => {
                const over = isConnectNote(t) && t.message.length > CONNECT_NOTE_LIMIT;
                const open = placeholders(t.message).filter((p) => !["[name]", "[company]", "[group]", "[venue]", "[city]"].includes(p.toLowerCase()));
                return (
                  <details key={t.id} className="rounded-2xl border border-line bg-card">
                    <summary className="cursor-pointer px-4 sm:px-5 py-3 min-h-[48px] flex flex-wrap items-center gap-2 text-[13px]">
                      <span className="font-semibold text-white">{t.code}</span>
                      <span className="text-soft">{t.step}</span>
                      <Badge>{t.channel}</Badge><Badge>day {t.day}</Badge><Badge>{t.lang}</Badge><Badge>{t.product}</Badge>
                      {!t.active && <Badge tone="bad">off</Badge>}
                      {over && <Badge tone="bad">{t.message.length} of {CONNECT_NOTE_LIMIT} characters</Badge>}
                      {open.length > 0 && <Badge tone="warn">fill by hand: {open.join(" ")}</Badge>}
                    </summary>
                    <form action={saveTemplateAction} className="px-4 sm:px-5 pb-5 flex flex-col gap-3">
                      <input type="hidden" name="id" value={t.id} />
                      <textarea name="message" rows={Math.min(14, Math.max(4, Math.ceil(t.message.length / 70)))} defaultValue={t.message} className={`${inputCls} leading-[1.55]`} aria-label={`${t.code} message`} />
                      <input name="notes" defaultValue={t.notes} placeholder="Note for whoever sends it" className={inputCls} />
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <SubmitButton className={btnGhostCls}>Save {t.code}</SubmitButton>
                        <label className="flex min-h-[44px] items-center gap-3 text-[14px] sm:text-[13px] text-soft"><input type="checkbox" name="active" defaultChecked={t.active} className={checkCls} /> In use</label>
                        <span className="text-[12px] text-muted">{t.message.length} characters</span>
                      </div>
                    </form>
                  </details>
                );
              })}
            </div>
          </section>
        );
      })}
    </Shell>
  );
}
