import type { SectionContent } from "./types";

// Templates added in v3.39.0. Same shape and rules as templates-en.ts.
export const templates2027En: SectionContent = {
  "project-tracker-template": {
    navLabel: "Project tracker template",
    seoTitle: "Free Excel project tracker: projects, tasks, who is late · PRIONATION",
    metaDescription:
      "Free Excel project tracker template: every task with its owner and due date, progress per project, late work in red, and who has too much to do. No email.",
    badge: "Template · Projects",
    tldr: "This free workbook follows up to 40 projects and 500 tasks. You type each task, who does it and when it is due. The file shows the progress of each project, which ones are at risk, and who has the most open tasks. It opens in Excel, Google Sheets and LibreOffice.",
    h1: "Free Excel project tracker for several projects at once",
    intro: ["Most project lists die because nobody knows which line to look at. This one answers three questions on opening: what is late, which project is in danger, and who is overloaded."],
    sections: [
      {
        h2: "What is in the project tracker",
        body: [
          "Three working sheets and a help page.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Projects", "Project, lead, deadline", "Tasks, done, late, progress, status"],
            ["Tasks", "Project, task, person, priority, due date, progress", "Days left and status"],
            ["People", "Names", "Open tasks, late tasks, due in 7 days"],
          ],
        },
      },
      {
        h2: "How to set it up in fifteen minutes",
        body: [
          "Type your projects and your team first: the task sheet takes its lists from them, so a name is always written the same way.",
          "Then add the tasks. Keep each one small enough to finish in a week. 'Redo the website' is a project, 'write the contact page' is a task.",
          "Progress is a rough figure: 0%, 50% or 100% is enough. In the example, the website project shows 50% with one late task, so its status is 'At risk' even though the deadline is a month away.",
        ],
      },
      {
        h2: "The ten-minute Monday review",
        body: [
          "Open the Projects sheet and read only the red and orange lines. Ask one question per line: what is stopping this?",
          "Then open People. If one person has most of the late tasks, the problem is the workload, not the person. Move a task or move a date.",
          "A date that moves three times is usually a decision nobody has taken. Write the decision as a task, with a name.",
        ],
      },
      {
        h2: "When a shared file stops working",
        body: [
          "The file suits one person who keeps it up to date. Trouble starts when several people edit it, or when customers keep asking where things stand.",
          "If you follow jobs with a budget, use our job costing template. If tasks depend on each other, the Gantt chart template moves the dates for you.",
        ],
      },
    ],
    faq: [
      { q: "Can several people use this project tracker?", a: "Yes, if you upload it to Google Sheets or OneDrive. Agree on one rule: each person changes only their own tasks. Nobody is warned when a task changes, so keep the weekly review." },
      { q: "How is the progress of a project calculated?", a: "It is the average progress of its tasks. A project with one finished task and one untouched task shows 50%." },
      { q: "Does it have a Gantt chart?", a: "No. This file is a list of tasks by project. Our separate Gantt chart template draws the plan and links tasks together." },
    ],
  },

  "production-schedule-template": {
    navLabel: "Production schedule template",
    seoTitle: "Free Excel production schedule with station load per day · PRIONATION",
    metaDescription:
      "Free Excel production schedule template for workshops and bakeries: orders by station and day, hours left, and overloaded days in red before you promise a date.",
    badge: "Template · Production",
    tldr: "This free workbook plans what you make, on which station and on which day. It turns quantities into hours, using your own speed and setup time, and shows 14 days of load for up to 10 stations. Red days have more work than hours. It holds 500 orders and 100 products.",
    h1: "Free Excel production schedule that shows overloaded days",
    intro: ["A production plan fails when it lists quantities but not hours. Ten tables and ten shelves are not the same day of work, and the customer only hears about it when the date has passed."],
    sections: [
      {
        h2: "What is in the production schedule",
        body: [
          "One list of orders, one list of products, and a load chart.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Orders", "Order, product, quantity, station, day, quantity made", "Hours left, progress, status"],
            ["Load", "Stations and their hours per day, first day to show", "Hours planned per station, over 14 days"],
            ["Products", "Units per hour, setup time in minutes", "Nothing: these figures feed the other sheets"],
          ],
        },
      },
      {
        h2: "Turning orders into hours",
        body: [
          "Time one real batch of each product: how long to prepare the machine or the oven, then how many units come out in an hour. Guesses are nearly always too fast.",
          "In the example, 24 chairs at 2 an hour take 12 hours, plus 30 minutes of setup. The assembly station works 8 hours a day, so that day turns red: 12.5 hours do not fit.",
          "If a product goes through three stations, add three lines with the same order number. Each station then has its own day.",
        ],
      },
      {
        h2: "Using the load sheet before you promise a date",
        body: [
          "Type a start day in B3 and read across. Green fits, orange is above 80% of the day, red is over.",
          "Keep some orange days free on purpose. Breakdowns, sickness and urgent orders will use the time.",
          "At the end of each day, type what was really made. The hours left shrink, and late orders show in red the next morning.",
        ],
      },
      {
        h2: "A bakery, a workshop, a print shop",
        body: [
          "A station can be a machine, an oven, a bench or a person. A bakery would type 'deck oven' and 'shaping bench', with loaves per hour as the speed.",
          "If the plan depends on stock, use it with our bill of materials template. It tells you which parts are missing before the order reaches the workshop.",
        ],
      },
    ],
    faq: [
      { q: "Does this template move orders automatically?", a: "No. It shows the overload and you choose what to move. Automatic planning needs rules about priority, tools and staff, which a formula cannot guess." },
      { q: "Can I use it for a bakery?", a: "Yes. Use ovens and work benches as stations, and loaves or trays per hour as the speed. Add one line per product and per day." },
      { q: "How many days does the load chart show?", a: "Fourteen, starting from the day you type. Change that date to look further ahead." },
    ],
  },

  "vendor-comparison-template": {
    navLabel: "Vendor comparison template",
    seoTitle: "Free Excel vendor comparison: weighted score and 3-year cost · PRIONATION",
    metaDescription:
      "Free Excel vendor comparison template: score up to four vendors on your own criteria, rule out those missing a must-have, and compare their cost over three years.",
    badge: "Template · Buying",
    tldr: "This free workbook compares up to four vendors on 40 criteria. You give each criterion a weight, score each vendor from 0 to 5, and mark what is a must-have. The file gives a score, the cost over three years and a verdict. Ten criteria for choosing business software are already filled in.",
    h1: "Free Excel vendor comparison with weighted scores and real cost",
    intro: ["The best demo often wins, not the best fit. Writing your criteria before you see anything is the cheapest protection there is."],
    sections: [
      {
        h2: "What is in the vendor comparison",
        body: [
          "You type in two sheets and read the answer in the third.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Result", "The names of up to four vendors", "Score, must-haves missed, three-year cost, rank, verdict"],
            ["Scores", "Criteria, must-have or not, weight, score from 0 to 5", "Red cells where a must-have fails"],
            ["Costs", "Each cost: once, per month or per year", "The total over three years"],
          ],
        },
      },
      {
        h2: "Write the criteria before the first demo",
        body: [
          "Start with the ten criteria in the file, written for choosing software. Delete those that do not matter and add your own. For a supplier of goods, think of delivery time, minimum order and returns.",
          "Keep must-haves rare. If more than four lines are must-haves, every vendor will fail and you will end up ignoring the rule.",
          "Ask for a demo on your own example: one real order, with its exceptions. Score during the demo, not the next day.",
        ],
      },
      {
        h2: "Why the cheapest vendor can lose",
        body: [
          "In the example, vendor B costs 9,140 over three years, the lowest of the three. It is ruled out, because it does not let you export all your data.",
          "Vendor C scores 79% and costs 14,040. Vendor A scores 74% and costs 13,240. The 800 between them is the price of five points, and now you can decide whether they are worth it.",
          "An empty cost line is a question to send, not a zero. Setup, moving your data and later changes are the lines most often missing from a quote.",
        ],
      },
      {
        h2: "When no vendor fits",
        body: [
          "If every vendor misses the same must-have, the problem may not be the vendors. Your way of working may simply not exist as a product.",
          "Then compare a fourth column: a system built for that one job. Our guide to ERP or custom software explains when it makes sense, and when it does not.",
          "For a quick first sort of three products, start with our software comparison tool.",
        ],
      },
    ],
    faq: [
      { q: "How does weighted scoring work?", a: "Each score is multiplied by the weight of its criterion. The total is divided by the highest possible total, so a vendor with 5 everywhere gets 100%." },
      { q: "Can I use it to compare ERP or CRM software?", a: "Yes, the ten criteria in the file were written for business software. Add the jobs the software must do for you, one per line." },
      { q: "How many vendors should I compare?", a: "Three is usually enough, four at most. With more, drop those that fail a must-have before you ask for a demo." },
    ],
  },

  "kpi-dashboard-template": {
    navLabel: "KPI dashboard template",
    seoTitle: "Free Excel KPI dashboard: targets, trend and status · PRIONATION",
    metaDescription:
      "Free Excel KPI dashboard template: type one figure a month for each indicator and see what is on target, close or off target, with the change and the average.",
    badge: "Template · Management",
    tldr: "This free workbook follows up to 30 indicators over 12 months. You type a target and one figure a month. Choose a month and the dashboard shows each figure against its target, the change since the month before, the average and a colour. It has no macros and needs no email.",
    h1: "Free Excel KPI dashboard you can fill in ten minutes a month",
    intro: ["A dashboard is useful if it changes what you do on Monday. Most fail because they show forty figures and no target."],
    sections: [
      {
        h2: "What is in the KPI dashboard",
        body: [
          "One sheet to type in, one sheet to read.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Dashboard", "The month, from 1 to 12", "Target, this month, change, average, status"],
            ["Figures", "Indicators, better when higher or lower, target, one figure a month", "Nothing: it feeds the dashboard"],
          ],
        },
      },
      {
        h2: "Choose five to eight indicators, not thirty",
        body: [
          "Ask of each figure: if it is bad, who does what? If nobody would act, leave it out.",
          "Mix results and causes. Sales tell you how last month went. Orders delivered on time and days to answer a quote tell you how next month will go.",
          "The file has six examples for a small business: sales, new customers, orders on time, complaints, unpaid invoices and days of absence.",
        ],
      },
      {
        h2: "How to read the colours",
        body: [
          "Green means the target is reached. Orange means within 10% of it. Red is further away. For complaints or unpaid invoices, lower is better, and the file turns the rule around.",
          "In the example, March sales are above target, yet deliveries on time fall to 84% for a target of 95%, and unpaid invoices rise to 8,200. Sales look fine while trouble is building up.",
          "One red month is a question. Three in a row is a problem to put in an action plan.",
        ],
      },
      {
        h2: "Where the figures come from",
        body: [
          "The slow part is never the dashboard. It is finding the figures in the till, the accounts and three other files.",
          "If that takes more than an hour a month, or if two people get two different answers, a dashboard connected to your tools starts to make sense.",
        ],
      },
    ],
    faq: [
      { q: "What are good KPIs for a small business?", a: "Sales, margin, orders on time, unpaid invoices and new customers cover most needs. Add one that is specific to your trade, such as waste for a bakery." },
      { q: "Can the dashboard update itself?", a: "No. You type one figure per month. Automatic updates need a connection to your till, accounts or order system." },
      { q: "Does it include charts?", a: "No. Each line shows the target, the change and a colour, which fits on one page. Select a line on the Figures sheet and insert a chart if you want one." },
    ],
  },

  "work-order-template": {
    navLabel: "Work order template",
    seoTitle: "Free Excel work order template with a job register · PRIONATION",
    metaDescription:
      "Free Excel work order template: print a sheet for the technician, get it signed, and follow every job in a register with late work, hours and parts cost.",
    badge: "Template · Field work",
    tldr: "This free workbook prints a work order from a list of jobs. Choose a number and the page fills in: customer, address, work to do, technician and due date, with room for parts, times and signatures. The register follows 500 jobs and shows what is late, by technician.",
    h1: "Free Excel work order template, with a register of every job",
    intro: ["A paper work order does its job on site, then disappears in a van. The register is what keeps the hours, the parts and the invoice from disappearing with it."],
    sections: [
      {
        h2: "What is in the work order template",
        body: [
          "A page to print and two sheets to follow the work.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Work order", "The number of the job", "Customer, address, work, technician, due date"],
            ["Register", "One line per job, then hours and parts once it is done", "Done, late, today or open"],
            ["Technicians", "Names", "Jobs to do, late, done, hours, cost of parts"],
          ],
        },
      },
      {
        h2: "From the phone call to the signed page",
        body: [
          "Write each request in the register straight away, even if the date is not fixed. A job that only exists in someone's memory is the one that gets forgotten.",
          "Choose the number on the Work order sheet, then print it or save it as a PDF to send by phone.",
          "On site, the technician notes the parts, the times and the result. The customer signs. That signature settles most arguments about an invoice.",
        ],
      },
      {
        h2: "What to write in 'Work to do'",
        body: [
          "Describe the problem and the expected result, not the repair: 'oven door does not close, must hold at 250 degrees'. The technician decides how.",
          "Add what will save a second trip: the model, the floor, the access code, the person to ask for.",
          "In the example, the yearly boiler check was due on 28 December and has no 'done' date, so it shows as late. Nina's line on Technicians shows it too.",
        ],
      },
      {
        h2: "From work order to invoice",
        body: [
          "Once a week, filter the register on 'Done' and compare it with your invoices. Jobs finished but never invoiced are common when paper travels slowly.",
          "For machines that need regular care, use our maintenance log: it tells you when the next service is due.",
        ],
      },
    ],
    faq: [
      { q: "What should a work order include?", a: "A number, the customer and address, the work to do, who does it, the due date, the parts used, the times and a signature. This template has all of them." },
      { q: "Can technicians fill it in on a phone?", a: "Only with difficulty. Send a PDF to read on site, and type the results in the register afterwards. Filling in on a phone needs an app." },
      { q: "What is the difference between a work order and a quote?", a: "A quote tells the customer the price before they accept. A work order tells your team what to do once they have." },
    ],
  },

  "action-plan-template": {
    navLabel: "Action plan template",
    seoTitle: "Free Excel action plan template: goals, actions, owners · PRIONATION",
    metaDescription:
      "Free Excel action plan template: three to five measurable goals, the actions behind each one, who does them and by when, with late actions shown in red.",
    badge: "Template · Management",
    tldr: "This free workbook links each goal to the actions that should reach it. A goal has a starting figure, a target and a deadline. An action has one person and one date. The file shows how much of each goal is reached and which actions are late. It holds 20 goals and 300 actions.",
    h1: "Free Excel action plan template: goals, actions, names and dates",
    intro: ["January plans rarely fail because the goals are wrong. They fail because nobody knows, in March, who was supposed to do what."],
    sections: [
      {
        h2: "What is in the action plan",
        body: [
          "Two sheets, so the plan stays readable.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Goals", "Goal, how you measure it, start, target, today's figure, deadline", "Share reached, number of actions, done, late, status"],
            ["Actions", "Goal, action, person, start, due date, date done", "Days left and status"],
          ],
        },
      },
      {
        h2: "Write goals you can measure",
        body: [
          "'Improve customer service' cannot be checked. 'Answer quotes in 2 days instead of 5' can. Type the figure you have today: without it, nobody can tell whether you moved.",
          "Three to five goals are enough for a small company. The file accepts 20, but that is not advice.",
          "In the example, the time to answer a quote has gone from 5 days to 4, for a target of 2. The goal is 33% reached.",
        ],
      },
      {
        h2: "One action, one name, one date",
        body: [
          "An action with two names belongs to nobody. Choose one person; the others help.",
          "Start with a verb and describe something you can see when it is finished: 'write a standard price list', not 'work on prices'.",
          "If all the actions of a goal are done and the figure has not moved, the actions were the wrong ones. That is useful to know in March rather than in December.",
        ],
      },
      {
        h2: "Fifteen minutes a week",
        body: [
          "Look only at the red and orange lines. Each late action has three ways out: do it this week, change the date, or drop it. Write which one.",
          "Update the 'Now' column once a month. To follow the same figures all year, use our KPI dashboard.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between an action plan and a project tracker?", a: "An action plan starts from a goal and a figure to move. A project tracker starts from a piece of work to deliver. Use the action plan to decide, and the tracker to follow the larger pieces of work." },
      { q: "How do I write a good action?", a: "Use a verb, a visible result, one name and one date. If it takes more than a month, split it." },
      { q: "Can I print it?", a: "Yes. Both sheets print in landscape and fit the width of an A4 page." },
    ],
  },

  "price-calculator-template": {
    navLabel: "Price calculator template",
    seoTitle: "Free Excel price calculator: full cost, margin, price list · PRIONATION",
    metaDescription:
      "Free Excel selling price calculator: materials, work time and overheads give the full cost and the price to charge. Shows products sold at a loss. No email.",
    badge: "Template · Finance",
    tldr: "This free workbook works out the selling price of up to 100 products or services. It adds materials, working time and a share of your overheads, then the margin you want and the card fee. It compares the result with your price today and turns products sold at a loss red. It also prints a price list.",
    h1: "Free Excel price calculator: what to charge, and what you really earn",
    intro: ["Doubling the cost of materials is how many small businesses set a price. It works until a product takes an hour to make."],
    sections: [
      {
        h2: "What is in the price calculator",
        body: [
          "Type your costs once, then one line per product.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Prices", "Materials, minutes of work, margin wanted, price today", "Full cost, price to charge, real margin, status"],
            ["Price list", "Nothing", "A clean list with tax, ready to print"],
            ["Settings", "Cost of an hour, monthly overheads, productive hours, tax, card fee", "Overheads per hour of work"],
          ],
        },
      },
      {
        h2: "How the selling price is calculated",
        body: [
          "Full cost = materials + working time + a share of overheads. Overheads are rent, energy, insurance and software. Divide them by the hours your team really sells or produces, not by the hours it is paid.",
          "Price before tax = full cost divided by (1 - margin - card fee). A 35% margin means 35% of the price, not 35% added to the cost. Mixing up the two is the most common pricing mistake.",
          "In the example, 3,200 of overheads over 320 hours add 10 to each hour of work.",
        ],
      },
      {
        h2: "The product that loses money",
        body: [
          "The picture frame in the example uses 6 of materials and sells for 18, which looks comfortable. With 25 minutes of work and its share of the rent, it costs 19.33. Each sale loses money.",
          "A red product has four ways out: a higher price, less time, cheaper materials, or the end of the product. Some are worth keeping because they bring customers, but then it is a choice.",
          "Time the work once with a phone. Almost everyone guesses too low.",
        ],
      },
      {
        h2: "What the calculation does not know",
        body: [
          "It gives the price you need, not the price customers will accept. Compare it with three competitors before printing the list.",
          "If your prices change with each order because of size, options or quantity, a fixed list is not enough. That is when companies ask for a quoting tool of their own.",
          "To test one price without opening a file, use our online selling price calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between margin and markup?", a: "Margin is a share of the price, markup is a share of the cost. Something that costs 60 and sells for 100 has a margin of 40% and a markup of 67%." },
      { q: "How do I price a service?", a: "Leave the materials at zero and type the minutes, travel included. The hourly cost and the overheads do the rest." },
      { q: "Can I use it for resale?", a: "Yes. Type the purchase price as materials, and the minutes spent receiving, storing and selling one item." },
    ],
  },

  "business-budget-template": {
    navLabel: "Business budget template",
    seoTitle: "Free Excel business budget template: budget vs actual · PRIONATION",
    metaDescription:
      "Free Excel business budget template for 12 months: income and costs planned, actual figures beside them, the gap since January and a result for each month.",
    badge: "Template · Finance",
    tldr: "This free workbook holds a 12-month budget of up to 50 lines. You type what you expect, then the real figure when each month closes. Choose a month and it shows the gap for that month and since January, with lines more than 5% off in red, plus the result of each month.",
    h1: "Free Excel business budget template: planned, actual and the gap",
    intro: ["A budget written in January and opened again in December is a souvenir. The useful part is the comparison, once a month, while you can still change something."],
    sections: [
      {
        h2: "What is in the budget template",
        body: [
          "Four sheets: two to type in, two to read.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Comparison", "The month, from 1 to 12", "Budget, actual and gap, for the month and since January"],
            ["Budget", "Lines of income and cost, one amount per month", "The total for the year"],
            ["Actual", "One real figure per line and per month", "The total for the year"],
            ["Year", "Nothing", "Income, costs and result, month by month"],
          ],
        },
      },
      {
        h2: "How to build the budget",
        body: [
          "Start from last year's accounts. Copy each line, then correct what you know will change: a rent rise, a new employee, a customer who left.",
          "Put each cost in the month you pay it. Insurance paid in March belongs in March, not in twelve equal parts.",
          "Plan income with care. If you are not sure of a sale, leave it out: a pleasant surprise is easier to manage than a missing one.",
        ],
      },
      {
        h2: "Reading the gap",
        body: [
          "Look at the gap since January, not only the month. A bill that arrives late makes one month look good and the next one bad.",
          "In the example, purchases reach 24,000 after two months for a budget of 22,000, while online sales are 2,200 above plan. More sales mean more purchases: the red line is not a mistake, but the budget should be updated.",
          "Energy is 17% over and no sale explains it. That is the line to act on.",
        ],
      },
      {
        h2: "Budget, cash flow and accounts",
        body: [
          "A budget tells you whether you will make money. It does not tell you whether the money will be there on the day wages are due: use our cash flow forecast for that.",
          "The figures here are for managing the business. They do not replace the accounts your accountant prepares.",
        ],
      },
    ],
    faq: [
      { q: "Should amounts include tax?", a: "Use amounts before VAT or GST if you can claim it back. Otherwise, type what you really pay." },
      { q: "What is a good margin of error for a budget?", a: "The file turns orange up to 5% and red above it. For a small line, 5% means little: look at the amount as well." },
      { q: "How often should I update it?", a: "Type the real figures once a month. Review the budget itself every quarter, and keep a copy of the first version." },
    ],
  },

  "attendance-sheet-template": {
    navLabel: "Attendance sheet template",
    seoTitle: "Free Excel attendance sheet with time in and time out · PRIONATION",
    metaDescription:
      "Free Excel attendance sheet with time in and time out: hours worked, minutes late, absences, sick days and leave per person each month, plus a page to sign.",
    badge: "Template · Team",
    tldr: "This free workbook records who came, when they arrived and when they left. It works out hours less the break and the minutes late, then adds up days present, absences, sick days and leave for each person and month. It includes a sign-in page to print. It holds 50 people and 1,500 lines.",
    h1: "Free Excel attendance sheet with time in, time out and lateness",
    intro: ["Counting attendance from a notebook at the end of the month takes an evening, and always starts an argument about one Tuesday. Typed daily, it takes two minutes."],
    sections: [
      {
        h2: "What is in the attendance sheet",
        body: [
          "A daily log, a monthly summary and a page to print.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Log", "Date, name, status, time in, time out, break", "Hours worked and minutes late"],
            ["Month", "First day of the month, names, usual start time", "Days present, times late, absences, sick days, leave, hours"],
            ["Sign-in sheet", "The date", "The list of names, with room to sign"],
          ],
        },
      },
      {
        h2: "Setting it up",
        body: [
          "On Month, type your team and each person's usual start time. Lateness is measured against that time.",
          "On Log, add one line per person and per day. Type times as 8:30. For an absence, choose the status and leave the times empty.",
          "Night work is handled: from 22:00 to 6:00 with a 30-minute break, the file counts 7.5 hours.",
        ],
      },
      {
        h2: "What the month tells you",
        body: [
          "Look for patterns rather than single days. Someone late every Monday may have a transport problem you can solve by moving a shift.",
          "In the example, Nina arrives at 8:12 for a start at 8:00: the log shows 12 minutes late, in red. The month adds them up.",
          "Before you deduct pay for lateness, check your country's labour law. Many limit what an employer may do.",
        ],
      },
      {
        h2: "Attendance, timesheet or roster?",
        body: [
          "This file answers 'who was here?'. To know which project the hours went to, use the timesheet template. To plan the coming weeks, use the staff roster.",
          "Some countries ask employers to record working time and keep it for years. A file anyone can change is weak proof, so keep the signed pages.",
        ],
      },
    ],
    faq: [
      { q: "How are hours calculated in Excel?", a: "Time out minus time in, minus the break. The file also handles shifts that end after midnight." },
      { q: "Can employees sign in by themselves?", a: "Only on the printed page. A file cannot check who is typing, or at what time." },
      { q: "How many employees can it follow?", a: "Fifty people and 1,500 lines. With 20 people working 22 days, that is about three months, so start a new copy each quarter." },
    ],
  },

  "packing-list-template": {
    navLabel: "Packing list template",
    seoTitle: "Free Excel packing list template: weight and volume · PRIONATION",
    metaDescription:
      "Free Excel packing list template: boxes, pieces, net and gross weight, volume in m³ and the volumetric weight your carrier may charge. Ready to print.",
    badge: "Template · Shipping",
    tldr: "This free workbook prepares a packing list for a shipment of up to 100 lines. Type what is in each kind of box, its weight and its size. It totals the boxes, pieces, net and gross weight and volume, and works out the volumetric weight that carriers often charge. Both pages print.",
    h1: "Free Excel packing list template that adds up weight and volume",
    intro: ["A shipment held at customs, or an invoice from the carrier twice as high as planned, often starts with a packing list filled in at the last minute."],
    sections: [
      {
        h2: "What is in the packing list",
        body: [
          "One sheet for the goods, one for the shipment.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Packing list", "Item, reference, boxes, pieces, weights, sizes", "Total pieces, net and gross kilos, cubic metres"],
            ["Shipment", "Sender, recipient, order number, carrier, divisor", "Totals, volumetric weight, weight likely to be charged"],
          ],
        },
      },
      {
        h2: "Net, gross and volumetric weight",
        body: [
          "Net weight is the goods alone. Gross weight adds the box, the filling and the pallet. The file turns red if the gross weight is lower than the net one, a common typing mistake.",
          "Volumetric weight turns size into kilos: volume in cubic centimetres, divided by a figure set by the carrier. 5000 and 6000 are common. Ask yours.",
          "In the example, the boxes weigh 157 kg but take up 2.18 m³. Divided by 5000, that is 436 kg, and carriers usually charge the higher figure. Taking the chairs apart would save more than a discount.",
        ],
      },
      {
        h2: "What a packing list must show",
        body: [
          "Number and date, sender, recipient, order or invoice number, number of boxes, contents, weights and sizes. Number the boxes and write the same marks on them.",
          "For an export, the quantities and descriptions must match the commercial invoice exactly. Your customs broker will tell you what else the destination country asks for.",
          "Put one copy in a marked box, give one to the driver and email one to the customer.",
        ],
      },
      {
        h2: "Packing list or delivery note?",
        body: [
          "A delivery note proves what was handed over and is signed by the customer. A packing list tells the carrier and customs what is inside each box. Many shipments need both, and we have a template for each.",
        ],
      },
    ],
    faq: [
      { q: "Is a packing list the same as an invoice?", a: "No. An invoice shows prices and asks for payment. A packing list shows boxes, weights and sizes, without prices." },
      { q: "How do I calculate the volume of a shipment?", a: "Length x width x height in centimetres, divided by 1,000,000, gives cubic metres for one box. The file multiplies it by the number of boxes." },
      { q: "Can I print the packing list on A4?", a: "Yes. Both sheets print in landscape and fit the width of the page." },
    ],
  },

  "bill-of-materials-template": {
    navLabel: "Bill of materials template",
    seoTitle: "Free Excel bill of materials: cost and parts to buy · PRIONATION",
    metaDescription:
      "Free Excel bill of materials (BOM) template: parts per product with waste, cost of one unit, how many you can make from stock, and what to buy for the plan.",
    badge: "Template · Production",
    tldr: "This free workbook lists the parts of each product you make, waste included. It gives the cost of parts for one unit, how many units your stock allows, and what to buy for your production plan. It holds 100 products, 300 parts and 1,000 lines, and opens in Excel and Google Sheets.",
    h1: "Free Excel bill of materials: cost per product and parts to buy",
    intro: ["You find out that a screw is missing when the table is half built. A bill of materials moves that discovery to the day you plan the work."],
    sections: [
      {
        h2: "What is in the bill of materials",
        body: [
          "Three sheets linked by the part code.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Products", "Product, quantity to make", "Cost of parts, how many the stock allows, status"],
            ["Materials per product", "Product, part, quantity for one, waste", "Cost, quantity for the plan, units possible"],
            ["Parts", "Code, part, supplier, price, stock", "Needed, to buy, cost to buy"],
          ],
        },
      },
      {
        h2: "Building your first bill of materials",
        body: [
          "Take one finished product and write down everything in it, including glue, packaging and labels. Small parts stop production as surely as large ones.",
          "Type the quantity for one unit and the waste. A board cut with 10% of offcuts costs 10% more, and that is often where the margin goes.",
          "In the example, one oak table uses 1.2 m² of board plus 10% waste, four legs, screws and varnish. Its parts cost 98.67 before any work.",
        ],
      },
      {
        h2: "What can we make today?",
        body: [
          "For each part, the file divides the stock by the quantity one unit needs. The lowest result decides.",
          "The example plans 10 tables. Board would allow 15, varnish 19, but the 30 legs in stock allow only 7. The Parts sheet says it plainly: buy 10 legs.",
          "Each product is checked against the whole stock. If two products share a part, trust the To buy column, which adds up both.",
        ],
      },
      {
        h2: "One level, and its limits",
        body: [
          "This is a single-level list: a product is made of parts. If a part is itself assembled from other parts, type its components directly in the product.",
          "For the cost of work and overheads, take the parts cost to our price calculator. For dates and machines, use the production schedule.",
        ],
      },
    ],
    faq: [
      { q: "What does BOM mean?", a: "Bill of materials: the full list of parts and quantities needed to make one unit of a product." },
      { q: "How do I include waste?", a: "Type a percentage beside the quantity. 10% on 1.2 m² means 1.32 m² is counted in the cost and in the purchases." },
      { q: "Does it update my stock?", a: "No. Type the stock on the Parts sheet. Our free inventory template follows stock in and out." },
    ],
  },

  "bank-reconciliation-template": {
    navLabel: "Bank reconciliation template",
    seoTitle: "Free Excel bank reconciliation: finds the missing lines · PRIONATION",
    metaDescription:
      "Free Excel bank reconciliation template: paste the bank statement and your books, and see which lines match, which are missing and why the balances differ.",
    badge: "Template · Finance",
    tldr: "This free workbook compares a bank statement with your own books, up to 500 lines on each side. It matches lines with the same reference and amount, shows what is missing on each side, and explains the difference between the two balances. When the difference is zero, the month is closed.",
    h1: "Free Excel bank reconciliation that finds the missing lines",
    intro: ["The bank says one figure, your books say another, and both are right. The gap is a handful of lines, and the work is finding them."],
    sections: [
      {
        h2: "What is in the bank reconciliation",
        body: [
          "Two lists and one page of answers.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Result", "The two closing balances", "Corrected balances, difference, lines to check"],
            ["Bank", "The lines of the statement", "Matched, or missing in the books"],
            ["Books", "Your own records", "Matched, or not at the bank yet"],
          ],
        },
      },
      {
        h2: "How to reconcile a month",
        body: [
          "Download the statement from your bank and paste the lines on the Bank sheet. Do the same with your records on Books. Money going out is negative on both sides.",
          "Give each line a reference that exists on both sides: the invoice number, the cheque number, the payout number. Without it, the file can only ask you for one.",
          "Type the two closing balances on Result. The file corrects each one with the lines missing on that side, and compares them.",
        ],
      },
      {
        h2: "Reading the example",
        body: [
          "The bank shows 5,641.90 and the books 5,980.40. Two records have not reached the bank: a payment of 460 to the timber yard and an invoice of 780. One bank fee of 18.50 is not in the books.",
          "Corrected, both sides show 5,961.90 and the difference is zero. The only thing left to do is record the fee.",
          "Two identical payments are not confused: if the bank has one and your books have two, the second one is flagged.",
        ],
      },
      {
        h2: "When the difference does not go away",
        body: [
          "Look for an amount typed the wrong way round: a difference that can be divided by 9 is often two swapped digits. Look for half the difference with the wrong sign. Then check the opening balance.",
          "Card payouts are the usual trap: the bank receives sales less the fee. Record the sales and the fee on two lines of your books, and the payout as one amount.",
          "If reconciling takes more than half a day a month, the matching itself can be automated.",
        ],
      },
    ],
    faq: [
      { q: "How often should I reconcile?", a: "Once a month at least. Weekly if you have many payments: a mistake is easier to find among 50 lines than among 500." },
      { q: "Why does a line not match when I can see it on both sides?", a: "The reference or the amount is different. Check spaces, a missing zero or cents. Both must be identical." },
      { q: "Does it replace accounting software?", a: "No. It checks the bank side of your books. Your accountant will still need the accounts themselves." },
    ],
  },

  "skills-matrix-template": {
    navLabel: "Skills matrix template",
    seoTitle: "Free Excel skills matrix: who can do what, and training · PRIONATION",
    metaDescription:
      "Free Excel skills matrix template for a team: who can do each job alone, which skills depend on one person, and which certificates need renewing soon.",
    badge: "Template · Team",
    tldr: "This free workbook shows who can do what, from 0 (no) to 4 (can teach), for 40 people and 12 skills. You say how many people each skill needs, and it shows what is covered and what is at risk. A third sheet plans training and warns 60 days before a certificate ends.",
    h1: "Free Excel skills matrix: see where one absence would stop you",
    intro: ["Every small company has a job only one person can do. You usually learn which one on the day that person is ill."],
    sections: [
      {
        h2: "What is in the skills matrix",
        body: [
          "Three sheets, filled in once and reviewed twice a year.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Skills", "Skill, number of people needed", "Who can do it alone, who is learning, status"],
            ["Matrix", "Names, jobs, a level from 0 to 4", "How many skills each person masters"],
            ["Training", "Course, planned date, date done, valid until", "Planned, late, valid, to renew, expired"],
          ],
        },
      },
      {
        h2: "Choosing the twelve skills",
        body: [
          "List what would stop the business if nobody could do it tomorrow: opening the shop, running payroll, driving the van, restarting the server. Leave out what anyone can learn in an hour.",
          "Say how many people each one needs. Two is a good rule for anything done daily, because one can be on holiday while the other is ill.",
        ],
      },
      {
        h2: "Setting levels without upsetting anyone",
        body: [
          "Explain that the matrix describes tasks, not people's worth. 0 is no, 1 is learning, 2 is with help, 3 is alone, 4 can teach.",
          "Ask each person to place themselves, then agree on it together. Levels decided alone in an office are often wrong, and always resented.",
          "In the example, only Alex can drive the van alone and two people are needed. Sam is at level 2, so the cheapest solution is a few hours with Alex rather than a new hire.",
        ],
      },
      {
        h2: "Certificates that end",
        body: [
          "First aid, food hygiene, electrical work, forklift licences: some training is valid for a limited time. Type the end date and the line turns orange 60 days before.",
          "Check the exact duration for your country and your trade. The file reminds you, but it does not know the law.",
        ],
      },
    ],
    faq: [
      { q: "What is a skills matrix?", a: "A table with people in rows and skills in columns. It shows who can do what, and where the company depends on one person." },
      { q: "How often should I update it?", a: "Twice a year, and each time someone joins, leaves or finishes a course." },
      { q: "Can it hold more than 12 skills?", a: "Not in this file. Make one copy per team or per site: a matrix with 40 columns is no longer read." },
    ],
  },

  "booking-schedule-template": {
    navLabel: "Booking schedule template",
    seoTitle: "Free Excel booking schedule that spots double bookings · PRIONATION",
    metaDescription:
      "Free Excel booking template for rooms, vehicles and equipment: double bookings turn red, a day view shows what is free, and hours and amounts add up by month.",
    badge: "Template · Planning",
    tldr: "This free workbook records bookings of rooms, vehicles, machines or tables. When two bookings overlap, both lines turn red. A day view shows what is free hour by hour from 8:00 to 21:00, and each month adds up hours and amounts. It holds 15 resources and 1,000 bookings.",
    h1: "Free Excel booking schedule that spots double bookings",
    intro: ["Two people, one van, Monday at ten. A shared calendar shows the clash if somebody looks. This file shows it even if nobody does."],
    sections: [
      {
        h2: "What is in the booking schedule",
        body: [
          "One list to fill in and two views.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Bookings", "Date, from, to, resource, customer, phone", "Hours, amount, double bookings"],
            ["Day", "The date to look at", "What is taken, hour by hour"],
            ["Resources", "Names, price per hour if you have one", "Hours and amount of the month"],
          ],
        },
      },
      {
        h2: "How the double booking check works",
        body: [
          "Each new line is compared with every other booking of the same resource on the same day. If the times overlap, both lines turn red.",
          "Bookings that follow each other are fine: in the example, the meeting room goes from one customer to the next at 11:00 without an alert. The van is booked from 8:00 to 12:00 and from 10:00 to 14:00, and both lines are red.",
          "If you need time to clean or refuel between two bookings, include it in the end time.",
        ],
      },
      {
        h2: "Answering 'is it free?' on the phone",
        body: [
          "Keep the Day sheet open and type the date. A square means taken. The free hours are visible at once, for all your resources.",
          "Write the phone number in the list. When something changes, you will have to call.",
        ],
      },
      {
        h2: "When customers want to book by themselves",
        body: [
          "The file works while one person answers requests. It cannot be online, take a deposit or send a confirmation.",
          "For simple appointments, try a ready-made booking tool first: several have a free plan. A system of your own makes sense when the rules are yours, such as equipment and a driver together, or prices by season.",
        ],
      },
    ],
    faq: [
      { q: "Can I use it for a restaurant or a hotel?", a: "For a few tables or a meeting room, yes. Hotels need nights rather than hours, and a restaurant needs turns per table: use a tool made for them." },
      { q: "Can several people add bookings?", a: "Yes, in Google Sheets or OneDrive. The red lines appear for everyone, but nothing stops two people from typing at the same moment." },
      { q: "Does it handle bookings after midnight?", a: "Use two lines, one up to 23:59 and one from 0:00 on the next day." },
    ],
  },
};
