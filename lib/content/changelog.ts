// Changelog content. English-only by design (a developer/transparency page,
// not marketing content).
// Rendered at app/[locale]/changelog/page.tsx (same content for en/fr/id).
//
// v3 entries are curated directly from this repo's real git history
// (`git log`, verified 2026-07-13) — grouped by work session, not fabricated.
// Version numbers are assigned retroactively using standard semver
// discipline against what each session actually shipped:
//   - minor: new user-facing functionality, a new page, or a new capability
//   - patch: fixes, performance/accessibility/SEO tuning, tooling, copy
// package.json's version had been static at "3.1.0" since the first commit
// (no real bumps ever happened) — this is the first time it tracks reality.
// Maintenance: see AGENTS.md "Changelog" section — bump + add an entry here
// whenever a meaningful change ships. CURRENT_VERSION must match the top
// entry's `version` and package.json's `version` field.

export const CURRENT_VERSION = "3.40.0";

export type SemverBump = "minor" | "patch";

export type ChangelogEntry = {
  version: string; // matches package.json convention, no leading "v"
  bump: SemverBump;
  date: string; // ISO date, the real commit date of the session
  title: string;
  items: string[];
};

// Newest first.
export const V3_ENTRIES: ChangelogEntry[] = [
  {
    version: "3.40.0",
    bump: "minor",
    date: "2027-01-02",
    title: "Three more free online tools: invoices, safety stock and SKU codes",
    items: [
      "Invoice and quote generator: fill in up to ten lines with their tax rate, then print or save as PDF. No account and no watermark; the document is built in the browser and nothing is sent.",
      "Safety stock and reorder point calculator for five products, with two methods: peak sales and longest delay, or a service level.",
      "SKU generator: one short, unique code for each product and option, ready to copy into Excel.",
      "Each tool is in English, French and Indonesian, sized for phones, and says what it cannot do.",
    ],
  },
  {
    version: "3.39.0",
    bump: "minor",
    date: "2027-01-02",
    title: "Thirty-five free templates, three online tools and an About page",
    items: [
      "Fourteen new Excel templates, each in English, French and Indonesian: project tracker, production schedule, vendor comparison, KPI dashboard, work order, action plan, price calculator, business budget, attendance sheet, packing list, bill of materials, bank reconciliation, skills matrix and booking schedule.",
      "Three free online tools: a selling price calculator, a manual work cost calculator and a software comparison tool. They need no email and save nothing. Each one has a fixed size and says what it cannot do.",
      "The templates page groups its 35 files by job instead of one long grid. The templates and guides pages start with links that jump to each group.",
      "New About page: who we are, what we build, when we are not the right choice, and how we check our guides.",
      "The help sheet inside every free file now links to the booking page in the file's language.",
      "On phones, the new pages use the compact layout.",
    ],
  },
  {
    version: "3.38.0",
    bump: "minor",
    date: "2027-01-02",
    title: "From a free file to a conversation",
    items: [
      "New page to book a 30-minute call or ask for a quote, in English, French and Indonesian. It opens on the right form and remembers which free file or guide you came from.",
      "Every free template now says what the file cannot do, next to what a system of your own could, in all three languages.",
      "After a download, the page shows where to go the day the file is too small. The download stays free, with no email.",
      "The booking calendar is now in French and Indonesian. It was in English for everyone. On phones it uses the compact layout.",
      "Buttons in guides and calculators go straight to the form instead of the home page.",
    ],
  },
  {
    version: "3.37.1",
    bump: "patch",
    date: "2026-12-31",
    title: "Guides brought up to date for January 2027",
    items: [
      "The 2027 guide now lists seven fixed dates instead of five: the end of France's simplified VAT scheme and the new French activity codes were added, each with its official source.",
      "The e-invoicing guide explains what the VAT change means for how often your platform sends data.",
      "The guide to replacing Excel is dated 2027 in all three languages.",
    ],
  },
  {
    version: "3.37.0",
    bump: "minor",
    date: "2026-12-30",
    title: "Can AI build it, and what buyers ask next",
    items: [
      "New guide in English, French and Indonesian: what an owner can build with ChatGPT or an AI app builder, what four of them cost, five checks before real data goes in, a prompt to paste, and when to hire. Our predictions for 2027 are labelled as opinions.",
      "The guide to choosing a software company now shows how to use an AI assistant for the shortlist, with a prompt that makes it cite its pages.",
      "The Blueprint Sprint page answers the six questions owners ask next: price after the sprint, tools it connects to, what we need, timing, ownership, and when it is the wrong choice. On phones it is a compact list.",
    ],
  },
  {
    version: "3.36.0",
    bump: "minor",
    date: "2026-12-30",
    title: "Guide: how to choose a custom software development company",
    items: [
      "New guide in English, French and Indonesian for owners who are about to hire someone: five kinds of supplier compared, ten questions with the answers to accept and refuse, how to compare quotes, and our own answers to the same questions.",
      "It explains who owns the code after you pay for it, with the wording of the UK, French and Indonesian copyright laws linked as sources.",
    ],
  },
  {
    version: "3.35.1",
    bump: "patch",
    date: "2026-12-30",
    title: "See each template before you download it",
    items: [
      "Every template page now shows two pictures of the workbook, drawn from the file itself, in the language of the page. The pictures are listed in the sitemap for image search.",
      "Fixed: dates in the staff roster and large rupiah amounts in the Indonesian cash flow forecast no longer show as ##### in Excel. The columns are wider, and a new check measures every column of every file.",
    ],
  },
  {
    version: "3.35.0",
    bump: "minor",
    date: "2026-12-30",
    title: "Nine more free Excel templates",
    items: [
      "The template library grows from twelve to twenty-one files, each in English, French and Indonesian: invoice, delivery note, expense report, leave tracker for 2027, Gantt chart, asset register, sales tracker, loan schedule and break-even.",
      "The invoice, the delivery note and the expense report print as a finished page or PDF.",
      "In the Gantt chart, each task can wait for another one: change a duration and the dates after it move.",
      "The French and Indonesian pages explain the local rules that matter, such as invoice wording, paid leave and public holidays, with links to the official source.",
      "The new pages use the same compact phone layout as the rest of the library.",
    ],
  },
  {
    version: "3.34.0",
    bump: "minor",
    date: "2026-12-30",
    title: "Six more free Excel templates",
    items: [
      "The template library grows from six to twelve files, each in English, French and Indonesian: purchase order, quote, timesheet, job cost tracker, maintenance log and 12-month cash flow forecast.",
      "The purchase order and the quote print as a finished page or PDF: pick a number and the page fills itself in.",
      "Each new page explains how to fill the file in, what its numbers mean, and when a spreadsheet stops being enough.",
      "The new pages use the same compact phone layout as the rest of the library.",
    ],
  },
  {
    version: "3.33.0",
    bump: "minor",
    date: "2026-12-30",
    title: "A library of free Excel templates",
    items: [
      "New Templates section with six free Excel files: inventory, customer list, invoice tracker, order tracker, staff roster and cash book. Each exists in English, French and Indonesian, with its own instructions. No email needed.",
      "Every template page shows the download and the file's example rows first, then how to use it, how its formulas work, and when a spreadsheet is no longer enough.",
      "The systems pages, the footer, the homepage and the content menu now link to the templates.",
      "The inventory system page now focuses on software prices, since the stock file has its own page.",
      "Phones: compact download button and text sizes, and the example table scrolls inside its own box.",
    ],
  },
  {
    version: "3.32.1",
    bump: "patch",
    date: "2026-12-30",
    title: "The systems we build, visible from the homepage",
    items: [
      "The homepage shows the four systems (CRM, stock, scheduling, client portal) right after our work, each with a real screen and one line on what it replaces.",
      "Guides, case studies and system pages have a menu on desktop (Systems, Case studies, Guides). They only had the logo and a button before.",
      "The homepage menu links to Systems, on desktop and phone, and no longer runs into the language switcher on small laptops.",
      "On a phone the four systems are compact rows, following our phone layout sizes.",
      "The last English-only label in the French and Indonesian footer is translated.",
    ],
  },
  {
    version: "3.32.0",
    bump: "minor",
    date: "2026-12-30",
    title: "Systems pages, a brief builder, a stock template, a CRM calculator and two guides for 2027",
    items: [
      "New section: Systems, in English, French and Indonesian. Four pages answer the searches owners make by name: a custom CRM, a custom stock system, custom scheduling and booking, and a client portal. Each one lists what other companies publish as prices, with the source and the date it was read, says when to buy a ready-made tool instead, and shows a real screen of a system we built.",
      "New on the CRM page: a calculator that compares buying and building over three years. It opens on published prices from Salesforce and SolGuruz, which visitors replace with their own quotes, and it says from how many users building costs no more.",
      "New on the stock page: a free Excel template in three languages, with items, movements and a ten-question check. The quantity in stock is calculated from the movements and items to reorder are marked. It downloads directly, with no email and no form.",
      "The software brief guide now lets visitors write the brief on the page and download it as a Word file. The file is made in the browser: nothing typed is sent or saved.",
      "Two guides for 2027. One separates the dates already fixed (e-invoicing in France and Germany, the end of extended Windows 10 updates, the European AI rules) from seven predictions, each with the sign that would prove it wrong. The other explains e-invoicing in France and Germany and includes a three-question check that gives the dates for one company.",
      "The footer links to the Systems pages in the reader's language, and its section names are translated. On the French and Indonesian home pages, the article cards at the bottom were still in English; they are now in the page's language.",
      "On phones, the new pages follow the site's mobile standard: 16 px inputs so iOS does not zoom, 12 px card padding and no sideways scrolling.",
    ],
  },
  {
    version: "3.31.1",
    bump: "patch",
    date: "2026-12-26",
    title: "Updated dates on the guides that changed, shorter descriptions",
    items: [
      "The six guides whose content changed in 3.30.9 and 3.31.0 (ERP for a small business, ERP pricing, delivery, management software, café and custom software for a small business) now show 26 December 2026 as their update date. The sitemap carries the same date, so search engines know to read them again. Guides that only gained a link keep their earlier date.",
      "The English ERP pricing description and the French bakery guide description are shorter, so search results show them whole. A test now keeps every guide and case study description within 170 characters.",
    ],
  },
  {
    version: "3.31.0",
    bump: "minor",
    date: "2026-12-26",
    title: "A bakery software guide, an ERP quote calculator, and published ERP prices with their source",
    items: [
      "New guide in English, French and Indonesian: bakery management software. It covers planning batches, the cost of a product, unsold items and waste, and one shop versus several shops or a central kitchen, and it lists what Epidom, our own bakery and café software, does for a bakery. The café guide and the management software guide now link to it.",
      "The ERP cost guide becomes an ERP pricing guide. A new table lists the prices the platforms publish, with the date they were read and each vendor's pricing page in the sources: Microsoft Dynamics 365 Business Central and Odoo in every language, EBP in French, and Accurate and Jurnal in Indonesian. For vendors without a public price, it lists what to ask for in writing. A new question answers what an ERP costs per user and per month.",
      "New on the ERP pricing guide: a calculator that compares two ERP quotes over three years. The visitor types what each quote says for the subscription, setup, data transfer, training, connections and yearly changes. It shows the three-year total of each quote and the items each one leaves out, which are the questions to ask the vendor. Nothing is pre-filled, sent or saved. On phones it follows the site's mobile standard: 16 px inputs so iOS does not zoom, 12 px card padding and compact rows.",
      "The delivery software guide gets four sections: optimising routes versus connecting to a route tool, delivery notes and proof of delivery, an off-the-shelf TMS versus custom software, and what sets the price. Three new questions come with them.",
      "The management software guide gets a comparison of custom business software, an ERP and SaaS tools, two worked examples (resource planning and project invoicing) and a new question.",
      "The Indonesian guides use the words people search for: “jasa pembuatan aplikasi custom” on the custom software guide and “jasa pembuatan aplikasi Excel” on the Excel guide.",
    ],
  },
  {
    version: "3.30.9",
    bump: "patch",
    date: "2026-12-26",
    title: "Guides that reach page 2 get clearer titles and links from related guides; one French duplicate removed",
    items: [
      "Two French guides were both aiming at “ERP sur mesure”, so neither ranked well. The ERP guide now answers a different question, “ERP pour PME : faut-il un ERP, et comment le choisir ?”, with a new section on what changes between a very small and a medium business and two new questions. It sends readers looking for a custom ERP to the dedicated guide. The English and Indonesian versions get the same new question.",
      "The French delivery, café and management software guides and the Indonesian custom software guide have titles and descriptions that start with the words people search for, kept short enough not to be cut in results.",
      "The delivery, management software, café, steps and custom software guides each get a link from three or four related guides in English, French and Indonesian. Each link is written into the text, where before most had at most one sidebar link.",
      "The French café guide answers two questions buyers ask word for word: what equipment and software a small bakery-café needs, and which till and stock system suits a bakery that also serves coffee and meals.",
      "The French ERP guide cites the 2026 France Num barometer from the Direction générale des Entreprises: the e-invoicing reform tops small firms' digital priorities (39 %), ahead of buying software (26 %). A source can now be listed in only the languages whose text cites it.",
      "Guide, case study and section addresses without a language now redirect permanently to the English page. Before, Google kept some of them as separate pages because the redirect was temporary.",
    ],
  },
  {
    version: "3.30.8",
    bump: "patch",
    date: "2026-12-14",
    title: "Site-wide check: shorter search titles and descriptions, a moved client link",
    items: [
      "Checked all 105 pages in the sitemap on production: every page answers, points its canonical to itself, links its English, French and Indonesian versions both ways, has one main heading and valid structured data, and no internal link is broken.",
      "Titles longer than 65 characters, on guides, case studies, section pages and the Blueprint Sprint page, drop the “· PRIONATION” ending in search results, so Google shows the page's own words instead of cutting them; social cards keep the full title. The “Replace Excel” guide titles are shorter in all three languages.",
      "Four French and Indonesian descriptions that ran past 170 characters are now under 160.",
      "The Serrurier Express demo link points to the client's new address, trouvetonserrurier.fr, instead of an old address that redirected.",
    ],
  },
  {
    version: "3.30.7",
    bump: "patch",
    date: "2026-12-14",
    title: "Cost guides quote published price ranges, with their sources",
    items: [
      "The custom software cost guide has a new section and table of published figures, each credited and dated: Clutch's verified-client reviews (custom software projects typically $10,000 to $49,999, $25 to $49 an hour on average, with rates by country), Kolonell's ranges in euros excluding VAT (minimum viable product, internal business tool, yearly maintenance at 12 to 20% of the build) and Codeur.com's average freelance developer rate (€37 an hour). The page says plainly that these are other firms' figures, not PRIONATION prices.",
      "The steps guide, the fixed price or hourly guide and the custom software guide give the same figures where buyers ask about cost or rates, in English, French and Indonesian, and each lists the pages it quotes under “Sources”.",
      "The ERP cost guide shows what Odoo's published plans include and leave out (implementation is billed separately). The Indonesian page quotes Odoo's Indonesian price for the Standard plan and what it adds up to for 30 users.",
    ],
  },
  {
    version: "3.30.6",
    bump: "patch",
    date: "2026-12-14",
    title: "French and Indonesian guides answer what buyers compare, and every page loads lighter",
    items: [
      "Studied the pages that rank for “création logiciel sur mesure”, “logiciel sur mesure prix”, “ERP sur mesure”, “custom software perusahaan” and “jasa pembuatan software custom”, and upgraded the matching guides in English, French and Indonesian.",
      "The cost guide gains a table of what makes the price go up or down, a table of questions to ask about each line of a quote, and answers on day rates, fixed price or hourly work, and budget overruns.",
      "The steps guide covers acceptance testing, what creating custom software costs and when a no-code tool is enough. The custom ERP guide names common market ERPs and adds a decision grid and a “custom ERP or Odoo?” answer.",
      "The custom software guide compares custom and off-the-shelf software, lists the disadvantages as well as the advantages, and gives seven questions to ask a software company, with good answers and warning signs.",
      "New in-text links to the cost, fixed-price and no-code comparison guides. New French and Indonesian titles on the steps, cost and custom software guides.",
      "Performance: Google Analytics now loads after the visitor's first scroll, tap or key press instead of during page load. The homepage forms (Turnstile, phone field, validation) load only when their section comes near the screen or the form sheet opens, and the form no longer pulls the whole validation library into the browser.",
      "Performance: articles, section indexes, the glossary, the manifesto and the content header now render on the server only, so a guide no longer sends its full text a second time as JavaScript. On the homepage the logo strip and the FAQ no longer hydrate, the scroll-progress bar is pure CSS, the headline shimmer animates only on wide screens, and the hero's illustration timers run only on desktop.",
    ],
  },
  {
    version: "3.30.5",
    bump: "patch",
    date: "2026-12-14",
    title: "The Replace Excel guide now compares six options, with real tools named",
    items: [
      "The Replace Excel guide now compares six ways to replace a spreadsheet in one table: sharing it online, a converter, a no-code database, a no-code app builder, ready-made software and your own system, each with example tools, what it fits and where it stops.",
      "Two new sections say when ready-made software is the right answer and when not to replace the spreadsheet at all.",
      "Two new answers cover how long it takes and what it costs to replace a spreadsheet with custom software. The only price given is the €300 Blueprint Sprint.",
      "The guide now cites Google's Sheets size limit and Airtable's record limits, alongside Raymond Panko's research, in all three languages.",
    ],
  },
  {
    version: "3.30.4",
    bump: "patch",
    date: "2026-12-14",
    title: "Older pages point owners to their guide, and more guides cite their sources",
    items: [
      "The framework, intelligence and AI-engineering pages, which Bing already shows for long questions, now open with a short note for business owners that links to the guide answering the same question and to the €300 Blueprint Sprint.",
      "Four more guides cite primary sources: Eurostat's 2025 figures on ERP use by company size, Airtable's record limits per plan, Google's size limit for Google Sheets and Eric Ries's original definition of an MVP.",
      "The fixed-price guide answers a new question: why start with a small fixed-price pilot rather than hourly work.",
      "The site's organisation data now names the topics the guides cover and the brand as written without the domain.",
    ],
  },
  {
    version: "3.30.3",
    bump: "patch",
    date: "2026-12-14",
    title: "Visits from AI assistants counted, and guides that cite their sources",
    items: [
      "Visits that arrive from an AI assistant such as ChatGPT, Copilot, Perplexity, Gemini or Claude are now counted as anonymous daily totals on every page, by assistant, language and section, and shown in the internal funnel report. Nothing is stored on the visitor's device.",
      "A lead that first arrived from an AI assistant is now recorded with the channel \"ai\" instead of \"referral\" or \"campaign\".",
      "Four guides now cite primary sources for their figures and quotes: Microsoft's Excel limits, Raymond Panko's research on spreadsheet errors and the European Commission's definition of a small and medium-sized business. Each has a Sources list, also named in the article data.",
      "llms.txt now lists all 16 guides, not 9, and a test keeps it complete. robots.txt keeps the internal pages closed to every crawler, AI crawlers included.",
      "The privacy policy describes the new AI-visit count.",
    ],
  },
  {
    version: "3.30.2",
    bump: "patch",
    date: "2026-12-14",
    title: "Meta Pixel switched off, and articles signed by their author",
    items: [
      "The Meta Pixel and the server-side Meta events are switched off while no Facebook or Instagram ads run. One setting turns them back on before the next campaign. The site no longer sets any third-party cookies.",
      "The cookie banner and the privacy policy now describe only what is in use: Google Analytics, and the Meta Pixel only when ads run.",
      "Guides, case studies and tools show their author, Darwin Prayoga, founder, with a short note about him and a link to his LinkedIn, and the article data names him as the author.",
    ],
  },
  {
    version: "3.30.1",
    bump: "patch",
    date: "2026-12-14",
    title: "Hubs in your language, clearer case-study titles, and accessibility fixes",
    items: [
      "The Guides, Showcases, Free tools and Field notes pages now have their own title, heading, introduction and card text in French and Indonesian. Before, all three languages showed the same English page.",
      "The Guides page groups guides by the question you are asking: leaving Excel or Airtable, build or buy, what it costs, running the project, and by industry.",
      "Case studies, free tools and field notes have new titles and descriptions that say what you will find, in all three languages, using only facts already published on those pages.",
      "Articles show when they were last updated, and the breadcrumb (Home / Guides / article), the summary and contents labels and the share buttons are in your language instead of English.",
      "Accessibility: small grey and blue labels are brighter so they meet WCAG AA contrast on every dark surface, articles and the homepage each have exactly one main region, tool headings follow the right order, and the cookie banner link now says \"Privacy policy\". These colour fixes apply at every screen width.",
      "Speed: the stylesheet is now part of the page instead of a separate request, logos and images are cached for 30 days, and the ads pixel loads once the page is idle.",
      "Shorter homepage and Blueprint Sprint descriptions in French and Indonesian, and one brand ending (\"· PRIONATION\") on every public page title.",
    ],
  },
  {
    version: "3.30.0",
    bump: "minor",
    date: "2026-12-14",
    title: "Six new guides, and clearer titles on every guide",
    items: [
      "Six new guides in English, French and Indonesian: custom ERP for a small business, replacing Excel with a web app, what an ERP costs, custom business management software, custom software for delivery and transport, and software for cafés, bakeries and restaurants.",
      "The new guides use comparison tables, real examples from Epidom and from the Expedion × Expeditop work, and answer the questions people search for, with no prices other than the €300 Blueprint Sprint.",
      "Every guide has a new title and description that says what the reader gets, in all three languages. The French MVP guide now leads with \"MVP en informatique\" and the fixed-price guide with \"régie\".",
      "Guides link to each other in the text where a phrase such as \"ERP sur mesure\" or \"custom ERP\" appears, and the French ERP guide hands three of its questions to the new custom-ERP and ERP-cost guides so no two pages give the same answer.",
    ],
  },
  {
    version: "3.29.0",
    bump: "minor",
    date: "2026-12-14",
    title: "Guides: a spreadsheet checker, comparison tables and a new guide on the steps of a project",
    items: [
      "New guide, in English, French and Indonesian: the six steps of a custom software project seen from the owner's side, with what you do, what you receive and what to check at each step.",
      "New tool on the Excel-to-web-app guide: eight yes/no questions that say whether a spreadsheet should stay a spreadsheet, move to a converter or no-code tool, or become a system. Nothing is sent or saved.",
      "Guides can now show comparison tables, which scroll inside their own box on a phone.",
      "Guides now have a second call-to-action after the second section, and the French cost guide is retitled around \"prix d'un logiciel sur mesure\".",
      "Two more guides are written in all three languages and held as drafts (custom ERP for a small business, and replacing Excel with a web app); they go live one at a time.",
    ],
  },
  {
    version: "3.28.2",
    bump: "patch",
    date: "2026-12-14",
    title: "Search: one hreflang signal, a stronger Excel guide, guide clicks tracked",
    items: [
      "Fixed a conflict in the language signals Google reads: the server's Link header declared a second x-default (without a language) next to the one in the page. Only the in-page set remains, pointing to /en.",
      "The Excel-to-web-app guide (en, fr, id) has a new title and description, a section on the signs a spreadsheet has outgrown Excel, a section on whether you can simply put a spreadsheet online, and three new questions: how to convert an Excel file, spreadsheet versus web app, and making a spreadsheet available online. It is now the guide shown on the homepage and is linked from five other guides.",
      "French ERP guide: new sections on what \"ERP sur mesure\" means and how to choose an ERP for a small business, and three new questions (what an ERP sur mesure is, what an ERP costs, how to complete an existing ERP). The French cost guide answers two more price questions.",
      "Indonesian guides: new questions on the price of custom software services and on custom software versus ready-made apps.",
      "The call-to-action at the end of every guide now sends a guide_cta_click event (section, page, language) so guide visits that lead to the contact form can be counted.",
    ],
  },
  {
    version: "3.28.1",
    bump: "patch",
    date: "2026-12-08",
    title: "Internal dashboards remember where you were",
    items: [
      "Outreach and Finance pages reopen as you left them, also after a reload or a closed tab: the same scroll position, and on Leads the same search, sort and filters.",
      "The Leads tab, the \"← Leads\" link on a lead and the list shown after a bulk action all come back to the filtered list at the row you were on. Changing a filter starts the new list at the top.",
      "Active and Archived keep the search, sort and filters when you switch between them.",
      "The activity filters on the Claude page are remembered too. In Finance, the chosen currency and the ledger's search, type and sort are kept.",
      "Kept in the browser you use, per page. No change to sizes or layout, on phones or desktop.",
    ],
  },
  {
    version: "3.28.0",
    bump: "minor",
    date: "2026-12-08",
    title: "Outreach: send from your own Gmail",
    items: [
      "A new Sending page in the outreach dashboard connects each person's own Gmail with Google's sign-in (permission to send, and to read so replies are spotted). The connection is kept encrypted.",
      "Emails can go out from a \"Send mail as\" address Gmail has verified, so a personal Gmail sends as an address on our own domains, which only forward mail. Each client gets its own From address, guessed from the domain and changeable on the page.",
      "On the Leads list, Send with Gmail approves the ticked leads' ready drafts into a queue. A job running every minute sends them, one a minute per mailbox, and logs each send like any other. Leads without a ready draft, already queued, or who replied are left out, with the reason.",
      "Before each email goes, the lead is checked again: one who replied, was marked do not contact, was archived or got a message another way since it was approved is skipped. A draft signed by one person is never sent from the other's mailbox. Sending can be paused and resumed.",
      "Every ten minutes the job reads the mailbox for answers from leads only: an answer is logged and stops the follow-ups, a plain \"no\" or stop request marks the lead do not contact, and a bounce stops the follow-ups with a note.",
      "The lead page's composer has a Send now from Gmail button once your Gmail is connected.",
      "Off until the Google sign-in app and the job secret are added to the site's settings.",
    ],
  },
  {
    version: "3.27.1",
    bump: "patch",
    date: "2026-12-07",
    title: "ACTE removed from the showcases",
    items: [
      "The ACTE project was cancelled, so its case study is gone in English, French and Indonesian, with its screenshots, its wordmark in the Shipped logo row, its cards on the homepage and on /start, its footer link and its line in llms.txt.",
      "Old links to /showcases/acte now redirect permanently to the showcases index.",
      "The fixed price vs hourly guide no longer links to it, and on wide screens the homepage's More builds row shows its three remaining projects side by side.",
    ],
  },
  {
    version: "3.27.0",
    bump: "minor",
    date: "2026-12-07",
    title: "Outreach: drafts written ahead of time, marked Ready",
    items: [
      "A lead can carry a draft written ahead of time for its next message, exact and ready to send, kept in two new Notion columns (Draft, Draft template).",
      "The lead page's composer opens with that draft instead of the filled-in saved message, and a small Ready label shows on the lead and in the Leads list, with a Draft filter to list only the ready ones.",
      "A draft is offered only while its message is still the lead's next one: once it is sent the sequence moves on and the label goes away by itself. Leads marked do not contact never show one.",
      "Claude's draft tool returns the ready draft too, and says so.",
      "When a lead is a business rather than a person, [name] is no longer filled with the first word of the business name; it stays in brackets for the sender to fill. French emails fill [prénom] and [café], and their \"Objet :\" line now becomes the subject when the message opens in the mail app.",
    ],
  },
  {
    version: "3.26.2",
    bump: "patch",
    date: "2026-12-07",
    title: "Outreach: the first suggested message fits the lead's channel",
    items: [
      "Saved messages now carry a funnel stage (warm-up, open, pitch, proof, nudge, break-up, after reply, close, onboard), read from a new Stage column in the Templates database and returned by Claude's list_templates tool.",
      "Until a lead replies, the suggested next message never comes from the after-reply, close or onboarding messages, and the first one must be a warm-up, an opener or a pitch. Partner and investor leads reached by email now start on their first email instead of the after-reply message.",
      "When an audience has no opening message on the lead's channel, nothing is pre-selected and Claude's draft tool asks which message to use, instead of proposing a follow-up or a reply to send cold. Every message can still be picked by hand.",
      "Follow-up dates before a reply are planned only from cold-sequence messages.",
    ],
  },
  {
    version: "3.26.1",
    bump: "patch",
    date: "2026-12-04",
    title: "The last phone details: readable chart labels, a visible Careers status and larger contact links",
    items: [
      "The \"SOON\" status on the careers role table was nearly invisible on the dark theme (about 1.2 to 1 against the background); it is now white, over 5 to 1. This is a legibility fix and applies at every width.",
      "The Finance chart labels are 12 px, up from 9 to 11 px. This is a legibility fix and applies at every width. On a phone the six pipeline stage names are set at an angle so they no longer touch.",
      "On a phone, the call link under the buttons on /start and the email, phone and hosting links on the legal notice are 32 px tall to tap, with no change to the lines around them.",
      "When a breadcrumb wraps onto a second line on a phone, the lines are now 32 px apart so one link's tap area no longer covers the link above it.",
      "Left on purpose: the large headlines of the home page, /start, the AI product engineering page and the Blueprint Sprint page, and the section display headings on the home page, keep their landing-page scale. The pixel-font brand labels stay 12 px sans on a phone, and the logo's \".io\" tag stays as drawn.",
      "Checked in the browser at 360, 390 and 430 px and found already in order after 3.26.0: tap targets on the home page's questions, the footer, the guides' tables of contents and the /start links; 20 px page titles on the content, legal, changelog and Discord pages; Finance cards at 12 and 14 px; the careers table sizes. Sizes and spacing from 640 px up are unchanged.",
    ],
  },
  {
    version: "3.26.0",
    bump: "minor",
    date: "2026-12-04",
    title: "A compact phone hero, 16 px form fields and labels you can read on a phone",
    items: [
      "Every form field is 16 px on a phone, so iPhones no longer zoom in when you tap one: the home page hero, the diagnostic, booking and careers forms, the phone number field and its country search, the guides' search, the pod-versus-hire calculator and the Finance ledger filters.",
      "The home page hero is shorter on a phone: labels and hints are 12 px, the buttons and the form card are tighter, the two buttons share a line where they fit, and the preview panel is smaller. The top badge and the two proof figures wrap their labels instead of being shrunk to fit the screen.",
      "On a phone, the labels, tags and dates set in the pixel font are 12 px in the body font, so they can be read in the hand. From 640 px up they keep the pixel font.",
      "The privacy policy, the legal notice, the changelog and the Discord page follow the phone sizes: they start near the top of the screen instead of under 96 px of empty space, and their body text is 14 px. The Discord heading wraps instead of running off a narrow screen, its cards have 12 px padding and 16 px titles, and the AI talent table shows every role in full.",
      "Breadcrumb links, the two links under the hero's figures and the case-study links are larger tap targets on a phone, and the case-study links are 12 px.",
      "On a phone, every link and button you tap is at least 32 px tall: the home page's questions and section links, the footer's links and cookie settings, the guides' tables of contents and glossary index, the back links on the privacy policy, the legal notice and the changelog, the links on /start, and the Finance and Outreach links.",
      "Page titles are 20 px on a phone on every guide, framework, showcase and intelligence page, the section indexes, the manifesto, the glossary, the privacy policy, the legal notice, the changelog and the Outreach lead pages, with section headings of 16 px or less under them. The home page, /start, the AI product engineering page and the Blueprint Sprint page keep their large headline.",
      "In the careers form on a phone, the role table reads at 14 px with the old role name at 12 px. In Outreach, the figures on the Today page and the section headings follow the phone sizes.",
      "A phone bar that holds keyboard focus now stays on screen instead of sliding away under it, and the hero's text fields now show keyboard focus.",
      "In the guides, the FAQ heading and the spacing around it are phone-sized.",
      "In Outreach on a phone, page titles are 20 px, cards and table rows are tighter, and the \"More\" menu holds the page still, so the tab bar no longer slides away behind it. Turning the phone to landscape closes the menu instead of leaving the page unable to scroll. The tab bar and the desktop tabs have their background again, so rows no longer show through them.",
      "Finance on a phone: cards have 12 px padding, page titles are 20 px and the figures in the tiles 16 px. In the ledger, budget, overdue and profit-split cards and in the detail window, names and amounts are 14 px and the line under them 12 px.",
      "On /start, the WhatsApp bar's slide in and out follows the reduced-motion setting.",
      "Sizes and spacing from 640 px up are unchanged, and on a desktop no bar moves.",
    ],
  },
  {
    version: "3.25.0",
    bump: "minor",
    date: "2026-12-03",
    title: "Three more guides on what owners search for: Excel to web app, MVP, ERP",
    items: [
      "New guide, in English, French and Indonesian: turning an Excel spreadsheet into a web app. Three ways to do it, where the line is between a spreadsheet and a database, and what to move first.",
      "New guide, in all three languages: what an MVP is, how it differs from a prototype and a proof of concept, and what belongs in the first version of a business system.",
      "New guide, in all three languages: do you need an ERP, and how a custom system can sit beside the tools you keep. It cites Eurostat's 2025 figure for ERP use in small EU enterprises.",
      "The three guides are listed in llms.txt and the sitemap, and the custom, no-code and off-the-shelf guide now links to two of them.",
    ],
  },
  {
    version: "3.24.0",
    bump: "minor",
    date: "2026-12-03",
    title: "Two new guides, and titles that match how owners search",
    items: [
      "New guide, in English, French and Indonesian: moving off Airtable. The signs you have outgrown it, the options besides building your own system, and how to move one job at a time. It draws on the Expeditop case.",
      "New guide, in all three languages: custom software for a business of 20 to 200 people, written for the searches \"logiciel sur mesure PME\" and \"jasa pembuatan software custom\" as well as the English ones.",
      "The cost guide and the scoping guide now use the words people type (custom software cost, software project brief, cahier des charges logiciel, biaya pembuatan aplikasi custom). The Blueprint Sprint page now names it a discovery sprint in English.",
      "Both new guides are listed in llms.txt and the sitemap.",
    ],
  },
  {
    version: "3.23.1",
    bump: "patch",
    date: "2026-12-03",
    title: "Alt text on the last images without one",
    items: [
      "Tool logos in the home page marquee, the Lab app icon, the country flags in the phone field and the repeated first frame of each showcase slideshow now carry alt text. Bing Webmaster Tools had flagged them as images with a missing alt attribute.",
      "These images stay hidden from screen readers, because the name is already written next to each one.",
    ],
  },
  {
    version: "3.23.0",
    bump: "minor",
    date: "2026-12-03",
    title: "Phone proportions follow the apps people use daily, and the bars give way on scroll",
    items: [
      "On a phone, the top bar and the bottom tab bar now slide out of the way when you scroll down and come back on the smallest scroll up, as in a feed app. They always show at the top of the page, on short pages, and while the menu is open. Desktop is unchanged.",
      "Section headings, section spacing, cards, FAQ rows and article text are tighter below 640 px, so a phone screen shows more content. From 640 px up, nothing changed.",
    ],
  },
  {
    version: "3.22.9",
    bump: "patch",
    date: "2026-12-03",
    title: "Internal sign-in lasts 30 days from the last visit",
    items: [
      "The internal session (Finance and Outreach) now lasts 30 days instead of 3. It is still renewed each time an internal page is opened, so it ends after 30 days without a visit.",
    ],
  },
  {
    version: "3.22.8",
    bump: "patch",
    date: "2026-12-03",
    title: "Internal sign-in lasts 3 days from the last visit",
    items: [
      "The internal session (Finance and Outreach) used to end 8 hours after sign-in, whatever you were doing. It now lasts 3 days and is renewed each time an internal page is opened, so it ends after 3 days without a visit.",
    ],
  },
  {
    version: "3.22.7",
    bump: "patch",
    date: "2026-12-02",
    title: "Outreach: the scraping check accepts sites hosted on WordPress.com",
    items: [
      "The check that reads a lead's source page refused every site served from a 192.0.x.x address as \"not a public website\". Only two small reserved blocks in that range are private; the rest is public and includes WordPress.com hosting. Those sites are now read like any other.",
    ],
  },
  {
    version: "3.22.6",
    bump: "patch",
    date: "2026-12-02",
    title: "Outreach: add the filters you need, and filter by market",
    items: [
      "The Leads bar now shows only the search box and the sort menu. A \"+ Filter\" button adds a filter (Client, Audience, Market, Outcome or Source) when you want it, and its ✕ removes it again. A filter that is in use stays visible.",
      "New Market filter. The list holds the usual markets plus any other market that a lead carries.",
      "Changing a sort or a filter applies straight away; the search box applies with Enter or Apply.",
    ],
  },
  {
    version: "3.22.5",
    bump: "patch",
    date: "2026-12-02",
    title: "Outreach: search the Leads table by any keyword",
    items: [
      "The search box on the Leads page now looks in every field of a lead, not only name, company and email: market, client, audience, role, phone, other contact, personal detail, notes, source, outcome, channel, step, owner and dates.",
      "Type several words and each one must be found (for example \"australia logistics\"). Phone numbers match however they are typed, with or without spaces.",
    ],
  },
  {
    version: "3.22.4",
    bump: "patch",
    date: "2026-12-02",
    title: "Internal pages: times in your own time zone, shown as \"5 mins ago\"",
    items: [
      "Every timestamp in Outreach and Finance (Leads \"Added\", the Claude activity log, Claude connections, the Finance header and the terms acknowledgment) is now shown in the time zone and date format of the device you are using, instead of UTC.",
      "Recent times read \"Just now\", \"5 mins ago\", \"3 hours ago\", \"Yesterday\", \"2 weeks ago\", then a plain date after about a month, and keep updating while the page is open.",
      "Hover a time, or tap it on a phone, to see the exact date, time to the second and time zone.",
    ],
  },
  {
    version: "3.22.3",
    bump: "patch",
    date: "2026-12-02",
    title: "Outreach: no limit on how many checked leads Claude can submit",
    items: [
      "The caps of 10 leads per submission and 30 accepted leads a day are gone. Every lead still goes through the same checks against its source page.",
      "Source pages are now read several at a time, so a large submission finishes in time. If one call is so large it runs out of time, the leads it did not reach are listed as not processed (and are not logged as refused) so Claude can send them again.",
    ],
  },
  {
    version: "3.22.2",
    bump: "patch",
    date: "2026-12-02",
    title: "Outreach: choose how the Leads table is sorted",
    items: [
      "A new sort menu next to the filters: Newest first (the default), Oldest first, Name A–Z, Company A–Z, Next follow-up (leads with no date last) or Outcome.",
      "It works together with the search and filters, in the Active and Archived lists, and on a phone.",
    ],
  },
  {
    version: "3.22.1",
    bump: "patch",
    date: "2026-12-02",
    title: "Outreach: Leads table shows the date added and lists the newest first",
    items: [
      "The Leads table has a new \"Added\" column with the day each lead was created, taken from the record itself.",
      "The table is now sorted newest first by default, so leads Claude just found are at the top.",
    ],
  },
  {
    version: "3.22.0",
    bump: "minor",
    date: "2026-12-02",
    title: "Outreach: archive, restore and delete leads from the table",
    items: [
      "Every lead in the Leads table now has a checkbox, with a \"Select all\" above the table. Ticking leads opens a bar to archive them or delete them.",
      "Archived leads disappear from Today, Metrics, Claude and the scraping gate's counts, but are kept: an Archived tab on the Leads page lists them and lets you restore them. A business that was archived cannot be added again as a new scraped lead.",
      "Delete moves the leads to the Notion trash, where they stay restorable for 30 days, and asks first. Scheduled emails for these leads are cancelled when they are archived or deleted.",
      "The same Archive, Restore and Delete buttons are on each lead's own page.",
      "The imported leads that could not be validated against any source were archived.",
    ],
  },
  {
    version: "3.21.0",
    bump: "minor",
    date: "2026-12-02",
    title: "Outreach on a phone: bottom navigation, cards instead of tables, one-tap contact",
    items: [
      "On a phone the Outreach sections now sit in a bar at the bottom of the screen, within thumb reach, with the rest under \"More\". On a desktop the tabs stay under the header and now stay in view while you scroll.",
      "Tables (follow-ups, leads, searches, metrics, connections, Claude activity) become one card per row on a phone, so nothing scrolls sideways any more.",
      "A lead's page now starts with one-tap Call, WhatsApp, Email and Profile buttons for the contact details that lead really has.",
      "Fields use 16px text and 44px-high controls on a phone (iPhones stop zooming in when a field is selected), and phone, email and link fields open the right keyboard.",
      "Buttons that save, record or send show that they are working and cannot be pressed twice. Keyboard focus is now visible.",
      "The activity filters no longer overflow, and the thin dividers between table rows are no longer bright white.",
    ],
  },
  {
    version: "3.20.2",
    bump: "patch",
    date: "2026-12-02",
    title: "Internal pages get their own tab icon",
    items: [
      "The Finance and Outreach pages had no tab icon. They now show the PRIONATION mark with a padlock, so an internal tab is easy to tell apart from the public site.",
    ],
  },
  {
    version: "3.20.1",
    bump: "patch",
    date: "2026-12-02",
    title: "Outreach: the scraping gate reads curly quotes and symbols correctly",
    items: [
      "The scraping gate wrongly refused a lead whose source page wrote an apostrophe as an HTML code (for example \"you&#8217;re\"), so a word-for-word quote did not match. It now decodes these codes before comparing.",
    ],
  },
  {
    version: "3.20.0",
    bump: "minor",
    date: "2026-12-02",
    title: "Outreach: a checked way to add scraped leads, and a log of what Claude changes",
    items: [
      "Leads that Claude finds on the web now go through a gate before they reach the Leads list. Claude must cite the page each lead came from and quote it word for word; the server reads that page itself and adds the lead only if the page really contains the quote, names the business, and shows the email, phone and link given. Duplicates, do-not-contact leads, unreadable sources and social-network or Google pages are refused, with the reason.",
      "The gate also caps a batch at 10 leads and 30 accepted leads a day.",
      "The Claude page now has a log of every change a connected Claude makes (leads added or updated, messages and replies recorded, post drafts), including the leads the gate refused, with the source page and a link to the lead.",
      "Every lead now shows how it got in (dashboard, import, website form, or Claude), and the Leads list can be filtered by that, so leads found by Claude are easy to find and review.",
    ],
  },
  {
    version: "3.19.0",
    bump: "minor",
    date: "2026-12-02",
    title: "Outreach workspace: leads, messages, posts and a Claude connection",
    items: [
      "The internal Outreach area is now a working tool: a Today page with the follow-ups that are due, a list of leads with their full message history, the saved messages and searches from our outreach workbook, a queue of post drafts, and metrics counted from the leads. The data lives in our Notion workspace.",
      "Messages are written from saved templates filled with the lead's details, then sent by a person: copied into LinkedIn or WhatsApp, or opened in their own mail app. Sending from the site's own address is offered only for someone who wrote to us first or agreed to it. A lead marked do not contact cannot be messaged.",
      "A Blueprint Sprint request from the website now also appears as a lead in this workspace.",
      "Team members can connect their own Claude account to the workspace, each with their own sign-in and approval. Claude can read the leads, prepare messages, record what was sent and write post drafts. It cannot send or publish anything, and a connection can be removed at any time.",
      "The privacy policy has a new section for people we contacted first: what we keep, why, and how to make it stop.",
    ],
  },
  {
    version: "3.18.0",
    bump: "minor",
    date: "2026-12-02",
    title: "Internal outreach workspace, first step",
    items: [
      "A second internal area, Outreach, now sits next to Finance behind the same emailed-code login. It is not public and not indexed.",
      "Every internal page has a button to switch between Finance and Outreach without signing in again.",
    ],
  },
  {
    version: "3.17.0",
    bump: "minor",
    date: "2026-12-02",
    title: "RSS feed, follow-up emails and measurement groundwork",
    items: [
      "New RSS feed of the guides, case studies and articles in each language (/en/feed.xml, /fr/feed.xml, /id/feed.xml), so feed readers and syndication tools pick up new pages.",
      "A Blueprint Sprint request can now be followed by up to three short emails over nine days: how to prepare for the first call, how the sprint works, and a last note. Each has a link that stops the rest at once. The series stays off until we switch it on, and the form says so when it is on.",
      "Groundwork for two optional tools, both inactive until configured and both under the cookie banner's rules: Microsoft Clarity (how pages are used) and a server-side copy of the lead event for Meta ads, with the email and phone number hashed.",
      "Search engines that use IndexNow are now told only about the pages that changed, not the whole site on every release, and three more AI search crawlers are named in robots.txt.",
      "The privacy policy describes the follow-up emails and the two optional tools.",
    ],
  },
  {
    version: "3.16.0",
    bump: "minor",
    date: "2026-12-02",
    title: "Phone number field with a country picker",
    items: [
      "The WhatsApp number in the Blueprint Sprint form and in the Meet Us booking form now has a country picker with the flag and calling code. It starts on the country your device suggests and you can search the list by name or code, in English, French or Indonesian.",
      "Pasting a number that already carries its code, such as +62 812… or 0033 6…, selects the right country and keeps only the rest of the number.",
      "The picker works with the keyboard and with screen readers, and the number is checked for a plausible length before the form is sent.",
    ],
  },
  {
    version: "3.15.0",
    bump: "minor",
    date: "2026-12-02",
    title: "New guide: custom system, no-code tool or off-the-shelf app",
    items: [
      "New guide in English, French and Indonesian for owners deciding between staying on a spreadsheet or a no-code tool, buying a ready-made app, and having their own system built. It says when each one fits, including when not to hire us.",
      "The French guides now use the words French buyers and agency directories use for this work, 'logiciel métier sur mesure', in their titles and first answers.",
      "The four section index pages (showcases, frameworks, guides, intelligence) are now listed in the sitemap.",
    ],
  },
  {
    version: "3.14.1",
    bump: "patch",
    date: "2026-12-02",
    title: "Guides rewritten for owners replacing spreadsheets; methodology section retired",
    items: [
      "The three guides were written for buyers of AI consulting, while the homepage speaks to owners of 20 to 200 person businesses that run on spreadsheets. They are rewritten for that owner, in plain words, in English, French and Indonesian: what a custom operations system costs, how to scope a system that replaces your spreadsheets, and fixed price vs hourly for custom software.",
      "The guides have new addresses that match their subject, and each old address redirects permanently to the guide that answers the same question.",
      "The methodology section (four engineering-principle pages and its index) is retired. Its addresses redirect permanently to the Blueprint Sprint page, and it is removed from the footer, the category lists, the sitemap, the in-article links and llms.txt.",
      "Guides no longer link to the AI engineering glossary, and the case studies for Epidom, Expeditop and ACTE each link to one of the new guides.",
    ],
  },
  {
    version: "3.14.0",
    bump: "minor",
    date: "2026-12-02",
    title: "Lab: our own app, Clipbored, with a live try-it stage",
    items: [
      "New Lab section on the homepage, after the FAQ: a dock of our own apps, kept apart from client work. It opens with Clipbored, our free clipboard and to-do app.",
      "On tablets and computers, one button swaps the screenshots for the real app running inside the page. Nothing from the app loads until the visitor asks for it, and phones get a link to the app instead.",
      "New showcase page for Clipbored in English, French and Indonesian, written from its repository: what it does, how its data, sync and reminders work, and how it is tested. The page carries the same live stage and a WebApplication entry in its structured data.",
      "The section ends on a line that leads back to the Blueprint Sprint form, and Clipbored is listed in the footer, the showcase index and llms.txt.",
    ],
  },
  {
    version: "3.13.3",
    bump: "patch",
    date: "2026-12-01",
    title: "Logo rows scroll in opposite directions, with sharp logos on phones",
    items: [
      "The Shipped and Works with rows are now two infinite marquees that move in opposite directions, pause on hover, and can be scrolled by hand when reduced motion is on.",
      "Logos were blurry on phones because they were whitened with filters, which phones render at low resolution. Every logo is now a flat white vector with no filter, in public/logos/mono.",
      "Sizes are consistent: client logos are scaled by their shape so wide and compact marks carry the same visual weight, and every tool is the same 22px icon with its name beside it.",
      "Expeditop and Expedion appear as one connected lockup, and the ACTE wordmark was re-captured at higher resolution.",
    ],
  },
  {
    version: "3.13.2",
    bump: "patch",
    date: "2026-12-01",
    title: "Real logos in the Shipped and Works with rows",
    items: [
      "ACTE now shows its own wordmark in the Shipped row, captured from acte-web.vercel.app, instead of plain text.",
      "The Works with row shows logos instead of names, and grew from 7 tools to 15 that an operations team already uses: Excel, Google Sheets, Google Drive, Notion, Airtable, Slack, WhatsApp, Stripe, PayPal, QuickBooks, Xero, Shopify, HubSpot, Zapier and Claude. The marks are single-colour white versions of SVGs from worldvectorlogo.com; icons without a wordmark keep the tool name next to them.",
    ],
  },
  {
    version: "3.13.1",
    bump: "patch",
    date: "2026-12-01",
    title: "Header button no longer wraps on phones in French",
    items: [
      "On inner pages (the Blueprint Sprint page, case studies and articles) the header button \"Démarrer pour 300 €\" wrapped onto two lines on a 390px-wide phone and pushed against the logo. It now stays on one line, with slightly smaller text and padding on small screens.",
    ],
  },
  {
    version: "3.13.0",
    bump: "minor",
    date: "2026-12-01",
    title: "Blueprint Sprint page, a four-field form and a homepage built as one story",
    items: [
      "New page /blueprint-sprint in English, French and Indonesian: who it is for, the two weeks, the €300 price and how it is paid, what you keep, what happens next, and the form. It is in the sitemap, the footer and llms.txt, and carries its own Service structured data with the €300 price.",
      "The ten-field, two-step Diagnostic form is replaced by one form with four things to fill in: name, email or WhatsApp (either one is enough), company and team size, and what slows you down (one sentence is enough). The same form is on the homepage and on /blueprint-sprint. It still writes to the existing Notion intake and sales-pipeline columns; WhatsApp is stored with the lead's name and the team size at the start of the answer. The old revenue and budget disqualification rules are removed, so every enquiry is synced, and the confirmation email is sent only when an email was given.",
      "The homepage now follows one order: hero, a Shipped row and a Works with row (clients and tools are no longer mixed in one marquee), the cost of the problem, what owners try first, a better way, proof, prices, the team, the form, then the FAQ and the knowledge base. The hiring-cost comparison table and the four engineering principles left the homepage; the Methodology pages are unchanged.",
      "Proof leads with Epidom and Expeditop, each with a quote and one fact, followed by the four other builds, three figures (20+ systems shipped in 2026, 62% of Blueprint Sprints become an MVP, 3 markets) and a Start for €300 button.",
      "The Epidom and Expeditop case studies open with the problem, what we built and the result, and show the quote. The Expeditop case study moved from /showcases/expeditoo to /showcases/expeditop; the old address and the short /work/epidom and /work/expeditop links redirect permanently.",
      "The hero preview asks for industry, team size and one of four pains. The team section names Darwin as the lead on every project and Evan as the contact in Paris.",
      "The /start page and the knowledge base (articles, glossary, pillar page and calculators) now describe the Blueprint Sprint, MVP Launch and Development Partner instead of the Diagnostic, Build and Retainer, without the old prices.",
    ],
  },
  {
    version: "3.12.3",
    bump: "patch",
    date: "2026-12-01",
    title: "One offer everywhere: the Blueprint Sprint replaces the Diagnostic",
    items: [
      "The site and the LinkedIn profile described two different companies. The homepage now names the same offer as the profile: Blueprint Sprint (2 weeks, €300, counted toward the build), MVP Launch (1 month, fixed price given after the demo) and Development Partner (3 to 6 months, monthly). The Diagnostic, Build and Retainer cards, their \"On quote\" labels and the hidden Express Site card are gone.",
      "New hero in English, French and Indonesian: \"Your business is growing. Your spreadsheet is not.\", written for owners in France, Australia and Southeast Asia, with a \"Start for €300\" button and a \"See our work\" button above the preview. The rotating headline word was removed. The preview's company-stage picker now asks for team size.",
      "The header button, the footer, the page title and description, the summary box and the FAQ all carry the new offer. The FAQ answers six owner questions: the price, who owns the code, offshore risk, speed, tools and languages.",
      "Removed stale items: the \"AI Consultation launching August 2026\" line and its waitlist pop-up after the hero preview, and the \"AI Consultation soon\" and \"Transparency soon\" footer entries.",
      "Structured data and llms.txt now describe the three new offers. Only the Blueprint Sprint carries a price (€300); the two quoted offers carry none.",
      "The shared call to action under every knowledge-base article, the glossary and the pillar page now reads \"Start for €300\".",
    ],
  },
  {
    version: "3.12.2",
    bump: "patch",
    date: "2026-11-25",
    title: "Booking notifications are no longer dropped after the response",
    items: [
      "Production logs showed the Discord alert for two real bookings failing with \"other side closed\". The booking route sent the team email, the visitor's confirmation and the Discord post without waiting for them, and Vercel can freeze the function as soon as the response is sent, cutting those requests off. They now run inside Next's after(), which keeps the function alive until they finish, and a failure reported by the email provider is now logged instead of being silently ignored.",
    ],
  },
  {
    version: "3.12.1",
    bump: "patch",
    date: "2026-11-25",
    title: "Meet Us booking no longer depends on a Cal.com API key",
    items: [
      "Right after 3.12.0 shipped, Cal.com started rejecting the API key the site was sending (HTTP 401), which made every booking attempt fail with a generic error while the calendar still showed slots. Slots and booking creation are public Cal.com endpoints (the same calls the cal.com booking page makes), and Cal.com validates an Authorization header whenever one is present, so the site now sends none for those calls. A revoked or rotated key can no longer break visitor bookings.",
      "CAL_API_KEY is now only needed for account management, such as registering the webhook, and CAL_EVENT_TYPE_ID is the one variable the booking flow requires.",
    ],
  },
  {
    version: "3.12.0",
    bump: "minor",
    date: "2026-11-25",
    title: "Meet Us now books real meetings through Cal.com",
    items: [
      "The Meet Us calendar showed the same five hardcoded times every weekday and never checked anyone's availability. It now lists the real free slots of our Cal.com calendar, in the visitor's own time zone, and booking one creates the meeting there: Cal.com adds it to our calendar, creates the Cal Video link and emails the visitor the invitation.",
      "The confirmation screen and email now say what actually happened (confirmed, with the video link and a reschedule / cancel link) instead of promising an invitation that was never sent. A time that was taken in the meantime sends the visitor back to the calendar with fresh availability.",
      "A new webhook route (/api/webhooks/cal, signature-verified) keeps the PN_Bookings row in step when a meeting is cancelled, rescheduled or finished, and logs bookings made straight on the public Cal.com link in Notion and Discord. Notion shows the exact start time, and new Status values (Cancelled, Rescheduled, Completed) appear as meetings change.",
      "Booking attempts are capped per IP per day even while the production security flag is off, since each one now lands on the real calendar. The Cal.com API key stays server-side (new env vars CAL_API_KEY, CAL_EVENT_TYPE_ID and CAL_WEBHOOK_SECRET), and the privacy policy now lists Cal.com as a processor in all three languages.",
    ],
  },
  {
    version: "3.11.2",
    bump: "patch",
    date: "2026-11-25",
    title: "Epidom and Expedion × Expeditop case studies brought up to date",
    items: [
      "The Epidom case study is rewritten in English, French and Indonesian. It described Epidom as a client, a European F&B operator; Epidom is our own product, as the homepage and /start already said. The page now covers what Epidom is (online ordering, a web POS, stock, staff and finance for cafés), its Claude connector (an MCP server with read access by default, previews and a 30-day undo for menu changes), the fiscal journal for French anti-fraud VAT rules, the four languages and what was deliberately not built. An unsourced \"8 weeks\" claim and the logistics keywords copied from another case study are gone.",
      "Expeditoo was renamed Expeditop by the client on 20 November 2026 and now lives at www.expeditop.fr. The case study, homepage tile, /start card, footer, logo and image descriptions use the new name, at the same URL (/showcases/expeditoo).",
      "The Expedion × Expeditop page no longer says that every job on the board is an Expedion shipment: Expeditop is now also an open transport marketplace where anyone can post a request. It adds the request assistant (one sentence, typed or dictated, fills in the form; it never posts on its own), the two kinds of driver, pickups and deliveries in any country (customs not handled), and the current figures (version 2.98.0, 3,541 unit tests in the latest full recorded run). It also says the rebuilt Expedion app has not yet replaced the client's current one.",
      "New screenshots, captured from the live sites on 25 November 2026: Epidom's homepage, ordering page, POS, Store Dashboard and Claude connector page (its read-only demo café, sample data), and the Expeditop homepage and app screens (the client's demo account, fictional names). Expedion's banner that still names Expeditoo, its star rating line and Epidom's \"24h support\" line are left out of the frames.",
      "Fixed the homepage's Epidom \"Live demo\" link, which led to a paused deployment (HTTP 503); it now opens the demo café on epidom.fr. The Expedion × Expeditop demo link now opens www.expeditop.fr.",
    ],
  },
  {
    version: "3.11.1",
    bump: "patch",
    date: "2026-10-16",
    title: "Homepage: \"View more\" for the rest of the work",
    items: [
      "The homepage's selected work keeps its four tiles, with a small \"View more\" toggle under them that opens a third row with Serrurier Paris Express and GLVitr'Clean (and \"View less\" to close it). The label pulses from grey to the accent colour; the pulse stops for visitors who ask for reduced motion.",
      "On phones, the swipe carousel now holds all six projects.",
    ],
  },
  {
    version: "3.11.0",
    bump: "minor",
    date: "2026-10-16",
    title: "Three new case studies; Expeditoo becomes Expedion × Expeditoo",
    items: [
      "New showcase pages in English, French and Indonesian: ACTE (time tracking and billing for law firms, in beta), Serrurier Paris Express (a price-first locksmith site in Paris) and GLVitr'Clean (a local cleaning company in Essonne). Each is written from the project's own repository and documents; no business results are claimed where none have been measured yet.",
      "The Expeditoo case study is rewritten as Expedion × Expeditoo: two connected products for one logistics group (the buyer app that reads auction invoices with a vision model, and the carrier marketplace), at the same URL.",
      "Replaced the old Expeditoo image, which showed \"15,000+ users\" and \"4.9/5\" figures that could not be backed, with new captures of the live sites. Frames that would show unverified figures are cropped instead.",
      "ACTE is shown with screens from its beta dashboard (journal, cases, statistics), which runs on synthetic data; Expedion × Expeditoo with the buyer app (quote type, my quotes) and the operator and carrier dashboards (admin overview with client names blurred, job board, shipments), on test data.",
      "The homepage now shows four projects (Epidom, Expedion × Expeditoo, ACTE, The Lead Agent) with whole 16:10 screenshots; /start shows six, adding the two local-business sites; new client logos in both logo rows.",
    ],
  },
  {
    version: "3.10.3",
    bump: "patch",
    date: "2026-10-15",
    title: "Finish removing the call-back option; homepage fixes on phones",
    items: [
      "Removed the last call-back mentions from /start: the FAQ answer about phoning Evan now gives his number, and the page description used in link previews only mentions WhatsApp.",
      "Closed the call-back request endpoint (it now answers 410) and removed the call-back paragraph from the privacy policy; no call-back request was ever received.",
      "The homepage menu and footer now say \"Offres\" / \"Offers\" / \"Penawaran\" instead of \"Tarification\", matching the pricing section, which no longer lists prices.",
      "Phone layout: the footer links now wrap instead of making every page that uses that footer (the homepage included) wider than the screen, which had pushed the cookie banner's buttons partly off-screen; the offer cards no longer split \"Sur devis\" over two lines.",
    ],
  },
  {
    version: "3.10.2",
    bump: "patch",
    date: "2026-10-14",
    title: "/start: remove the call-back button",
    items: [
      "Removed the \"Être rappelé(e)\" (request a call-back) button from /start, under each main button and in the phone sticky bar. WhatsApp stays the main way in, with the phone number as the alternative.",
    ],
  },
  {
    version: "3.10.1",
    bump: "patch",
    date: "2026-10-14",
    title: "Hide prices on the homepage and /start",
    items: [
      "Removed price figures from /start and the homepage (pricing cards, how-we-work comparison, FAQ, TL;DR, diagnostic form, meta description): offers now show their length and \"fixed price, on quote\", and the price comes up in the first conversation. Paid ads currently target small-business owners.",
      "/start now speaks to small and mid-sized businesses (\"Pour les TPE et PME\") and its price section became a step-by-step \"how it works\".",
      "The Express Site offer is hidden for now from the homepage pricing section and the footer.",
    ],
  },
  {
    version: "3.10.0",
    bump: "minor",
    date: "2026-10-14",
    title: "/start rework: clearer offer, a second way to reach sales, consent-free measurement",
    items: [
      "Rebuilt the /start first screen around what an ad visitor needs to decide: who it is for, the published price ranges (Diagnostic €5,000–7,000, build €25,000–55,000), who replies (Evan, with his photo) and the next step. The headline is shorter, and on phones the WhatsApp button now sits above the consent banner.",
      "Added a second way to reach sales next to every WhatsApp button: a tappable phone number and a call-back form (\"Être rappelé(e)\") that files the request in Notion and alerts the team. Phones also get a contact bar that stays on screen.",
      "Prefilled WhatsApp messages now ask a simple question and end with a short reference (for example \"réf. A1-H\"), so each chat can be traced to an ad and a button.",
      "Added consent-free audience measurement for /start: anonymous daily totals of page views and contact-button taps, with no cookie and no identifier, shown on an internal page.",
      "Removed the unapproved testimonials, the uncited in-house hiring-cost comparison and the technical jargon from /start. Epidom is now labelled as our own product instead of a client.",
      "Cookie consent: in regions that require it, Google Analytics and the Meta Pixel no longer load at all before consent. The banner has equal Refuser and Accepter buttons, accurate purposes and a policy link, a \"Gérer les cookies\" link lets visitors change their choice, and France's overseas departments are now covered.",
      "Added a legal notice page (/mentions-legales) and updated the privacy policy: WhatsApp, call-back requests, the new counters, and the right to complain to the CNIL.",
    ],
  },
  {
    version: "3.9.3",
    bump: "patch",
    date: "2026-10-14",
    title: "Remove unverified claims from the homepage",
    items: [
      "Removed the homepage testimonials section. Its quotes were unapproved drafts or a review written by our own team, and its star ratings were placeholders. Testimonials return only with each client's written sign-off.",
      "Relabelled the homepage diagnostic widget as an illustrative preview. Removed the \"powered by Claude\" credit, the model label, the token counter, the \"scan\" badge, and the projected ROI and hours-lost figures, none of which came from a real analysis.",
      "Removed the \"≥60% of Diagnostics become Builds\" figure from the homepage, FAQ, guides and llms.txt, because no published count backs it.",
      "Removed the Expeditoo live-demo link, whose deployment no longer exists; that project links to its case study only.",
      "Corrected the 3.9.0 note below: Vercel Analytics only records custom events such as whatsapp_click on its Pro plan, so on this site that event reaches GA4 only.",
    ],
  },
  {
    version: "3.9.2",
    bump: "patch",
    date: "2026-10-13",
    title: "Epidom thumbnail slideshow: website, ordering, POS, customer display",
    items: [
      "The Epidom case-study image is now a four-image slideshow, one image per part of the product: its current homepage, ordering on a phone (menu, then checkout), the web-based POS cashier screen, and the customer-facing display. It slides forward through them on a continuous loop, pauses on hover, and stays on the homepage shot for visitors who prefer reduced motion. It's pure CSS, so no extra JavaScript, and it works for any number of images.",
      "The slideshow appears on the homepage's Selected Work tile, the /start hero, and the /start shipped-work cards. All three read Epidom's images from one shared map in public/work/. Each later image has its own alt text in English, French, and Indonesian, and a test fails if one is missing.",
      "The Epidom showcase article's structured data now lists all four images. Both older Epidom screenshots were removed. The new files have new names so cached copies of the old image aren't served in their place.",
    ],
  },
  {
    version: "3.9.1",
    bump: "patch",
    date: "2026-10-08",
    title: "Simpler /start navbar",
    items: [
      "Removed the \"P.\" brand mark from the /start navbar; the PRIONATION.io pill wordmark is now the logo there at every screen width (compact on phones).",
      "On phones, the EN/FR/ID switcher on /start uses tighter spacing so the wordmark, switcher, and WhatsApp button fit on one row down to 360px wide.",
    ],
  },
  {
    version: "3.9.0",
    bump: "minor",
    date: "2026-10-08",
    title: "Sales page at /start",
    items: [
      "Added a long-form sales page at /start, fully translated into English, French, and Indonesian with an EN/FR/ID switcher in its header: problem, founder story, method, a pod-vs-hire comparison, shipped work, guarantees, and FAQ.",
      "The EN/FR/ID switcher is now one shared component used by the homepage, content pages, and /start, and a new test (npm test) catches any locale that is missing a key or carries a malformed translation.",
      "Every call to action opens a WhatsApp chat with sales. Each click fires a whatsapp_click funnel event (GA4; Vercel Analytics records custom events only on its Pro plan, which this site does not use) and, where the Meta Pixel is consented, a standard Contact event.",
      "The page is noindexed and kept out of the sitemap so it doesn't compete with the homepage. Client logos and the technology stack are labelled as separate groups.",
      "The cookie-consent banner now follows the page language (English, French, Indonesian) instead of always showing English.",
    ],
  },
  {
    version: "3.8.2",
    bump: "patch",
    date: "2026-07-29",
    title: "Lengthen thin section-index meta descriptions (Bing audit)",
    items: [
      "Bing Webmaster Tools flagged /methodology's meta description as too short (80 chars, below its 150-160 recommendation); the other 4 section-index pages (frameworks, guides, showcases, intelligence) shared the same thin pattern (49-61 chars) and would have been flagged next.",
      "Rewrote all 5 with real, grounded detail already published on each page (the four methodology principles, the three framework tools, the three guide topics, the three named showcases, the two intelligence articles) — no invented claims or numbers.",
      "Bing's separate \"duplicate meta descriptions\" flag on the same 5 pages was confirmed stale: a live check showed every page already serving a unique description from the earlier D1 fix; Bing's crawl simply hadn't caught up yet.",
    ],
  },
  {
    version: "3.8.1",
    bump: "patch",
    date: "2026-07-29",
    title: "Fix locale-redirect gap causing live 404s",
    items: [
      "Search Console flagged an unprefixed page URL as \"Not found (404)\"; confirmed live that any bare, unprefixed path (e.g. missing the /en, /fr, /id segment) hard-404'd instead of redirecting to its localized URL.",
      "Root cause: the middleware matcher only covered '/' and already-locale-prefixed paths, so next-intl's locale-redirect never ran for anything else. Broadened the matcher to cover every path except API routes, Next internals, and static files, matching next-intl's own recommended pattern.",
      "Verified against a local production build: unprefixed page paths now 307-redirect to the correct locale instead of 404ing; API routes and the sitemap remain unaffected.",
    ],
  },
  {
    version: "3.8.0",
    bump: "minor",
    date: "2026-07-13",
    title: "Real, dated changelog",
    items: [
      "Added this page — a changelog curated directly from git history, not a marketing summary.",
      "Retroactively assigned semver versions to every prior release using standard discipline (new pages/capabilities = minor, fixes/perf/tooling = patch) — package.json's version had been stuck at 3.1.0 since the first commit and never tracked reality until now.",
      "Linked from the footer's version dropdown as \"Full changelog\"; documented the maintenance rule in AGENTS.md.",
    ],
  },
  {
    version: "3.7.2",
    bump: "patch",
    date: "2026-07-13",
    title: "SEO audit: metadata + internal-linking fixes",
    items: [
      "Fixed 4 section-index pages (Frameworks, Guides, Intelligence, Showcases) that were missing a meta description and silently inheriting the homepage's — the likely root cause of Google under-indexing and Bing's duplicate-content flags.",
      "Closed the one real gap in the internal-link graph (added a missing cross-link between the build-readiness checklist and the engagement-scoping guide).",
      "Audited canonical/hreflang, UTM attribution, IndexNow, thin-content risk, and llms.txt against the live site — all confirmed already correct.",
    ],
  },
  {
    version: "3.7.1",
    bump: "patch",
    date: "2026-06-26 to 2026-07-04",
    title: "SEO loop: llms.txt localization + automated health checks",
    items: [
      "Added per-locale link sections to llms.txt for the fr and id editions.",
      "Automated SEO-loop ledger health checks confirming no metadata drift between deploys.",
    ],
  },
  {
    version: "3.7.0",
    bump: "minor",
    date: "2026-06-25",
    title: "Privacy policy + AI-crawler access",
    items: [
      "Shipped a trilingual privacy policy page with a footer link.",
      "Added a geo-gated cookie-consent banner (EEA/UK/Switzerland only; off by default elsewhere).",
      "Named retrieval-time AI agents (OAI-SearchBot, ChatGPT-User) explicitly in robots.txt.",
    ],
  },
  {
    version: "3.6.0",
    bump: "minor",
    date: "2026-06-24",
    title: "Analytics backbone + growth-automation commands",
    items: [
      "Built the GA4 analytics backbone with full-funnel conversion events and Consent Mode v2.",
      "Instrumented the GTM funnel: client-side attribution + conversion events, and a Notion conversion-funnel report.",
      "Automated IndexNow submission (Bing-issued key) on every production deploy.",
      "Linked JSON-LD across the site via a shared Organization/WebSite entity graph.",
      "Added the seo-loop, gtm-funnel, content-loop, and distribute operator workflows, plus a kill-switch for bulk-unpublishing content-loop pages.",
    ],
  },
  {
    version: "3.5.0",
    bump: "minor",
    date: "2026-06-21 to 2026-06-23",
    title: "AI Consultation beta + homepage polish",
    items: [
      "Shipped the first \"AI Consultation\" experience in the Hero section.",
      "Added the rotating-headline marquee and testimonials section.",
    ],
  },
  {
    version: "3.4.1",
    bump: "patch",
    date: "2026-06-15 to 2026-06-19",
    title: "Performance, accessibility, and graphify tooling",
    items: [
      "Content-depth, Core Web Vitals, accessibility, and rich-results pass; sitemap index; interactive framework calculators.",
      "Added graphify — an AST-based knowledge-graph for codebase navigation.",
      "Performance: trimmed font preloads, modernized the browserslist target, moved Framer Motion to LazyMotion to cut Speed Index.",
    ],
  },
  {
    version: "3.4.0",
    bump: "minor",
    date: "2026-06-13",
    title: "Discord community hub",
    items: [
      "Built the /discord community landing page (contest announcements, talent-pool signup) with Meta Pixel Lead tracking, trilingual, in the site's design system.",
    ],
  },
  {
    version: "3.3.0",
    bump: "minor",
    date: "2026-06-03 to 2026-06-07",
    title: "AEO/GEO expansion + manifesto/glossary",
    items: [
      "AEO/GEO layer: AI-engineering glossary, speakable schema, localized meta.",
      "Careers page: open roles grouped by department.",
      "VSL landing page at /start.",
      "Manifesto and glossary routes restructured and localized to fr/id.",
    ],
  },
  {
    version: "3.2.0",
    bump: "minor",
    date: "2026-05-31",
    title: "Full content cluster launch",
    items: [
      "Published all 15 articles across the 5 content sections (Methodology, Frameworks, Guides, Showcases, Intelligence), each trilingual.",
      "Shipped the SEO crawl foundation: JSON-LD, llms.txt, robots.txt, sitemap, canonical URLs, static generation.",
      "Added the GEO layer: trilingual TL;DR and FAQ sections with FAQPage schema.",
      "Built the anchor hub page, section-index listing pages, and the blog-style article layout (search, floating share, sidebar).",
    ],
  },
  {
    version: "3.1.1",
    bump: "patch",
    date: "2026-05-29 to 2026-05-30",
    title: "i18n polish + form notifications",
    items: [
      "Retitled the hero headline.",
      "Migrated to ESLint flat config for Next.js 16.",
      "Added Discord webhook notifications on every form submission.",
    ],
  },
  {
    version: "3.1.0",
    bump: "minor",
    date: "2026-05-17 to 2026-05-18",
    title: "Forms, animation, and i18n foundation",
    items: [
      "Wired all 4 forms (intake, booking, career, waitlist) to their API endpoints.",
      "Added the Framer Motion animation system and full EN/FR/ID internationalization.",
      "Hardened form error handling and email deliverability (display names, reply-to, List-Unsubscribe).",
      "Refactored monolithic components; upgraded Next.js and TypeScript.",
    ],
  },
  {
    version: "3.0.0",
    bump: "minor", // baseline release — treated as the minor-0 starting point, not a fresh major
    date: "2026-05-16",
    title: "Initial release",
    items: [
      "Premium design system, month-view booking calendar, and comprehensive form validation.",
      "Vercel Analytics.",
    ],
  },
];

export type ArchivedVersion = {
  version: string;
  url: string;
  summary: string;
};

// v1/v2 are separate, archived deployments — not part of this repo's git
// history. Descriptions below reflect what's actually live at each URL
// (checked 2026-07-13), not invented feature lists.
export const ARCHIVED_VERSIONS: ArchivedVersion[] = [
  {
    version: "v2.0.0",
    url: "https://v2.prionation.io/",
    summary:
      "A small web-design and social-media services offer page (\"Elevate Your Brand with Web & Social Media\"), branded PRAYOGA.io.",
  },
  {
    version: "v1.0.0",
    url: "https://v1.prionation.io/",
    summary:
      "Darwin Prayoga's personal portfolio and product studio site — React/Deno Fresh/Tailwind/Figma services, plus an experimental \"Pokémon Identity Lab\" side project.",
  },
];
