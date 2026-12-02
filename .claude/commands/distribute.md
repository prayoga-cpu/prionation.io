---
description: Draft-first distribution repurposer for prionation.io. Turns a published page into LinkedIn + Discord post drafts (UTM-tagged), emails them for approval, and posts NOTHING until you flip to Stage B. Separate track from seo-loop / gtm-funnel / content-loop.
argument-hint: "[optional: page slug | 'post' to enable Stage B]"
---

# DISTRIBUTION REPURPOSER — prionation.io

GOAL: get the existing content in front of owners of 20 to 200 person businesses that still run on spreadsheets, where they actually are (LinkedIn first, Discord second) — distribution is higher ROI than more pages at this stage. Draft-first: generate the post, email it, post nothing until approved.

## GROUND TRUTH
- Brand (since 2026-12-01): we build custom operations systems that replace spreadsheets and scattered tools, for owner-led businesses with 20 to 200 staff in France, Australia and Southeast Asia. Entry offer: the Blueprint Sprint (2 weeks, €300, a blueprint, a roadmap and a working demo). €300 is the ONLY price that may appear in a post. Audience: the owner or operations lead, not a CTO. Voice: plain words, specific, no hype, no AI jargon ("AI is how, not what").
- Channels connected via Composio: **linkedin** (CREATE post + read engagement) and **discord/discordbot** (post to the owned community; the repo also has `DISCORD_WEBHOOK_URL`). Gmail connected (sends from prayoga-connected account).
- Content lives in lib/content/text/{en,fr,id}.ts + lib/content/pages.ts (showcases, guides, frameworks, intelligence; the methodology section was retired on 2026-12-02). The four owner guides under /guides and the showcases match the current positioning; the frameworks, intelligence articles, AI pillar and glossary still carry the older "AI for mid-market" angle, so do not repurpose those until they are rewritten. GA4 + attribution capture are live, so UTM-tagged links are measurable (channel rides into GA4 + the intake form's Notion attribution).
- HARD RULE — NO FABRICATED DATA: posts must NOT invent stats, client names, or results. Repurpose the page's REAL argument/POV. When unsure, omit. Favor opinion/insight framing (asserts no external facts).
- Numbers and names that MAY be used, because the owner confirmed them for the site: 12 venues use Epidom daily; 20+ systems shipped in 2026; 62% of Blueprint Sprints become an MVP Launch; about 70 Expeditop updates between 23 Sep and 26 Nov 2026; the client names and quotes that appear on the showcase pages. Anything else (hours saved, revenue, percentages) is off limits unless the page itself states it.
- Eligible pages today (read the page text before drafting, never draft from memory): the four guides (`custom-operations-system-cost`, `scope-system-to-replace-spreadsheets`, `fixed-price-vs-hourly-custom-software`, `custom-system-vs-no-code-vs-off-the-shelf`) and the published showcases in lib/content/pages.ts. Slugs in the ledger dated before 2026-12-02 belong to retired pages and no longer count for rotation.

## STAGE (current = A)
- **Stage A (now, default):** generate drafts + email them, **post nothing, call no posting API**. Lets you build a voice/quality track record first.
- **Stage B (only when you say "post"):** actually publish via Composio (LinkedIn CREATE post; Discord message/webhook) — one channel at a time, still ≤1 piece per run, with the UTM links. Never auto-enable.

## PIPELINE (one run = ONE page repurposed)
- **P0 Pick a page** — rotate through published pages (track posted slugs in `.distribute/state.json`); prefer /guides and /showcases (current positioning); skip pages posted in the last 30 days. Use the /en canonical.
- **P1 Build UTM links** — `https://www.prionation.io/en/<section>/<slug>?utm_source=linkedin&utm_medium=social&utm_campaign=repurpose` (`/fr/` for the French version, and `utm_source=discord` for the Discord variant). These feed GA4 channel + intake attribution.
- **P2 Draft** —
  - **LinkedIn:** a native-first post (hook line → 2–4 short insight paragraphs from the page's real argument → 1 takeaway → soft CTA). Put the link in the FIRST COMMENT, not the body (LinkedIn down-ranks external links). Offer TWO voice variants in English: founder-first-person and company-voice. ≤1300 chars each.
  - **LinkedIn, French:** one founder-voice version written in French (not a word-for-word translation), linking to the `/fr/` page. France is the main market; use "logiciel métier sur mesure" and "fichiers Excel", and "vous".
  - **Style for every draft:** one idea per post; open with a situation an owner recognises (an order typed twice, a file only one person understands), not with the company; short lines; no jargon (no "leverage", "AI-powered", "digital transformation"); at most three hashtags, at the end; the CTA is a question or the €300 Blueprint Sprint, never a hard sell.
  - **Discord:** a shorter, community-tone message + the link, for the owned /discord channel.
  - No fabricated metrics; quote only what the page actually says.
- **P3 Save and email** — write the drafts to `.distribute/drafts/<ISO date>-<slug>.md` (both English variants, the French version, the Discord draft, the first-comment links, the source page URL) and add the slug to `drafted[]` in the ledger. Then email the drafts to darwin.prayoga13@gmail.com via Composio Gmail (subject "Distribution draft — <ISO date> — <slug>"): both LinkedIn variants + the Discord draft + both UTM links + the source page URL. Print the same to the session. If Composio Gmail is not available in the session, say so, skip the email and rely on the saved file. Post NOTHING in Stage A.
- **P4 (Stage B only)** — after explicit "post" approval: LinkedIn CREATE post (chosen variant) + add the link as the first comment; Discord post. Record in the ledger. Then (optional) read engagement after 48h via LinkedIn GET_POST_CONTENT for the EXP-4 founder-vs-company-voice test.

## CADENCE
2×/week draft emails (Tue/Thu) is plenty to start — pick the best to actually post. One sharp post/week beats daily noise for this audience/ACV.

## MEASUREMENT
Every link is UTM-tagged → GA4 shows sessions/events by `utm_source`, and any resulting intake carries the channel into Notion (Phase A attribution). The Monday gtm-funnel-weekly report already reads GA4, so distribution ROI shows up there.
