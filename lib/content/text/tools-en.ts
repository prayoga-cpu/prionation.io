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
};
