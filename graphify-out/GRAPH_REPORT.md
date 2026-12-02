# Graph Report - prionation.io  (2026-12-02)

## Corpus Check
- 273 files · ~603,262 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1444 nodes · 3249 edges · 80 communities (67 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b4a40a7e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Form Submission & Backend|Form Submission & Backend]]
- [[_COMMUNITY_Package Dependencies & Scripts|Package Dependencies & Scripts]]
- [[_COMMUNITY_Start Page & Discord Page|Start Page & Discord Page]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Engage Forms & UI Tabs|Engage Forms & UI Tabs]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_SEOAEOGEO Strategy|SEO/AEO/GEO Strategy]]
- [[_COMMUNITY_Header, Modal & Motion Library|Header, Modal & Motion Library]]
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_JSON-LD Schema & Root Layout|JSON-LD Schema & Root Layout]]
- [[_COMMUNITY_Hiring Ad Campaign|Hiring Ad Campaign]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Anchor Landing Pages|Anchor Landing Pages]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Hero Section & Animations|Hero Section & Animations]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Brand Mark & Favicons|Brand Mark & Favicons]]
- [[_COMMUNITY_PageSpeed Script|PageSpeed Script]]
- [[_COMMUNITY_Next.js Config|Next.js Config]]
- [[_COMMUNITY_Founders & Foundation|Founders & Foundation]]
- [[_COMMUNITY_Team Portraits|Team Portraits]]
- [[_COMMUNITY_Vercel Config|Vercel Config]]
- [[_COMMUNITY_ESLint Config|ESLint Config]]
- [[_COMMUNITY_PostCSS Config|PostCSS Config]]
- [[_COMMUNITY_Tailwind Config|Tailwind Config]]
- [[_COMMUNITY_Community 33|Community 33]]
- [[_COMMUNITY_Community 34|Community 34]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Community 38|Community 38]]
- [[_COMMUNITY_Community 39|Community 39]]
- [[_COMMUNITY_Community 40|Community 40]]
- [[_COMMUNITY_Community 41|Community 41]]
- [[_COMMUNITY_Community 42|Community 42]]
- [[_COMMUNITY_Community 43|Community 43]]
- [[_COMMUNITY_Community 44|Community 44]]
- [[_COMMUNITY_Community 45|Community 45]]
- [[_COMMUNITY_Community 46|Community 46]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 49|Community 49]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 52|Community 52]]
- [[_COMMUNITY_Community 53|Community 53]]
- [[_COMMUNITY_Community 54|Community 54]]
- [[_COMMUNITY_Community 55|Community 55]]
- [[_COMMUNITY_Community 56|Community 56]]
- [[_COMMUNITY_Community 57|Community 57]]
- [[_COMMUNITY_Community 58|Community 58]]
- [[_COMMUNITY_Community 59|Community 59]]
- [[_COMMUNITY_Community 60|Community 60]]
- [[_COMMUNITY_Community 61|Community 61]]
- [[_COMMUNITY_Community 62|Community 62]]
- [[_COMMUNITY_Community 63|Community 63]]
- [[_COMMUNITY_Community 64|Community 64]]
- [[_COMMUNITY_Community 65|Community 65]]
- [[_COMMUNITY_Community 66|Community 66]]
- [[_COMMUNITY_Community 67|Community 67]]
- [[_COMMUNITY_Community 68|Community 68]]
- [[_COMMUNITY_Community 69|Community 69]]
- [[_COMMUNITY_Community 70|Community 70]]
- [[_COMMUNITY_Community 71|Community 71]]
- [[_COMMUNITY_Community 72|Community 72]]
- [[_COMMUNITY_Community 73|Community 73]]
- [[_COMMUNITY_Community 74|Community 74]]
- [[_COMMUNITY_Community 75|Community 75]]
- [[_COMMUNITY_Community 76|Community 76]]
- [[_COMMUNITY_Community 77|Community 77]]
- [[_COMMUNITY_Community 78|Community 78]]
- [[_COMMUNITY_Community 79|Community 79]]

## God Nodes (most connected - your core abstractions)
1. `T` - 36 edges
2. `getPublishedPages()` - 35 edges
3. `requireInternal()` - 31 edges
4. `useCurrency()` - 17 edges
5. `getFinanceSession()` - 17 edges
6. `compilerOptions` - 16 edges
7. `SiteFooter()` - 15 edges
8. `rateLimit()` - 15 edges
9. `ContentHeader()` - 14 edges
10. `aggregateFinance()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `generateStaticParams()` --calls--> `getPublishedPages()`  [INFERRED]
  app/[locale]/frameworks/[slug]/page.tsx → lib/content/pages.ts
- `generateStaticParams()` --calls--> `getPublishedPages()`  [INFERRED]
  app/[locale]/guides/[slug]/page.tsx → lib/content/pages.ts
- `generateStaticParams()` --calls--> `getPublishedPages()`  [INFERRED]
  app/[locale]/intelligence/[slug]/page.tsx → lib/content/pages.ts
- `generateMetadata()` --calls--> `T`  [INFERRED]
  app/[locale]/layout.tsx → lib/notify/templates.ts
- `generateStaticParams()` --calls--> `getPublishedPages()`  [INFERRED]
  app/[locale]/showcases/[slug]/page.tsx → lib/content/pages.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **The PRIONATION Method — Four Core Principles** — public_llms_evals_before_features, public_llms_telemetry_day_one, public_llms_owned_infrastructure, public_llms_lean_pods_fixed_clocks [EXTRACTED 1.00]
- **SEO/AEO/GEO Optimisation Targets** — todo_seo, todo_aeo, todo_geo [EXTRACTED 1.00]
- **Form Pipeline Backend Stack** — readme_form_integration_backend, readme_notion_db, readme_resend_email, readme_turnstile, readme_upstash_rate_limit [EXTRACTED 1.00]
- **Prionation brand mark icon variants across resolutions** — public_apple_touch_icon_logo, public_favicon_32x32_logo, public_favicon_64x64_logo, public_icon_512_logo, public_brandmark_logo [INFERRED 0.85]
- **Bug Hunt Offer: headline, prize, and target audience** — ads_bugbounty_campaign_headline, ads_bugbounty_campaign_prize, ads_bugbounty_campaign_audience [INFERRED 0.85]
- **Size variants of one shared campaign concept** — ads_bug_bounty_campaign_1080x1350, ads_bug_bounty_campaign_1080x1920, ads_bugbounty_campaign [EXTRACTED 1.00]
- **Creative identity: brand, visual design, and CTA** — ads_bugbounty_campaign_brand, ads_bugbounty_campaign_visual_design, ads_bugbounty_campaign_cta [INFERRED 0.75]
- **Competition core offer: brief, grand prize, CTA** — ads_higgsfield_campaign_brief, ads_higgsfield_campaign_prize, ads_higgsfield_campaign_cta [INFERRED 0.85]
- **Size variants of one campaign concept** — ads_higgsfield_motion_competition_ad_1080x1350_variant, ads_higgsfield_motion_competition_ad_1080x1920_variant, ads_higgsfield_campaign [EXTRACTED 1.00]
- **Brand partnership framing: PRIONATION hosts, Higgsfield sponsors prize** — ads_higgsfield_campaign_brand_prionation, ads_higgsfield_campaign_brand_higgsfield, ads_higgsfield_campaign_prize [INFERRED 0.85]
- **Size variants of one hiring campaign** — ads_hiring_campaign, ads_hiring_ai_roles_ad_1080x1350, ads_hiring_ai_roles_ad_1080x1920 [INFERRED 0.95]
- **AI-native role upgrade set offered to traditional talent** — ads_hiring_campaign_role_mapping, ads_hiring_campaign_role_ai_product_engineer, ads_hiring_campaign_role_ai_experience_designer, ads_hiring_campaign_role_ai_delivery_lead, ads_hiring_campaign_role_ai_growth_operator, ads_hiring_campaign_role_ai_content_distributor, ads_hiring_campaign_role_prompt_strategist [EXTRACTED 1.00]
- **Recruiting creative messaging (headline, value prop, CTA, audience)** — ads_hiring_campaign_headline, ads_hiring_campaign_value_prop, ads_hiring_campaign_cta, ads_hiring_campaign_audience [INFERRED 0.85]
- **Team Members Group** — team_darwin_portrait, team_evan_portrait [INFERRED 0.75]
- **Prionation Portfolio Work Items** — work_epidom_product, work_expeditoo_product, work_lead_agent_product [INFERRED 0.85]
- **SaaS Landing Page Designs** — work_epidom_product, work_expeditoo_product, work_lead_agent_product [INFERRED 0.75]

## Communities (80 total, 13 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.18
Nodes (20): BudgetLines, BudgetVsActual(), CurrencyContext, CurrencyContextValue, CurrencyProvider(), useCurrency(), DetailModal(), ExpandableText() (+12 more)

### Community 1 - "Form Submission & Backend"
Cohesion: 0.13
Nodes (27): CalBookingRef, BookingPayload, CallbackPayload, CareerPayload, IntakePayload, WaitlistPayload, base(), DiscordEmbed (+19 more)

### Community 2 - "Package Dependencies & Scripts"
Cohesion: 0.04
Nodes (45): browserslist, dependencies, framer-motion, jose, @marsidev/react-turnstile, mcp-handler, @modelcontextprotocol/server, next (+37 more)

### Community 3 - "Start Page & Discord Page"
Cohesion: 0.08
Nodes (40): Fact, Proof, PROOF_SLUGS, Week, ic(), Icon(), IconProps, BlueprintForm() (+32 more)

### Community 4 - "Community 4"
Cohesion: 0.20
Nodes (13): Block, buildFollowups(), COPY, FOLLOWUP_DAYS, FollowupEmail, FollowupLead, followupLocale, FOOTER (+5 more)

### Community 5 - "Engage Forms & UI Tabs"
Cohesion: 0.23
Nodes (13): buildLeadEvent(), hashEmail(), hashPhone(), metaCapiEnabled(), MetaLead, sendMetaLead(), sha256(), changedSince() (+5 more)

### Community 6 - "Community 6"
Cohesion: 0.13
Nodes (15): staggerNormal, staggerSlow, ContentHighlight(), getFeatured(), SCHEMA_HUE, Alternatives(), BetterWay(), Item (+7 more)

### Community 7 - "SEO/AEO/GEO Strategy"
Cohesion: 0.16
Nodes (18): BRAND, buildXmp(), checkOnly, crc32(), CRC_TABLE, __dirname, filter, MANIFEST (+10 more)

### Community 8 - "Header, Modal & Motion Library"
Cohesion: 0.10
Nodes (20): Header(), CareersTab(), backdrop, easeCinematic, easeFast, fadeIn, fadeUp, pageFade (+12 more)

### Community 9 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 10 - "JSON-LD Schema & Root Layout"
Cohesion: 0.12
Nodes (10): byChannel, byStage, byStatus, channelOf(), lines, pipelineValue, report, today (+2 more)

### Community 11 - "Hiring Ad Campaign"
Cohesion: 0.11
Nodes (23): BUILD_VS_BUY_WEIGHTS, BuildVsBuyText, buildVsBuyVerdict(), BuyBuildVerdict, en, fr, getWidgetText(), id (+15 more)

### Community 12 - "Community 12"
Cohesion: 0.15
Nodes (23): generateMetadata(), generateStaticParams(), Page(), SECTION, generateMetadata(), generateStaticParams(), Page(), SECTION (+15 more)

### Community 13 - "Anchor Landing Pages"
Cohesion: 0.09
Nodes (22): 2026-07-29 — Bing Webmaster Tools audit (D11), 2026-07-29 — GSC Page Indexing audit (D10), D1 · Unique title + meta description per page, per locale, D2 · Canonical + hreflang on every page, D3 · UTM + referrer attribution → Notion (Phase A1), D4 · Link GA4 to Google Ads, import the lead conversion, D5 · IndexNow (clears Bing's High flag, instant re-crawl), D6 · GSC validate fix + resubmit (after D1 ships) (+14 more)

### Community 14 - "Community 14"
Cohesion: 0.09
Nodes (21): generateMetadata(), OG_LOCALE, BlueprintSprintPage(), generateMetadata(), OG_LOCALE, Page(), ContentHeader(), GlossaryPage() (+13 more)

### Community 15 - "Community 15"
Cohesion: 0.09
Nodes (17): Alternatives, AppShell(), BetterWay, ContentHighlight, Engage, Faq, Foundation, Lab (+9 more)

### Community 16 - "Community 16"
Cohesion: 0.12
Nodes (15): BACKLOG, GROUND TRUTH (verified — do not re-derive), HARD RULES (non-negotiable — violating any aborts the cycle with STATUS=aborted), ONE-TIME BOOTSTRAP (human/console only — surface as QUESTIONS, never automate), Open (work top-down, ONE logical change per cycle), PHASE 0 — RESUME, PHASE 1 — CRAWL (read GSC), PHASE 2 — AUDIT (pick ONE change) (+7 more)

### Community 17 - "Community 17"
Cohesion: 0.32
Nodes (3): FooterColumns(), LINK_LABELS, publishedLinks()

### Community 18 - "Community 18"
Cohesion: 0.17
Nodes (12): Consent, getConsent(), isConsentRequired(), resetConsent(), setConsent(), trackingAllowed(), usePixelAllowed(), useShowConsentBanner() (+4 more)

### Community 19 - "Community 19"
Cohesion: 0.22
Nodes (13): POST(), bookingManageUrl(), CalBooking, calConfigured(), CalError, createBooking(), eventTypeId(), getSlots() (+5 more)

### Community 20 - "Community 20"
Cohesion: 0.29
Nodes (6): DELIVERY / GUARDRAILS, GO-TO-MARKET FUNNEL OPERATOR — prionation.io, GROUND TRUTH (verified — do not re-derive), HARD RULES, PHASE A — INSTRUMENT (one-time, build-gated commits to main; do in this order), PHASE B — MEASURE & REPORT (recurring, e.g. weekly)

### Community 21 - "Hero Section & Animations"
Cohesion: 0.11
Nodes (16): useCountUp(), bodyStyle, buildBlueprint(), buildRoad(), errorLabel, eyebrowStyle, headlineStyle, Hero() (+8 more)

### Community 22 - "Community 22"
Cohesion: 0.21
Nodes (16): POST(), POST(), POST(), notion, DB, callbackToNotionProperties(), careerToNotionProperties(), waitlistToNotionProperties() (+8 more)

### Community 23 - "Community 23"
Cohesion: 0.34
Nodes (20): blockField(), brand(), ctaBtn(), divider(), esc(), eyebrow(), field(), footer() (+12 more)

### Community 24 - "Brand Mark & Favicons"
Cohesion: 0.70
Nodes (5): Apple Touch Icon (Brand Mark), Prionation Brand Mark (Periwinkle Squircle Glyph), Favicon 32x32 (Brand Mark), Favicon 64x64 (Brand Mark), App Icon 512 (Brand Mark)

### Community 25 - "PageSpeed Script"
Cohesion: 0.50
Nodes (3): pad(), run(), THRESHOLDS

### Community 27 - "Founders & Foundation"
Cohesion: 0.17
Nodes (11): Analytics & consent, Environment variables, Features, Form pipelines, Getting started, Notion setup, PRIONATION.io — v.3.19.0, Project structure (+3 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (40): POST(), getFinanceSession(), FinanceSessionClaims, secretKey(), signFinanceSession(), verifyFinanceSession(), AcknowledgeButton(), Acknowledgment (+32 more)

### Community 34 - "Community 34"
Cohesion: 0.14
Nodes (20): ArticleSidebar(), SECTION_LABEL, SECTIONS, getAllSlugs(), getPublishedPages(), latestPublishedDate(), PageAudience, pages (+12 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (14): Reveal(), Case, CASE_SLUGS, CLIENT_LOGOS, Faq, GLYPHS, Item, OWN_LOGOS (+6 more)

### Community 39 - "Community 39"
Cohesion: 0.22
Nodes (15): formatSlot(), isValidTimeZone(), POST(), setStatus(), Status, summary(), findBookingPage(), key() (+7 more)

### Community 40 - "Community 40"
Cohesion: 0.12
Nodes (14): OrganizationSchema(), PEOPLE, ServiceSchema(), WebSiteSchema(), MotionProvider(), blackHanSans, generateMetadata(), OG_LOCALE (+6 more)

### Community 41 - "Community 41"
Cohesion: 0.20
Nodes (9): CONTENT-LOOP OPERATOR — prionation.io, CURRENT DIAL & STAGE (decided by user), DISTRIBUTION (higher ROI than more pages), NON-NEGOTIABLE CONTEXT, PIPELINE (one run = at most ONE piece advanced), SECTIONS, STAGE GRADUATION, TAKEDOWN / KILL-SWITCH (built; use if anything looks wrong) (+1 more)

### Community 42 - "Community 42"
Cohesion: 0.13
Nodes (13): Faq, findPhrase(), isLetter(), renderWithLinks(), Section, SECTION_LABEL, VALID_ARTICLE_TYPE, FloatingShareDesktop() (+5 more)

### Community 43 - "Community 43"
Cohesion: 0.23
Nodes (14): logSuccessfulLogin(), attemptsKey(), FinanceRole, generateCode(), hashCode(), otpKey(), redis, storeOtp() (+6 more)

### Community 44 - "Community 44"
Cohesion: 0.13
Nodes (13): VALID_BASE, VALID_BASE, VALID_BASE, VALID_BASE, bookingSchema, CALLBACK_SLOTS, callbackSchema, careerSchema (+5 more)

### Community 45 - "Community 45"
Cohesion: 0.23
Nodes (11): PRIVACY, PrivacyBlock, PrivacyDoc, PrivacyLocale, PrivacySection, Block(), generateMetadata(), OG_LOCALE (+3 more)

### Community 46 - "Community 46"
Cohesion: 0.18
Nodes (5): AnchorPage(), AnchorSection, Faq, SCHEMA_HUE, SECTIONS_META

### Community 47 - "Community 47"
Cohesion: 0.33
Nodes (4): metadata, pressStart2P, rubik, viewport

### Community 48 - "Community 48"
Cohesion: 0.10
Nodes (41): GET(), GET(), POST(), GET(), plain(), authed, handler, registerOutreachTools() (+33 more)

### Community 49 - "Community 49"
Cohesion: 0.12
Nodes (11): PageMeta, ALL_SECTIONS, SCHEMA_HUE, SECTION_META, SectionIndex(), Page(), SECTION, Page() (+3 more)

### Community 50 - "Community 50"
Cohesion: 0.20
Nodes (6): iconSize(), LogoMarquee(), Mark, SHIPPED, ToolItem(), WORKS_WITH

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (34): LeadFields(), NavTabs(), TABS, OutreachHeader(), ROLE_LABEL, Shell(), Badge(), Card() (+26 more)

### Community 52 - "Community 52"
Cohesion: 0.11
Nodes (25): CHANNELS, FunnelRow, HitInput, keyFor(), LOCALES, Metric, parisDay(), pick() (+17 more)

### Community 53 - "Community 53"
Cohesion: 0.32
Nodes (5): initials(), Testimonial, TestimonialCard(), TESTIMONIALS, Stars()

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (42): cancelFollowups(), today(), create(), createLead(), createPost(), createTouch(), DS, Filter (+34 more)

### Community 55 - "Community 55"
Cohesion: 0.12
Nodes (27): Composer(), MetricsPage(), Benchmark, BENCHMARKS, CHANNEL_BENCHMARK, WEEKLY_TARGETS, addDays(), afterSend() (+19 more)

### Community 56 - "Community 56"
Cohesion: 0.19
Nodes (13): adRef(), beaconTap(), qaSuffix(), TapChannel, tapUrl(), CallbackButton(), TelLink(), ContactSheet() (+5 more)

### Community 58 - "Community 58"
Cohesion: 0.14
Nodes (12): OtpForm(), Props, PillLogo(), FINANCE_TEAM, TeamMember, TeamRoleCard(), EASE, ERROR_COPY (+4 more)

### Community 59 - "Community 59"
Cohesion: 0.22
Nodes (7): CurrencyToggle(), OPTIONS, DashboardHeader(), ROLE_LABEL, AREAS, AreaSwitch(), InternalArea

### Community 60 - "Community 60"
Cohesion: 0.23
Nodes (9): LEGAL, LegalDoc, LegalLocale, generateMetadata(), LegalNoticePage(), OG_LOCALE, pickLocale(), HOSTING_PROVIDER (+1 more)

### Community 61 - "Community 61"
Cohesion: 0.13
Nodes (25): Ctx, fail(), leadFields, ok(), READ, run(), who(), WRITE (+17 more)

### Community 62 - "Community 62"
Cohesion: 0.22
Nodes (6): OG_LOCALE, ARCHIVED_VERSIONS, ArchivedVersion, ChangelogEntry, SemverBump, V3_ENTRIES

### Community 63 - "Community 63"
Cohesion: 0.15
Nodes (22): acme, epidom, RATES, aggregateFinance(), computeBudgetVsActual(), computeDataQuality(), computeIncomeByCategory(), computeIncomeByMonth() (+14 more)

### Community 64 - "Community 64"
Cohesion: 0.15
Nodes (14): DESCRIPTION, esc(), GET(), rfc822(), {Link, redirect, usePathname, useRouter, getPathname}, routing, pagesEn, pagesFr (+6 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (16): EventParams, trackEvent(), LAB_APPS, LabApp, SHOWCASE_IMAGES, ALL, Locale, LOCALES (+8 more)

### Community 66 - "Community 66"
Cohesion: 0.20
Nodes (17): ASKS, ClaudePage(), CopyButton(), Notice(), addLeadAction(), addPostAction(), leadCommandAction(), leadFields() (+9 more)

### Community 67 - "Community 67"
Cohesion: 0.33
Nodes (4): metadata, pressStart2P, rubik, viewport

### Community 68 - "Community 68"
Cohesion: 0.60
Nodes (3): requestOtpSchema, roleSchema, verifyOtpSchema

### Community 69 - "Community 69"
Cohesion: 0.13
Nodes (13): Attribution, captureAttribution(), classifyChannel(), getAttribution(), CareerForm, EMPTY, POSITIONS, REQUIRED (+5 more)

### Community 70 - "Community 70"
Cohesion: 0.23
Nodes (10): DetailRow, KpiGrid(), Kpis, rowsFor(), TileKey, Currency, FxRates, FxSnapshot (+2 more)

### Community 71 - "Community 71"
Cohesion: 0.21
Nodes (8): ChartTooltip(), Props, ByCategory, ByMonth, ByProject, IncomeByProject(), CHART, formatMonth()

### Community 72 - "Community 72"
Cohesion: 0.23
Nodes (8): DataQualityPanel(), PipelineByStage(), Stages, fetchFxRates(), FinanceDashboardPage(), metadata, DataQualityIssue, getFinanceSnapshot

### Community 73 - "Community 73"
Cohesion: 0.50
Nodes (8): readUnsubscribe(), followupSecret(), COPY, GET(), home(), invalid(), page(), POST()

### Community 74 - "Community 74"
Cohesion: 0.32
Nodes (5): T, REPLY_TO, resend, TO, POST()

### Community 75 - "Community 75"
Cohesion: 0.47
Nodes (4): useTrackingAllowed(), Clarity(), CLARITY_ENABLED, GA4()

## Knowledge Gaps
- **419 isolated node(s):** `OG_LOCALE`, `OG_LOCALE`, `OG_LOCALE`, `OG_LOCALE`, `OG_LOCALE` (+414 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `getFinanceSession()` connect `Community 33` to `Community 66`, `Community 72`, `Community 48`, `Community 51`, `Community 52`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Why does `T` connect `Community 14` to `Community 65`, `Start Page & Discord Page`, `Community 35`, `Community 6`, `Header, Modal & Motion Library`, `Community 40`, `Community 12`, `Community 46`, `Community 15`, `Community 17`, `Community 18`, `Community 50`, `Hero Section & Animations`, `Community 53`, `Community 23`, `Community 56`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `PillLogo()` connect `Community 58` to `Community 51`, `Community 59`, `Community 35`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Are the 35 inferred relationships involving `T` (e.g. with `generateMetadata()` and `BlueprintSprintPage()`) actually correct?**
  _`T` has 35 INFERRED edges - model-reasoned connections that need verification._
- **Are the 4 inferred relationships involving `getPublishedPages()` (e.g. with `generateStaticParams()` and `generateStaticParams()`) actually correct?**
  _`getPublishedPages()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `OG_LOCALE`, `OG_LOCALE`, `OG_LOCALE` to the rest of the system?**
  _419 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Form Submission & Backend` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._