import type { SectionContent } from "./types";

// /systems pages: one page per system people ask us to build. Prices quoted here
// are other companies' published prices, opened on 30 December 2026 and listed in
// lib/content/sources.ts. Our only public price is the Blueprint Sprint.
export const systemsEn: SectionContent = {
  "custom-crm": {
    navLabel: "Custom CRM",
    seoTitle: "Custom CRM for small business: cost in 2027, build or buy · PRIONATION",
    metaDescription:
      "What a custom CRM costs in 2027, what Salesforce and HubSpot charge, and a calculator that compares three years of each. Plus when you should not build one.",
    badge: "System · Customers and sales",
    tldr: "Buy a CRM if your sales follow the usual path: lead, call, quote, signature. Build one when your customer record has to run the work that comes after the sale, and your team keeps a spreadsheet next to the CRM to do it. Published prices for a first custom version start between $12,000 and $15,000 at the two agencies we checked, plus 15 to 20% of that a year for maintenance.",
    h1: "Custom CRM for a small business: what it costs and when to build one",
    intro: [
      "Most companies that ask for a custom CRM already pay for one. The team stopped using it because it does not match how a job really moves, so the truth went back into a spreadsheet and WhatsApp.",
      "This page helps you decide with numbers: what ready-made CRMs charge, what a custom one costs, and the cases where building is a mistake.",
    ],
    sections: [
      {
        h2: "What a custom CRM does that a ready-made one does not",
        body: [
          "A ready-made CRM is good at contacts, deals, reminders and email. If that is your whole need, buy one.",
          "A custom CRM earns its cost when the customer record has to drive your own work: the price follows your rules, the signed quote becomes a job with a date and a person, the stock is reserved, the customer sees the status, and the invoice goes to your accounting tool. Nobody types the same customer twice.",
          "The screenshot above is the customer list of Epidom, our own product. A customer is saved at the till, so spending, number of orders and last visit fill in by themselves. That is the difference to look for: the record fills itself from the work.",
        ],
      },
      {
        h2: "What a custom CRM costs in 2027",
        body: [
          "These are other companies' published prices, read on 30 December 2026. They are not our prices. We give a fixed price after a working demo, because the price depends on your data and the tools you connect.",
          "Maintenance is the line most quotes hide. Both agencies put it at 15 to 20% of the build cost each year. Ask for it in writing, with hosting, before you compare anything.",
        ],
        table: {
          head: ["Option", "Published price", "What to add"],
          rows: [
            ["Custom CRM, first version (SolGuruz)", "$12,000 to $20,000, for up to about 10 users", "15 to 20% a year for maintenance, and hosting at $500 to $2,000 a month"],
            ["Custom CRM, simple version (Galaxy Weblinks)", "$15,000 to $40,000", "15 to 20% a year for maintenance"],
            ["Salesforce Starter Suite", "$25 per user per month", "Setup and the time to adapt it"],
            ["Salesforce Pro Suite", "$100 per user per month, billed yearly", "Setup and the time to adapt it"],
            ["HubSpot Sales Hub Professional", "$90 to $100 per seat per month", "$1,500 one-time onboarding"],
          ],
        },
      },
      {
        h2: "When you should not build a CRM",
        body: [
          "Do not build if fewer than ten people would use it, if your sales process still changes every month, or if nobody has seriously tried a ready-made CRM. A subscription costs less and starts this week.",
          "Do not build to get features everyone already sells: email campaigns, call recording, lead scoring. You would pay to copy them and get a weaker version.",
          "Do not build to fix a discipline problem. If the team does not write down calls today, new software will not change that. Start with our free Excel CRM template and see whether the habit holds for a month.",
        ],
      },
      {
        h2: "Five signs you have outgrown your CRM",
        body: [
          "A spreadsheet sits next to the CRM, and the spreadsheet is the one people trust.",
          "After the sale, someone retypes the customer into another tool to plan the job or send the invoice.",
          "You pay for seats for people who only need to see one screen.",
          "Your price rules do not fit in the quote tool, so quotes are checked by hand.",
          "A simple question such as 'which customers are waiting for us today?' takes more than a minute to answer.",
          "Two or three of these are enough to look at custom, no-code and off-the-shelf options seriously.",
        ],
      },
      {
        h2: "A customer system we built",
        body: [
          "The Lead Agent works with real estate agents in Australia. Lead generation and appointment setting ran by hand, and every new agent added more calendars and more follow-up to coordinate. We built a web platform the company owns, where each lead has one shared record from first contact to booked appointment.",
          "What we learned applies to any sales team: agree on what 'qualified' and 'booked' mean before you automate anything. If three people give three answers, software will only spread the confusion faster.",
        ],
      },
      {
        h2: "How to start without betting the budget",
        body: [
          "Write down one path, from a new enquiry to a paid invoice, with who does each step and where they write it. Our free software brief builder gives you that page as a Word file.",
          "Then test it. In a two-week Blueprint Sprint (€300) we map your data and tools and build a working demo of that one path. You click through it with your own team before you decide on the full build, and the €300 counts toward it.",
        ],
      },
    ],
    faq: [
      {
        q: "How much does a custom CRM cost for a small business?",
        a: "Two agencies that publish their prices start a first version at $12,000 (SolGuruz) and $15,000 (Galaxy Weblinks), read on 30 December 2026. Add 15 to 20% of the build cost a year for maintenance, plus hosting. The number of connected tools and the state of your data move the price most.",
      },
      {
        q: "Is a custom CRM cheaper than Salesforce or HubSpot?",
        a: "Rarely for a small team. Ten seats at $100 a month cost $36,000 over three years, close to a first custom version with maintenance, before hosting. Custom starts to win when you have many users who each need little, or when the CRM replaces other tools and hours of retyping. The calculator on this page works it out with your numbers.",
      },
      {
        q: "How long does it take to build?",
        a: "SolGuruz publishes 4 to 8 weeks for a first version and Galaxy Weblinks 2 to 4 months. We start with a two-week sprint that ends with a working demo, then give a fixed price and a date for the first version.",
      },
      {
        q: "Can you move our contacts from the old CRM or from Excel?",
        a: "Yes. Expect duplicates and columns that changed meaning over the years. Cleaning them is part of the work and should be in the quote.",
      },
      {
        q: "Who owns the CRM once it is built?",
        a: "You do. The code, the accounts and the data are in your name, so you can change supplier without losing your customer history.",
      },
      {
        q: "Can a custom CRM connect to our accounting tool?",
        a: "Usually, if the tool offers a connection. Keep the accounting tool: the CRM should send it the invoice data, not replace it. From September 2027 French companies also need an approved platform to send invoices, so plan that connection now.",
      },
    ],
  },

  "custom-inventory-system": {
    navLabel: "Custom inventory system",
    seoTitle: "Custom inventory management software: prices, apps or build · PRIONATION",
    metaDescription:
      "What Zoho Inventory and inFlow charge, what a custom inventory system costs, and how to know which one fits. Includes a free Excel file to start with.",
    badge: "System · Stock and warehouse",
    tldr: "Track stock in Excel while one person updates it, buy an inventory app when several people move stock, and build a custom system only when your stock follows rules those apps do not know: recipes, batches, several sites, or stock promised to a job. One agency publishes $90,000 and up for a custom inventory system, so test one flow before you commit.",
    h1: "Custom inventory management software: start with Excel, buy, or build",
    intro: [
      "Stock goes wrong quietly. Two people sell the last item, a delivery is received but not typed in, and the count is corrected by hand on Friday.",
      "Below is a free Excel template that works for a small stock, the prices of the main inventory apps, and an honest test for whether you need your own system.",
    ],
    sections: [
      {
        h2: "The free Excel template, and what it can do",
        body: [
          "The template has three sheets. In Items you list what you stock and the level at which you reorder. In Movements you write one line for each delivery, sale, loss or correction. The stock level is calculated for you, and items below their reorder level are marked.",
          "The rule that makes it work: never type over a stock level. Write a movement instead. The day a count is wrong, you can see why.",
          "The last sheet is a ten-question check that tells you when the file has become too small for the job.",
        ],
      },
      {
        h2: "When Excel stops being enough",
        body: [
          "Two people need to update the stock at the same moment. Sales and stock live in different files. You sell something made from other items, so one sale should reduce five lines. You have more than one place where stock sits. Or a customer hears 'yes, we have it' and you do not.",
          "At that point more formulas will not help. The problem is no longer arithmetic, it is several people sharing one truth.",
        ],
      },
      {
        h2: "Buy or build: published prices",
        body: [
          "Prices read on each company's own page on 30 December 2026. None of them are ours.",
          "The gap is large on purpose. An inventory app is shared by thousands of companies. If one fits, buy it.",
        ],
        table: {
          head: ["Option", "Published price", "Fits when"],
          rows: [
            ["Our Excel template", "Free", "One person updates one stock"],
            ["Zoho Inventory", "$29 to $249 per month, billed yearly", "You buy and resell items, with 2 to 7 users"],
            ["inFlow Inventory", "$99 to $699 per month, billed yearly", "Several people move stock, with barcodes and purchase orders"],
            ["Custom system (Cleveroad)", "$90,000 to $300,000 and more", "Your stock rules are what makes your business different"],
          ],
        },
      },
      {
        h2: "Four cases where a custom system makes sense",
        body: [
          "You transform what you stock. A recipe, a kit or a production batch means one sale uses several items in different quantities.",
          "Stock is promised before it leaves. A job, a rental or a delivery reserves items for a date, and what matters is what will be free next Tuesday.",
          "Stock, sales and staff are one job. The person at the counter sells, receives and counts, and will not open three tools to do it.",
          "The app you tried needs a spreadsheet beside it. When the workaround takes more time than the app saves, you are already paying for custom software, in salaries.",
        ],
      },
      {
        h2: "How we built stock into Epidom",
        body: [
          "Epidom is our own product, used every day by 12 cafés, bakeries and restaurants. The screenshot above is its stock screen, with sample data.",
          "Each product says how it is stocked. A croissant baked in batches draws from a counted quantity. A latte made to order takes milk, coffee and a cup from its recipe. Every change goes through one list of movements: purchase, production, sale, adjustment, waste or return. A nightly check compares the balances, so a gap is found before the owner notices it.",
          "It also shows what went wrong. When more is sold than was counted, the item is marked as oversold instead of being hidden. An honest negative number is more useful than a clean false one.",
        ],
      },
      {
        h2: "Start with one flow",
        body: [
          "A full warehouse system is a large project. One flow is not. Pick the one that costs you most, such as 'a delivery arrives and the stock is right five minutes later'.",
          "A Blueprint Sprint (€300, two weeks) turns that flow into a working demo with your own items. If an inventory app turns out to fit better, we will say so, and you will have spent €300 instead of a year.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the Excel stock template really free?",
        a: "Yes. It downloads directly, with no email and no form. It opens in Excel, Google Sheets and LibreOffice, and you can change everything in it.",
      },
      {
        q: "How much does custom inventory software cost?",
        a: "Cleveroad, an agency that publishes its prices, gives $90,000 to $300,000 and more, with $90,000 to $120,000 for a basic version (read on 30 December 2026). A smaller scope costs less: one flow for one site is a different project from a warehouse system.",
      },
      {
        q: "Can Excel handle stock in and stock out?",
        a: "Yes, for one person and one place. List every movement and let a formula calculate the level, as our template does. It stops working when several people edit at the same time or when one sale uses several items.",
      },
      {
        q: "Can a custom system work with barcode scanners?",
        a: "Yes. Most scanners behave like a keyboard, and a phone camera can read codes too. Test it with your own labels in the demo, because printing and lighting cause more trouble than software.",
      },
      {
        q: "What happens if the internet goes down?",
        a: "That is a design choice to make at the start. The till in Epidom keeps selling offline and sends the sales when the connection returns. A stock system can do the same if it is planned from day one.",
      },
      {
        q: "We run a bakery or a restaurant. Do we need our own system?",
        a: "Probably not. Look at a product made for food first, including Epidom, which we make. Custom makes sense for a central kitchen, wholesale rounds or several brands.",
      },
    ],
  },

  "custom-scheduling-system": {
    navLabel: "Custom scheduling system",
    seoTitle: "Custom scheduling and booking software: when to build it · PRIONATION",
    metaDescription:
      "Booking apps start near €12 a month, so why build? What Calendly, Deputy and SimplyBook charge, and the rules that make a custom scheduling system worth it.",
    badge: "System · Planning and bookings",
    tldr: "If you book one person for one slot, or plan shifts for one site, buy a tool: published prices run from about €12 a month for bookings and $5 per person a month for shifts. Build your own scheduling system when one booking has to check several things at once, such as a person, a vehicle, a skill and a travel time, and a mistake costs you a day.",
    h1: "Custom scheduling and booking software: when it is worth building",
    intro: [
      "Scheduling looks simple until the exceptions arrive: the technician who is certified for one machine, the van that is already out, the customer who can only do mornings.",
      "Most businesses should buy a scheduling tool. This page shows which ones, what they charge, and the short list of reasons to build your own.",
    ],
    sections: [
      {
        h2: "First, name the kind of planning you do",
        body: [
          "Appointments: a customer picks a free slot with a person. Booking tools do this well.",
          "Shifts: you decide who works when, and people clock in. Rota tools do this well.",
          "Jobs: a piece of work needs a person, equipment, a place and a duration, and it moves when something is late. This is where ready-made tools start to bend, and where most requests for custom software come from.",
        ],
      },
      {
        h2: "What the ready-made tools charge",
        body: [
          "Prices read on each company's page on 30 December 2026. If one of these covers your case, take it: you will be running this week. For one team in one place, our free staff roster template in Excel may already be enough.",
        ],
        table: {
          head: ["Tool", "Published price", "Made for"],
          rows: [
            ["Calendly", "$10 to $16 per seat per month", "Meetings with one person or a team"],
            ["SimplyBook.me", "€11.90 to €49.90 per month, billed yearly", "Services booked online by customers"],
            ["Deputy", "$5 to $9 per person per month", "Shifts and clock-in"],
            ["Skello", "From €79 per month", "Staff planning in France"],
          ],
        },
      },
      {
        h2: "Five rules that ready-made tools handle badly",
        body: [
          "A booking needs two or more things free at the same time, such as a person, a room and a machine.",
          "The length depends on the job: the same visit takes one hour for one customer and four for another.",
          "Travel between two jobs counts, so a free hour is not really free.",
          "A booking has a price, a deposit or a contract attached, and the plan must stop if it is missing.",
          "When one job slips, the others must move, and customers must be told.",
          "One of these can be worked around. Three of them, every day, is a full-time job for someone in your office.",
        ],
      },
      {
        h2: "What we have built",
        body: [
          "Epidom, our own product for cafés and restaurants, includes the rota in the screenshot above, shown with sample data. Managers place shift blocks, publish the week, and staff clock in. Attendance, hours and overtime come from the same record, so nobody retypes them.",
          "Expeditop, a French transport marketplace we built, plans a different thing: jobs. Carriers answer a request with a price, a vehicle and time slots, and the customer picks one. A paid job with no driver after 48 hours is passed on automatically, so it does not wait in someone's inbox.",
          "They share almost no screens, which is the point. A schedule is shaped by the business behind it.",
        ],
      },
      {
        h2: "What to decide before anyone writes code",
        body: [
          "Which rule can never be broken, and which one a manager may override. Who is allowed to move a booking. What the customer is told, and when. What happens on the day someone is ill.",
          "Write these on one page. If you cannot answer the last one, your plan lives in one person's head, and that is the real risk to fix.",
        ],
      },
      {
        h2: "Try your hardest day first",
        body: [
          "Do not test a scheduling system with an easy week. Take the worst day of last month and see whether the system would have saved it.",
          "That is how we use a Blueprint Sprint: two weeks and €300 for a working demo loaded with one of your real days. You keep the blueprint and the demo whether or not you continue.",
        ],
      },
    ],
    faq: [
      {
        q: "How much does a custom booking system cost?",
        a: "We did not find a published price we trust for this exact case, so we will not quote one. The price follows the number of rules, the tools to connect and the devices people use. We give a fixed price after a two-week sprint that costs €300 and ends with a working demo.",
      },
      {
        q: "Is Calendly or SimplyBook.me enough for a small business?",
        a: "Often, yes. If a customer books one person for a known length of time, start there. Look further only when a booking has to check several things at once.",
      },
      {
        q: "Can staff see their schedule on their phone?",
        a: "Yes, and they should be able to do little else on it. A phone screen that shows today, the next job and one button gets used. A small copy of the office screen does not.",
      },
      {
        q: "Can it send reminders by WhatsApp or text message?",
        a: "Yes, through a messaging provider that charges per message. Decide which messages matter first: a reminder the day before and a notice when something moves are usually enough.",
      },
      {
        q: "Can it work out the best route?",
        a: "Route calculation is a specialised problem that existing tools already solve. A custom system should connect to one of them rather than rebuild it.",
      },
      {
        q: "Can we start from our Excel planning?",
        a: "Yes. The file shows the real rules, including the ones nobody wrote down. Bring it as it is, colours and notes included.",
      },
    ],
  },

  "custom-client-portal": {
    navLabel: "Custom client portal",
    seoTitle: "Custom client portal: cost, features and cheaper options · PRIONATION",
    metaDescription:
      "What a client portal should do, what SuiteDash, Softr and Assembly charge, what a custom one costs, and a real portal we built for a transport marketplace.",
    badge: "System · Customers online",
    tldr: "A client portal pays for itself when customers keep asking the same questions: where is my order, can I have the invoice, what did we agree? If you share files and invoices with a few clients, use a ready-made portal, from about $19 a month. Build your own when customers must act inside your process: ask for a quote, accept it, pay, and follow the work.",
    h1: "Custom client portal: what it should do, and when to build your own",
    intro: [
      "Count the messages your team answered yesterday that only asked where something was. That number is the case for a client portal.",
      "This page covers what to put in one, the ready-made options with their prices, and a portal we built that customers use to order, pay and follow their transport.",
    ],
    sections: [
      {
        h2: "What customers actually want from a portal",
        body: [
          "The status of their order, in plain words, without calling.",
          "Their documents: quotes, invoices, delivery proof, contracts.",
          "One thing to do next: accept, pay, choose a date, send a missing file.",
          "A way to ask a question that stays attached to the right order.",
          "Anything beyond these four can wait for the second version. Most portals fail because they open on a dashboard nobody asked for.",
        ],
      },
      {
        h2: "Ready-made portals and what they charge",
        body: [
          "Prices read on 30 December 2026 on each company's page. The last line is an agency's estimate for a custom portal. None of these are our prices.",
        ],
        table: {
          head: ["Option", "Published price", "Fits when"],
          rows: [
            ["SuiteDash", "$19 to $99 per month, not per user", "You share files, invoices and tasks with clients"],
            ["Softr", "From $19 per month, billed yearly", "Your data is already in Airtable or a similar table"],
            ["Assembly", "From $39 per month, billed yearly", "You run a service firm and want a ready client space"],
            ["Custom portal (ScienceSoft estimate)", "From $70,000", "Customers order, pay and follow work inside your own process"],
          ],
        },
      },
      {
        h2: "When to build instead",
        body: [
          "The portal must change something in your operation. When a customer accepts a quote, a job is created, a driver is booked or stock is reserved.",
          "Your prices are calculated, not listed.",
          "Different people see different things: the customer, the supplier and your team look at the same order from three sides.",
          "If your portal would only show files and invoices, do not build it. Take a ready-made one. And if nobody in your office has a clear list yet, begin there: our free Excel order tracker and free Excel invoice tracker give you one today.",
        ],
      },
      {
        h2: "A portal we built: Expeditop",
        body: [
          "Expeditop is a French transport marketplace. A customer describes what needs moving in one sentence, typed or dictated, and the form fills itself in for them to check. Carriers answer with a price, a vehicle and time slots. The customer compares, can propose another price, and pays only when accepting an offer.",
          "From there the same page carries the messages, the tracking, the pickup and delivery photos and the receipt. The screenshot above comes from a demonstration account with fictional names.",
          "The platform replaced a setup on Airtable and n8n, and we shipped about 70 updates between 23 September and 26 November 2026. Its team keeps control behind the portal: every carrier file is reviewed by a person before a first offer.",
        ],
      },
      {
        h2: "Three mistakes to avoid",
        body: [
          "Asking for a password too early. Let a customer open one order from a safe link before you ask them to create an account.",
          "Showing your internal words. 'Pending allocation' means nothing to a customer. 'We are choosing your driver' does.",
          "Building the portal before the system behind it. If your team still updates a spreadsheet by hand, the portal will show old news to more people.",
        ],
      },
      {
        h2: "A first version in one screen",
        body: [
          "Start with one page per order: where it is, what happens next, one button. Send it to ten customers and count the calls that disappear.",
          "In a Blueprint Sprint we build that page as a working demo on your own orders, in two weeks, for €300. It tells you whether the full portal is worth building, and what it should cost.",
        ],
      },
    ],
    faq: [
      {
        q: "How much does a custom client portal cost?",
        a: "ScienceSoft, which publishes its estimates, puts the starting point for a customer portal at $70,000 (read on 30 December 2026). A first version limited to order status and documents is a smaller project. We give a fixed price after a €300 sprint and a working demo.",
      },
      {
        q: "What is the cheapest way to get a client portal?",
        a: "A ready-made tool. SuiteDash starts at $19 a month without charging per user, and Softr at $19 a month billed yearly. They are enough for files, invoices and simple tasks.",
      },
      {
        q: "Do customers really use portals?",
        a: "They use the ones that answer a question faster than a phone call. Send them straight to their order from an email or a message, instead of asking them to find a login page.",
      },
      {
        q: "Can the portal use our own name and domain?",
        a: "Yes. A custom portal runs on your domain with your brand. Several ready-made tools offer it too, often on a higher plan.",
      },
      {
        q: "Is it safe to show orders and invoices online?",
        a: "Yes, if each customer can only open their own records and that is checked on the server for every page. Ask any supplier how they test it.",
      },
      {
        q: "Can customers pay in the portal?",
        a: "Yes. Expeditop takes payment through Stripe when the customer accepts an offer. The card details stay with the payment provider, never in your system.",
      },
    ],
  },
};
