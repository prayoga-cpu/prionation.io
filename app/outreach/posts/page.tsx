import { requireInternal } from "@/lib/outreach/session";
import { listPosts } from "@/lib/outreach/notion";
import { CLIENTS, LANGS, POST_CHANNELS, POST_STATUSES } from "@/lib/outreach/types";
import { addPostAction, savePostAction } from "../actions";
import { Shell } from "../components/Shell";
import { CopyButton } from "../components/CopyButton";
import { Badge, Field, Notice, PageTitle, Select, btnCls, btnGhostCls, inputCls } from "../components/ui";
import { SubmitButton } from "../components/SubmitButton";

export const dynamic = "force-dynamic";

const TONE = { Draft: "warn", Approved: "accent", Posted: "good", Dropped: "bad" } as const;
const OPEN_AT: Record<string, string> = { LinkedIn: "https://www.linkedin.com/feed/?shareActive=true" };

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string; status?: string }> }) {
  const user = await requireInternal("/outreach/posts");
  const sp = await searchParams;
  const all = await listPosts();
  const order = ["Approved", "Draft", "Posted", "Dropped"];
  const posts = all
    .filter((p) => !sp.status || p.status === sp.status)
    .sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || a.title.localeCompare(b.title));

  return (
    <Shell role={user.role}>
      <PageTitle title="Posts" sub="Drafts for LinkedIn and the community, one row per channel and language. Claude writes drafts here from a published page; you approve, post it yourself, and paste the link back." />
      <Notice text={sp.msg} />
      <Notice text={sp.error} tone="bad" />

      <details className="mb-6 rounded-2xl border border-line bg-card">
        <summary className="flex min-h-[52px] cursor-pointer items-center px-5 font-sans font-semibold text-[14px]">+ Add a draft</summary>
        <form action={addPostAction} className="px-5 pb-5 grid gap-4 sm:grid-cols-4">
          <div className="sm:col-span-2"><Field label="Title"><input name="title" required className={inputCls} placeholder="Guide: custom vs no-code, founder voice" /></Field></div>
          <div className="sm:col-span-2"><Field label="Page it promotes"><input name="pageUrl" type="url" className={inputCls} placeholder="https://www.prionation.io/en/guides/…" /></Field></div>
          <Field label="Client"><Select name="client" options={CLIENTS} /></Field>
          <Field label="Channel"><Select name="channel" options={POST_CHANNELS} /></Field>
          <Field label="Language"><Select name="lang" options={LANGS} /></Field>
          <Field label="Voice"><Select name="voice" options={["Founder", "Company"]} /></Field>
          <div className="sm:col-span-4"><Field label="Draft"><textarea name="draft" rows={8} className={inputCls} /></Field></div>
          <div className="sm:col-span-4"><Field label="First comment (the link goes here on LinkedIn)"><input name="firstComment" className={inputCls} /></Field></div>
          <div><SubmitButton className={`${btnCls} w-full sm:w-auto`} pending="Adding…">Add draft</SubmitButton></div>
        </form>
      </details>

      {posts.length === 0 ? (
        <p className="text-muted text-[14px] py-8">No drafts yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((p) => (
            <details key={p.id} className="rounded-2xl border border-line bg-card" open={p.status === "Approved"}>
              <summary className="cursor-pointer px-4 sm:px-5 py-3 min-h-[48px] flex flex-wrap items-center gap-2 text-[13px]">
                <span className="font-semibold text-white">{p.title}</span>
                <Badge tone={TONE[p.status as keyof typeof TONE] ?? "plain"}>{p.status}</Badge>
                <Badge>{p.channel}</Badge><Badge>{p.lang}</Badge>{p.voice && <Badge>{p.voice}</Badge>}<Badge>{p.client}</Badge>
                <span className="text-muted">{p.draft.length} characters</span>
              </summary>
              <form action={savePostAction} className="px-4 sm:px-5 pb-5 flex flex-col gap-3">
                <input type="hidden" name="id" value={p.id} />
                <textarea name="draft" rows={12} defaultValue={p.draft} className={`${inputCls} leading-[1.55]`} aria-label="Draft text" />
                <Field label="First comment"><input name="firstComment" defaultValue={p.firstComment} className={inputCls} /></Field>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label="Status"><Select name="status" options={POST_STATUSES} defaultValue={p.status} /></Field>
                  <Field label="Link to the published post"><input name="postedUrl" type="url" defaultValue={p.postedUrl} className={inputCls} placeholder="https://" /></Field>
                  <Field label="Posted on"><input name="postedOn" type="date" defaultValue={p.postedOn} className={`${inputCls} [color-scheme:dark]`} /></Field>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  <SubmitButton className={btnCls}>Save</SubmitButton>
                  <CopyButton text={p.draft} label="Copy draft" />
                  {p.firstComment && <CopyButton text={p.firstComment} label="Copy first comment" />}
                  {OPEN_AT[p.channel] && <a href={OPEN_AT[p.channel]} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>Open {p.channel} ↗</a>}
                  {p.pageUrl && <a href={p.pageUrl} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>Source page ↗</a>}
                </div>
              </form>
            </details>
          ))}
        </div>
      )}
    </Shell>
  );
}
