import type { SectionContent } from "./types";

// Free online tools for owners (v3.39.0), under /frameworks.
export const toolsEn: SectionContent = {
  "selling-price-calculator": {
    navLabel: "Selling price calculator",
    seoTitle: "Selling price calculator: full cost, margin and price · PRIONATION",
    metaDescription:
      "Free online selling price calculator. Type materials, minutes of work and overheads: see what each product really costs, what to charge and which ones lose money.",
    badge: "Free tool · Prices",
    tldr: "Type the materials and the minutes for up to five products, with your hourly cost and overheads. The calculator shows the full cost, the price that leaves the margin you want, and whether today's price makes money. It is free, needs no email and saves nothing.",
    h1: "Selling price calculator: what each product costs you, and what to charge",
    intro: ["A price set by doubling the cost of materials ignores the largest cost in most small businesses: time. This calculator puts time and rent back in."],
    sections: [
      {
        h2: "How the price is worked out",
        body: [
          "First, one hour of work gets its share of overheads. With 3,200 of overheads and 320 productive hours, each hour carries 10 more. An hour paid 22 really costs 32.",
          "Then the full cost: materials, plus the minutes of work at that hourly cost. In the example, a picture frame uses 6 of materials and 25 minutes. It costs 19.33, and it is sold at 18.",
          "Last, the price: full cost divided by (1 - margin). A 35% margin is 35% of the price, not 35% added to the cost.",
        ],
      },
      {
        h2: "The two numbers people get wrong",
        body: [
          "Productive hours. Count the hours you sell or spend making things, not the hours you pay. Cleaning, calls and travel are real, but no customer pays for them directly.",
          "Minutes per product. Time the job once, from start to clean-up. Most guesses are too short.",
        ],
      },
      {
        h2: "What to do with a red line",
        body: [
          "Raise the price, save time, buy better or stop selling it. If a product loses money but brings customers in, keep it knowingly and make up the margin elsewhere.",
          "Do not raise everything at once. Start with the product that loses most in a month: loss per unit times units sold.",
        ],
      },
      {
        h2: "When five products are not enough",
        body: [
          "Our free price calculator in Excel holds 100 products, adds sales tax and card fees, and prints a price list. If you build products from parts, work out the materials first with our free bill of materials template.",
          "If each order has its own size, options or quantity, the price has to be worked out while the customer waits. That is a job for a small quoting tool of your own.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between margin and markup?", a: "Margin is profit as a share of the price. Markup is profit as a share of the cost. A cost of 60 sold at 100 is a 40% margin and a 67% markup. This calculator uses margin." },
      { q: "Should I type prices with or without tax?", a: "Without, if you reclaim sales tax. Use the same basis everywhere, or the margin will be wrong." },
      { q: "Does it work for services?", a: "Yes. Leave materials at zero and type the minutes, travel included." },
    ],
  },

  "manual-work-cost-calculator": {
    navLabel: "Manual work cost calculator",
    seoTitle: "Manual work cost calculator: hours and money per year · PRIONATION",
    metaDescription:
      "Free calculator: add up the weekly tasks your team does by hand, see the hours and cost per year, and how long a system would take to pay for itself.",
    badge: "Free tool · Time",
    tldr: "List up to five tasks done by hand each week, with the people and hours they take. The calculator gives the yearly hours and cost, the part a system could remove by your own estimate, and the months a quoted system needs to pay for itself. Free, no email, nothing saved.",
    h1: "Manual work cost calculator: what retyping and chasing cost you in a year",
    intro: ["Four hours a week sounds like nothing. Over a year and two people, it is more than two months of one person's work. This tool makes that visible before you ask anyone for a quote."],
    sections: [
      {
        h2: "How to fill it in",
        body: [
          "Choose tasks that come back every week: copying orders, chasing payments, building the same report, answering 'where is my order?'.",
          "Ask the people who do them how long they take, and watch once if you can. Managers often guess low, because they only see the result.",
          "For the hourly cost, use what the person costs the company, payroll taxes included, not the wage on the payslip.",
        ],
      },
      {
        h2: "Reading the result",
        body: [
          "In the example, three tasks take 13 hours a week. Over 46 weeks that is 598 hours, and at 25 an hour it costs 14,950 a year.",
          "The share a system could remove is your estimate. Start at 50%. Someone will still have to check, decide and handle the exceptions, so 100% is never right.",
          "The payback compares a quoted price with the yearly saving. It leaves out hosting and maintenance, so add them when you compare real offers.",
        ],
      },
      {
        h2: "When automating is not worth it",
        body: [
          "If the whole list costs less than a few thousand a year, fix the process first. One shared file with clear rules often removes half the work for free.",
          "If the task is about to change, wait. Automating a process you will drop in six months wastes the money.",
          "If a ready-made app does the job, buy it. Our guide on what a custom operations system costs explains where the line usually sits.",
        ],
      },
      {
        h2: "What to do next",
        body: [
          "Take the most expensive line and write down its steps, one per line. That page is the best brief you can give a developer, and it is enough for a first call with us.",
          "If you are not sure of the hours, record two normal weeks with our free timesheet template before you decide.",
        ],
      },
    ],
    faq: [
      { q: "What hourly cost should I use?", a: "The yearly cost of the person, payroll taxes included, divided by the hours they really work. If you do not know it, ask your accountant." },
      { q: "Is a saving the same as profit?", a: "No. You earn something only if the time goes to other useful work, or if you avoid a hire. Count the saving as capacity first." },
      { q: "Do you keep my numbers?", a: "No. The calculation runs in your browser. We only count that the tool was used, not what you typed." },
    ],
  },

  "software-comparison-tool": {
    navLabel: "Software comparison tool",
    seoTitle: "Compare 3 software products online: free scoring tool · PRIONATION",
    metaDescription:
      "Free software comparison tool: score three products on what your business needs, mark the must-haves, and see which one wins and which ones are ruled out.",
    badge: "Free tool · Choosing",
    tldr: "Name three products, list up to eight things the software must do, and score each from 0 to 5. Must-haves rule a product out when it scores under 3. The tool shows who wins and why. It is free, needs no email, and no vendor pays to appear.",
    h1: "Software comparison tool: score three products on what you really need",
    intro: ["Comparison sites rank software for everybody. Your business has three or four needs that decide everything, and only you know them."],
    sections: [
      {
        h2: "How to use it",
        body: [
          "Write the needs first, before you look at any product. Describe the job, not the feature: 'prepares Saturday's deliveries in one list' says more than 'logistics module'.",
          "Keep two or three must-haves. Then score during each demo, on a real order from your business. A feature you were told about but did not see is a 2 at most.",
        ],
      },
      {
        h2: "How the score works",
        body: [
          "Each score is multiplied by its importance: 1, 2 or 3. The total is divided by the most a product could get.",
          "A must-have under 3 rules the product out, whatever its total. In the example, Product B has good scores but cannot export your data. It is out, because leaving it later would cost more than the licence.",
        ],
      },
      {
        h2: "What the score leaves out",
        body: [
          "The price. Ask each vendor for the full cost over three years: licences, setup, moving your data, training and changes. Our guide on ERP pricing lists the lines that quotes forget.",
          "The people. Call support once with a real question before you sign, and note how long the answer takes.",
        ],
      },
      {
        h2: "If every product is ruled out",
        body: [
          "Check the must-have first. Sometimes it is a habit that you could change in a week.",
          "If it is real, compare one more option: a system built for that one need, next to the tools you keep. Our free vendor comparison template holds four vendors, 40 criteria and the costs, so both can sit side by side.",
        ],
      },
    ],
    faq: [
      { q: "Can I compare ERP or CRM products?", a: "Yes. Any kind of software works, because you write the criteria yourself." },
      { q: "Do you recommend products here?", a: "No. The tool knows only what you type, and nobody pays us to be listed. We build custom systems, so we do have an interest: that is why the tool tells you to buy when a product fits." },
      { q: "How many criteria should I use?", a: "Five to eight. With more, the small ones drown the two or three that matter." },
    ],
  },

  // v3.40.0
  "safety-stock-calculator": {
    navLabel: "Safety stock calculator",
    seoTitle: "Safety stock and reorder point calculator, free · PRIONATION",
    metaDescription: "Free safety stock calculator: type daily sales, your best day and delivery times to get the safety stock, the reorder point and the day to place the order.",
    badge: "Free tool · Stock",
    tldr: "Type the sales per day, your best day, the usual delivery time and the longest one. The calculator gives the safety stock, the stock level at which to order, and how many days you have left. It works for five products, needs no email and saves nothing.",
    h1: "Safety stock and reorder point calculator",
    intro: [
      "Order too late and the shelf is empty. Order too early and your money sits in boxes. Two numbers per product settle it: the safety stock and the reorder point."
    ],
    sections: [
      {
        h2: "The two formulas",
        body: [
          "Safety stock = (best day × longest delivery) − (average day × usual delivery). It covers the bad week when sales peak and the supplier is late.",
          "Reorder point = (average day × usual delivery) + safety stock. When stock falls to that number, order.",
          "The example: coffee sells 12 bags a day, 20 on the best day. Delivery takes 5 days, 8 at worst. Safety stock is 160 − 60 = 100 bags, and the reorder point is 160. With 140 in stock, the order is already late."
        ]
      },
      {
        h2: "When to use the service level method",
        body: [
          "If you have a few months of daily sales, the second method wastes less stock. It multiplies three things: a factor for the service level, the standard deviation of daily sales, and the square root of the delivery time.",
          "The factor is 1.28 for 90%, 1.65 for 95%, 2.05 for 98% and 2.33 for 99%. In a spreadsheet, STDEV gives the deviation.",
          "It assumes that sales vary evenly around the average and that delivery time is steady. For seasonal products or a supplier who is often late, keep the simple method."
        ]
      },
      {
        h2: "Mistakes that make the result wrong",
        body: [
          "Counting days when you were out of stock as days with no sales. They pull the average down, and you run out again.",
          "Taking one exceptional order as the best day. Leave it out, and handle orders like that separately.",
          "Using the supplier's promised time. Measure from the order to the shelf on your last five deliveries."
        ]
      },
      {
        h2: "When five products are not enough",
        body: [
          "Our free stock template in Excel holds the full list, with movements and an alert per product.",
          "The limit of any file is that someone has to type each sale. When a till, a shop and a warehouse all change the same stock, a custom inventory system reads them and works out the reorder point each day."
        ]
      }
    ],
    faq: [
      {
        q: "What is a good safety stock?",
        a: "There is no single number. It depends on how much your sales vary and how late your supplier can be. A product that never varies and arrives on time needs almost none."
      },
      {
        q: "How often should I recalculate?",
        a: "Every three months, and before each season. Also when a supplier changes its delivery time."
      },
      {
        q: "Does it work for raw materials?",
        a: "Yes. Use the quantity consumed per day instead of the quantity sold."
      }
    ]
  },
  "sku-generator": {
    navLabel: "SKU generator",
    seoTitle: "SKU generator: free codes for products and variants · PRIONATION",
    metaDescription: "Free SKU generator: type your products, colours and sizes and get a short, unique code for each one, ready to copy into Excel. No account, nothing saved.",
    badge: "Free tool · Stock",
    tldr: "Type a category, your products and up to two options such as colour and size. The generator builds one short code for each combination and lengthens a code when two would be the same. It shows up to 50 codes, ready to copy into Excel. Free, with no email.",
    h1: "SKU generator: one clear code for every product and option",
    intro: [
      "A good SKU tells a person what is in the box without a computer. Here is a generator that builds them, and the few rules that keep them useful for years."
    ],
    sections: [
      {
        h2: "How the codes are built",
        body: [
          "Each part keeps the first three letters, without accents: Shirts, Oxford, Blue, M becomes SHI-OXF-BLU-M.",
          "When two words start the same way, the code grows until they differ. Green and Grey become GREE and GREY, never GRE twice.",
          "The order goes from general to precise: category, product, first option, second option. Sorted in a spreadsheet, the same products stay together."
        ]
      },
      {
        h2: "Five rules for codes that last",
        body: [
          "Keep them short: under 16 characters, so they fit on a label and can be read aloud.",
          "Use letters, digits and one separator. No spaces, no slashes, no accents.",
          "Do not start with zero. Excel removes it when it reads the code as a number.",
          "Leave out what changes: price, supplier, shelf or year.",
          "Never reuse the code of a product you stopped selling. Old invoices still point to it."
        ]
      },
      {
        h2: "SKU, barcode and serial number",
        body: [
          "The SKU is yours: you choose it, for your own stock. The barcode number (EAN or UPC) identifies the product in every shop and is issued through GS1. A serial number identifies one single item.",
          "You can print your own SKU as a barcode for use inside your business. To sell through most retailers or marketplaces, you need a GS1 number as well."
        ]
      },
      {
        h2: "Where to keep the list",
        body: [
          "Paste the codes into our free stock template, one line per code, with the quantity and the reorder level.",
          "If products are added every week by several people, two of them will one day create the same code. A custom inventory system prevents that by creating the code itself, and can print the label at the same time."
        ]
      }
    ],
    faq: [
      {
        q: "Is there a standard format for SKUs?",
        a: "No. Each business chooses its own. What matters is that every code is unique and built the same way."
      },
      {
        q: "Can I use these codes on Shopify or another shop?",
        a: "Yes. They use only letters, digits and a separator you choose. Paste them in the SKU field of each variant."
      },
      {
        q: "What if I have more than 50 combinations?",
        a: "The page shows the first 50. Make them one category or one product at a time."
      }
    ]
  },
  "invoice-generator": {
    navLabel: "Invoice generator",
    seoTitle: "Free invoice generator: PDF, no sign-up, no watermark · PRIONATION",
    metaDescription: "Free invoice and quote generator: fill in your details, lines and tax, then print or save as PDF. No account, no watermark, and nothing leaves your browser.",
    badge: "Free tool · Invoices",
    tldr: "Fill in your business, your customer and up to ten lines with their tax rate. The page adds everything up, and you print it or save it as a PDF. It makes quotes too. There is no account and no watermark, and what you type never leaves your browser.",
    h1: "Free invoice and quote generator: fill in, save as PDF, send",
    intro: [
      "You need one clean invoice today, not a subscription. Fill in the page, save the PDF and send it."
    ],
    sections: [
      {
        h2: "What an invoice needs",
        body: [
          "Almost everywhere: the word invoice, a unique number, the date, your name and address, the customer's name and address, what was sold, the quantity, the price, the tax and the total.",
          "Many countries ask for more, such as a tax or company number, the delivery date or the late payment terms. Check the official site of your tax office, and put those details in the notes."
        ]
      },
      {
        h2: "How the total is worked out",
        body: [
          "Each line is rounded to the cent first. Tax is then worked out once per rate on the sum of its lines, and not line by line. That keeps the total equal to what your accountant finds.",
          "The example: 180 plus 3 hours at 45 makes 315. With 20% tax, 63 is added and the total is 378."
        ]
      },
      {
        h2: "Numbering without mistakes",
        body: [
          "Use one sequence without gaps or repeats, such as 2027-001, 2027-002. This page does not remember the last number, so write it down.",
          "Never edit an invoice that you have sent. Cancel it with a credit note and make a new one."
        ]
      },
      {
        h2: "When a page like this is no longer enough",
        body: [
          "Past a few invoices a week, the time goes into the rest: finding the last number, checking who paid, sending reminders. Our free invoice tracker in Excel handles that for one person.",
          "When invoices come from orders, deliveries or hours, a system of your own can create them from that data, send them and chase late payers. In France and Germany, also read our guide on the e-invoicing dates: a PDF by email is not an e-invoice there."
        ]
      }
    ],
    faq: [
      {
        q: "Is it really free?",
        a: "Yes. No account, no trial and no watermark. We build custom business software, and this page is how some owners find us."
      },
      {
        q: "Do you see my customers or amounts?",
        a: "No. The document is built and printed by your own browser. We only count that the tool was used."
      },
      {
        q: "Can I come back and edit an invoice?",
        a: "No. Nothing is saved, so the boxes are empty when you reopen the page. Keep the PDF, or use the free Excel invoice template if you want a file to edit."
      }
    ]
  },
};
