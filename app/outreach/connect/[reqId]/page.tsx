import { requireInternal } from "@/lib/outreach/session";
import { getAuthRequest } from "@/lib/outreach/oauth";
import { Shell } from "../../components/Shell";
import { Card, Eyebrow } from "../../components/ui";
import { ApproveButtons } from "./ApproveButtons";

export const dynamic = "force-dynamic";

// The approval step of connecting a Claude account. Reached from
// /api/oauth/authorize, behind the dashboard login: whoever approves here is
// the person Claude will act for.
export default async function ConnectPage({ params }: { params: Promise<{ reqId: string }> }) {
  const { reqId } = await params;
  const user = await requireInternal(`/outreach/connect/${reqId}`);
  const request = await getAuthRequest(reqId);

  return (
    <Shell role={user.role}>
      <div className="mx-auto max-w-[560px] py-12">
        {!request ? (
          <Card>
            <Eyebrow>Connect Claude</Eyebrow>
            <p className="mt-4 text-[15px] text-soft leading-[1.6]">This request has expired or was already answered. Go back to Claude and start the connection again.</p>
          </Card>
        ) : (
          <Card>
            <Eyebrow>Connect Claude</Eyebrow>
            <h1 className="mt-4 font-sans font-extrabold text-[20px] sm:text-[24px] tracking-[-0.02em]">Let {request.client_name} work in Outreach?</h1>
            <p className="mt-3 text-[14px] text-soft leading-[1.6]">
              You are signed in as <span className="text-white">{user.email}</span> ({user.owner}). What Claude adds or records will be marked as yours.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 text-[13px] leading-[1.6]">
              <div>
                <p className="mb-1 font-semibold text-white">It will be able to</p>
                <ul className="list-disc pl-4 text-soft">
                  <li>Read leads, history, saved messages, searches and posts</li>
                  <li>Add and update leads</li>
                  <li>Record messages you sent and replies you got</li>
                  <li>Write and edit post drafts</li>
                </ul>
              </div>
              <div>
                <p className="mb-1 font-semibold text-white">It will not be able to</p>
                <ul className="list-disc pl-4 text-soft">
                  <li>Send an email or a message</li>
                  <li>Publish a post</li>
                  <li>Delete anything</li>
                  <li>See the finance dashboard</li>
                </ul>
              </div>
            </div>
            <p className="mt-6 text-[12px] text-muted">After you answer, you go back to <span className="text-soft">{new URL(request.redirect_uri).host}</span>. You can remove this connection at any time on the Claude tab.</p>
            <ApproveButtons id={reqId} />
          </Card>
        )}
      </div>
    </Shell>
  );
}
