import type { SectionContent } from "./types";

// /templates pages: one free workbook per page, built by scripts/make-templates.py
// (stock: scripts/make-stock-template.py). The preview comes from the same data.
export const templatesEn: SectionContent = {
  "stock-inventory-template": {
    navLabel: "Excel inventory template",
    seoTitle: "Free Excel inventory template: stock in, out and reorder alerts · PRIONATION",
    metaDescription:
      "Download a free Excel inventory template with formulas. Record stock in and out, see the quantity left for each item, and what to reorder. No email needed.",
    badge: "Template · Stock",
    tldr: "This free workbook keeps your item list on one sheet and every movement on another. The quantity in stock, and the items to reorder, are calculated for you. It holds 300 items and 2,000 movements, and opens in Excel, Google Sheets and LibreOffice.",
    h1: "Free Excel inventory template with stock in, stock out and reorder alerts",
    intro: ["Most stock files go wrong for one reason: people type over the quantity. In this one, nobody edits the quantity. You write what came in and what went out, and the file does the sum."],
    sections: [
      {
        h2: "What is in the inventory template",
        body: ["Three sheets, with three example items you can delete."],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Items", "Code, name, unit, opening stock, reorder level", "In, out, corrections, quantity in stock, what to do"],
            ["Movements", "Date, item code, type, quantity, note", "Nothing: it is your record"],
            ["Ten questions", "Yes or no", "Whether a spreadsheet is still enough for you"],
          ],
        },
      },
      {
        h2: "How to set it up in 20 minutes",
        body: [
          "Give every item a short code, such as A001, and never use a code twice. Count what is on the shelf today and write it as the opening stock.",
          "Set the reorder level: what you use while you wait for a delivery, plus a margin. If you sell 5 bags a week and the supplier needs a week, 5 is too low and 8 is safer.",
          "From then on, only touch the Movements sheet. One line for a delivery, a sale, a loss or a correction. When a count does not match, add a correction line instead of changing old lines, so you can see later what happened.",
        ],
      },
      {
        h2: "The formula behind the stock count",
        body: [
          "Stock is opening stock, plus deliveries, minus sales and losses, plus corrections. Each total uses SUMIFS on the Movements sheet, for example: =SUMIFS(Movements!D:D, Movements!B:B, A5, Movements!C:C, \"Delivery\").",
          "The To do column compares the result with the reorder level. A negative stock shows 'Check the count': a delivery was probably never written down.",
        ],
      },
      {
        h2: "When an Excel stock file stops working",
        body: [
          "A file works well for one person, one place and a few hundred items. It struggles when two people update it on the same day, when one sale uses several ingredients or parts, or when the till and the file both need the same sale typed in.",
          "At that point compare stock apps first. If none follows the way you work, look at what a custom inventory system does and costs before you ask for quotes.",
          "When an item reaches its minimum, write the order with our free purchase order template: it prints the page and tracks what has arrived.",
          "If you make what you sell, our free bill of materials template turns an order into a list of parts to buy.",
        ],
      },
    ],
    faq: [
      { q: "Does the inventory template work in Google Sheets?", a: "Yes. Upload the .xlsx file to Google Drive and open it with Google Sheets. The formulas used in the stock file exist in both." },
      { q: "Can I add more than 300 items?", a: "Yes. Copy the last row of the Items sheet downwards so the grey formulas follow. If you need more than 2,000 movements a year, start a new file each year with the closing stock as the opening stock." },
      { q: "Can it handle several warehouses?", a: "Not well. You can keep one file per place, but moving stock between them means writing two lines in two files. That is one of the signs that you need a real stock tool." },
      { q: "Is the template really free?", a: "Yes. No email, no account, no locked cells. Change it as you like." },
    ],
  },

  "customer-list-template": {
    navLabel: "Excel CRM template",
    seoTitle: "Free Excel CRM template: customer list and follow-up dates · PRIONATION",
    metaDescription:
      "A free Excel CRM template for a small team: customer list, status, next step with its date, and a log of every call and email. Download it without giving an email.",
    badge: "Template · Customers",
    tldr: "This free workbook is a simple CRM in Excel: 500 customers, a status for each, a next step with a date, and a log of 2,000 calls, emails and meetings. A grey column tells you every morning who is overdue for a follow-up.",
    h1: "Free Excel CRM template: customer list, status and follow-up reminders",
    intro: ["A list of names and phone numbers does not bring sales. What helps is knowing who to call today and what was said last time. That is what this file is built around."],
    sections: [
      {
        h2: "What is in the CRM template",
        body: ["Three working sheets and a short help page."],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Customers", "Company, contact, status, expected value, next step and date", "Date of last contact, and To do: overdue, today, this week, later"],
            ["Contacts", "Date, customer code, phone or email or meeting, what was said", "Nothing: it is your history"],
            ["Summary", "Nothing", "Number of customers and expected value for each status, overdue follow-ups"],
          ],
        },
      },
      {
        h2: "How to use it every day",
        body: [
          "Start with the customers you talked to this month, not with your whole address book. For each one, choose a status: Prospect, Quote sent, Customer or Lost.",
          "Always write a next step and a date, even if it is 'call again in March'. A customer without a next date is a customer you will forget.",
          "Each morning, filter the To do column on Overdue and Today. After each call, add a line on the Contacts sheet and move the date forward.",
        ],
      },
      {
        h2: "Three mistakes that ruin a customer file",
        body: [
          "The same company entered twice. Search for the name before you add a line, and keep one code per company.",
          "Free text in the status. The list is locked to four choices on purpose: with fifteen statuses, nobody can read the summary.",
          "A copy on every computer. Keep one file in a shared folder, and agree on who updates it.",
          "The file holds personal data. Keep it in a place only your team can open, and delete people who ask you to.",
        ],
      },
      {
        h2: "When Excel is no longer enough as a CRM",
        body: [
          "Move on when several salespeople need the file at once, when nobody writes the calls down because it takes too long, or when the quote, the job and the invoice live in three other files.",
          "A ready-made CRM is usually the next step. If your sale leads straight into a job, a delivery or a stock movement, read what a custom CRM costs and when it makes sense.",
          "When someone on the list asks for a price, our free quote template prints the offer and shows you when to follow up.",
          "To follow amounts and compare sales with a target, use our free sales tracker.",
        ],
      },
    ],
    faq: [
      { q: "Can Excel be used as a CRM?", a: "Yes, for one or two people and a few hundred customers. Excel keeps the list and the dates well. It does not send reminders, does not record emails by itself and does not handle several people typing at once as well as a CRM does." },
      { q: "Which version of Excel do I need?", a: "Excel 2019, Excel for Microsoft 365, or a newer version, because the last contact date uses the MAXIFS function. Google Sheets and LibreOffice also work." },
      { q: "Can I import my customers from another file?", a: "Yes. Copy each column and paste it with 'values only' into the matching white column. Give each company a code afterwards." },
      { q: "Can I change the statuses?", a: "Yes, in Data, then Data Validation, on the Status column. If you rename 'Lost', change it in the To do formula too, because the file ignores lost customers." },
    ],
  },

  "invoice-tracker-template": {
    navLabel: "Excel invoice tracker",
    seoTitle: "Free Excel invoice tracker: payments, due dates, days late · PRIONATION",
    metaDescription:
      "Free Excel invoice tracker with formulas: due dates, part payments, balance still due and days late, plus a summary of who owes you what. No email needed.",
    badge: "Template · Payments",
    tldr: "This free workbook follows your invoices until they are paid. Write the invoice once, then each payment. The file works out the balance, the due date and the days late, and groups what you are owed by age. It holds 1,000 invoices and 1,500 payments.",
    h1: "Free Excel invoice tracker: what is paid, what is due and what is late",
    intro: ["Late payments are often nobody's job. Fifteen minutes a week with a clear list is enough to change that, and this file gives you the list."],
    sections: [
      {
        h2: "What is in the invoice tracker",
        body: ["Invoices and payments are on separate sheets, so a customer can pay in several parts without breaking anything."],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Invoices", "Number, customer, date, payment terms, amount", "Paid, still due, due date, days late, status"],
            ["Payments", "Date, invoice number, amount, how it was paid", "Nothing: it is your record"],
            ["Summary", "One customer name, if you want their balance", "Invoiced, received, still due, and late amounts at 30, 60 and more than 60 days"],
          ],
        },
      },
      {
        h2: "A weekly routine for late invoices",
        body: [
          "Pick a fixed moment, for example Monday at 9. Add the payments that came in, then sort the Invoices sheet by days late.",
          "Call the oldest first. Ask one question: 'On which day will it be paid?' Write the answer in your diary, not in your head.",
          "Look at the Summary. If the amount more than 60 days late grows every month, the problem is not one customer: it is your terms or how early you chase.",
        ],
      },
      {
        h2: "How the days late are calculated",
        body: [
          "Due date is the invoice date plus the terms in days. Days late is today's date minus the due date, and only when something is still owed: =IF(AND(G5>0, TODAY()>H5), TODAY()-H5, 0).",
          "Because it uses today's date, the file updates every time you open it. You do not need to change anything.",
        ],
      },
      {
        h2: "What this file does not do",
        body: [
          "It does not create invoices, and it does not replace your accounting software. In several European countries, invoices between businesses are moving to official electronic formats, so check the e-invoicing deadlines for 2027 before you choose a tool.",
          "If customers keep asking 'did you get my payment?' or 'can you resend the invoice?', the missing piece is not a better spreadsheet. It is a place where they can look themselves, such as a custom client portal.",
          "If you still need to make the invoice itself, our free invoice template prints it and keeps the same kind of register.",
        ],
      },
    ],
    faq: [
      { q: "Can I record part payments?", a: "Yes. Add one line per payment with the same invoice number. The status shows 'Part paid' until the balance is zero, or 'Overdue' once the due date has passed." },
      { q: "How do I handle a credit note?", a: "Add it on the Payments sheet as a payment with the word 'credit note' in the note. The balance goes down in the same way." },
      { q: "Does it work with several currencies?", a: "No. Keep one file per currency, or the totals will mix them." },
      { q: "Can I send reminders from Excel?", a: "Not from this file. It tells you who to contact. The email or the call is up to you, and a call works better for old invoices." },
    ],
  },

  "order-tracker-template": {
    navLabel: "Excel order tracker",
    seoTitle: "Free Excel order tracker: status, promised date, late alerts · PRIONATION",
    metaDescription:
      "Track customer orders in a free Excel template: status, total, promised date, days left and an alert when an order runs late. Monthly summary included.",
    badge: "Template · Orders",
    tldr: "This free workbook lists every customer order with its status and the date you promised. It shows the days left, turns red when an order is late, and adds up orders by status and by month. It holds 1,500 lines.",
    h1: "Free Excel order tracker with statuses, promised dates and late alerts",
    intro: ["Orders get lost between the phone, the inbox and the workshop. One list with one date per order fixes most of it, as long as everyone uses the same list."],
    sections: [
      {
        h2: "What is in the order tracker",
        body: ["One sheet to fill in and one to read."],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Orders", "Number, date, customer, item, quantity, price, promised date, status", "Total, days left, alert: late, due soon, on time, done"],
            ["Summary", "The year", "Orders and value for each status, late orders, orders and value month by month"],
          ],
        },
      },
      {
        h2: "How to use the statuses",
        body: [
          "Five statuses are enough: New, In progress, Ready, Delivered, Cancelled. Agree on what each one means. 'Ready' should mean ready to leave, not 'almost finished'.",
          "Fill in the date you promised the customer, not the date you hope for. The alert is only as honest as that date.",
          "If an order has three items, use three lines with the same order number. Each item can then be ready on a different day.",
        ],
      },
      {
        h2: "Read it in two minutes each morning",
        body: [
          "Filter the Alert column on Late, then on Due soon, which means three days or less. Call the customer before the date passes: a warned customer is rarely an angry one.",
          "Once a month, look at the Summary. A growing number of orders 'In progress' with stable sales means the work is getting stuck, not that you are selling more.",
        ],
      },
      {
        h2: "When the order file becomes the problem",
        body: [
          "The file is too small when orders are copied into it from emails or a website, when the workshop prints it because they cannot open it, or when customers call to ask where their order is.",
          "Those are three different problems with one cause: the order lives in several places. A system where the order is entered once, and where the customer can check it in a custom client portal, removes the copying and most of the calls.",
          "When an order leaves, print a free delivery note template for the customer to sign.",
          "If you make the goods yourself, check the promised date against our free production schedule before you give it.",
        ],
      },
    ],
    faq: [
      { q: "Can several people use the order tracker at the same time?", a: "Yes, if you open it in Google Sheets or keep it in OneDrive with Excel for Microsoft 365. With a plain file on a shared drive, only one person can save at a time." },
      { q: "How do I change the three-day alert?", a: "In the Alert column, replace the 3 in the formula with the number of days you want, then copy the cell down." },
      { q: "Can it track supplier orders too?", a: "Yes. Save a second copy and write suppliers in the Customer column. Do not mix both in one file, or the totals mean nothing." },
      { q: "Does it reduce my stock?", a: "No. Use our Excel inventory template for that. The two files do not talk to each other, so a sale has to be written in both." },
    ],
  },

  "staff-roster-template": {
    navLabel: "Excel staff roster",
    seoTitle: "Free staff roster template in Excel: 4 weeks, hours counted · PRIONATION",
    metaDescription:
      "Free Excel staff roster template for 30 people and 4 weeks. Type start and finish times: hours, breaks, contract difference and cost are calculated for you.",
    badge: "Template · Staff",
    tldr: "This free workbook plans up to 30 people over four weeks. Type start and finish times, even past midnight. Hours, breaks, the difference with the contract and the cost are calculated, person by person.",
    h1: "Free Excel staff roster template: four weeks, with hours counted for you",
    intro: ["Making a roster is easy. Knowing on Thursday that someone is six hours over contract is harder. This file counts while you plan."],
    sections: [
      {
        h2: "What is in the roster template",
        body: ["Names are typed once, on the Staff sheet. Every week reads them from there."],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Staff", "Name, role, contract hours a week, cost per hour", "Nothing"],
            ["Week 1 to Week 4", "Start and finish times, break per shift", "Dates, hours for each person, difference with the contract, people working each day"],
            ["Totals", "Nothing", "Hours over four weeks, difference with the contract, cost"],
          ],
        },
      },
      {
        h2: "How to fill in a week",
        body: [
          "On Week 1, type the date of the Monday. The other three weeks follow by themselves.",
          "Type times as 8:00 and 16:30, not '8-16h30': Excel can only count real times. Leave days off empty. A shift from 17:00 to 1:00 counts as eight hours, minus the break.",
          "Look at the bottom line before you share it. It counts how many people work each day, so a Saturday with one person too few is easy to see.",
        ],
      },
      {
        h2: "How the hours are calculated",
        body: [
          "Excel stores a time as a part of a day, so 12:00 is 0.5. The file subtracts the start from the finish, adds one day if the shift ends after midnight, multiplies by 24 and takes off the break.",
          "The break is in minutes and is taken off every shift of that person. If breaks are paid at your company, write 0.",
        ],
      },
      {
        h2: "What to check yourself, and when to change tool",
        body: [
          "The file does not know the law. It will not warn you about rest between two shifts, the weekly maximum or overtime rates. Check those against your own rules before you publish.",
          "Change tool when swaps happen by message and never reach the file, when people work in several places, or when hours are typed again for payroll. Ready-made roster apps cover most cases. Custom scheduling software makes sense when jobs, vehicles or qualifications decide who can work where.",
          "The roster says what was planned. To record the hours actually worked, use our free timesheet template.",
          "Before you publish the roster, check who is off with our free leave tracker.",
          "To know who can replace whom before you fill the week, use our free skills matrix.",
        ],
      },
    ],
    faq: [
      { q: "Can I plan more than 30 people?", a: "Yes. Copy the last row down on the Staff sheet, on each week and on Totals. Above 50 people, a roster app will save you more time than a bigger file." },
      { q: "How do I start the next month?", a: "Save a copy, clear the times in the four weeks and type the new Monday date on Week 1. Names and contract hours stay." },
      { q: "Can my team see the roster on their phone?", a: "Yes, if you open the file in Google Sheets and share it as view only. Hide the cost column first, because it shows what each person costs." },
      { q: "Can I print it?", a: "Yes. Each week is set to fit the width of one landscape A4 page." },
    ],
  },

  "cash-book-template": {
    navLabel: "Excel cash book",
    seoTitle: "Free Excel cash book template: money in, money out, balance · PRIONATION",
    metaDescription:
      "Free Excel cash book template with formulas: running balance, totals by month and by category. For income and expenses in a small business. No email needed.",
    badge: "Template · Cash",
    tldr: "This free workbook records money in and money out, line by line, and keeps a running balance. It adds up each month and each category for you. It holds 1,500 entries, enough for about four a day over a year.",
    h1: "Free Excel cash book template: income, expenses and a running balance",
    intro: ["You do not need accounting knowledge to see where the money goes. You need one line per movement, written on the day, and totals you can trust."],
    sections: [
      {
        h2: "What is in the cash book",
        body: ["One sheet to fill in, two that add up."],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Entries", "Date, description, category, how it was paid, money in or money out", "Balance after each line"],
            ["Months", "Opening balance and year", "Money in, money out and result for each month and for the year"],
            ["Categories", "Your own category names, up to 20", "Totals for each category over the year"],
          ],
        },
      },
      {
        h2: "How to keep it right",
        body: [
          "First type the opening balance on the Months sheet: what you have today, in the till or in the bank.",
          "Then write one line per movement, on the day. Fill in Money in or Money out, never both. For a shop, one line a day for the total sales of each payment method is enough.",
          "If you follow cash, count the till at closing. If the count and the balance differ, look for the missing line the same evening. After a week nobody remembers.",
        ],
      },
      {
        h2: "Choose categories you will use",
        body: [
          "Ten categories are plenty: sales, purchases, wages, rent, energy, transport, bank fees, taxes, other income, other. If 'Other' is one of your three largest, split it.",
          "Read the Categories sheet once a month and ask one question: which line grew faster than sales? That is where to look first.",
        ],
      },
      {
        h2: "What a cash book in Excel cannot do",
        body: [
          "An Excel file can be changed without a trace, so it may not be accepted as an official record. Rules differ from one country to another: ask your accountant what you must keep, and in which form.",
          "It also knows nothing about your margin on each product. When you need to see sales, stock and cost together, the cash book is the wrong tool, and a till linked to stock is the right one. Our guide to software for a café or restaurant explains how these fit together.",
          "The cash book shows what has happened. To see the next twelve months, use our free cash flow forecast template.",
          "When staff pay with their own money, collect the receipts in our free expense report template rather than in the cash book.",
          "At the end of the month, check the cash book against the bank with our free bank reconciliation template.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between a cash book and a bank statement?", a: "The bank statement shows what went through the bank. A cash book is what you write yourself, including cash, with a category and a reason. Comparing the two once a month finds mistakes on both sides." },
      { q: "Can I use one file for cash and bank?", a: "Yes, if you only want one overall balance. If you need the exact amount in the till, keep one file for cash and another for the bank." },
      { q: "How do I start a new year?", a: "Save a copy, clear the entries, change the year on the Months sheet and type last year's closing balance as the opening balance." },
      { q: "Can I add VAT or sales tax?", a: "Not in this version. You can add a column for it, but for VAT returns use accounting software or your accountant." },
    ],
  },

  // batch 3.34.0
  "purchase-order-template": {
    navLabel: "Purchase order template",
    seoTitle: "Free Excel purchase order template with order tracking · PRIONATION",
    metaDescription:
      "Free Excel purchase order template: a page to print or save as PDF, a list of suppliers, and a register that shows late and part-received orders. No email.",
    badge: "Template · Purchasing",
    tldr: "This free workbook prints a purchase order and keeps track of it afterwards. You write each order once; the printable page fills itself in from the number, and the register shows what has arrived, what is late and how much you ordered from each supplier. It holds 300 orders and 900 lines.",
    h1: "Free Excel purchase order template that also tracks deliveries",
    intro: ["Most purchase order templates are a pretty page and nothing else. A week later nobody knows which order arrived in full. This one keeps the page and the follow-up in the same file."],
    sections: [
      {
        h2: "What is in the purchase order template",
        body: [
          "Four working sheets that share the same order number.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Order to print", "The order number", "Supplier, address, up to 20 lines, tax and total"],
            ["Orders", "Number, supplier, date, expected delivery, tax rate", "Totals, share received and status"],
            ["Lines", "Item, quantity, unit price, quantity received", "The total of each line"],
            ["Suppliers", "Name, address, email", "What you have ordered from each one"],
          ],
        },
      },
      {
        h2: "How to create a purchase order in Excel",
        body: [
          "Add the supplier once. On Orders, take the next number, choose the supplier and type the date you expect delivery.",
          "On Lines, write one line per item with that number: description, quantity and price excluding tax. Then open Order to print, choose the number in cell B4 and save the page as PDF.",
          "Send it by email and ask the supplier to confirm the price and the date in writing. A purchase order protects you only when both sides agree on it.",
        ],
      },
      {
        h2: "How it follows what arrives",
        body: [
          "When goods arrive, count them before you sign, then type the quantity received on Lines. In the example, 12 bags of coffee out of 20 came in, so order PO-002 reads Part received.",
          "An order turns to Late when its delivery date has passed and nothing has been received. Sort by status every Monday and call those suppliers first.",
          "Compare the supplier's invoice with the order, not with your memory. Three things must match: quantity ordered, quantity received, price agreed.",
        ],
      },
      {
        h2: "When orders outgrow a spreadsheet",
        body: [
          "The file is fine when one person buys. It becomes risky when several people order without seeing each other, when somebody must approve amounts above a limit, or when stock has to go up the moment goods arrive.",
          "At that point look at an inventory system where the order, the delivery and the stock are the same record. Our page on custom inventory software shows ready-made apps and prices first.",
          "For the machines and vehicles you already own, our free maintenance log shows which one needs a service next.",
          "To choose between suppliers before you order, use our free vendor comparison template.",
        ],
      },
    ],
    faq: [
      { q: "What should a purchase order include?", a: "A unique number, the date, your company and the supplier, the items with quantity and agreed price, tax, the total, the delivery address and date, and who approved it." },
      { q: "What is the difference between a purchase order and an invoice?", a: "You send the purchase order to say what you want to buy. The supplier sends the invoice to ask for payment. Keeping both under the same number makes mistakes easy to spot." },
      { q: "Can I add my logo?", a: "Yes. In Excel, choose Insert, then Pictures, and place it at the top of the Order to print sheet." },
      { q: "Does it work in Google Sheets?", a: "Yes. Upload the file to Google Drive and open it with Google Sheets. To save an order as PDF there, use File, then Download." },
    ],
  },

  "quote-template": {
    navLabel: "Quote template",
    seoTitle: "Free Excel quote template with follow-up reminders · PRIONATION",
    metaDescription:
      "Free Excel quote template: a quote to print or save as PDF, tax and total worked out, plus a list that tells you which customers to follow up. No email.",
    badge: "Template · Quotes",
    tldr: "This free workbook creates your quotes and reminds you to follow them up. Write the lines once, choose the quote number, and the page to print fills in with tax and total. After seven days without an answer, the quote is marked Follow up. A summary shows how many you win.",
    h1: "Free Excel quote template that tells you who to follow up",
    intro: ["Writing the quote is half the job. The other half is calling back at the right moment, and that is where many small companies lose work they could have won."],
    sections: [
      {
        h2: "What is in the quote template",
        body: [
          "Five sheets, linked by the quote number.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Quote to print", "The quote number, your terms", "Customer, lines, tax, total and expiry date"],
            ["Quotes", "Number, customer, date, days valid, tax rate, answer", "Totals and status"],
            ["Lines", "Description, quantity, unit price", "The total of each line"],
            ["Customers", "Name, address, email", "What you have quoted to each one"],
            ["Summary", "Nothing", "Quotes and amounts by status, and the share you win"],
          ],
        },
      },
      {
        h2: "How to make a quote in Excel",
        body: [
          "Fill in your company details once, on the right of the printable page. Add the customer, take the next number and set how long the price holds: 30 days is common.",
          "Write one line per task or product. 'Fitting, half day' is clearer than 'Labour', and a customer who understands a line rarely argues about it.",
          "Choose the number on Quote to print, add your payment terms and deposit, and save it as PDF. Send the PDF, never the Excel file, so nobody can change a figure.",
        ],
      },
      {
        h2: "Following up without being annoying",
        body: [
          "The status changes on its own: Sent, then Follow up after seven days, then Expired. When the customer answers, choose Accepted or Refused.",
          "Call rather than write. Ask one open question, such as 'What would you need to decide?'. A price that is too high, a date that does not fit and a missing detail call for three different replies.",
          "Write down why you lose. After twenty refused quotes you will see a pattern, and it is often not the price.",
        ],
      },
      {
        h2: "Signs that quotes need their own tool",
        body: [
          "A file is enough for one person and a few quotes a week. It is not when several people quote with different prices, when customers want to accept online, or when an accepted quote has to be typed again as a job, an order and an invoice.",
          "Compare ready-made quoting and CRM tools first. If your prices follow rules that none of them can handle, our page on custom CRM systems explains what building one involves.",
          "If you are not sure of the price itself, work it out first with our free price calculator.",
        ],
      },
    ],
    faq: [
      { q: "Is a quote legally binding?", a: "It depends on your country and on the wording. In many places a signed quote is a contract. Write the expiry date, the terms and what is not included, and ask a lawyer for a standard text if amounts are high." },
      { q: "What is the difference between a quote and an estimate?", a: "A quote is a fixed price for defined work. An estimate is your best guess, and the final amount may change. Say clearly which one you are sending." },
      { q: "Can I turn off tax?", a: "Yes. Type 0% as the tax rate for that quote. The total then equals the amount before tax." },
      { q: "How many lines can a quote have?", a: "The printable page shows 20. For more, group small items on one line, or split the work into two quotes." },
    ],
  },

  "timesheet-template": {
    navLabel: "Timesheet template",
    seoTitle: "Free Excel timesheet template by employee and project · PRIONATION",
    metaDescription:
      "Free Excel timesheet template: start, end and break, hours worked out for you, totals by employee, by month and by project against the hours you planned.",
    badge: "Template · Hours",
    tldr: "This free workbook records hours worked and adds them up three ways: by person, by month and by project. Type the start, the end and the break; the file does the maths, even past midnight. Projects turn orange at 80% of the planned hours. It holds 2,500 entries for 40 people.",
    h1: "Free Excel timesheet template: hours by person, month and project",
    intro: ["Hours written down on Friday from memory are wrong by Monday. A good timesheet is short enough to fill in the same day, and shows something useful in return."],
    sections: [
      {
        h2: "What is in the timesheet template",
        body: [
          "One sheet to fill in every day, three that add up.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Hours", "Date, name, project, start, end, break", "Hours of each line"],
            ["Projects", "Project and hours planned", "Hours used, hours left and percentage"],
            ["People", "Name and cost of one hour", "Total hours and cost"],
            ["Months", "The year", "Hours per person for each month"],
          ],
        },
      },
      {
        h2: "How to fill it in",
        body: [
          "Add your people and projects first. Names and projects then come from a list, so 'Hill St' and 'Hill Street' cannot become two different jobs.",
          "Write one line per period worked. Someone who changes project after lunch gets two lines. An evening job from 20:00 to 02:00 with a 30-minute break counts as 5.5 hours.",
          "Create a project called Office for quotes, driving and tidying up. Without it, unpaid hours stay invisible, and they are often the reason a busy month makes no money.",
        ],
      },
      {
        h2: "What the totals tell you",
        body: [
          "In the example, the Hill Street shop has used 16 hours of the 40 planned. If the work is half finished, you are doing well. If it is a quarter finished, talk to the customer now, not at the end.",
          "Type the real cost of an hour on People: wages plus what you pay on top. The file then shows what each person's hours have cost since the start of the sheet.",
          "On the first of each month, read Months with one question in mind: who worked far more than the others, and why?",
        ],
      },
      {
        h2: "Limits of an Excel timesheet",
        body: [
          "The file does not work out overtime rates, public holidays or legal rest periods, and anyone can change a past line. Check what records your country asks employers to keep.",
          "When people work on several sites, forget to fill it in, or need to clock in from a phone, a time-tracking app costs a few dollars per person. If hours must feed the schedule, the job and the invoice, look at a system built around that flow.",
          "If you also need materials, subcontractors and margin per project, use our free job costing template.",
          "To turn those hours into a yearly cost, use our manual work cost calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate hours worked in Excel?", a: "Subtract the start from the end, multiply by 24 and take off the break. For work past midnight, add one day to the end time first. The template does both." },
      { q: "Can each employee have a separate sheet?", a: "It is better to keep one list. You can filter by name, and the monthly totals work without copying anything." },
      { q: "Can I use it for payroll?", a: "As a starting point, yes. It gives hours per person and month. Rates, overtime and leave still have to be worked out by you or your payroll provider." },
      { q: "How do I start a new year?", a: "Save a copy, delete the lines on Hours and change the year on the Months sheet. People and projects stay." },
    ],
  },

  "job-cost-tracker-template": {
    navLabel: "Job cost tracker",
    seoTitle: "Free Excel job costing template with weekly schedule · PRIONATION",
    metaDescription:
      "Free Excel job costing and project tracker template: planned cost, money spent, progress, expected margin and a weekly schedule of tasks for each job.",
    badge: "Template · Jobs",
    tldr: "This free workbook follows every job from price to final margin. You write costs and progress; the file estimates the final cost and warns you before the budget is gone, not after. A schedule draws your tasks week by week. It holds 60 jobs, 1,500 costs and 400 tasks.",
    h1: "Free Excel job costing template: budget, progress and margin per job",
    intro: ["Many small firms learn whether a job made money when the last invoice is paid. By then nothing can be changed. This file asks one question while the job is still running: at this rate, where will it end?"],
    sections: [
      {
        h2: "What is in the job costing template",
        body: [
          "Four linked sheets. The job code connects them.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Jobs", "Code, customer, price, planned cost", "Money spent, progress, expected final cost, margin, status"],
            ["Costs", "Date, job, category, supplier, amount", "Nothing: it is your record"],
            ["Tasks", "Task, who, start, working days, progress", "End date, days done, status"],
            ["Schedule", "The first Monday", "A bar for each task over 20 weeks"],
          ],
        },
      },
      {
        h2: "The number that warns you early",
        body: [
          "Take the example. The shop front job was planned at 9,500 and 6,400 has been spent, so it looks safe. But only 65% of the work is done. At that pace it will cost 6,400 ÷ 0.65, about 9,850: over budget, while there is still time to act.",
          "The status says Will go over in orange long before it says Over budget in red.",
          "It is a warning light, not a forecast to the cent. Materials bought on the first day make the early weeks look worse than they are.",
        ],
      },
      {
        h2: "How to set up your first job",
        body: [
          "Start with a job that is running now. Type the price excluding tax and what you planned to spend, labour included.",
          "Cut the work into five to ten tasks. For each one, type a start date and a number of working days. The end date skips weekends, but not public holidays, so add a day when there is one.",
          "Every Friday, enter the week's invoices, the days worked, and how much of each task is done. Fifteen minutes is enough if you do it every week.",
        ],
      },
      {
        h2: "When you need more than Excel",
        body: [
          "One person can run a handful of jobs in this file. It gets harder when crews need the schedule on their phones, when purchases are made on site, or when the same hours are typed for the schedule, for payroll and for the invoice.",
          "Try a ready-made job management app first. If your work does not fit one, see what a scheduling system built for your company would do and what it costs.",
          "If one task must wait for another, our free Gantt chart template links them and moves the dates for you.",
          "If margins fall on several jobs in a row, write down what will change in our free action plan template.",
        ],
      },
    ],
    faq: [
      { q: "What is job costing?", a: "Adding up everything a job costs you, such as materials, labour, subcontractors and hire, and comparing it with the price you charge. The difference is the job's margin." },
      { q: "Should I include my own hours?", a: "Yes. Use what you would pay someone to replace you. Otherwise a job can look profitable only because you worked for free." },
      { q: "Is there a Gantt chart?", a: "The Schedule sheet is a simple one: one row per task and one column per week. It does not link tasks to each other, so if one slips, move the next one yourself." },
      { q: "Can I use it for projects that are not construction?", a: "Yes. Rename the cost categories on the Costs sheet. It works for events, fit-outs, repairs, and design or IT projects." },
    ],
  },

  "maintenance-log-template": {
    navLabel: "Maintenance log",
    seoTitle: "Free Excel maintenance log: vehicles and equipment · PRIONATION",
    metaDescription:
      "Free Excel maintenance log template for equipment and vehicles: next service by date or by km, overdue alerts, repair history and cost per machine.",
    badge: "Template · Maintenance",
    tldr: "This free workbook tells you which machine or vehicle needs a service next. You log each service with its date and, if there is one, the reading on the counter. The file works out the next date, the distance left and the cost this year. It holds 150 items and 1,500 log lines.",
    h1: "Free Excel maintenance log for equipment and vehicles",
    intro: ["Machines rarely break at a good moment. A simple log does not stop every breakdown, but it does stop the ones caused by a service nobody remembered."],
    sections: [
      {
        h2: "What is in the maintenance log",
        body: [
          "Two sheets: what you own, and what was done to it.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Equipment", "Code, name, place, service every so many days or km", "Last service, next service, distance left, status, cost this year"],
            ["Log", "Date, code, type, reading, work done, cost", "Nothing: it is your history"],
          ],
        },
      },
      {
        h2: "How the next service is worked out",
        body: [
          "The next date is the last service plus the interval you typed. For vehicles and machines with a counter, the file also uses kilometres or running hours, and whichever comes first decides.",
          "In the example the van was serviced on 9 March at 48,200 km, with a service every 15,000 km. A later repair noted 61,900 km. That leaves 1,300 km, so the van reads Soon although its date is still months away.",
          "Orange means within 30 days or less than 10% of the distance. Red means late.",
        ],
      },
      {
        h2: "Setting it up in an afternoon",
        body: [
          "Walk around with a phone and photograph every nameplate. Give each item a short code, such as V-01 or M-02, and write it on the machine with a marker.",
          "Take the intervals from the maker's manual. If the manual is lost, the brand's website usually has it. Add legal inspections as their own lines, for example V-01-MOT, with their own interval.",
          "Log every visit, even a five-minute fix. After a year, the cost column shows which machine you should stop repairing.",
        ],
      },
      {
        h2: "When a spreadsheet is no longer enough",
        body: [
          "A log in Excel depends on somebody opening it. It does not send a message when a date arrives, and a technician on site cannot easily add a photo.",
          "If you look after customers' equipment, or have several technicians, look at maintenance software. If parts, stock and visits must work together, read our page on custom inventory systems.",
          "To know what each machine cost and who has it, keep our free asset register next to this log.",
          "To hand a repair to a technician and get a signature, use our free work order template.",
        ],
      },
    ],
    faq: [
      { q: "What should a maintenance log include?", a: "The date, the machine, the type of work, what was done, who did it, the cost, and the counter reading if there is one. Add the hours of downtime when a breakdown stops production." },
      { q: "Can I use it for a vehicle fleet?", a: "Yes, for a small one. Use one line per vehicle and note the odometer at each fuel stop or repair. The next service then follows real use." },
      { q: "What is preventive maintenance?", a: "Servicing a machine at planned intervals, before it fails. The opposite is waiting for the breakdown, which often costs more because everything else stops too." },
      { q: "Does the file send reminders?", a: "No. Excel cannot do that by itself. Put a weekly reminder in your calendar to open the file and sort by status." },
    ],
  },

  "cash-flow-forecast-template": {
    navLabel: "Cash-flow forecast",
    seoTitle: "Free Excel cash flow forecast template, 12 months · PRIONATION",
    metaDescription:
      "Free Excel cash flow forecast template for 12 months: late-paying customers included, lowest balance, alert months, and a test with lower sales.",
    badge: "Template · Cash",
    tldr: "This free workbook shows how much money you will have at the end of each of the next twelve months. It takes into account that customers pay late, points out the month when cash runs short, and repeats the calculation with lower sales, so you can act before the bank calls.",
    h1: "Free Excel cash flow forecast template for the next 12 months",
    intro: ["A profitable company can run out of money. It happens when customers pay in 60 days and wages go out in 30. A cash flow forecast shows the gap while you can still do something about it."],
    sections: [
      {
        h2: "What is in the cash flow template",
        body: [
          "Two sheets: your assumptions, and the twelve months.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Settings", "First month, bank balance, how fast customers pay, lowest balance you accept", "Lowest balance of the year, its month, and money to find"],
            ["Forecast", "Sales, other money in, ten types of cost", "Cash received, total in and out, balance, alerts"],
          ],
        },
      },
      {
        h2: "How to build your forecast",
        body: [
          "Start with the bank balance on the first of the month. Then look at last year's invoices: what share was paid in the same month, a month later, two months later? Type those percentages on Settings.",
          "Enter sales in the month you will invoice them. The file moves the cash to the month it arrives.",
          "Enter costs in the month the money leaves, tax included. Yearly insurance goes in one month. VAT or GST goes in the month you pay it. Loan repayments count in full, because the bank takes the capital too.",
        ],
      },
      {
        h2: "Reading the result",
        body: [
          "In the example, the year starts with 9,000 in the bank and a minimum of 5,000. The balance holds until April, then drops to 3,750 in May, when new equipment is paid for. Moving that purchase by a few months, or financing it, solves the problem.",
          "The last line repeats the year with sales 20% lower and the same costs. In the example it goes below zero in March. No real company would leave every cost unchanged, but the line tells you how long you have to react.",
          "The money to find on Settings is the amount to discuss with your bank, and the best time to discuss it is before you need it.",
        ],
      },
      {
        h2: "Keeping it alive",
        body: [
          "Once a month, replace the forecast with the real figures and look at the next three months again. Ten minutes a month is worth more than a perfect file made once.",
          "If collecting the numbers takes longer than reading them, the problem is no longer the template. Invoices, orders and payments sit in different places, and connecting them saves the time every month.",
          "Planning to borrow? Our free loan amortization schedule gives the monthly payment to enter here, and our free break-even template shows the sales you need to carry it.",
          "To compare what you planned with what you really spent, use our free business budget template.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between profit and cash flow?", a: "Profit compares sales with costs, whenever they are paid. Cash flow follows money going in and out of the bank. You can show a profit and still be unable to pay wages." },
      { q: "How far ahead should I forecast?", a: "Twelve months for the overall picture, three months in detail. Beyond that, guesses weigh more than facts." },
      { q: "Should amounts include tax?", a: "Yes. Your customers pay you with tax and you pay suppliers with tax. Then add the VAT or GST payment as its own cost." },
      { q: "Can I show this to a bank?", a: "Yes, and it helps. Add a page that explains your assumptions: how you estimated sales, and why customers pay when they do." },
    ],
  },

  // batch 3.35.0
  "invoice-template": {
    navLabel: "Invoice template",
    seoTitle: "Free Excel invoice template that tracks who has paid · PRIONATION",
    metaDescription:
      "Free Excel invoice template: choose a number, print or save the invoice as PDF, and see at a glance what is paid, part paid or overdue. No email needed.",
    badge: "Template · Invoicing",
    tldr: "This free workbook makes your invoices and remembers them. Write the lines once, choose the invoice number, and the page to print fills in with tax, total and what is left to pay. The register marks each invoice paid, part paid or overdue. It holds 300 invoices and 1,200 lines.",
    h1: "Free Excel invoice template with a register of who has paid",
    intro: ["Most free invoice templates are one page that you overwrite every time. After a few months you have forty files and no idea who still owes you money. Here, every invoice stays in one list."],
    sections: [
      {
        h2: "What is in the invoice template",
        body: [
          "Four working sheets, connected by the invoice number.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Invoice to print", "The invoice number, your bank details", "Customer, up to 20 lines, tax, total, left to pay"],
            ["Invoices", "Number, customer, dates, tax rate, money received", "Totals and status"],
            ["Lines", "Description, quantity, unit price", "The total of each line"],
            ["Customers", "Name, address, email", "What you have invoiced to each one"],
          ],
        },
      },
      {
        h2: "How to make an invoice in Excel",
        body: [
          "Type your company details once, on the right of the page to print. Add the customer, then give the invoice the next number in your series, with its date and due date.",
          "Write one line per product or job. Open Invoice to print, choose the number in cell B4 and save the page as PDF. Send the PDF, not the Excel file.",
          "Numbers must follow each other without gaps. If you make a mistake on an invoice you have already sent, do not edit it: issue a credit note, which is an invoice with a negative quantity.",
        ],
      },
      {
        h2: "Knowing who owes you money",
        body: [
          "When a payment arrives, add it to Paid so far. In the example, invoice INV-003 is worth 693 and 300 has come in, so it reads Part paid. INV-002 went past its due date and turned red.",
          "Look at the list every Monday and write to the red lines first. A short, polite message in the first week works better than a stern one after two months.",
          "If chasing payments is your main worry and you already invoice from another tool, our invoice tracker template does only that part.",
        ],
      },
      {
        h2: "When Excel is not the right tool for invoices",
        body: [
          "Check your country's rules first. A growing number of countries require e-invoices sent through an approved system, and a PDF made in Excel does not count as one. Our guide to e-invoicing in 2027 covers France and Germany.",
          "Even where a PDF is accepted, invoicing software is safer once you send more than a few invoices a week: it locks the numbers, sends reminders and passes the figures to your accountant. Many cost little. A custom system makes sense only when invoices must come out of your own orders or jobs.",
        ],
      },
    ],
    faq: [
      { q: "What must an invoice include?", a: "Usually the word invoice, a unique number, the date, both companies' names and addresses, what was sold with quantity and price, the tax rate and amount, the total and the due date. Tax numbers and other wording depend on your country." },
      { q: "Can I send an invoice without tax?", a: "Only if your business or that sale is exempt. Type 0% as the tax rate and add the sentence your tax office asks for in the notes at the bottom." },
      { q: "Does it number invoices automatically?", a: "No. You type the next number yourself, so the series stays under your control. Keep one series per year, such as 2027-001." },
      { q: "Can I use it in Google Sheets?", a: "Yes. Upload it to Google Drive and open it with Google Sheets. Use File, then Download, then PDF to save an invoice." },
    ],
  },

  "delivery-note-template": {
    navLabel: "Delivery note template",
    seoTitle: "Free Excel delivery note template you can print · PRIONATION",
    metaDescription:
      "Free Excel delivery note template: print it for signature, compare what was ordered with what was sent, and see which notes never came back signed.",
    badge: "Template · Deliveries",
    tldr: "This free workbook prints delivery notes and keeps a record of them. Type the quantity ordered and the quantity loaded; the note shows what is still to come. When the signed copy returns, type the date. Notes that nobody signed stay orange. It holds 300 deliveries and 1,200 lines.",
    h1: "Free Excel delivery note template, with a list of what is still to deliver",
    intro: ["A delivery note has one job: to prove what arrived, and when. It only works if it is signed, and if somebody can find it six weeks later when the customer disputes the invoice."],
    sections: [
      {
        h2: "What is in the delivery note template",
        body: [
          "Four working sheets that share the delivery number.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Note to print", "The delivery number", "Customer, address, items sent and still to come"],
            ["Deliveries", "Number, customer, date, order number, parcels, date signed", "Quantities and status"],
            ["Lines", "Item, quantity ordered, quantity sent", "What is still to deliver"],
            ["Customers", "Name, address, email", "Items delivered to each one"],
          ],
        },
      },
      {
        h2: "How to prepare a delivery note",
        body: [
          "Create the note while you load the van, not from the order. Type the quantity ordered and the quantity you really put in. If they differ, the page says so before the customer does.",
          "Print two copies. One stays with the customer; the other comes back with a name, a date and a signature.",
          "Prices do not belong on a delivery note. The person who signs is often not the person who buys.",
        ],
      },
      {
        h2: "What to do with the signed copy",
        body: [
          "Type the date in Signed on and photograph the paper the same day. Name the photo with the delivery number, so you can find it in seconds.",
          "In the example, note DN-002 was ordered as two shelves and one was sent. It reads Delivered, items missing, and stays red until you send the rest.",
          "If the customer writes that a box was damaged, copy the remark into your records and answer the same day. Many contracts and transport rules give only a few days to complain.",
        ],
      },
      {
        h2: "When paper notes slow you down",
        body: [
          "Paper is fine for a few deliveries a day. It gets heavy with several drivers, when the office waits for the evening to know what was delivered, or when invoices leave late because a note is missing.",
          "Delivery apps let the customer sign on a phone and send the proof at once. If delivery must also update your stock and your orders, read our page on custom inventory systems, which compares ready-made apps first.",
          "For an export or a carrier that asks for weights and sizes, add our free packing list template.",
        ],
      },
    ],
    faq: [
      { q: "Is a delivery note the same as an invoice?", a: "No. The delivery note lists what was handed over and is signed on arrival. The invoice asks for payment. The same order number on both makes them easy to match." },
      { q: "Is a delivery note required by law?", a: "It depends on the country and the goods. Even where nothing requires it, it is your best evidence if a customer says something never arrived." },
      { q: "What should a delivery note include?", a: "A number, the date, both addresses, the order number, each item with its quantity, the number of parcels, and room for remarks, a name and a signature." },
      { q: "What is the difference with a packing slip?", a: "A packing slip sits in the box and helps the customer check the contents. A delivery note is usually signed and returned to the seller. The same page can serve for both." },
    ],
  },

  "expense-report-template": {
    navLabel: "Expense report template",
    seoTitle: "Free Excel expense report template with mileage · PRIONATION",
    metaDescription:
      "Free Excel expense report template: receipts, tax and mileage in one file, totals by category for any person and period, ready to print, sign and pay back.",
    badge: "Template · Expenses",
    tldr: "This free workbook collects your team's expenses and turns them into a report to sign. Each receipt is one line; tax and net amount are worked out for you. Choose a name and two dates, and the report adds up every category, the mileage and what is still to pay back. It holds 1,000 receipts and 500 trips.",
    h1: "Free Excel expense report template: receipts, tax and mileage",
    intro: ["Expense claims go wrong for boring reasons: a lost receipt, a trip nobody wrote down, an amount paid back twice. This file is built around those three."],
    sections: [
      {
        h2: "What is in the expense report template",
        body: [
          "Two sheets to fill in, one page to print, and one list of settings.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Expenses", "Date, name, category, reason, amount, tax rate", "Tax and amount before tax"],
            ["Mileage", "Date, name, trip, distance", "The amount at that person's rate"],
            ["Report to print", "A name and two dates", "Totals by category, mileage, and what to pay back"],
            ["Lists", "People, categories, mileage rate", "Nothing: it feeds the menus"],
          ],
        },
      },
      {
        h2: "How to fill in an expense report",
        body: [
          "Enter each receipt on the day you pay. Type the total with tax and the tax rate printed on the receipt: a restaurant bill and a train ticket often have different rates.",
          "Write the line's receipt number on the paper itself, then photograph it. An orange cell means a number is missing.",
          "For your own car, write the trip and why you made it. 'Client visit, office to Hill Street and back' answers the question before it is asked.",
        ],
      },
      {
        h2: "Checking and paying back",
        body: [
          "Choose the person and the month on Report to print. In the example, Alex spent 255.20 on receipts and drove 84 km at 0.50, so 297.20 is due.",
          "The person signs, the manager signs, and the receipts are stapled behind. After the bank transfer, choose Yes in the Paid back column. The report then takes that amount off, so nobody is paid twice.",
          "Mileage rates change every year and differ by country and vehicle. The rate in the file is only an example: take the current one from your tax office.",
        ],
      },
      {
        h2: "When to move on from Excel",
        body: [
          "The file suits a small team with a few claims a month. Expense apps read the receipt from a photo, apply your limits and send the total to accounting. They are worth the price once someone spends half a day a month retyping receipts.",
          "Look for a ready-made app before anything else: this is a well-solved problem. Custom work is rarely needed, except to connect expenses to jobs you invoice to customers.",
        ],
      },
    ],
    faq: [
      { q: "What counts as a business expense?", a: "Something you paid for the company's work, with proof: travel, hotels, supplies, meals with a customer. The exact limits come from your tax rules and your own company policy." },
      { q: "How long should I keep the receipts?", a: "Several years. The period depends on your country, so ask your accountant. A clear photo is accepted in many places, but not everywhere." },
      { q: "How do I calculate the tax in a receipt?", a: "Divide the total by one plus the rate, and subtract the result from the total. At 10%, 88 gives 80 before tax and 8 of tax. The template does it on every line." },
      { q: "Can several people use the same file?", a: "Yes, if one person collects the receipts and fills it in. If everyone types in it, put it in Google Sheets or on a shared drive." },
    ],
  },

  "leave-tracker-template": {
    navLabel: "Leave tracker",
    seoTitle: "Free Excel leave tracker 2027: requests and balances · PRIONATION",
    metaDescription:
      "Free Excel leave tracker template for 2027: requests, working days without holidays, days left per person and a calendar that shows who is away and when.",
    badge: "Template · Team",
    tldr: "This free workbook tracks your team's leave for 2027 or any other year. Each request is one line: the file counts the working days, takes off public holidays and tells you how many colleagues are already away. Balances and a four-week calendar follow. It holds 40 people and 800 requests.",
    h1: "Free Excel leave tracker for 2027: balances, requests and calendar",
    intro: ["The hard part of leave is not counting days. It is answering 'can I take that week?' without opening three calendars. This file puts the answer beside the request."],
    sections: [
      {
        h2: "What is in the leave tracker",
        body: [
          "Four sheets. You mostly work on the first.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Requests", "Name, type, first and last day, your answer", "Working days, status, number of others away"],
            ["Balances", "The year, days per person, days carried over", "Days taken, waiting and left, sick days"],
            ["Calendar", "A Monday", "Who is away over the next four weeks"],
            ["Holidays", "The public holidays of your country", "Nothing: they are taken off the count"],
          ],
        },
      },
      {
        h2: "Setting it up for 2027",
        body: [
          "Type the public holidays first. If you skip this step, a week with a holiday costs someone a day too many.",
          "Then list your people with the days they get in a year and what they bring over from 2026. Check your contracts: part-time staff and people who joined mid-year have a different number.",
          "Write down your rules in one paragraph and share it: how early to ask, how many people may be away together, and until when old days can be used.",
        ],
      },
      {
        h2: "Answering a request",
        body: [
          "Add the request and look at Others away before you reply. In the example, Sam asks for 7 to 13 January. Alex and Priya are each away on some of those days, so the cell shows 2 in orange.",
          "Requests without an answer stay orange. Try to reply within a week: people book flights.",
          "The Calendar shows approved leave only. Print it on Friday and put it where the team can see it.",
        ],
      },
      {
        h2: "What the file does not do",
        body: [
          "It counts whole working days from Monday to Friday. Half days, weekend work and leave earned month by month need changes to the formulas. It is not legal advice either: minimum leave differs a lot from one country to the next.",
          "Past about forty people, or with several managers approving, an HR app is easier: staff ask from their phone and the balance updates itself. If leave must fit with shifts and job sites, see our page on custom scheduling systems.",
          "To record who really came in each day, use our free attendance sheet.",
        ],
      },
    ],
    faq: [
      { q: "How do I count leave days in Excel?", a: "Use the NETWORKDAYS function with the first day, the last day and a list of public holidays. It ignores Saturdays and Sundays. The template does it on every line." },
      { q: "Can I use it after 2027?", a: "Yes. Save a copy, change the year on Balances, replace the holidays and clear the requests. Type the days left as the new carry-over." },
      { q: "How do I handle someone who works part time?", a: "Give them the number of working days they are entitled to, and enter only the days they would have worked. Otherwise days off are counted as leave." },
      { q: "Should colleagues see the reason for sick leave?", a: "No. Health information is private. Keep the full file for the person who manages leave and share only the calendar, which shows a square without a reason." },
    ],
  },

  "gantt-chart-template": {
    navLabel: "Gantt chart template",
    seoTitle: "Free Excel Gantt chart template with linked tasks · PRIONATION",
    metaDescription:
      "Free Excel Gantt chart template: type tasks and working days, link each one to the task before, and see the plan by day, week or month. No macros.",
    badge: "Template · Projects",
    tldr: "This free workbook draws a Gantt chart from a simple list of tasks. Give each task a number of working days and the task that must finish first; the dates and the bars follow. Change one duration and everything after it moves. It holds 150 tasks and shows days, weeks or months.",
    h1: "Free Excel Gantt chart template where linked tasks move together",
    intro: ["Many Excel Gantt charts are coloured by hand. They look good on the first day and are wrong by the second week. In this one the bars are formulas, so the chart changes when the plan changes."],
    sections: [
      {
        h2: "What is in the Gantt chart template",
        body: [
          "Two sheets: one to type in, one to look at.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Tasks", "Task, who, start date or previous task, working days, progress", "Start and end dates, status"],
            ["Gantt chart", "The first day shown and the step", "A bar for each task over 24 columns"],
          ],
        },
      },
      {
        h2: "How to build a Gantt chart in Excel",
        body: [
          "List the tasks in the order they happen. Ten to thirty is a good number. 'Build' is too vague to follow; 'Fit the counter' is not.",
          "Give a date only to tasks that cannot start before it. For the others, type the number of the task that must finish first. They start on the next working day.",
          "Estimate in working days and ask the person who will do the job. Then add a few spare days before the final date, in one place, rather than hiding some in every task.",
        ],
      },
      {
        h2: "Reading the chart",
        body: [
          "In the example, the materials take eight working days, so building cannot start before 31 December and the test begins on 21 January. The opening is fixed for 15 February, which leaves over two weeks to spare.",
          "Green is done, orange is planned. A task turns red in the list when its end date has passed and it is not finished.",
          "Change the step from 7 to 1 to see the next month day by day, or to 30 for a plan that covers two years.",
        ],
      },
      {
        h2: "Limits, and what comes next",
        body: [
          "Each task can wait for one other task only, and that task must be higher in the list. Weekends are skipped, public holidays are not. If those limits get in your way, a project app will serve you better than a cleverer spreadsheet.",
          "If you repeat the same kind of project and also need costs, add our free job costing template. If the plan has to reach crews on their phones, read about custom scheduling systems.",
          "If you run several projects at once, our free project tracker shows which one is in trouble.",
        ],
      },
    ],
    faq: [
      { q: "What is a Gantt chart?", a: "A chart with one line per task and time running from left to right. The bars show when each task starts and ends, and which ones overlap." },
      { q: "Does Excel have a built-in Gantt chart?", a: "No. People usually adapt a bar chart or colour cells. This template uses formulas and colours, without macros, so it opens without a security warning." },
      { q: "How do I show a deadline?", a: "Add a task of one working day with a typed date, such as Open the shop. It appears as a single mark on the chart." },
      { q: "Can I use it in Google Sheets?", a: "Yes. The formulas and colours work there, and several people can update progress at the same time." },
    ],
  },

  "asset-register-template": {
    navLabel: "Asset register",
    seoTitle: "Free Excel asset register template with value today · PRIONATION",
    metaDescription:
      "Free Excel asset register template: who has what, price paid, estimated value today, warranties about to end and objects nobody has seen for a year.",
    badge: "Template · Equipment",
    tldr: "This free workbook lists everything your business owns: computers, vehicles, machines, furniture and tools. It shows who has each object, what it cost, an estimate of its value today, and warns you when a warranty ends within 60 days. It holds 500 objects in 20 categories.",
    h1: "Free Excel asset register: what you own, who has it, what it is worth",
    intro: ["Ask who has the good drill, and three people point at each other. An asset register answers that, and it also helps with insurance, theft and the day someone leaves."],
    sections: [
      {
        h2: "What is in the asset register",
        body: [
          "One long list and one page of totals.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Assets", "Code, object, category, who or where, date, price, years of use, warranty, last seen, state", "Loss per year, value today, alerts"],
            ["By category", "Your categories", "Number, price paid and value today for each"],
          ],
        },
      },
      {
        h2: "How to make an inventory of your equipment",
        body: [
          "Walk through the building with a phone, room by room. Photograph the nameplate or serial number, give the object a code and stick a label on it.",
          "Set a lower limit so the list stays useful. Many small companies start at about 100, plus anything that is easy to steal or that holds data, such as phones.",
          "Write a person's name for objects that move, and a place for those that do not. When somebody leaves, filter by their name and you have the list of things to collect.",
        ],
      },
      {
        h2: "What the value means",
        body: [
          "The file spreads the price evenly over the years you expect to use the object. In the example, a van bought for 18,000 and planned for five years loses 3,600 a year. After five years its value is zero, even if it still runs.",
          "This helps you plan replacements: add up what will reach zero next year and you have a first budget.",
          "It is not your official depreciation. Tax rules set their own periods and methods, and your accountant applies them.",
        ],
      },
      {
        h2: "When a list is no longer enough",
        body: [
          "The register depends on people telling you when something moves. With tools shared between crews, or hundreds of objects, scanning a code with a phone works better. Ready-made asset apps do that well.",
          "If you also service these machines, pair this file with our free maintenance log. If equipment, stock and jobs must be tied together, look at custom inventory systems.",
          "If several people share the same van or machine, our free booking schedule shows double bookings in red.",
        ],
      },
    ],
    faq: [
      { q: "What is an asset register?", a: "A list of the lasting things a business owns, with where they are, when they were bought and for how much. It is also called an equipment inventory or a fixed asset list." },
      { q: "What is the difference between assets and stock?", a: "Assets stay and are used, such as a van or a laptop. Stock is bought to be sold or consumed. For stock, use our inventory template." },
      { q: "How often should I check the list?", a: "Once a year at least, and twice for tools and electronics. Anything not seen for a year turns red in the file." },
      { q: "What do I do when I sell something?", a: "Change its state to Sold or thrown away instead of deleting the line. The totals drop, and you keep a trace for your accountant." },
    ],
  },

  "sales-tracker-template": {
    navLabel: "Sales tracker",
    seoTitle: "Free Excel sales tracker and pipeline dashboard · PRIONATION",
    metaDescription:
      "Free Excel sales tracker template: every open deal, its stage and next action, a dashboard of sales won against target, and results for each salesperson.",
    badge: "Template · Sales",
    tldr: "This free workbook follows each possible sale from first contact to signature. You type the amount, the stage and the date of the next action; the dashboard shows what is open, what was won each month against your target, and how each salesperson is doing. It holds 800 deals and 20 people.",
    h1: "Free Excel sales tracker with a pipeline dashboard",
    intro: ["Deals are seldom lost in the meeting. They are lost in the silence afterwards. That is why the most important column in this file is not the amount but the date of the next action."],
    sections: [
      {
        h2: "What is in the sales tracker",
        body: [
          "One sheet to fill in, one to read, one to set up.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Deals", "Customer, salesperson, amount, stage, dates, next action", "Chance, weighted amount, alert"],
            ["Dashboard", "The year", "Deals by stage, sales won by month, results by salesperson"],
            ["Settings", "Stages and their chance, people, monthly target", "Nothing: it feeds the rest"],
          ],
        },
      },
      {
        h2: "How to track sales in Excel",
        body: [
          "Add a line as soon as a conversation turns into a possible sale, with a rough amount. Move the stage only when something has really happened: 'Quote sent' means the customer has it.",
          "End every call by agreeing on the next one, and type its date. A red alert means today or late. Orange means nobody has planned anything, which is worse.",
          "When a deal closes, type the real date and choose Won or Lost. Be honest about lost ones: a pipeline full of dead deals hides the live ones.",
        ],
      },
      {
        h2: "Reading the dashboard",
        body: [
          "In the example, three deals worth 12,100 are open. Weighted by their chance, they are worth 5,850. That second figure is the one to plan with, because not everything will close.",
          "The chances in Settings are only a starting point. After six months, count how many quotes you won and use your own numbers.",
          "November reached 140% of its target, the other months nothing. With a few large deals a year, look at the quarter rather than the month.",
        ],
      },
      {
        h2: "From tracker to CRM",
        body: [
          "A file works while one or two people sell. It starts to hurt when two salespeople call the same customer, when emails and notes live elsewhere, or when you need to know who changed an amount.",
          "Try a ready-made CRM next; several have free plans for small teams. If your sales process does not fit any of them, our page on custom CRM systems explains the options and what they cost.",
          "To follow sales next to your other figures, such as unpaid invoices and late orders, use our free KPI dashboard.",
        ],
      },
    ],
    faq: [
      { q: "What is a sales pipeline?", a: "The list of all your open deals, sorted by how close they are to being signed. It shows whether you have enough work ahead, not only what you sold." },
      { q: "What is a weighted amount?", a: "The amount multiplied by the chance of winning. A 6,000 deal at 70% counts as 4,200. It is useful for a whole list and meaningless for a single deal." },
      { q: "Can I change the stages?", a: "Yes, on Settings. Rename the first four as you like. Keep Won and Lost in the last two rows, because the dashboard looks for them there." },
      { q: "How is it different from your customer list template?", a: "The customer list follows people and companies. This one follows amounts and results. Start with the customer list if you mostly need to stay in touch." },
    ],
  },

  "loan-amortization-template": {
    navLabel: "Loan schedule",
    seoTitle: "Free Excel loan amortization schedule, extra payments · PRIONATION",
    metaDescription:
      "Free Excel loan amortization schedule: monthly payment, interest and principal for up to 360 payments, and what an extra amount each month would save.",
    badge: "Template · Finance",
    tldr: "This free workbook works out the monthly payment of a loan and shows, line by line, how much goes to interest and how much repays the loan. Add an extra amount per month to see the interest saved and the new end date. It handles up to 360 monthly payments at a fixed rate.",
    h1: "Free Excel loan amortization schedule with extra payments",
    intro: ["Before you sign for a van or a machine, two questions matter: what will it really cost, and what happens if I can pay a little more? This file answers both in a minute."],
    sections: [
      {
        h2: "What is in the loan template",
        body: [
          "Two sheets. You only type in the first.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Loan", "Amount, yearly rate, number of payments, first date, extra per month", "Monthly payment, total interest, interest saved, last payment date"],
            ["Schedule", "Nothing", "Payment, interest, loan repaid and amount owed, month by month"],
          ],
        },
      },
      {
        h2: "How to read an amortization schedule",
        body: [
          "In the example, 30,000 is borrowed over 60 months at 7.5% a year. The payment is 601.14 a month, before any extra. In the first month 187.50 of it is interest and the rest repays the loan.",
          "The interest share shrinks every month, because it is calculated on what you still owe. That is why repaying early saves most at the start.",
          "The last payment is slightly different from the others: it settles the rounding of all the previous ones.",
        ],
      },
      {
        h2: "What paying extra changes",
        body: [
          "Paying 100 more each month brings the total interest from 6,068.40 down to 5,018.58 and ends the loan ten months sooner.",
          "Before you do it, ask the lender two things: is there a charge for early repayment, and will the extra shorten the loan or lower the payment? This file assumes it shortens the loan.",
          "Keep a cash reserve first. A cheap loan repaid early is no help if you then need an expensive overdraft.",
        ],
      },
      {
        h2: "What it leaves out",
        body: [
          "Fees, insurance and guarantees are not included. To compare two offers, ask each lender for the yearly rate that includes all costs, called APR in many countries.",
          "It covers fixed rates with monthly payments. For a variable rate, make a new copy each time the rate changes, starting with what you owe on that day.",
          "To see whether your business can carry the payment, add it to our free cash flow forecast template.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate a loan payment in Excel?", a: "Use the PMT function: the rate divided by twelve, the number of months and the amount. The template writes the same maths out in full and adds the schedule." },
      { q: "Is the whole payment a business cost?", a: "No. In most accounting systems only the interest is a cost. The part that repays the loan reduces your debt. Your cash, however, goes down by the full payment." },
      { q: "Can I use it for a mortgage?", a: "Yes, for a fixed rate and up to 30 years. Property taxes and insurance, often collected with the payment, are not included." },
      { q: "Why does my bank show a slightly different figure?", a: "Banks may count exact days, round differently or include insurance. A few cents is normal. If the gap is larger, ask what was added." },
    ],
  },

  "break-even-template": {
    navLabel: "Break-even template",
    seoTitle: "Free Excel break-even template: sales needed per day · PRIONATION",
    metaDescription:
      "Free Excel break-even analysis template: sales you need per month and per open day, margin on each product, and a test of price cuts or higher rent.",
    badge: "Template · Finance",
    tldr: "This free workbook tells you how much you must sell to cover your costs, per month and per open day. Type your fixed costs and what each product costs and sells for. A second column tests a price cut or a rent rise before you decide. It holds 100 products and 40 costs.",
    h1: "Free Excel break-even template: how much do you need to sell?",
    intro: ["'We were busy and still made nothing' usually has a simple explanation, and it fits on one page. Break-even is the amount of sales at which you neither make nor lose money."],
    sections: [
      {
        h2: "What is in the break-even template",
        body: [
          "Two sheets of facts, one page of answers.",
        ],
        table: {
          head: ["Sheet", "What you type", "What it calculates"],
          rows: [
            ["Result", "Days open, and the changes you want to test", "Break-even per month and per day, profit, room before a loss"],
            ["Products", "Price, cost of one sale, sales per month", "Margin on each product and in total"],
            ["Fixed costs", "Rent, wages, insurance, software…", "The monthly total"],
          ],
        },
      },
      {
        h2: "How to calculate your break-even point",
        body: [
          "First, list what you pay even if the door stays shut. Divide yearly bills by twelve. Include a normal wage for yourself: a business that only survives because you work for free has not reached break-even.",
          "Next, type what one sale costs you: goods, parts, packaging, card fees, delivery. Leave out rent and wages, which you have already counted.",
          "The file divides fixed costs by your margin on sales. In the example, 7,800 of fixed costs and a margin of 71% give about 10,965 a month, or 498 for each of 22 open days.",
        ],
      },
      {
        h2: "Testing a decision before you make it",
        body: [
          "The third column answers 'what if'. In the example, prices drop 5%, supplies rise 5% and fixed costs rise 10%. Profit falls from 2,180 to about 496 a month, although nothing dramatic has happened.",
          "Try one change at a time to see which one matters most. For many small businesses it is the price, because a price cut comes straight out of the margin.",
          "Put the daily figure on the wall. 'We need 498 today' is easier to act on than a yearly budget.",
        ],
      },
      {
        h2: "What to be careful about",
        body: [
          "Break-even assumes the mix of products stays the same. If you sell more of the low-margin ones, you need more sales to reach it. Update the quantities every quarter.",
          "It says nothing about when the money arrives. A company above break-even can still run short of cash, so use it with our cash flow forecast template.",
          "If gathering the numbers takes a day each month because sales, purchases and wages sit in different tools, connecting those tools is worth a look.",
          "If one product seems to earn too little, check it with our online selling price calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the break-even formula?", a: "Fixed costs divided by the margin on sales. With 7,800 of fixed costs and a 71% margin, you need about 10,965 of sales. To count in units, divide fixed costs by the margin on one unit." },
      { q: "What is the difference between fixed and variable costs?", a: "Fixed costs stay the same whether you sell or not, like rent. Variable costs come with each sale, like parts or packaging. If a cost does both, split it." },
      { q: "Should prices include tax?", a: "No. Use prices and costs before VAT or GST if you can claim it back. If you cannot, use what you really pay." },
      { q: "Are loan repayments a fixed cost?", a: "Only the interest belongs here. The rest is a cash matter, so put it in your cash flow forecast." },
    ],
  },
};
