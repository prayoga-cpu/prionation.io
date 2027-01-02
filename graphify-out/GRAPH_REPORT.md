# Graph Report - prionation.io  (2027-01-02)

## Corpus Check
- 390 files · ~1,119,170 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2172 nodes · 5310 edges · 98 communities (88 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 87 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `de192489`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Form Submission & Backend|Form Submission & Backend]]
- [[_COMMUNITY_Package Dependencies & Scripts|Package Dependencies & Scripts]]
- [[_COMMUNITY_Start Page & Discord Page|Start Page & Discord Page]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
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
- [[_COMMUNITY_Community 80|Community 80]]
- [[_COMMUNITY_Community 81|Community 81]]
- [[_COMMUNITY_Community 82|Community 82]]
- [[_COMMUNITY_Community 83|Community 83]]
- [[_COMMUNITY_Community 84|Community 84]]
- [[_COMMUNITY_Community 85|Community 85]]
- [[_COMMUNITY_Community 86|Community 86]]
- [[_COMMUNITY_Community 87|Community 87]]
- [[_COMMUNITY_Community 88|Community 88]]
- [[_COMMUNITY_Community 89|Community 89]]
- [[_COMMUNITY_Community 90|Community 90]]
- [[_COMMUNITY_Community 91|Community 91]]
- [[_COMMUNITY_Community 92|Community 92]]
- [[_COMMUNITY_Community 94|Community 94]]
- [[_COMMUNITY_Community 95|Community 95]]
- [[_COMMUNITY_Community 96|Community 96]]
- [[_COMMUNITY_Community 97|Community 97]]
- [[_COMMUNITY_Community 99|Community 99]]

## God Nodes (most connected - your core abstractions)
1. `getPublishedPages()` - 51 edges
2. `T` - 42 edges
3. `Sheet` - 40 edges
4. `bookHref()` - 37 edges
5. `save()` - 35 edges
6. `help_sheet()` - 35 edges
7. `requireInternal()` - 35 edges
8. `tr()` - 33 edges
9. `preview()` - 33 edges
10. `show()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `T`  [INFERRED]
  app/[locale]/discord/page.tsx → lib/notify/templates.ts
- `generateMetadata()` --calls--> `T`  [INFERRED]
  app/[locale]/ai-product-engineering-for-mid-market-companies/glossary/page.tsx → lib/notify/templates.ts
- `generateMetadata()` --calls--> `T`  [INFERRED]
  app/[locale]/layout.tsx → lib/notify/templates.ts
- `TESTIMONIALS` --calls--> `T`  [INFERRED]
  components/sections/Testimonials.tsx → lib/notify/templates.ts
- `generateStaticParams()` --calls--> `getPublishedPages()`  [INFERRED]
  app/[locale]/frameworks/[slug]/page.tsx → lib/content/pages.ts

## Import Cycles
- 1-file cycle: `lib/content/template-images.ts -> lib/content/template-images.ts`
- 1-file cycle: `lib/content/template-limits.ts -> lib/content/template-limits.ts`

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

## Communities (98 total, 10 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.09
Nodes (22): 1b. Submitted in the second pass: 137, Epidom · accountants and roasters · France (S37) (5), Epidom · food investors, fourth round (1), Epidom · food investors, second round (3), Epidom · investors (S44) (3), Epidom · restaurant groups · Australia (S12) (9), Epidom · restaurant groups · France (S13) (6), Epidom · restaurant groups · South-East Asia, second round (4) (+14 more)

### Community 1 - "Form Submission & Backend"
Cohesion: 0.11
Nodes (23): logActivity(), Candidate, repliesWaiting(), Ctx, fail(), leadFields, Log, ok() (+15 more)

### Community 2 - "Package Dependencies & Scripts"
Cohesion: 0.04
Nodes (45): browserslist, dependencies, framer-motion, jose, @marsidev/react-turnstile, mcp-handler, @modelcontextprotocol/server, next (+37 more)

### Community 3 - "Start Page & Discord Page"
Cohesion: 0.10
Nodes (29): EMPTY_FORM, FieldKey, FormState, COUNTRIES, CountryRow, ALL_COUNTRIES, applyInput(), BY_ISO (+21 more)

### Community 4 - "Community 4"
Cohesion: 0.16
Nodes (21): Block, buildFollowups(), COPY, FOLLOWUP_DAYS, FollowupEmail, FollowupLead, followupLocale, FOOTER (+13 more)

### Community 5 - "Community 5"
Cohesion: 0.17
Nodes (19): Brief, BRIEF_PARTS, BRIEF_TEXT, briefBlocks(), briefFileName(), BriefPart, briefPlainText(), BriefText (+11 more)

### Community 6 - "Community 6"
Cohesion: 0.06
Nodes (67): backTo(), GET(), noStore, GET(), accessToken(), approveReadyDrafts(), assertSendable(), callbackUrl() (+59 more)

### Community 7 - "SEO/AEO/GEO Strategy"
Cohesion: 0.16
Nodes (18): BRAND, buildXmp(), checkOnly, crc32(), CRC_TABLE, __dirname, filter, MANIFEST (+10 more)

### Community 8 - "Header, Modal & Motion Library"
Cohesion: 0.08
Nodes (21): Header(), WIDE_ONLY, backdrop, easeCinematic, easeFast, fadeIn, pageFade, riseIn (+13 more)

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
Nodes (29): generateMetadata(), Page(), SECTION, generateMetadata(), Page(), SECTION, generateMetadata(), Page() (+21 more)

### Community 13 - "Anchor Landing Pages"
Cohesion: 0.08
Nodes (23): 2026-07-29 — Bing Webmaster Tools audit (D11), 2026-07-29 — GSC Page Indexing audit (D10), 2026-12-04 — Phone standard (v3.26.0): minor findings left open, D1 · Unique title + meta description per page, per locale, D2 · Canonical + hreflang on every page, D3 · UTM + referrer attribution → Notion (Phase A1), D4 · Link GA4 to Google Ads, import the lead conversion, D5 · IndexNow (clears Bing's High flag, instant re-crawl) (+15 more)

### Community 14 - "Community 14"
Cohesion: 0.15
Nodes (13): AppShell(), CursorGlow(), FadeSection(), fadeUp, staggerNormal, staggerSlow, Alternatives(), BetterWay() (+5 more)

### Community 15 - "Community 15"
Cohesion: 0.26
Nodes (8): Book, number(), number_rule(), page(), True for AND(ISNUMBER(C5),C5>0.8*$B5), AND($B5="Yes",ISNUMBER(D5),D5<2) or ISNUM, Numbers and dates wider than their column: Excel would print ##### there., Applies the simple rules (a column equals a text); others keep the plain cell., too_narrow()

### Community 16 - "Community 16"
Cohesion: 0.12
Nodes (15): BACKLOG, GROUND TRUTH (verified — do not re-derive), HARD RULES (non-negotiable — violating any aborts the cycle with STATUS=aborted), ONE-TIME BOOTSTRAP (human/console only — surface as QUESTIONS, never automate), Open (work top-down, ONE logical change per cycle), PHASE 0 — RESUME, PHASE 1 — CRAWL (read GSC), PHASE 2 — AUDIT (pick ONE change) (+7 more)

### Community 17 - "Community 17"
Cohesion: 0.09
Nodes (48): cancelFollowups(), resend, TO, afterSend(), LeadView, sendOptions(), today(), create() (+40 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (53): ASKS, ClaudePage(), ActivityLog(), RESULTS, TONE, BulkForm(), CopyButton(), LeadFields() (+45 more)

### Community 19 - "Community 19"
Cohesion: 0.17
Nodes (17): POST(), bookingManageUrl(), CalBooking, calConfigured(), CalError, createBooking(), eventTypeId(), getSlots() (+9 more)

### Community 20 - "Community 20"
Cohesion: 0.29
Nodes (6): DELIVERY / GUARDRAILS, GO-TO-MARKET FUNNEL OPERATOR — prionation.io, GROUND TRUTH (verified — do not re-derive), HARD RULES, PHASE A — INSTRUMENT (one-time, build-gated commits to main; do in this order), PHASE B — MEASURE & REPORT (recurring, e.g. weekly)

### Community 21 - "Hero Section & Animations"
Cohesion: 0.11
Nodes (16): useCountUp(), bodyStyle, buildBlueprint(), buildRoad(), errorLabel, eyebrowStyle, headlineStyle, Hero() (+8 more)

### Community 22 - "Community 22"
Cohesion: 0.20
Nodes (15): parisDay(), POST(), POST(), sendCallbackToDiscord(), sendIntakeToDiscord(), truncate(), notion, DB (+7 more)

### Community 23 - "Community 23"
Cohesion: 0.29
Nodes (22): POST(), blockField(), brand(), ctaBtn(), divider(), esc(), eyebrow(), field() (+14 more)

### Community 24 - "Brand Mark & Favicons"
Cohesion: 0.70
Nodes (5): Apple Touch Icon (Brand Mark), Prionation Brand Mark (Periwinkle Squircle Glyph), Favicon 32x32 (Brand Mark), Favicon 64x64 (Brand Mark), App Icon 512 (Brand Mark)

### Community 25 - "PageSpeed Script"
Cohesion: 0.50
Nodes (3): pad(), run(), THRESHOLDS

### Community 26 - "Next.js Config"
Cohesion: 0.27
Nodes (50): actions(), assets(), attendance(), bank(), bookings(), breakeven(), budget(), cashbook() (+42 more)

### Community 27 - "Founders & Foundation"
Cohesion: 0.17
Nodes (11): Analytics & consent, Environment variables, Features, Form pipelines, Getting started, Notion setup, PRIONATION.io — v.3.40.0, Project structure (+3 more)

### Community 29 - "Vercel Config"
Cohesion: 0.50
Nodes (3): crons, headers, $schema

### Community 32 - "Tailwind Config"
Cohesion: 0.25
Nodes (6): config, BARS, colours, DEAD, ROOT, VAR_COLOURS

### Community 33 - "Community 33"
Cohesion: 0.10
Nodes (18): fetchBudgetLines, fetchBudgetLinesUncached(), P, financeNotion, FINANCE_DATA_SOURCE, FINANCE_DB, Props, fetchPipeline (+10 more)

### Community 34 - "Community 34"
Cohesion: 0.11
Nodes (20): latestPublishedDate(), TemplateImage, templateImages(), LOCALES, slugs, coreEntries(), Entry, esc() (+12 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (14): Reveal(), Case, CASE_SLUGS, CLIENT_LOGOS, Faq, GLYPHS, Item, OWN_LOGOS (+6 more)

### Community 39 - "Community 39"
Cohesion: 0.22
Nodes (15): formatSlot(), isValidTimeZone(), POST(), setStatus(), Status, summary(), findBookingPage(), key() (+7 more)

### Community 40 - "Community 40"
Cohesion: 0.12
Nodes (14): AiReferral(), OrganizationSchema(), PEOPLE, ServiceSchema(), WebSiteSchema(), MotionProvider(), blackHanSans, generateMetadata() (+6 more)

### Community 41 - "Community 41"
Cohesion: 0.20
Nodes (9): CONTENT-LOOP OPERATOR — prionation.io, CURRENT DIAL & STAGE (decided by user), DISTRIBUTION (higher ROI than more pages), NON-NEGOTIABLE CONTEXT, PIPELINE (one run = at most ONE piece advanced), SECTIONS, STAGE GRADUATION, TAKEDOWN / KILL-SWITCH (built; use if anything looks wrong) (+1 more)

### Community 42 - "Community 42"
Cohesion: 0.15
Nodes (22): acme, epidom, RATES, aggregateFinance(), computeBudgetVsActual(), computeDataQuality(), computeIncomeByCategory(), computeIncomeByMonth() (+14 more)

### Community 43 - "Community 43"
Cohesion: 0.13
Nodes (25): BudgetLines, BudgetVsActual(), ChartTooltip(), Props, CurrencyContext, CurrencyContextValue, CurrencyProvider(), useCurrency() (+17 more)

### Community 44 - "Community 44"
Cohesion: 0.10
Nodes (21): MeetUsTab, TABS, ArticleSidebar(), GlossaryPage(), Term, bookHref(), BookTab, readBookHash() (+13 more)

### Community 45 - "Community 45"
Cohesion: 0.23
Nodes (11): PRIVACY, PrivacyBlock, PrivacyDoc, PrivacyLocale, PrivacySection, Block(), generateMetadata(), OG_LOCALE (+3 more)

### Community 46 - "Community 46"
Cohesion: 0.40
Nodes (4): files, index, sizes, [src, out = "public/template-images"]

### Community 47 - "Community 47"
Cohesion: 0.33
Nodes (9): outcomeTone(), LeadPage(), telHref(), whatsappHref(), whatsappNumber(), isAfterReply(), nextTemplate(), readyDraft() (+1 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (47): GET(), GET(), POST(), GET(), plain(), OG_LOCALE, ARCHIVED_VERSIONS, ArchivedVersion (+39 more)

### Community 49 - "Community 49"
Cohesion: 0.12
Nodes (24): ALL, Locale, LOCALES, lookup(), assertPublicUrl(), digits(), fetchSource(), findDuplicate() (+16 more)

### Community 50 - "Community 50"
Cohesion: 0.20
Nodes (6): iconSize(), LogoMarquee(), Mark, SHIPPED, ToolItem(), WORKS_WITH

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (25): Faq, findPhrase(), isLetter(), renderWithLinks(), Section, VALID_ARTICLE_TYPE, FloatingShareDesktop(), FloatingShareMobile() (+17 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (32): HEADERS, POST(), AI_SECTIONS, AI_SOURCES, aiKey(), AiVisitRow, CHANNELS, FunnelRow (+24 more)

### Community 53 - "Community 53"
Cohesion: 0.32
Nodes (5): initials(), Testimonial, TestimonialCard(), TESTIMONIALS, Stars()

### Community 54 - "Community 54"
Cohesion: 0.22
Nodes (6): OG_LOCALE, Params, ABOUT, AboutText, Link, TEAM

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (36): Composer(), pct(), LeadsPage(), MetricsPage(), Benchmark, BENCHMARKS, CHANNEL_BENCHMARK, WEEKLY_TARGETS (+28 more)

### Community 56 - "Community 56"
Cohesion: 0.11
Nodes (25): SECTIONS, formatDay(), GUIDE_CLUSTERS, HubCluster, hubLocale, HUBS, HubText, MONTHS (+17 more)

### Community 57 - "Community 57"
Cohesion: 0.15
Nodes (12): 1. Submitted (in the dashboard): 291, 1f. Earlier refusals, fixed and submitted: 15, 1g. Audience E (influencers and partners who reach café owners): 15, 1h. Audience E, second round: 16, 1i. Bali and Jakarta: audience E, restaurant groups and two suppliers: 17, 2. Scraped and valid, not submitted yet: 0, 3. Scraped but refused by the gate: 5, 4. Plan: what to scrape next, and how many (+4 more)

### Community 58 - "Community 58"
Cohesion: 0.15
Nodes (11): Fact, Proof, PROOF_SLUGS, Question, Week, DESCRIPTION, esc(), GET() (+3 more)

### Community 59 - "Community 59"
Cohesion: 0.29
Nodes (7): 1c. Submitted in the third pass (fifth scrape round): 18, Epidom · café and restaurant groups · Singapore and Malaysia, fifth round (S10) (5), Epidom · restaurant investors, fifth round (S44) (3), Epidom · single cafés and a roaster, fifth round (3), PRIONATION · larger hospitality groups · Australia, fifth round (S14) (2), PRIONATION · logistics · South-East Asia, fifth round (S04) (3), PRIONATION · transport · France, fifth round (2)

### Community 60 - "Community 60"
Cohesion: 0.23
Nodes (9): LEGAL, LegalDoc, LegalLocale, generateMetadata(), LegalNoticePage(), OG_LOCALE, pickLocale(), HOSTING_PROVIDER (+1 more)

### Community 61 - "Community 61"
Cohesion: 0.13
Nodes (24): bestVendor(), compareVendors(), Criterion, hourWithOverheads(), Importance, manualWork(), num(), priceOf() (+16 more)

### Community 62 - "Community 62"
Cohesion: 0.18
Nodes (6): CONSTS, Field, FIELDS, PX, ROOT, SOURCES

### Community 63 - "Community 63"
Cohesion: 0.20
Nodes (3): DISPLAY_HEADLINES, PX, ROOT

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (23): LOCALES, pagesEn, pagesFr, guides2027En, guides2027Fr, guides2027Id, pagesId, systemsEn (+15 more)

### Community 65 - "Community 65"
Cohesion: 0.20
Nodes (9): EventParams, trackEvent(), LAB_APPS, LabApp, Lab(), LabStage(), ShowcaseSlideshow(), StockTemplate() (+1 more)

### Community 66 - "Community 66"
Cohesion: 0.26
Nodes (16): addLeadAction(), addPostAction(), bulkLeadsAction(), gmailCommandAction(), leadCommandAction(), leadFields(), replyAction(), revokeClaudeAction() (+8 more)

### Community 67 - "Community 67"
Cohesion: 0.18
Nodes (13): adRef(), beaconTap(), qaSuffix(), TapChannel, tapUrl(), CallbackButton(), TelLink(), ContactSheet() (+5 more)

### Community 68 - "Community 68"
Cohesion: 0.29
Nodes (7): 1d. Submitted in the fourth pass (sixth scrape round): 26, Epidom · café and bakery groups · Singapore and Malaysia, sixth round (S10) (5), Epidom · restaurant investors, sixth round (S44) (4), Epidom · single cafés and a roaster · Paris, sixth round (3), PRIONATION · larger hospitality groups · Australia, sixth round (S14) (5), PRIONATION · logistics · South-East Asia, sixth round (S04) (6), PRIONATION · transport · France, sixth round (3)

### Community 69 - "Community 69"
Cohesion: 0.15
Nodes (13): CareerForm, CareersTab(), EMPTY, POSITIONS, REQUIRED, dayKey(), MeetUsTab(), pad() (+5 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (30): digitsOf(), esc(), formatCurrency(), InvoiceDoc, invoiceHtml(), InvoiceLine, invoiceTotals(), num() (+22 more)

### Community 71 - "Community 71"
Cohesion: 0.03
Nodes (58): ACCURATE_PRICING, AIRTABLE_PLANS, ASSEMBLY_PRICING, BASE44_PRICING, BC_PRICING_FR, BC_PRICING_US, BOLT_PRICING, CALENDLY_PRICING (+50 more)

### Community 72 - "Community 72"
Cohesion: 0.05
Nodes (54): POST(), logSuccessfulLogin(), attemptsKey(), FinanceRole, generateCode(), hashCode(), otpKey(), redis (+46 more)

### Community 73 - "Community 73"
Cohesion: 0.23
Nodes (13): buildLeadEvent(), hashEmail(), hashPhone(), metaCapiEnabled(), MetaLead, sendMetaLead(), sha256(), changedSince() (+5 more)

### Community 74 - "Community 74"
Cohesion: 0.22
Nodes (8): CurrencyToggle(), DashboardHeader(), ROLE_LABEL, ROLE_LABEL, PillLogo(), AREAS, AreaSwitch(), InternalArea

### Community 75 - "Community 75"
Cohesion: 0.50
Nodes (4): 1e. Submitted in the fifth pass (seventh scrape round): 17, Epidom · restaurant investors, seventh round (S44) (1), Epidom · roasteries · Bali, seventh round (S38) (5), Epidom · single cafés · Jakarta, seventh round (S17) (11)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (14): DiscordPageClient(), generateMetadata(), OG_LOCALE, staggerFast, CASE_DEMOS, CASE_SLUGS, CaseData, FeaturedData (+6 more)

### Community 81 - "Community 81"
Cohesion: 0.23
Nodes (9): aiSourceFrom(), HOSTS, UTM, Attribution, captureAttribution(), classifyChannel(), getAttribution(), usePixelAllowed() (+1 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (43): NavTabs(), PRIMARY, svg(), Tab, TABS, metadata, pressStart2P, rubik (+35 more)

### Community 83 - "Community 83"
Cohesion: 0.24
Nodes (11): base(), postEmbed(), sendBookingToDiscord(), sendCalUpdateToDiscord(), sendCareerToDiscord(), sendWaitlistToDiscord(), booking, career (+3 more)

### Community 84 - "Community 84"
Cohesion: 0.21
Nodes (11): listeners, LocalTime(), Tip, deviceZone(), exactLabel(), plural(), relativeLabel(), shortLabel() (+3 more)

### Community 85 - "Community 85"
Cohesion: 0.62
Nodes (6): build(), cell(), head(), q(), row(), sheet()

### Community 86 - "Community 86"
Cohesion: 0.36
Nodes (6): useTrackingAllowed(), Clarity(), CLARITY_ENABLED, FIRST_INTERACTION, GA4(), useAfterFirstInteraction()

### Community 87 - "Community 87"
Cohesion: 0.10
Nodes (25): CalBookingRef, VALID_BASE, VALID_BASE, VALID_BASE, VALID_BASE, BookingPayload, bookingSchema, CALLBACK_SLOTS (+17 more)

### Community 88 - "Community 88"
Cohesion: 0.08
Nodes (36): generateStaticParams(), generateStaticParams(), generateStaticParams(), generateStaticParams(), generateStaticParams(), generateStaticParams(), buildHubMetadata(), getAllSlugs() (+28 more)

### Community 89 - "Community 89"
Cohesion: 0.19
Nodes (10): Consent, getConsent(), isConsentRequired(), resetConsent(), setConsent(), trackingAllowed(), useShowConsentBanner(), ConsentBanner() (+2 more)

### Community 90 - "Community 90"
Cohesion: 0.22
Nodes (10): OPTIONS, KpiGrid(), Kpis, rowsFor(), TileKey, Currency, FxRates, FxSnapshot (+2 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (14): DataQualityPanel(), ByCategory, ByMonth, ByProject, IncomeByProject(), PipelineByStage(), Stages, useIsPhone() (+6 more)

### Community 92 - "Community 92"
Cohesion: 0.08
Nodes (19): generateMetadata(), OG_LOCALE, BlueprintSprintPage(), generateMetadata(), OG_LOCALE, Page(), BookPage(), generateMetadata() (+11 more)

### Community 94 - "Community 94"
Cohesion: 0.25
Nodes (9): CRM_EXAMPLE, CRM_FIELDS, crmCost(), CrmField, CrmInputs, CrmResult, BUILD, BUY (+1 more)

### Community 95 - "Community 95"
Cohesion: 0.21
Nodes (7): ic(), Icon(), IconProps, Faq(), FaqItem, Foundation(), TeamMember

### Community 96 - "Community 96"
Cohesion: 0.33
Nodes (7): Country, Customers, eInvoicingFindings(), Finding, Size, EInvoicingCheck(), Text

### Community 97 - "Community 97"
Cohesion: 0.40
Nodes (7): ItemKey, ITEMS, parseAmount(), Quote, quoteTotal(), ErpQuoteCheck(), Text

## Knowledge Gaps
- **631 isolated node(s):** `Features`, `Tech stack`, `Project structure`, `Environment variables`, `Analytics & consent` (+626 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `trackEvent()` connect `Community 65` to `Community 96`, `Community 97`, `Community 34`, `Start Page & Discord Page`, `Community 67`, `Community 69`, `Community 5`, `Community 70`, `Community 40`, `Community 44`, `Community 14`, `Community 80`, `Community 51`, `Hero Section & Animations`, `Community 56`, `Community 61`, `Community 94`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `T` connect `Community 92` to `Community 34`, `Community 67`, `Community 35`, `Community 69`, `Header, Modal & Motion Library`, `Community 40`, `Community 12`, `Community 44`, `Community 14`, `Community 80`, `Community 50`, `Hero Section & Animations`, `Community 53`, `Community 23`, `Community 88`, `Community 89`, `Community 95`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `getPublishedPages()` connect `Community 88` to `Form Submission & Backend`, `Community 34`, `Community 4`, `Community 12`, `Community 44`, `Community 51`, `Community 56`, `Community 58`, `Community 92`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `getPublishedPages()` (e.g. with `generateStaticParams()` and `generateStaticParams()`) actually correct?**
  _`getPublishedPages()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 41 inferred relationships involving `T` (e.g. with `generateMetadata()` and `BlueprintSprintPage()`) actually correct?**
  _`T` has 41 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Features`, `Tech stack`, `Project structure` to the rest of the system?**
  _636 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._