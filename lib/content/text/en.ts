import type { LocalePages } from "./types";
import { guides2027En } from "./guides-2027-en";
import { systemsEn } from "./systems-en";
import { toolsEn } from "./tools-en";
import { templatesEn } from "./templates-en";
import { templates2027En } from "./templates-2027-en";

export const pagesEn: LocalePages = {
  common: {
    backToHome: "← Back to home",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Start with a Blueprint Sprint",
    ctaBody:
      "Two weeks. €300. A blueprint, a roadmap and a working demo you can click. The €300 counts toward your build, and you can stop after the sprint.",
    ctaButton: "Start for €300",
    midCtaText: "Want to see this on your own spreadsheet or process? A Blueprint Sprint ends with a working demo in two weeks.",
    midCtaLink: "Start with a Blueprint Sprint",
    anchorLabel: "AI Product Engineering",
  },

  frameworks: {
    ...toolsEn,
    "ai-build-vs-buy-calculator": {
      navLabel: "Build vs buy calculator",
      seoTitle: "Build or buy AI software? Free 6-question calculator · PRIONATION",
      metaDescription:
        "Six inputs (cost, volume, how specific the job is, data sensitivity, current tools, time horizon) tell you whether to build custom AI, buy SaaS or mix both.",
      badge: "Framework · Build vs buy",
      tldr: "The build-vs-buy decision for AI comes down to six variables: how much the workflow costs you, its volume, how specific it is to your business, your data sensitivity, your existing tooling, and your time horizon. This framework turns those into a clear recommendation — build, buy, or hybrid — instead of a gut call.",
      h1: "AI build vs buy: a decision framework for mid-market operators",
      intro: [
        "Every operator facing an AI decision asks the same question: do we build something custom, buy a SaaS product, or combine both? The wrong answer is expensive in either direction — a custom build for a generic problem wastes capital; a SaaS tool for a core differentiator caps your upside.",
        "This framework reduces the decision to six inputs and a simple logic for weighing them. It is the same reasoning PRIONATION applies in a Blueprint Sprint, made explicit.",
      ],
      sections: [
        {
          h2: "How to use this",
          body: [
            "Score your workflow against the six inputs below, honestly. The goal is not a precise number but a direction: most decisions become obvious once the variables are named. Where two inputs pull in opposite directions, the tie-breaker is almost always specificity — how unique the workflow is to how you compete.",
            "Treat the output as the start of a scoping conversation, not a verdict. A 'build' signal still needs a Blueprint Sprint to confirm the bottleneck is real and the scope is bounded.",
          ],
        },
        {
          h2: "The six inputs",
          body: [
            "1) Annual cost of the workflow — the fully loaded cost of doing it today, including the people. 2) Monthly volume — how often it runs. 3) Specificity — how particular it is to your business versus a generic task any company has. 4) Data sensitivity — whether the data can leave your environment. 5) Existing tooling — whether a SaaS product already covers most of it. 6) Time horizon — how long you will rely on this workflow.",
            "High cost, high volume, high specificity, and high data sensitivity push toward build. Low specificity and a strong existing SaaS option push toward buy. A long time horizon raises the return on a build; a short one favours buying.",
          ],
        },
        {
          h2: "The decision logic",
          body: [
            "Buy when the workflow is generic, well-served by mature SaaS, and not a source of competitive advantage — you should not build commodity infrastructure. Build when the workflow is specific to how you compete, expensive, high-volume, or constrained by data that cannot leave your environment, and you expect to rely on it for years.",
            "Choose hybrid when the core is generic but the last mile is yours: buy the commodity layer, build the thin differentiating layer on top. Most mid-market AI wins are hybrids — the value is in the 20% that is specific to your operation.",
          ],
        },
        {
          h2: "What to do with the result",
          body: [
            "A 'buy' result means your next step is vendor selection, not an engagement with PRIONATION. We will tell you so. A 'build' or 'hybrid' result means the next step is a two-week, €300 Blueprint Sprint: a blueprint and a roadmap in week one, a working demo you can click in week two, and after the demo a fixed price for the MVP Launch.",
            "Either way, the framework has done its job if it stopped you from building something you should have bought, or buying something you should have built.",
          ],
        },
        {
          h2: "How the six inputs trade off against each other",
          body: [
            "The inputs are not a checklist to total up; they interact, and the interaction is where most decisions actually turn. Cost and volume compound — a workflow that is expensive per run and runs constantly justifies a build that either alone would not. Specificity and data sensitivity reinforce each other in the same direction: a workflow that is unique to how you operate is usually also one whose data you would rather not hand to a third party. When several inputs point the same way, the answer is rarely in doubt, and you do not need this framework to see it.",
            "The hard cases are the conflicts. A high-cost, high-volume workflow that is nonetheless generic — bulk document classification, say — tempts operators toward a build when a mature SaaS product would serve it for a fraction of the capital. Here volume is a red herring; specificity is the variable that should win. The reverse conflict is a low-volume but highly specific workflow at the centre of how you compete: low volume argues against the investment, but if the workflow is your edge, building it is defensible even at modest scale. The honest rule is that specificity and competitive relevance break ties; cost and volume size the prize once the direction is already set.",
            "Time horizon is the multiplier sitting underneath all of this. A long horizon raises the return on every input that favours building, because a build is a fixed cost amortised over years while a SaaS licence is a recurring cost that never stops. The same workflow can read as 'buy' on a two-year horizon and 'build' on a five-year one, with nothing else changed. Before scoring anything, decide honestly how long you will rely on the workflow — getting that one input wrong distorts every other reading.",
          ],
        },
        {
          h2: "Worked scenarios where the simple rule holds — and where it misleads",
          body: [
            "Consider three workflows to see the logic in motion. First, customer-support triage that routes tickets to the right queue: generic, well-served by mature tools, not a source of advantage. Every input points to buy, and building it would be spending capital to reproduce a commodity. Second, a pricing or quoting engine encoding rules no competitor shares, running on data you cannot expose, that you will depend on for years: specificity, data sensitivity, and horizon all align on build, and the cost of getting it wrong with a generic tool is structural, not just operational. These are the clean cases the framework names quickly.",
            "The instructive case is the third, where the simple rule misleads. Imagine a workflow that looks generic on the surface — document summarisation — but where the value lives entirely in how your domain language, your formatting conventions, and your downstream systems shape the output. Score it naively and 'low specificity' pushes you to buy; a SaaS summariser then handles 80% of the task and fails on the 20% that actually mattered, because that 20% was the point. This is the classic hybrid trap. The fix is to score specificity on the part of the workflow that creates value, not on the workflow's generic-sounding label. Most mid-market builds that should have been hybrids were misread exactly here.",
            "A second misleading pattern is the high-data-sensitivity workflow that operators reflexively mark as 'build'. Sensitivity does push toward build, but the honest caveat is that some SaaS vendors now offer compliant, in-region, single-tenant deployments that keep data within an acceptable boundary. If a mature product can meet your residency and access constraints, sensitivity alone is not decisive — it becomes a vendor-selection criterion rather than a build trigger. Treat data sensitivity as a hard filter on which buy options are admissible, and only as a build signal once no compliant buy option survives the filter.",
          ],
        },
        {
          h2: "The most common ways operators misuse this framework",
          body: [
            "The first misuse is scoring aspirationally rather than honestly. Operators mark specificity as 'high' because they want the workflow to be a differentiator, not because it is one. The discipline the framework demands is the same discipline a Blueprint Sprint demands: describe the workflow as it actually runs today, with its real cost and its real uniqueness, not as the strategic narrative you would prefer. A workflow you wish were proprietary is still a commodity if a competitor could buy the same capability tomorrow. Aspirational scoring is how companies talk themselves into builds that the market has already solved.",
            "The second misuse is using the framework to decide whether to build at all, rather than what to build first. The output is a direction for a single named workflow — not a verdict on your AI strategy. Operators who run the framework once, get a 'build' signal, and then commission a sprawling platform have skipped the step the framework exists to enforce: bounding the decision to one workflow whose cost, volume, and specificity you can actually state. If you cannot name the single workflow you are scoring, the framework has nothing to work on, and the right next move is a Blueprint Sprint to find the bottleneck — not a build.",
            "The third misuse is treating the result as permanent. A 'buy' decision made when no specific edge existed is correct on the day it is made and may stop being correct as the workflow becomes central to how you compete. The framework is a snapshot, not a standing policy. The honest limit is that it tells you the right call given today's cost, volume, specificity, and horizon — and says nothing about when those inputs will shift enough to change the answer, which is the subject of the section that follows.",
          ],
        },
        {
          h2: "What changes the answer over time",
          body: [
            "A build-vs-buy result has a shelf life, because the inputs underneath it move. Volume grows: a workflow that ran a few hundred times a month when you bought a per-seat or per-call SaaS licence can, at scale, cost more in licence fees than a build would have cost outright — the classic moment a 'buy' quietly becomes a 'build'. Watch the recurring spend against what an owned system would have cost amortised over its remaining life; when the lines cross, the original decision is no longer the right one, regardless of how sound it was when made.",
            "Specificity also drifts, usually in one direction. A workflow you bought as a commodity tends to accrete your own rules, exceptions, and integrations until it is no longer generic in any meaningful sense — you have effectively rebuilt a bespoke system inside someone else's product, paying rent on a layer that has become uniquely yours. This is the signal to revisit the hybrid option: keep buying the commodity core if one still exists, but bring the differentiating layer in-house where you control it. The trigger is not a calendar date; it is the moment your SaaS configuration starts to look like proprietary logic.",
            "External change moves the answer too, and it moves in both directions. A capability that justified a build last year can become a commodity the moment a mature vendor ships it natively, turning a sensible build into maintenance you no longer need to carry. The reverse also happens: a vendor sunsets a product, raises prices, or fails your tightening compliance requirements, and a settled 'buy' reopens. The practical discipline is to re-run this framework on your significant AI workflows roughly annually, and immediately on any step-change in volume, in how the workflow differentiates you, or in the vendor landscape. The decision is cheap to revisit and expensive to leave stale.",
          ],
        },
      ],
      faq: [
        {
          q: "When should we build custom AI instead of buying SaaS?",
          a: "Build when the workflow is specific to how you compete, expensive or high-volume, or constrained by data that cannot leave your environment — and you will rely on it for years. Buy when it is generic and well-served by mature SaaS.",
        },
        {
          q: "What is a hybrid AI approach?",
          a: "Buying the commodity layer and building only the thin differentiating layer on top. Most mid-market AI wins are hybrids, because the value sits in the small part of the workflow that is specific to your operation.",
        },
        {
          q: "How does data sensitivity affect the decision?",
          a: "If the data cannot leave your environment for compliance or competitive reasons, that pushes strongly toward build, because owned infrastructure keeps the data in your accounts rather than routing it through a third-party SaaS.",
        },
        {
          q: "Does a 'build' result mean we should hire engineers?",
          a: "Not necessarily. A build can be delivered by a lean pod on a fixed price and handed over for your team to own — see the pod vs hire cost model. The build decision is separate from the staffing decision.",
        },
        {
          q: "What is the next step after this framework?",
          a: "If the result is build or hybrid, a two-week Blueprint Sprint produces a blueprint, a roadmap and a working demo, after which a fixed MVP Launch price is given. If it is buy, your next step is vendor selection — and we will say so plainly.",
        },
        {
          q: "Two of my inputs point to build and two point to buy — how do I break the tie?",
          a: "Let specificity and competitive relevance decide the direction, then let cost and volume size the prize. If the workflow is genuinely unique to how you compete, lean build even when volume is modest; if it is generic, lean buy even when cost is high. Cost and volume tell you how much the decision is worth, not which way it should go.",
        },
        {
          q: "Can a single workflow be partly build and partly buy?",
          a: "Yes — that is the hybrid case, and it is the most common winning answer in the mid-market. Buy the commodity core where a mature product serves it, and build only the thin layer that is specific to your operation. The discipline is scoring specificity on the part of the workflow that creates value, not on its generic-sounding label, so you do not buy a tool that fails on the 20% that mattered.",
        },
        {
          q: "How often should we re-run this decision?",
          a: "Roughly annually for any significant AI workflow, and immediately on a step-change: a jump in volume, a shift in how the workflow differentiates you, or a move in the vendor landscape. The inputs drift — recurring licence spend rises, bought tools accrete your own logic, vendors ship or sunset capabilities. A settled decision can quietly become the wrong one, and it is cheap to revisit.",
        },
        {
          q: "Our data is sensitive — does that automatically mean build?",
          a: "Not automatically. Data sensitivity is a hard filter on which buy options are admissible, not a build trigger on its own. Some mature vendors offer compliant, in-region, single-tenant deployments that keep data within an acceptable boundary. Apply sensitivity as a filter first; treat it as a build signal only once no compliant buy option survives it.",
        },
      ],
    },

    "pod-vs-hire-cost-model": {
      navLabel: "Pod vs hire cost model",
      seoTitle: "Hire an AI engineer or an outside team? The real cost · PRIONATION",
      metaDescription:
        "Salary, benefits, recruitment, ramp-up and the risk of a bad hire: the full cost of an in-house AI engineer next to a fixed-price outside team, with a calculator.",
      badge: "Framework · Pod vs hire",
      tldr: "Comparing a PRIONATION pod to an in-house AI hire on day rate alone is misleading. The honest comparison includes salary, benefits, recruitment, ramp time, and the risk of a bad hire. On a single defined build, a fixed-price pod is almost always cheaper and faster than hiring; over years, an internal team eventually wins. This model shows where the line is.",
      h1: "Pod vs hire: the real cost of building AI",
      intro: [
        "The instinct is to compare a pod's price to an engineer's salary and conclude that hiring is cheaper. That comparison ignores most of the real cost of a hire and all of the risk.",
        "This model lays out the full loaded cost of each path so the comparison is honest — and shows that the answer depends entirely on your time horizon.",
      ],
      sections: [
        {
          h2: "How to use this",
          body: [
            "Pick the scenario that matches you: a single defined build, an ongoing stream of AI work, or uncertainty about which. Then read the loaded cost of each path, not the headline number. The decision is rarely about price per day; it is about risk, speed, and how much AI work you actually have.",
            "The model assumes a mid-market context — European or US salaries, a single high-value workflow — and is meant to frame the decision, not replace a quote.",
          ],
        },
        {
          h2: "The full cost of a hire",
          body: [
            "A senior AI engineer is not their salary. Loaded cost adds employer taxes and benefits, recruitment fees or months of founder time, equipment and tooling, and the three-to-six-month ramp before they are productive. Then there is risk: a mis-hire in a scarce, hard-to-evaluate field can cost a year and leave nothing shipped.",
            "On an annual basis a single senior AI hire in the EU or US runs well into six figures fully loaded — before they have shipped anything, and assuming the hire works out.",
          ],
        },
        {
          h2: "The full cost of a pod",
          body: [
            "A PRIONATION pod is a fixed price for a defined build — the one-month MVP Launch, priced after the demo — with a small senior team, evals, and telemetry included. There is no recruitment, no ramp, and no hire-quality risk — the methodology and the fixed price absorb the variance.",
            "The trade-off is that a pod is priced per engagement. For a continuous, open-ended stream of AI work, the recurring cost of pods eventually exceeds the cost of an internal team that has already ramped.",
          ],
        },
        {
          h2: "Where the line falls",
          body: [
            "For one or two defined builds, the pod wins clearly: faster, cheaper once risk and ramp are counted, and you keep the code. For a permanent, high-volume AI roadmap, building an internal team eventually wins — once it is hired, ramped, and retained.",
            "The common path is sequential: use pods to ship the first builds and prove the value, then hire internally against a proven roadmap — with PRIONATION's owned-infrastructure handover meaning your new team inherits a running system, not a black box.",
          ],
        },
        {
          h2: "Three scenarios, worked through",
          body: [
            "Consider three operators. The first has one well-defined workflow — say, automating a document-heavy back-office process — and no plans beyond it. Here the calculation is barely a calculation: a pod ships the system, hands over owned infrastructure, and the relationship can end. Hiring for a single build means carrying a salary long after the work is done, which is why the pod wins so cleanly that price per day never enters into it.",
            "The second operator has a genuine roadmap — five or six AI initiatives they intend to pursue over two years. The instinct is to hire immediately, but the honest sequence is usually to run the first one or two as pods. They surface what the roadmap actually requires, prove the value to the people who hold the budget, and produce a running system the eventual hire inherits. Hiring against a proven roadmap is a far better bet than hiring against a hoped-for one.",
            "The third operator does not yet know which they are — and that uncertainty is itself the answer. Committing to a permanent senior hire to resolve an open question is the most expensive way to learn. A Blueprint Sprint, then a single pod, resolves the uncertainty for a fraction of a year's loaded salary, and leaves an asset behind whichever way the answer falls.",
          ],
        },
        {
          h2: "Where the simple rule misleads",
          body: [
            "The time-horizon rule — pods for defined work, an internal team for a permanent roadmap — is a good default, but three things bend it. The first is hireability. 'Eventually an internal team wins' assumes you can actually recruit and retain senior AI engineers, which in a scarce market is not a given. A line on a spreadsheet that says 'hire' is worthless if the role sits open for nine months; the realistic comparison is not pod-versus-hire but pod-versus-the-hire-you-can-actually-make.",
            "The second is utilisation. An internal team only beats recurring pods if it is kept busy on AI work that justifies senior pay. Many mid-market roadmaps are lumpy — intense for a quarter, quiet for two — and a permanent team idling between initiatives erases the cost advantage the long horizon was supposed to deliver. Honest modelling counts the gaps, not just the peaks.",
            "The third is the cost of being wrong, which the day-rate comparison omits entirely. A mis-hire in a hard-to-evaluate field can cost a year and ship nothing, while a fixed-price pod carries a defined eval threshold and a fixed price. When the downside is asymmetric — and in scarce, specialist hiring it usually is — the cheaper-looking path can be the more expensive bet.",
          ],
        },
        {
          h2: "How operators misuse this model",
          body: [
            "The most common misuse is comparing the pod's fixed price to a single year of base salary and stopping there. That flatters the hire on two counts: it ignores the loaded cost — taxes, benefits, recruitment, ramp, tooling — and it compares a finished, shipped system to a salaried person who has, on day one, shipped nothing. A like-for-like comparison is loaded annual cost against the cost of the equivalent work delivered, not against a headline number.",
            "The second misuse is treating the model as a verdict rather than a frame. It tells you which path is structurally favoured for your situation; it does not produce a quote, because a real quote depends on what the work actually is, and that is mapped in a Blueprint Sprint. Operators who plug rough figures in, get 'hire', and skip straight to a job advert have used the model to justify a decision rather than to test one.",
            "The third is forgetting the asset. A pod does not just deliver an output; it leaves evals, telemetry, documentation, and owned infrastructure behind. Modelled purely as a cost, a pod looks like spend that ends when the engagement ends. Modelled honestly, part of what you are buying is a running system a future internal hire inherits — which changes both the comparison and the order in which you should make the two decisions.",
          ],
        },
        {
          h2: "What changes the answer over time",
          body: [
            "This is not a decision you make once. The inputs move. As an organisation runs its first builds, the size and certainty of its AI roadmap sharpen — vague ambition becomes a costed list of initiatives, and the case for an internal team either firms up or quietly evaporates. The right time to revisit pod-versus-hire is after the first one or two builds have shipped, not before any have, because that is when the roadmap stops being a guess.",
            "The external market moves too. Senior AI engineering talent has been scarce and expensive, and both the supply and the salaries shift year to year; so does the maturity of the tooling a small team can lean on. A comparison run today should not be treated as settled in eighteen months. The sensible cadence is to let the pods prove the roadmap, then re-run the model against real recruitment conditions rather than last year's assumptions.",
            "This is also exactly where the framework feeds the Blueprint Sprint. The model frames the structural choice; the two-week Blueprint Sprint turns it into something actionable — a blueprint and a roadmap built from your problems and data, a working demo you can click, and after the demo a fixed price for the first build. Whether you ultimately hire or stay with pods, the Blueprint Sprint is the cheap, reversible step that resolves the unknowns before any committing spend, on either path: it costs €300, and you keep the blueprint, the roadmap and the demo even if you stop.",
          ],
        },
      ],
      faq: [
        {
          q: "Is a pod cheaper than hiring an AI engineer?",
          a: "For a defined build, almost always — once you count recruitment, benefits, the three-to-six-month ramp, and hire-quality risk, not just salary. For a permanent high-volume roadmap, an internal team eventually costs less.",
        },
        {
          q: "What is the 'loaded cost' of an AI hire?",
          a: "Salary plus employer taxes and benefits, recruitment cost or founder time, equipment, and the months of ramp before productivity — plus the risk that a mis-hire in a scarce field costs a year with nothing shipped.",
        },
        {
          q: "When does hiring internally make more sense?",
          a: "When you have a permanent, high-volume stream of AI work. Once an internal team is hired, ramped, and retained, its marginal cost per project falls below repeated engagements.",
        },
        {
          q: "Can we use pods and then hire?",
          a: "Yes, and it is the common path: ship the first builds with pods to prove value, then hire against a proven roadmap. Because the pod hands over owned infrastructure, your new team inherits a running system.",
        },
        {
          q: "Does the pod price include maintenance?",
          a: "The fixed MVP Launch price covers setting up the system, connecting your tools and launching the first version. Support, fixes from feedback and new features come afterwards in the Development Partner phase, which runs three to six months and is billed monthly.",
        },
        {
          q: "How many builds before hiring internally pays off?",
          a: "There is no universal number, because it turns on utilisation and hireability, not a count. An internal team only wins once it is kept busy on senior-level AI work and you can actually recruit and retain it. A lumpy roadmap with quiet quarters, or a role that sits open for months, can keep recurring pods cheaper well beyond the point a simple tally would suggest.",
        },
        {
          q: "What if we can't recruit senior AI engineers at all?",
          a: "Then the comparison is not pod-versus-hire but pod-versus-the-hire-you-can-actually-make. In a scarce market a role can sit open for months, during which nothing ships. Pods keep delivery moving regardless, and the owned-infrastructure handover means that when you do recruit, your new engineer inherits a running system rather than a blank page.",
        },
        {
          q: "Does using pods make hiring later harder?",
          a: "It tends to make it easier. By the time you hire, the first builds have proven which AI work is worth a permanent role, and the new engineer inherits evals, telemetry, documentation, and owned infrastructure — a running system, not a black box. You are also hiring against a costed roadmap rather than a hoped-for one, which is a far better bet.",
        },
        {
          q: "Should we keep a Development Partner instead of hiring?",
          a: "A Development Partner suits ongoing but bounded work — support, fixes from feedback and new features, over three to six months, billed monthly — without the fixed overhead of a permanent senior salary. It is a genuine choice rather than a dependency, because you own the code, the accounts and all logins. For a permanent, high-volume roadmap an internal team eventually wins; for lumpy or uncertain demand, a Development Partner often fits better.",
        },
      ],
    },

    "8-week-build-readiness-checklist": {
      navLabel: "Build readiness checklist",
      seoTitle: "Ready for a fixed-price build? A 5-area readiness check · PRIONATION",
      metaDescription:
        "Score yourself on data, people, success criteria, system access and commitment. Weak on two or more? Start with a €300 Blueprint Sprint before you build.",
      badge: "Framework · Readiness",
      tldr: "Most AI builds that fail were not ready to start. This checklist assesses readiness across five areas — data, stakeholder alignment, success criteria, infrastructure access, and commercial commitment. If you are weak on more than one, a Blueprint Sprint comes first; if you are strong across all five, you are ready to build.",
      h1: "Are you ready for an 8-week AI build? A readiness checklist",
      intro: [
        "A fixed-price build on a fixed clock only works if the ground is prepared. The most common reason a build slips is not the engineering — it is that one of five preconditions was missing and nobody checked.",
        "Use this checklist before committing to an MVP Launch. It is the readiness assessment a Blueprint Sprint performs, made into something you can run yourself.",
      ],
      sections: [
        {
          h2: "How to use this",
          body: [
            "Score yourself honestly across the five areas below. A 'no' is not a disqualification — it is a thing to fix before the clock starts. The point of the checklist is to surface the gaps now, when they are cheap to close, rather than in week three of a build, when they are expensive.",
            "Strong across all five means you are build-ready. Weak in one means close it first. Weak in two or more means start with a Blueprint Sprint, which exists precisely to resolve these unknowns.",
          ],
        },
        {
          h2: "The five areas",
          body: [
            "1) Data readiness — does representative data exist, is it accessible, and is it good enough to build evals from? 2) Stakeholder alignment — is there one decision-maker who owns the outcome, not a committee? 3) Success criteria — can you state what 'working' means in measurable terms? 4) Infrastructure access — can a team provision in your environment without a months-long approval chain? 5) Commercial commitment — are the budget and the calendar genuinely committed?",
            "These map directly onto the four principles: data and success criteria feed evals; infrastructure access enables owned infrastructure; commitment makes the fixed clock real.",
          ],
        },
        {
          h2: "Reading your score",
          body: [
            "If you are strong on all five, an MVP Launch can start with confidence and the fixed price is low-risk. If data or success criteria are weak, those are exactly what a Blueprint Sprint works through — its blueprint is built from your problems and data — turning a 'not yet' into a 'ready'.",
            "If stakeholder alignment or commitment is the gap, fix that before spending on engineering at all. No methodology survives a build that the organisation has not actually committed to.",
          ],
        },
        {
          h2: "What to do with the result",
          body: [
            "A strong score means your next step is a Blueprint Sprint to lock scope and price the MVP Launch — straightforward, because you are already prepared. A mixed score means the Blueprint Sprint does double duty: it closes the readiness gaps and produces the build plan.",
            "Either way, the checklist has done its job if it moved a problem from week three of a build to the week before it starts.",
          ],
        },
        {
          h2: "How the five areas trade off against each other",
          body: [
            "The checklist reads as five independent scores, but in practice they interact, and the interactions are where the real judgement lives. Strength in one area can compensate for weakness in another — or expose it. A committed decision-maker with a cleared calendar can pull messy data into shape fast, so a 'no' on data alongside a strong 'yes' on stakeholder alignment is a recoverable position. The reverse is not: pristine data behind a committee with no owner tends to stay unused, because nobody is empowered to decide what 'good enough' means.",
            "The two areas that cannot be compensated for are stakeholder alignment and commitment. They are upstream of everything else — they are what funds the work that fixes the other gaps. Data, success criteria, and infrastructure access are all things a Blueprint Sprint can resolve, because they are engineering and information problems. Alignment and commitment are organisational, and no amount of method substitutes for them. If you are weighing a mixed score, weight those two heavily and treat the technical three as closeable.",
            "There is also a hidden coupling between data and success criteria: you often cannot write a measurable definition of 'working' until you have looked at representative data, and you cannot judge whether your data is good enough until you know what you are trying to measure. They are chicken-and-egg, which is exactly why the Blueprint Sprint tackles both in the same two weeks rather than sequentially — the definition of done and the data assessment are worked out together because each depends on the other.",
          ],
        },
        {
          h2: "Edge cases where the simple rule misleads",
          body: [
            "The rule — strong on five, build; weak on two or more, diagnose first — holds in the ordinary case, but a few situations break it, and they are worth naming plainly. The first is the false 'yes' on data. Many operators score themselves strong because the data exists somewhere, only to discover in week two that it is unlabelled, inconsistent across systems, or locked behind an export that takes legal six weeks to approve. Existing is not the same as accessible-and-representative; if you cannot put a sample in front of an engineer this week, score it honestly as a 'not yet'.",
            "The second is the false 'yes' on success criteria. A target like 'reduce handling time' feels measurable but is not an eval — it is an outcome with no per-input definition of a correct answer. The genuine test is narrower: for a single representative input, can you say what the system should output and how you would score whether it did? If you cannot, you have a business goal, not a success criterion, and the gap is larger than the checklist score suggests.",
            "The third edge case is the inverse: a perfect five-out-of-five on a problem that is too small to need an MVP Launch at all. Readiness measures whether you can build, not whether you should. A fully ready company with a one-week problem is better served by a tightly scoped piece of work than by paying for a clock it does not need — and an honest Blueprint Sprint will say so rather than upsell the MVP Launch.",
          ],
        },
        {
          h2: "The most common ways operators misuse this checklist",
          body: [
            "The first misuse is grading optimistically to justify a decision already made. The checklist only works as a diagnostic if you let it return an uncomfortable answer; scored to confirm a build you have already committed to internally, it becomes theatre. The discipline is to treat every 'yes' as a claim you would have to defend with evidence in week one — if you would struggle to produce that evidence, it is a 'no'.",
            "The second is treating the five areas as a gate to clear once rather than a state to maintain. Readiness can decay: the accountable owner gets reassigned, the budget gets re-allocated mid-quarter, the data source you assessed gets migrated. A score taken three months before a build started can be stale by the time the clock starts. Re-run it close to the actual start date, because the cost of a precondition that quietly lapsed is the same whether it was never there or simply went away.",
            "The third misuse is using the checklist to grade a vendor rather than yourself. It is built to assess your side of the engagement — the preconditions you control. The vendor's method, evals discipline, and infrastructure stance are a separate question. A strong readiness score and a weak vendor still produces a poor build; the checklist removes the half of the risk that is yours to own, not the half that belongs to whoever you hire.",
          ],
        },
        {
          h2: "How the result feeds the Blueprint Sprint",
          body: [
            "The checklist is not a substitute for the Blueprint Sprint — it is the input that determines what the Blueprint Sprint costs you in time and attention. A clean five-out-of-five does not mean you skip scoping; it means the two-week Blueprint Sprint spends its time confirming and locking rather than discovering, and the MVP Launch price given after the demo rests on firmer ground. A mixed score means the same two weeks do double duty, closing the open preconditions and producing the build plan in one pass, which is precisely what the Blueprint Sprint is scoped to absorb.",
            "What changes between the two cases is where the Blueprint Sprint's effort goes, not whether you need it. With strong data and criteria, the Blueprint Sprint concentrates on the blueprint and the demo; with weak ones, it spends its first days on data access and on turning a business goal into a scorable definition of done. Either way the deliverable is the same — a blueprint, a roadmap, and a working demo you can click, followed by a fixed MVP Launch price — but the readiness score tells you in advance which conversations will be hard.",
            "This is also why the Blueprint Sprint makes the MVP Launch predictable: by the time the Blueprint Sprint ends, the readiness gaps that would otherwise have surfaced mid-build have already been resolved or named. The honest limit of the checklist is that it cannot do this resolution itself — it can only tell you whether the Blueprint Sprint will be a confirmation or real groundwork. Both are legitimate starting points; the only wrong move is starting the MVP Launch clock with the gaps still open.",
          ],
        },
      ],
      faq: [
        {
          q: "What makes a company ready for an AI build?",
          a: "Strength across five areas: representative accessible data, a single accountable decision-maker, measurable success criteria, fast infrastructure access in your environment, and genuine budget and calendar commitment.",
        },
        {
          q: "What if our data isn't ready?",
          a: "Then a Blueprint Sprint comes first. Building the eval suite requires representative data; if it is missing or messy, the Blueprint Sprint surfaces that and defines what is needed before a fixed-price MVP Launch is sensible.",
        },
        {
          q: "Do we need success metrics before starting?",
          a: "Yes — or a Blueprint Sprint to define them. 'Working' must be measurable before a build, because the eval suite and the fixed price are written against it. Undefined success is the most common cause of open-ended AI projects.",
        },
        {
          q: "Why does stakeholder alignment matter so much?",
          a: "Because a build with a committee and no single owner stalls on decisions. One accountable decision-maker keeps a fixed clock realistic; a build the organisation has not truly committed to will slip regardless of method.",
        },
        {
          q: "What is the next step after the checklist?",
          a: "A two-week Blueprint Sprint — a confirmation if you scored strongly, or doing double duty to close gaps and produce the build plan if your score was mixed.",
        },
        {
          q: "Can we start an MVP Launch with a single weak area, or must everything be green first?",
          a: "A single weak area is usually closeable without delaying the MVP Launch, especially if it is one of the technical three — data, success criteria, or infrastructure access. Close it first if it is quick; otherwise the Blueprint Sprint resolves it as part of scoping. The areas you cannot start weak on are stakeholder alignment and commitment, because no method compensates for an organisation that has not truly decided to build.",
        },
        {
          q: "How long does readiness last once we have it?",
          a: "Treat readiness as a state, not a permanent pass. It can decay when an owner is reassigned, a budget is re-allocated mid-quarter, or a data source is migrated. A score taken months before the work starts can be stale by the time the clock begins, so re-run the checklist close to the actual start date — a precondition that quietly lapsed costs the same as one that was never there.",
        },
        {
          q: "We scored strongly on all five — do we still need a Blueprint Sprint?",
          a: "Yes, but it is lower-risk. A strong score does not remove the need for the blueprint and the working demo the fixed MVP Launch price is based on; it means the Blueprint Sprint confirms and locks rather than discovers. Skipping straight to a fixed-price MVP Launch without that step means the price is a guess, however ready you are.",
        },
        {
          q: "Does a perfect score mean an MVP Launch is the right move?",
          a: "Not necessarily. The checklist measures whether you can build, not whether you should. A fully ready company with a problem that needs only a week of work is better served by tightly scoped work than by paying for a clock it does not need. Readiness is a precondition for an MVP Launch, not an argument for one — an honest Blueprint Sprint will tell you if your problem is smaller than the engagement.",
        },
      ],
    },
  },

  systems: systemsEn,
  templates: { ...templatesEn, ...templates2027En },

  guides: {
    ...guides2027En,
    "custom-operations-system-cost": {
      "navLabel": "What a custom system costs",
      "seoTitle": "How much does custom software cost? The 3 bills to expect · PRIONATION",
      "metaDescription": "What you pay for in custom business software, what pushes the price up, what you pay after launch, and how to get a fixed price first. Start with a €300 sprint.",
      "badge": "Guide · Cost",
      "tldr": "There is no honest single price for a custom operations system, because the price depends on how many jobs it handles, how many tools it connects to and the state of your data. You pay for three things: the plan, the first version, and running it afterwards. At PRIONATION the plan is a two-week Blueprint Sprint for €300 that ends with a working demo, and the fixed price for the first version is given after that demo, not before. Published ranges give an order of magnitude: Clutch, which collects reviews from verified clients, reports that custom software projects reviewed on its site typically cost $10,000 to $49,999.",
      "h1": "What custom software costs: a custom operations system, explained",
      "intro": [
        "If your orders, stock or jobs live in Excel, WhatsApp and a handful of apps, you have probably asked what it would cost to replace them with one system built for your business. Most answers you find are either a range too wide to plan with, or a number from someone who has not seen how you work.",
        "This guide explains what you are paying for, what makes the price go up or down, what you keep paying after launch, and how to get a number you can rely on before you commit to a build."
      ],
      "sections": [
        {
          "h2": "The three things you pay for",
          "body": [
            "A custom system has three costs, and they arrive at different times. The first is the plan: someone has to understand how your business runs today and decide what the system should do. The second is the first version: the system is built, connected to your tools and put in front of your team. The third is running it: hosting, the services it uses, and changes as your business grows.",
            "Most bad surprises come from mixing these up. A low build price can hide a plan nobody wrote, or a monthly fee that never ends. Ask for the three costs one by one.",
            "At PRIONATION they are separate steps. The Blueprint Sprint is €300 for two weeks and gives you a blueprint, a roadmap and a working demo. The MVP Launch takes one month at a fixed price that you get after the demo. The Development Partner step runs three to six months and is billed monthly."
          ]
        },
        {
          "h2": "What makes the price go up or down",
          "body": [
            "The number of jobs the system handles matters most. A system that takes an order from the first message to the invoice is one job. Add stock, staff schedules and reports, and it becomes four. Each job has its own screens, rules and exceptions.",
            "The tools it has to connect to come next. Connecting to a payment service or an accounting tool that is built for it is usually simple. Connecting to an old tool that was never meant to share its data takes longer, and nobody knows how long until they have tried.",
            "The state of your data is the third factor. Five years of orders in one clean sheet is easy to move. The same orders spread across many files, each with its own columns, need cleaning first. This is normal, and it is work that has to be counted.",
            "Last come the people. A system used by the owner and two office staff is simpler than one where drivers, managers and customers each see different things on different devices.",
            "The table puts these four factors side by side, with a fifth that hides in most projects: the exceptions to your rules."
          ],
          "table": {
            "head": [
              "Factor",
              "The price goes up when",
              "The price goes down when"
            ],
            "rows": [
              [
                "Jobs the system runs",
                "It covers orders, stock, staff rotas and reports at once",
                "The first version runs one job from start to finish"
              ],
              [
                "Tools to connect",
                "An old tool was never built to share its data",
                "Your payment and accounting tools are built to connect"
              ],
              [
                "State of your data",
                "Years of records are spread across many files with different columns",
                "Your records sit in one clean sheet"
              ],
              [
                "People and devices",
                "Drivers, managers and customers each see different screens",
                "The owner and two office staff use it"
              ],
              [
                "Rules and exceptions",
                "Each customer has its own prices, approvals or tax cases",
                "The same rules apply to most orders"
              ]
            ]
          }
        },
        {
          "h2": "What published price ranges say",
          "body": [
            "Published figures help you see the order of magnitude, as long as you know where they come from and what they include. The table below gathers figures from three sources, checked on 14 December 2026. They are other firms' figures, not PRIONATION prices.",
            "Clutch, a directory that collects reviews from verified clients of software companies, reports that custom software projects reviewed on its site typically cost $10,000 to $49,999. The average across its reviews is much higher, $132,480, with a usual timeline of about 13 months, so the typical range says more about a first version than the average does. Companies listed there charge $25 to $49 an hour on average; its table by country shows $100 to $149 for Australia and $50 to $99 for the United States.",
            "Kolonell, a digital agency that publishes its ranges in French, puts a minimum viable product at €30,000 to €60,000 excluding VAT and an internal business tool at €50,000 to €110,000, before maintenance. It adds 12 to 20% of the build cost each year for maintenance. It presents these as orders of magnitude and does not say what data they come from.",
            "Codeur.com, a French freelance marketplace, gives €37 an hour as the average rate its freelance software developers propose, for information only.",
            "The ranges are wide for the reasons in the table above: the number of jobs, the tools, the data and the exceptions. What they show is that most firms price a build in the tens of thousands, which is why it pays to see a working demo before you commit to any of them."
          ],
          "table": {
            "head": [
              "Source",
              "What the figure covers",
              "Published figure"
            ],
            "rows": [
              [
                "Clutch, updated 21 September 2026",
                "Custom software projects reviewed by verified clients",
                "Typically $10,000–$49,999; average $132,480; about 13 months"
              ],
              [
                "Clutch",
                "Hourly rate of software development companies",
                "$25–$49 on average; Australia $100–$149; United States $50–$99"
              ],
              [
                "Kolonell, 6 September 2026",
                "Minimum viable product, excluding VAT and maintenance",
                "€30,000–€60,000, 8 to 16 weeks"
              ],
              [
                "Kolonell",
                "Internal business tool, excluding VAT and maintenance",
                "€50,000–€110,000, 3 to 5 months"
              ],
              [
                "Kolonell",
                "Maintenance each year",
                "12–20% of the build cost"
              ],
              [
                "Codeur.com",
                "Average hourly rate proposed by its freelance software developers",
                "€37"
              ]
            ]
          }
        },
        {
          "h2": "What you keep paying after launch",
          "body": [
            "A system that is yours still has running costs. There is hosting, which is the computer it runs on. There are the services it uses, such as payments, text messages or AI, and these usually charge by use. And there is the time of whoever fixes and improves it.",
            "The important question is whose name these accounts are in. If they are in your name, you see every bill and you can change supplier. If they are in your developer's name, you pay whatever they decide to charge, and leaving means starting again. With PRIONATION your code, your accounts and all logins are handed over.",
            "Support after launch should be a choice. Our Development Partner step covers support, fixes from your feedback and new features, month by month. You can also run the system with your own team.",
            "Ask for these running costs in writing, one line each: hosting, paid services, and the hours of support included each month. A monthly figure with no breakdown is hard to compare and hard to leave."
          ]
        },
        {
          "h2": "Custom system, off-the-shelf app, or more admin staff",
          "body": [
            "These are the three ways owners usually solve the problem, and each has a different cost shape. More admin staff is a salary every month, and the mistakes that come from typing the same data twice stay. An off-the-shelf app is a monthly fee, often per user, that grows as your team grows. A custom system costs more at the start and less to run.",
            "An off-the-shelf app is the right choice when your process is the same as everyone else's. Payroll and accounting are good examples: buy them. A custom system earns its cost when the way you work is what makes your business different, and every ready-made app forces your team to work around it. When that happens, the team quietly goes back to Excel and you pay for both.",
            "A custom system also does not have to replace everything. A good first version keeps the tools that work, such as your accounting tool, and connects to them. Whether custom software for a small business is worth it at all is the subject of a separate guide."
          ]
        },
        {
          "h2": "Why a price without a demo is a guess",
          "body": [
            "Anyone who gives you a fixed build price after one call is guessing. They have not seen your data, they have not tried to connect to your tools, and they do not yet know which of your rules have exceptions. Either the guess includes a large margin for what they do not know, or the price will change once the work starts.",
            "This is the reason the Blueprint Sprint exists. In week one we map your problems, data and tools and write the blueprint and roadmap. In week two we build a working demo you can click. The fixed price for the MVP Launch is based on that, so there are no surprises.",
            "The sprint costs €300, paid half to start and half when the demo is ready. The €300 counts toward your MVP if you continue. If you stop, you keep the blueprint, the roadmap and the demo. Today 62% of Blueprint Sprints become an MVP Launch. Where the demo sits among the steps of a custom software project is shown in our steps guide."
          ]
        },
        {
          "h2": "How to compare two quotes",
          "body": [
            "Two quotes for the same project often describe different things. One covers a first version your team can use. The other covers screens with no real data behind them. Comparing the totals tells you nothing until both developers price the same thing.",
            "Write one page that says what the system must do, and send the same page to each developer. Then check what each price includes: moving your existing data, connecting your tools, training your team, and handing over the code and the logins.",
            "A quote far below the others is usually missing one of these. Ask which one before you sign."
          ],
          "table": {
            "head": [
              "Line in the quote",
              "What to ask",
              "Warning sign"
            ],
            "rows": [
              [
                "Scope",
                "Which jobs does the first version run from start to finish?",
                "A list of screens with no job described"
              ],
              [
                "Data transfer",
                "Who moves our existing data, and how are the totals checked?",
                "Not mentioned, or “you can re-enter it”"
              ],
              [
                "Connections",
                "Which tools does it connect to, and has anyone tried yet?",
                "“Integrations” with no tool named"
              ],
              [
                "Training and launch",
                "Who trains the team, and when?",
                "The work ends when the code is delivered"
              ],
              [
                "Ownership",
                "In whose name are the code, hosting and logins?",
                "The accounts stay in the developer's name"
              ],
              [
                "Running costs",
                "What do we pay each month after launch, line by line?",
                "One monthly figure with no breakdown"
              ]
            ]
          }
        }
      ],
      "faq": [
        {
          "q": "How much does a custom operations system cost?",
          "a": "It depends on how many jobs the system handles, how many tools it connects to and the state of your data, so a price given before anyone has looked at these is a guess. At PRIONATION you start with a two-week Blueprint Sprint for €300 that ends with a working demo, and you get a fixed price for the first version after that demo. For an order of magnitude, Clutch reports that custom software projects reviewed on its site typically cost $10,000 to $49,999."
        },
        {
          "q": "Is a custom system more expensive than an off-the-shelf app?",
          "a": "At the start, usually yes. Over time it depends: an off-the-shelf app charges a monthly fee, often per user, for as long as you use it, while a custom system costs more to build and less to run. If a ready-made app fits how you work, buy it. Build your own when your team keeps working around the app in Excel."
        },
        {
          "q": "What do we pay after the system is live?",
          "a": "Hosting, the services the system uses such as payments or messages, and the time of whoever maintains it. With PRIONATION these accounts are in your name, so you see every bill. Ongoing support is the Development Partner step, billed monthly for three to six months, and it is optional."
        },
        {
          "q": "Can we start small?",
          "a": "Yes. A good first version handles one job from start to finish, such as an order from the first message to the invoice, and keeps the tools that already work. The Blueprint Sprint is the smallest step: €300 and two weeks for a blueprint, a roadmap and a working demo."
        },
        {
          "q": "What happens if we stop after the Blueprint Sprint?",
          "a": "You keep the blueprint, the roadmap and the demo, and you owe nothing more. If you continue, the €300 counts toward your MVP."
        },
        {
          "q": "Who owns the system at the end?",
          "a": "You do. Your code, your accounts and all logins are handed over, so you can run it with your own team, keep us as your Development Partner, or move to another developer."
        },
        {
          "q": "Is the day rate a good way to compare quotes?",
          "a": "Not on its own. A lower day rate over more days can cost more than a higher rate over fewer days, and the number of days is exactly what nobody can check before seeing your data. Compare what each quote covers: a fixed price given after a working demo tells you more than any rate. For reference, Clutch reports $25 to $49 an hour on average for the software companies it lists, and Codeur.com €37 an hour for its freelance developers."
        },
        {
          "q": "Should we pay a fixed price or by the hour?",
          "a": "A fixed price suits a scoped first version: you know the cost, and the developer carries the risk of overrunning. Paying by the hour suits open-ended work such as support and small changes after launch. At PRIONATION the first version has a fixed price, given after the Blueprint Sprint demo, and ongoing work is billed monthly."
        },
        {
          "q": "How do we stop the budget from overrunning?",
          "a": "Scope one job first, see a working demo before agreeing a fixed price, and check progress every week instead of at the end. Most overruns come from work nobody priced: moving the data, connecting an old tool, or exceptions found late. A plan that lists them up front keeps them out of the surprises."
        }
      ]
    },

    "scope-system-to-replace-spreadsheets": {
      navLabel: "Scoping your system",
      seoTitle: "Software project brief template: write it here, download it in Word · PRIONATION",
      metaDescription:
        "A free one-page brief for a software project. Answer six short questions, download the Word file and send the same page to every developer. With a clear example.",
      badge: "Guide · Scoping",
      tldr: "Before you talk to a developer, write one page with six parts: the job you want to fix, the people who do it, the data it uses, the tools it must keep working with, the rules that cannot break, and the date it matters. You do not need technical knowledge to write it. A clear page gets you a faster start, a price you can compare, and a first version your team will use.",
      h1: "How to write a software project brief for a system that replaces your spreadsheets",
      intro: [
        "Most custom software that disappoints was never described clearly. The owner asked for 'an app to manage operations', the developer imagined something else, and both found out at delivery.",
        "You can avoid this with one page, written in your own words, before the first call. This guide shows what goes on that page and what to leave off.",
        "You can also write it here: the brief builder below asks for the six parts and gives you a Word file to send.",
      ],
      sections: [
        {
          h2: "Start with one job, not the whole business",
          body: [
            "The spreadsheet did not become a problem everywhere at once. It hurts in one place first: the order that was typed wrong, the stock count nobody trusts, the job the team forgot because it was only in WhatsApp.",
            "Pick that one job. A first version that fixes one job from start to finish is used on day one. A first version that touches ten jobs lightly is used by nobody.",
            "A simple way to choose: find where the same data is typed twice, or where a mistake costs you money. That is usually the same place.",
          ],
        },
        {
          h2: "The six parts of a one-page brief",
          body: [
            "The job. What happens today, from the first step to the last, in plain words.",
            "The people. Who does each step, how many they are, and which device they have in their hands when they do it.",
            "The data. Which spreadsheets and files the job uses, and which one is treated as the truth when two of them disagree.",
            "The tools. What the system must keep working with, such as your accounting tool, your payment service or WhatsApp.",
            "The rules. What must never happen: a price below cost, a delivery with no signature, a booking on a closed day.",
            "The date. When it matters, and why. A busy season is a real deadline. 'As soon as possible' is not.",
          ],
        },
        {
          h2: "Follow one order from start to finish",
          body: [
            "The easiest way to write the job is to follow one real example. Take yesterday's order, booking or delivery and write down every step it went through, who did it and where they wrote it.",
            "Note every time someone copied data from one place to another, every message that was sent to ask where something was, and every time a person waited for another person. Those are the points a system removes.",
            "Do not tidy the story. If the real process includes a manager checking a paper list on Friday, write that down. The system has to fit how you really work.",
          ],
        },
        {
          h2: "List your spreadsheets and what each one decides",
          body: [
            "For each file, write who updates it, how often, and what decision it is used for. A stock sheet that decides what to order tomorrow matters more than a report nobody opens.",
            "Be honest about the state of the data. Columns that changed meaning over the years, customers entered three times under three spellings, and totals fixed by hand are all normal. A developer needs to know, because cleaning data is real work.",
            "You do not need to clean anything before you start. You only need to say what is there.",
          ],
        },
        {
          h2: "A clear brief and a vague one",
          body: [
            "Here is an example of a vague brief: 'We need an app to manage our operations and make the team more efficient.' Two developers will price this differently, because each will imagine a different system.",
            "Here is an example of a clear one: 'Orders arrive by WhatsApp. The office types each one into the orders sheet, then again into the delivery plan. We want it typed once. The driver sees his deliveries on his phone, and the owner sees today's orders and which ones are late. Twenty-five people use it. It must keep sending invoices to our accounting tool. We need it before our busy season in March.'",
            "The second one is short, and nothing in it is technical. A developer can price it, build it and show you when it is done.",
          ],
        },
        {
          h2: "What to leave out of the first version",
          body: [
            "Write a second, shorter list: what the first version will not do. Reports you look at once a year, a customer portal, a second branch. They can come later, and saying so keeps the first version small enough to launch.",
            "Leave out the tools that already work. If your accounting tool does its job, the new system should send it data, not replace it.",
            "Leave out the solution too. You do not need to choose the technology or design the screens. Describe the problem well and let the people who build it propose how.",
          ],
        },
        {
          h2: "What you cannot settle alone",
          body: [
            "Two things are hard to know from the inside: how much work your data needs, and how easy your current tools are to connect to. They decide a large part of the price, and they can only be answered by looking.",
            "That is what week one of a Blueprint Sprint does. We map your problems, data and tools and write the blueprint and roadmap. In week two we build a working demo you can click, so you can check the brief against something real before you commit to a build. If you arrive with your one page already written, the two weeks go further.",
            "Before you ask for a quote, put a figure on today's work with our manual work cost calculator.",
          ],
        },
      ],
      faq: [
        {
          q: "What should we prepare before talking to a developer?",
          a: "One page with six parts: the job you want to fix, the people who do it, the data it uses, the tools it must keep working with, the rules that cannot break, and the date it matters. Add copies of the spreadsheets involved if you can share them.",
        },
        {
          q: "How long should the brief be?",
          a: "One page is enough. What matters is that it is specific. If two developers would read it and imagine the same system, it is detailed enough.",
        },
        {
          q: "Do we need technical knowledge to write it?",
          a: "No. Describe what happens today and what should happen instead, in the words your team uses. Choosing the technology and designing the screens is the developer's job.",
        },
        {
          q: "Should we replace all our spreadsheets at once?",
          a: "No. Start with the one job where the same data is typed twice or where mistakes cost money. A first version that fixes one job from start to finish gets used, and the next jobs can be added once the team trusts it.",
        },
        {
          q: "What if our data is a mess?",
          a: "That is normal. Duplicates, old columns and totals fixed by hand are found in almost every business that runs on spreadsheets. You do not need to clean it first. Say what is there, so the cleaning is counted in the plan and the price.",
        },
        {
          q: "Can the Blueprint Sprint write the brief for us?",
          a: "Yes. In week one of the Blueprint Sprint we map your problems, data and tools and write the blueprint and roadmap, and in week two we build a working demo you can click. It takes two weeks and costs €300. A one-page brief written beforehand lets the sprint go further.",
        },
      ],
    },

    "fixed-price-vs-hourly-custom-software": {
      "navLabel": "Fixed price vs hourly",
      "seoTitle": "Fixed price or hourly for custom software: who pays for delays? · PRIONATION",
      "metaDescription": "Who carries the risk when a project runs long, when hourly is fair, what makes a fixed price trustworthy and how changes should be handled. Start with a €300 sprint.",
      "badge": "Guide · Pricing models",
      "tldr": "With hourly billing, you pay more when the work takes longer. With a fixed price, the developer does. A fixed price is the safer choice for a first version you can describe, but only when it is given after the developer has seen your data and tools. Hourly or monthly billing suits small fixes and ongoing changes, where nobody can say in advance what will be needed.",
      "h1": "Fixed price vs hourly for custom software",
      "intro": [
        "When you ask a developer or an agency to build a system for your business, they will bill you in one of two ways: for the time they spend, or for the result they deliver. The quote looks similar. What happens when the work turns out harder than expected is very different.",
        "This guide explains what each way of paying means for you as the owner, when each is the right choice, and what to check before you trust a fixed price."
      ],
      "sections": [
        {
          "h2": "The real difference: who pays when it takes longer",
          "body": [
            "Software work almost always meets something nobody planned for: a tool that will not share its data, a rule with ten exceptions, a file that was not what it seemed. The way you pay decides who covers that.",
            "With hourly billing, also called time and materials, you do. Every extra hour is on your invoice. The developer can be perfectly honest and you still pay for every surprise.",
            "With a fixed price, the developer does. They agreed to deliver a result for a set amount, so extra hours come out of their margin. That gives them a reason to plan carefully and to finish.",
            "Hourly rates vary widely, which makes the meter hard to judge. Clutch reports that software development companies listed on its site charge $25 to $49 an hour on average, with $100 to $149 in Australia and $50 to $99 in the United States. Codeur.com, a French freelance marketplace, gives €37 an hour as the average its freelance software developers propose. A lower rate tells you nothing until you know how many hours it will take."
          ]
        },
        {
          "h2": "When hourly is the right choice",
          "body": [
            "Hourly billing is fair when nobody can describe the result in advance. Small fixes are the common case: something is broken, nobody knows why yet, and finding out is the work.",
            "It also suits ongoing changes after a system is live. Your business will ask for things you cannot list today, and paying for time, or for a month of a team's capacity, matches that.",
            "It is the wrong choice for a first version you can describe. If you know what the system must do, an open meter only moves the risk onto you."
          ]
        },
        {
          "h2": "When a fixed price is the right choice",
          "body": [
            "A fixed price fits a defined result with a date: a first version that takes one job from start to finish, connected to the tools you name, in front of your team by a given day.",
            "It lets you budget. You know the amount before you start, you can compare it with what the problem costs you each month, and you can decide.",
            "The limit is that a fixed price covers what was written down. Whatever was not written down is not included, and that is why what is written matters so much."
          ]
        },
        {
          "h2": "What makes a fixed price one you can trust",
          "body": [
            "Check when it was given. A fixed price quoted after one call was given before the developer saw your data or tried to connect to your tools. It is either padded to cover the unknown, or it will be renegotiated later.",
            "Check what it is based on. A trustworthy fixed price comes with a written list of what the first version does and a second list of what it does not do. If you cannot find the second list, expect arguments.",
            "Check what you can see before you pay for the build. A working demo you can click tells you more than a proposal. It shows that the developer understood the job, and it gives both sides the same picture of what 'done' means."
          ]
        },
        {
          "h2": "How changes should be handled",
          "body": [
            "You will think of new things during the build. That is a good sign, because it means the system is becoming real to you. The question is what happens next.",
            "In a healthy fixed-price project, a new request is written down, priced as its own small piece of work, and either added with your agreement or moved to the next phase. The date and price of the first version do not change without you saying so.",
            "Be careful with two extremes. A developer who says yes to everything for free is not keeping track, and the date will slip. A developer who bills every question as a change wrote the scope loosely on purpose."
          ]
        },
        {
          "h2": "What you hold at the end matters more than how you paid",
          "body": [
            "A fixed price for a system you cannot run without the developer is not a good deal. Ask where the code will live, whose name the hosting and service accounts are in, and who has the logins.",
            "If the answer is 'we host it for you', the price you were quoted is an entry fee, and the real cost is a monthly bill you cannot leave. If the answer is that everything is handed over, you can keep the same team, hire your own, or change developer."
          ]
        },
        {
          "h2": "How PRIONATION prices its work",
          "body": [
            "We use both models, each where it fits. The Blueprint Sprint is a fixed €300 for two weeks: a blueprint, a roadmap and a working demo. You pay half to start and half when the demo is ready, and you keep all three even if you stop.",
            "The MVP Launch is a fixed price for one month of work, and you get that price after the demo, so it is based on your real data and tools. The €300 counts toward it.",
            "The Development Partner step is billed monthly for three to six months, because support, fixes from your feedback and new features cannot be listed in advance. Your code, your accounts and all logins are handed over."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is fixed price or hourly better for custom software?",
          "a": "For a first version you can describe, a fixed price is safer for you, because the developer pays for the surprises. For small fixes and ongoing changes, hourly or monthly billing is fairer, because nobody can say in advance what will be needed."
        },
        {
          "q": "Why do many developers prefer to bill hourly?",
          "a": "Because software work has surprises, and hourly billing means the client pays for them. It is the safe choice for a developer who has not yet seen your data and tools. It is not dishonest, but it leaves the risk with you."
        },
        {
          "q": "How can a fixed price be reliable if software work is unpredictable?",
          "a": "By doing the unpredictable part first. When the developer has mapped your data and tools and built a working demo, most surprises have already been found, and the price is based on known work. This is what the two-week Blueprint Sprint is for."
        },
        {
          "q": "What happens if we want changes during a fixed-price build?",
          "a": "A new request should be written down and priced as its own piece of work, then added with your agreement or moved to the next phase. The price and date of the first version should not change without your decision."
        },
        {
          "q": "What should we check before signing a fixed-price quote?",
          "a": "Three things: that the price was given after the developer saw your data and tools, that there is a written list of what is included and what is not, and that the code, the accounts and the logins are handed over to you at the end."
        },
        {
          "q": "Why start with a small fixed-price pilot rather than hourly work?",
          "a": "Because it caps what you can lose while you find out whether the team and the plan are right. A short, paid first step with a fixed price and a fixed result shows you how the team works, what the system should do and what the full build would cost, before you commit to it. Hourly work has no such stopping point: the bill grows while the scope is still being discovered. At PRIONATION that first step is the 2-week Blueprint Sprint at €300. It ends with a blueprint, a roadmap and a working demo, the €300 counts toward your build, and you can stop after the sprint."
        },
        {
          "q": "How does PRIONATION charge?",
          "a": "A two-week Blueprint Sprint at a fixed €300, then a one-month MVP Launch at a fixed price given after the demo, then an optional Development Partner step billed monthly for three to six months."
        }
      ]
    },

    "move-off-airtable-to-your-own-system": {
      navLabel: "Moving off Airtable",
      seoTitle: "Outgrown Airtable? The signs, the alternatives and how to move · PRIONATION",
      metaDescription:
        "The signs you have outgrown Airtable, the alternatives besides building, and how to move one job at a time without stopping the business. Start with a €300 sprint.",
      badge: "Guide · Migration",
      tldr: "Stay on Airtable while one person can still explain every table and your automations rarely break. Start planning a move when nobody wants to touch the base, when your team works around it, when customers or partners need to use it, or when the rules have become too complicated for formulas. Move one job at a time, keep the old base running until the numbers match, and keep the tools that still work. A PRIONATION Blueprint Sprint is a two-week, €300 way to see what your own system would look like before you commit.",
      h1: "Moving off Airtable: when to leave, what to move and what to keep",
      intro: [
        "Airtable is a good place to start. It lets an owner or an operations manager build a working system without a developer, and for many businesses it stays the right answer for years. This guide is for the moment it stops being one.",
        "It covers the signs that you have outgrown it, the options besides building your own system, and how to move without stopping the business. It draws on our work with Expeditop, a French transport marketplace that moved off Airtable and n8n to its own platform.",
      ],
      sections: [
        {
          h2: "Signs you are outgrowing Airtable",
          body: [
            "Nobody wants to touch the base. Changing a field or a formula might break an automation somewhere else, so changes wait until someone has time to check everything.",
            "Your team works around it. They keep a second sheet, send details by WhatsApp, or retype data between tools because the base cannot do what they need.",
            "Other people need to use it. Customers, drivers or partners have to see or enter information, and you end up sending exports or building forms that never quite fit.",
            "The rules have become complicated. Pricing, approvals or payments follow rules with many exceptions, and those rules live in formulas and automations that only one person understands.",
            "None of these means you must leave. One of them is a reason to look. Several at once are a reason to plan.",
            "There is also a hard ceiling. Airtable's own plans cap a base at 1,000 records on Free, 50,000 on Team and 125,000 on Business, counted across all its tables. A team that logs 100 orders a day adds about 36,500 records a year, before counting customers, deliveries or order lines.",
          ],
        },
        {
          h2: "Your options besides building your own system",
          body: [
            "Stay and tidy up. Rename what is confusing, delete tables nobody uses and write down what each automation does. This costs little and is the right move if the base still does its job.",
            "Move to another no-code tool or a self-hosted one. This helps when the problem is the price or where your data lives. It does not change the nature of the tool, so if the work your team does around the tool is the problem, expect it to follow you.",
            "Build your own system. This is worth it when the rules and the screens are the problem: your way of working is what makes your business different, and a general tool keeps forcing your team to adapt. Our guide on custom, no-code and off-the-shelf options goes through how to decide.",
            "If your customers also need access, compare the ready-made portals with a custom client portal before you decide.",
          ],
        },
        {
          h2: "What to move and what to keep",
          body: [
            "Move your data and your rules. Those are the parts of the base that are really yours.",
            "Keep the tools that already work. Your accounting tool, your payment service and your messaging do not need replacing just because the base is. A good first version connects to them.",
            "Look closely at the automations before you start. They are often where the business rules are hiding. List each one and decide: is it still needed, should it be replaced by a rule in the new system, or should it stay as it is?",
          ],
        },
        {
          h2: "How to move without stopping the business",
          body: [
            "Write down what the base does today: the tables, who uses them and what each automation does. One page is enough, and our scoping guide shows how to write it.",
            "Choose the one job that hurts most and move only that. A system that handles one job from start to finish teaches you more than a plan to move everything at once.",
            "Copy the data across and check the totals against the base before anyone relies on the new system.",
            "Run both side by side for a short time, then switch on a quiet day. Keep the old base read-only for a while so nothing is lost.",
            "Then move the next job.",
          ],
        },
        {
          h2: "What Expeditop did",
          body: [
            "Expeditop is a French transport marketplace where people post an item or a home move and vetted carriers send their price. It ran on Airtable and n8n. That worked, but it was slow to change and hard to grow.",
            "PRIONATION built its own platform, with Stripe payments and an AI request form, and shipped about 70 updates between 23 September and 26 November 2026. The full story, including what was deliberately left out, is on the Expeditop showcase page. Beyond the move itself, our guide lists what software for a delivery or transport business should handle.",
          ],
        },
        {
          h2: "How to start",
          body: [
            "Before you talk to anyone, export every table to a CSV file and take screenshots of your automations. It takes an afternoon and makes any quote more accurate.",
            "At PRIONATION the first step is the Blueprint Sprint: two weeks and €300 for a blueprint, a roadmap and a working demo built on your own workflow. The €300 counts toward your MVP if you continue. If you stop, you keep the blueprint, the roadmap and the demo. If you continue, your code, your accounts and all logins are handed over.",
          ],
        },
      ],
      faq: [
        {
          q: "When should we leave Airtable?",
          a: "When nobody wants to touch the base, your team works around it, customers or partners need to use it, or the rules have become too complicated for formulas. One of these is a reason to look at the options. Several at once is a reason to plan a move.",
        },
        {
          q: "Do we lose our data when we move?",
          a: "No. Your data is copied across and the totals are checked against the base before anyone relies on the new system. The old base is kept read-only for a while, so nothing is lost.",
        },
        {
          q: "Can we keep using Airtable for some things?",
          a: "Yes. A good first version moves the job that hurts most and connects to the tools that still work. Some teams keep Airtable for light, internal lists.",
        },
        {
          q: "Is moving to another no-code tool enough?",
          a: "It can be, if the problem is price or where your data lives. If the problem is the work your team does around the tool, another no-code tool changes the limits but not the shape of the problem.",
        },
        {
          q: "How do we start?",
          a: "Export your tables to CSV, list your automations, and write one page on what the base does today. Then a Blueprint Sprint turns that page into a blueprint, a roadmap and a working demo in two weeks, for €300.",
        },
      ],
    },


    "custom-software-for-small-business": {
      "navLabel": "Custom software for small business",
      "seoTitle": "Custom software for a small business: when it pays off · PRIONATION",
      "metaDescription": "When custom software is worth it for a business of 20 to 200 people, when it is not, what you should receive and what to ask any developer. Start with a €300 sprint.",
      "badge": "Guide · Getting started",
      "tldr": "Custom software for a business of 20 to 200 people is a system built around how you already work: one place for orders, stock, jobs, staff and reports, instead of spreadsheets and too many tools. It is worth it when your way of working is what makes you different. It should come in steps you can stop at, with your code and accounts handed over. At PRIONATION the steps are a two-week Blueprint Sprint for €300, a one-month MVP Launch at a fixed price given after the demo, and an optional Development Partner step.",
      "h1": "Custom software for a business of 20 to 200 people: what you get and how it works",
      "intro": [
        "If you run a business of 20 to 200 people, you probably have orders, stock, jobs or staff spread across Excel, WhatsApp and a handful of apps. Custom software means one system built around how your business really works. This guide explains what that means, when it is worth it and what to ask before you hire anyone.",
        "We build these systems, so we say plainly when you do not need one."
      ],
      "sections": [
        {
          "h2": "What custom software means at your size",
          "body": [
            "It is not a bigger version of an app. It is a system with your screens, your rules and your data: an order goes from the first message to the invoice, stock updates by itself, and each person sees what they need on their own device.",
            "The people who use it every day are usually your staff, and sometimes your customers or partners. That is why it is built around how they work, not the other way round.",
            "For scale: in the European Commission's definition, a small enterprise has fewer than 50 staff and a medium-sized one fewer than 250. A business of 20 to 200 people sits across that line, between the tools made for very small firms and those made for large ones."
          ]
        },
        {
          "h2": "When it is worth it, and when it is not",
          "body": [
            "It is worth it when your way of working is what makes your business different, and every ready-made app forces your team to work around it. A common sign is that people quietly go back to Excel and you pay for both.",
            "It is not worth it when your process is the same as everyone else's. Payroll and accounting are good examples: buy them. It is also too early if your process still changes every month.",
            "Many businesses end up with a mix: their own system for the core of the business, connected to standard tools for the rest.",
            "Our software predictions for 2027 cover what should get cheaper next year, and what should not.",
          ]
        },
        {
          "h2": "Custom software vs an off-the-shelf app",
          "body": [
            "The difference is not quality: it is whose way of working the software follows. For the management side of the business (orders, planning, stock), our guide to custom business management software shows which jobs to build and which to buy.",
            "Customer records are the usual example. See what a custom CRM costs next to Salesforce or HubSpot, and when to buy instead.",
          ],
          "table": {
            "head": [
              "Aspect",
              "Off-the-shelf app",
              "Custom software"
            ],
            "rows": [
              [
                "Built for",
                "How most businesses work",
                "How your business works"
              ],
              [
                "Cost",
                "A monthly subscription, often per user, for as long as you use it",
                "More up front, less to run, no per-user fee"
              ],
              [
                "Time to start",
                "Days",
                "Weeks: at PRIONATION, two for a plan and a demo, then a month for a first version"
              ],
              [
                "When your process changes",
                "You wait for the vendor, or work around it",
                "You change the system"
              ],
              [
                "Who owns it",
                "The vendor",
                "You: code, accounts and logins"
              ],
              [
                "Main risk",
                "The team keeps spreadsheets on the side",
                "Choosing the wrong builder, or building too early"
              ]
            ]
          }
        },
        {
          "h2": "Advantages and disadvantages of custom software",
          "body": [
            "Most pages list only the advantages. Here are both, so you can weigh them for your own business."
          ],
          "table": {
            "head": [
              "Advantages",
              "Disadvantages"
            ],
            "rows": [
              [
                "Screens and rules follow your process, so the team stops working around the tool",
                "It costs more up front than a subscription"
              ],
              [
                "One place for orders, stock, jobs and staff instead of several apps",
                "It needs your time: someone has to explain the work and test it"
              ],
              [
                "No per-user fee as the team grows",
                "Someone has to maintain it after launch, your team or a developer"
              ],
              [
                "You own the code and data, so you can change developer",
                "A poor builder or a vague plan can waste the budget, which is why the demo comes first"
              ]
            ]
          }
        },
        {
          "h2": "What you should receive",
          "body": [
            "A written plan of what the system does and in what order it will be built. A working system your team can use, not only screens. And everything that makes it yours: the code, the accounts it runs on and all logins.",
            "If any of these is missing, you are renting a system, not owning one."
          ]
        },
        {
          "h2": "How it works with PRIONATION",
          "body": [
            "Work comes in three steps, and you can stop after any of them. The Blueprint Sprint takes two weeks and costs €300: a blueprint, a roadmap and a working demo. The MVP Launch takes one month at a fixed price that you get after the demo. The Development Partner step runs three to six months and is billed monthly, for support and new features.",
            "Darwin Prayoga leads every project and a senior team in Bali builds it. Automation and AI do the repetitive work. The general version, what you do and receive at each of the steps of a custom software project, is in our steps guide."
          ]
        },
        {
          "h2": "How to choose a custom software company: 7 questions",
          "body": [
            "Choosing who builds it matters more than the technology. Ask every company the same seven questions and compare the answers, not only the prices.",
            "Who owns the code and the accounts at the end? What will I see in the first two weeks? A fixed price after what: a call, or a working demo? Who maintains the system after launch, and can I stop after the first step?",
            "The answers tell you more than the price does. A fixed price given after one call is a guess, and a system whose accounts are in the developer's name is hard to leave.",
            "Companies usually work in one of three ways: a fixed price per project, a day or hourly rate, or a dedicated team paid monthly. A fixed price suits a scoped first version; hourly or monthly work suits what comes after. Our guide on fixed price or hourly work explains when each one protects you."
          ],
          "table": {
            "head": [
              "Question",
              "A good answer",
              "A warning sign"
            ],
            "rows": [
              [
                "Who owns the code, hosting and logins at the end?",
                "Your company, written in the contract",
                "“We host it, you just pay monthly”"
              ],
              [
                "What will I see in the first two weeks?",
                "A written plan and a demo I can try",
                "Only screen designs or slides"
              ],
              [
                "When do you give a fixed price?",
                "After seeing our data and trying our tools",
                "After one call"
              ],
              [
                "Which similar systems have you built, and can I see one?",
                "A running system or a detailed case study",
                "Client logos only"
              ],
              [
                "Who does the work, and who is my contact?",
                "Named people and one steady contact",
                "An unnamed team and a changing contact"
              ],
              [
                "How is our existing data moved?",
                "A transfer step, with totals checked against the old file",
                "“You can re-enter it”"
              ],
              [
                "Can we stop after the first step?",
                "Yes, and we keep what was made",
                "A long contract from day one"
              ]
            ]
          }
        },
        {
          "h2": "Examples by type of business",
          "body": [
            "What custom software looks like depends on the business. A distributor tracks orders from the first message to delivery and invoice, with stock by warehouse. A café or restaurant group runs the till, stock by recipe and staff rotas across outlets. A field-service company plans jobs, sends technicians their day and collects photos as proof of work. A transport company plans routes and records proof of delivery.",
            "Epidom started with one café and a spreadsheet that kept breaking. Today 12 cafés, bakeries and restaurants in France and Indonesia use its POS, stock and staff system every day. Expeditop, a French transport marketplace, moved off Airtable and n8n to its own platform. Both have a full page in our showcases. For a delivery firm, our guide to software for a delivery or transport business covers quotes, drivers and tracking in detail. For food service, our guide to software for a café or restaurant explains the till, stock by recipe and the margin on each item."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is custom software for a small business?",
          "a": "A system built around how your business already works, instead of spreadsheets and several apps. It handles your orders, stock, jobs, staff and reports in one place, with screens and rules that match your process."
        },
        {
          "q": "Is custom software only for large companies?",
          "a": "No. Businesses of 20 to 200 people are often the ones that feel the cost of spreadsheets most, because they have outgrown them but are too small for a large ERP. We work with owner-led businesses of that size."
        },
        {
          "q": "How much does custom software cost for a small business?",
          "a": "It depends on how many jobs the software handles, how many tools it connects to and the state of your data. For an order of magnitude, Clutch, which collects reviews from verified clients, reports that most custom software projects reviewed on its site cost $10,000 to $49,999. At PRIONATION you start with a two-week Blueprint Sprint for €300 that ends with a working demo, and the fixed price for the first version comes after it."
        },
        {
          "q": "How do we get started without a big commitment?",
          "a": "With the Blueprint Sprint: two weeks and €300 for a blueprint, a roadmap and a working demo. The €300 counts toward your MVP if you continue. If you stop, you keep what was made."
        },
        {
          "q": "Do we own the software?",
          "a": "Yes. Your code, your accounts and all logins are handed over, so you can run it with your own team, keep us as your Development Partner, or move to another developer."
        },
        {
          "q": "Can it connect to the tools we already use?",
          "a": "Yes. A good first version keeps the tools that work, such as accounting or payments, and connects to them. Tools that were never built to share data take longer, which is why the demo comes before the fixed price."
        },
        {
          "q": "How long does it take to build custom software for a business?",
          "a": "It depends on how many jobs the system runs. At PRIONATION the plan and a working demo take two weeks, and a first version that runs one job from start to finish takes a month. More jobs are added after that, one at a time."
        },
        {
          "q": "What should I ask a custom software company before signing?",
          "a": "Who owns the code and accounts at the end, what you will see in the first two weeks, when the fixed price is given, which similar systems they have built, who does the work, how your data is moved, and whether you can stop after the first step."
        }
      ]
    },


    "turn-excel-spreadsheet-into-web-app": {
      navLabel: "Excel to web app",
      seoTitle: "Excel to web app: 3 ways, plus a free 1-minute check · PRIONATION",
      metaDescription:
        "Answer 8 questions to see if your spreadsheet should stay a sheet, move to a converter or become an app. Then the signs, three ways to do it and what to move first.",
      badge: "Guide · Excel to app",
      tldr: "You can turn a spreadsheet into a web app in three ways: a converter that puts screens on your existing sheet, a no-code database, or a system built around the job the sheet does. The first two are quick and fit one person's lists. The third fits when several people, rules and tools depend on the sheet. Whichever you choose, do not copy the columns screen by screen. Write down the job the sheet does, move that job with its rules, and keep the old sheet read-only until the numbers match.",
      h1: "Turn your Excel spreadsheet into a web app: three ways, and what to move first",
      intro: [
        "If you search for how to turn an Excel file into a web app, you will find converters, no-code builders and developers, and they solve different problems. This guide helps you pick the one that fits the sheet you actually have.",
        "It is written for owners of businesses with 20 to 200 people, where the spreadsheet has become the place where orders, stock or jobs live and several people edit it.",
      ],
      sections: [
        {
          h2: "What changes when a spreadsheet becomes an app",
          body: [
            "A spreadsheet is a grid that anyone can edit. An app gives each person a screen for their own job, refuses entries that break your rules, keeps one version of the truth and records who changed what. It also works on a phone, which a large Excel file rarely does.",
            "The gain is not the look. It is that the rules your team keeps in their heads, or in formulas, are enforced by the system instead.",
          ],
        },
        {
          h2: "Three ways to do it",
          body: [
            "A converter or an app builder that sits on top of your sheet is the quickest. You get screens and forms in an afternoon. The sheet is still the database underneath, so its limits stay: slow when it grows, fragile when two people edit at once.",
            "A no-code database such as Airtable gives you real tables, forms and views. It suits a team's lists well. The rules still live in formulas and automations, and our guide on moving off Airtable covers the point where that stops being enough.",
            "A system built around the job gives you your own screens, rules and roles, connected to the tools you keep. It costs more at the start and less to run, and it is the right choice when your way of working is what makes your business different. Our guide on custom, no-code and off-the-shelf options explains how to decide.",
          ],
        },
        {
          h2: "Spreadsheet or database: where the line is",
          body: [
            "A spreadsheet is good for calculating and for one person's list. A database is better when many people enter data at the same time, when records link to each other (one customer with many orders), and when rules must always hold, such as never selling stock you do not have.",
            "A simple test: if the same fact is typed in two places, you need a database.",
            "Size is rarely what breaks first. Microsoft's published limit for one worksheet is 1,048,576 rows by 16,384 columns. What breaks first is accuracy: reviewing fifteen years of studies, the researcher Raymond Panko concluded that “spreadsheet errors are both common and non-trivial”. A database with rules refuses many wrong entries before they spread to the next report.",
          ],
        },
        {
          h2: "What to move first",
          body: [
            "Choose the one job that hurts most, not the whole file. Write down what it does: who uses it, which data, which tools, which rules. A one-page brief is enough, and our guide on writing a software project brief shows how.",
            "Look inside your formulas. They are often where the business rules are hiding, such as a discount that applies above a certain quantity. List them and decide what each one should become.",
            "Clean the data before you move it: one format for dates, one spelling per customer, no merged cells. Then copy it across, check the totals against the sheet, and keep the old sheet read-only until the numbers match.",
            "If stock is your first job, you can start with our free Excel stock template. It records every movement, and its last sheet tells you when Excel is no longer enough.",
          ],
        },
        {
          h2: "Signs your spreadsheet has outgrown Excel",
          body: [
            "Two people save over each other's changes. There is a copy called \"final_v7\" somewhere. A formula breaks when someone inserts a row. A new colleague needs a walkthrough before they dare to type in it. Nobody can tell who changed a number, or when. The file takes a long time to open, and it does not work on a phone.",
            "One of these is an annoyance. Three or four together mean the sheet has become a system, and it is time to treat it like one.",
          ],
        },
        {
          h2: "Can I just put my spreadsheet online?",
          body: [
            "Often, yes, and you may not need a web app at all. If people only need to look at the data, or to fill in a simple form, a shared online spreadsheet or a form that feeds your sheet is enough. It is free or cheap, and it takes an afternoon.",
            "A web app starts to pay for itself when each person needs their own screen, when entries must be refused if they break a rule, when you need a record of who changed what, or when the sheet has to talk to other tools such as your accounting or your payments.",
            "Moving the file to Google Sheets solves sharing, not structure. Google's own limit is 20 million cells per spreadsheet, so size is rarely the issue; the same formulas, copies and manual checks move with the file.",
          ],
        },
        {
          h2: "How we do it at PRIONATION",
          body: [
            "The first step is the Blueprint Sprint: two weeks and €300 for a blueprint, a roadmap and a working demo built on your own spreadsheet. The €300 counts toward your MVP if you continue, and if you stop you keep what was made. Your code, your accounts and all logins are handed over.",
            "Epidom is an example. It started with one café and a spreadsheet that kept breaking, and today 12 cafés, bakeries and restaurants in France and Indonesia use its POS, stock and staff system every day.",
          ],
        },
      ],
      faq: [
        {
          q: "Can an Excel file become a web app automatically?",
          a: "A converter can put screens and forms on top of a sheet quickly, which is fine for a simple list used by one or two people. The sheet stays the database, so its limits stay too. When several people and rules depend on the file, the job is better moved into a proper system.",
        },
        {
          q: "Do we lose our formulas when we move?",
          a: "No. The formulas are listed first, because the business rules often hide in them, and each one is rebuilt as a rule in the new system. The totals are then checked against the old sheet before anyone relies on it.",
        },
        {
          q: "Can staff keep using Excel for reports?",
          a: "Yes. A good system exports to Excel, so people who like it for reports can keep using it there. The difference is that the data is entered and checked in one place.",
        },
        {
          q: "How do I convert an Excel file to a web application?",
          a: "Pick the one job the file does, list its formulas, and clean the data (one date format, one spelling per customer, no merged cells). Then choose the route: a converter for a simple list, a no-code database for a team's tables, or a system built around the job when several people and rules depend on it. Copy the data across, check the totals against the sheet, and keep the old sheet read-only until the numbers match.",
        },
        {
          q: "What is the difference between a spreadsheet and a web app?",
          a: "A spreadsheet is one grid that anyone with the file can edit. A web app gives each person a screen for their job, refuses entries that break your rules, keeps one shared version of the data and records who changed what. It also works in a browser on any device.",
        },
        {
          q: "How can I make my spreadsheet available online?",
          a: "For viewing or simple data entry, a shared online spreadsheet or a form connected to it is enough. If you need separate screens for different people, rules that refuse bad entries, or a link to your other tools, that is the point at which a web app is worth building.",
        },
        {
          q: "How do we start?",
          a: "Pick the one job that hurts most and write one page about it: who uses it, what data, which tools, which rules. A Blueprint Sprint then turns that page into a blueprint, a roadmap and a working demo in two weeks, for €300.",
        },
      ],
    },


    "mvp-first-version-of-your-system": {
      navLabel: "MVP vs prototype",
      seoTitle: "What is an MVP? What goes in version one, and what stays out · PRIONATION",
      metaDescription:
        "An MVP in plain words: how it differs from a prototype, what belongs in the first version of your system, what does not, and how to know it worked.",
      badge: "Guide · First version",
      tldr: "An MVP, or minimum viable product, is the first version of a system that real people use for real work. A prototype only shows how the system could look and behave. For an owner replacing spreadsheets, the right MVP handles the one job that hurts most from start to finish, keeps the tools that already work, and leaves everything else for later. At PRIONATION the prototype is the working demo at the end of the €300 Blueprint Sprint, and the MVP is the one-month MVP Launch, at a fixed price given after that demo.",
      h1: "What an MVP is for a business system, and how it differs from a prototype",
      intro: [
        "MVP is one of the most used and least explained words in software. For an owner who wants to replace spreadsheets, it simply answers one question: what is the smallest version of the system that your team can really use?",
        "This guide explains what an MVP is, how it differs from a prototype and a proof of concept, and what belongs in the first version.",
      ],
      sections: [
        {
          h2: "What an MVP is, in plain words",
          body: [
            "MVP stands for minimum viable product. Minimum means it does not try to do everything. Viable means it works well enough that real people use it for real work, with real data.",
            "The point is to learn from real use early, instead of building a large system on guesses. After a few weeks of use, your team knows what is missing, and that is a better guide than any plan written before.",
            "Eric Ries, who made the term popular, defined it in 2009 as “that version of a new product which allows a team to collect the maximum amount of validated learning about customers with the least effort”. In the same post he warns: “MVP, despite the name, is not about creating minimal products.” For an internal system, the learning comes from your own team doing real work in it.",
          ],
        },
        {
          h2: "MVP, prototype and proof of concept",
          body: [
            "A prototype shows how the system could look and behave. You can click through it, but the data is made up and nothing is used for real work.",
            "A proof of concept answers one technical question, such as whether the system can connect to a tool you use. It is not meant to be used by your team.",
            "An MVP is used. It handles one job from the first step to the last, with your data and your people.",
          ],
        },
        {
          h2: "What belongs in the first version",
          body: [
            "One job from start to finish, such as an order from the first message to the invoice. Your real data, moved in and checked. The people who do that job every day. And the connections to the tools that job needs, such as accounting or payments.",
          ],
        },
        {
          h2: "What does not belong",
          body: [
            "A second job, reports nobody has asked for, a settings screen for every option, and special cases that happen once a year. Those can be handled by hand until the first version has proved itself.",
            "This is hard for owners, because everything feels important. A useful rule: if the team can do it by hand for a month without harm, it can wait.",
          ],
        },
        {
          h2: "How to know the MVP worked",
          body: [
            "A real week of work was done in it. People stopped keeping the old spreadsheet. The numbers match what the old way gave you. Then you move the next job.",
          ],
        },
        {
          h2: "How it works at PRIONATION",
          body: [
            "The prototype is the working demo you get after two weeks in the Blueprint Sprint, for €300. The MVP Launch takes one month at a fixed price that you get after that demo. The €300 counts toward the MVP if you continue, and if you stop you keep the blueprint, the roadmap and the demo.",
            "After launch, the Development Partner step covers support and new features, month by month, for three to six months. Your code, your accounts and all logins are handed over. How the first version fits among the steps of a custom software project is set out in our steps guide.",
          ],
        },
      ],
      faq: [
        {
          q: "What does MVP mean in software?",
          a: "Minimum viable product: the first version of a system that real people use for real work. It does one job well from start to finish and leaves the rest for later.",
        },
        {
          q: "What is the difference between an MVP and a prototype?",
          a: "A prototype shows how the system could look and behave, with made-up data. An MVP is used for real work with real data.",
        },
        {
          q: "What should the first version of our system include?",
          a: "One job from start to finish, your real data, the people who do that job, and the connections to the tools it needs. Everything else can wait.",
        },
        {
          q: "How long does an MVP take?",
          a: "At PRIONATION the MVP Launch takes one month, at a fixed price given after the working demo from the Blueprint Sprint.",
        },
      ],
    },


    "erp-or-custom-software-for-small-business": {
      navLabel: "ERP or custom system",
      seoTitle: "ERP for a small business: do you need one, and which kind? · PRIONATION",
      metaDescription:
        "What an ERP is, the signs a business of 20 to 200 people needs one, the signs it will not fit, and the questions to ask before you buy.",
      badge: "Guide · ERP",
      tldr: "An ERP is one packaged system that runs several back-office jobs together, such as accounting, stock, purchasing and orders. It fits when your way of working is close to the standard one it was built for. It fits badly when your team keeps working around it in spreadsheets. In that case a system built for your own workflow, connected to the accounting tool you already use, can be a better choice than bending your business to a large ERP. According to Eurostat, 41% of small EU enterprises used ERP software in 2025, against 89% of large ones.",
      h1: "ERP for a small business: do you need one, and which kind?",
      intro: [
        "Many owners who outgrow spreadsheets are told they need an ERP. Sometimes they do. Sometimes they need something smaller, built around how their business works. This guide helps you tell which.",
        "We build custom systems, so we say plainly when a standard ERP is the better answer.",
        "For scale: in the European Commission's definition, a small enterprise has fewer than 50 staff and a medium-sized one fewer than 250. This guide is written for that range.",
      ],
      sections: [
        {
          h2: "What an ERP is",
          body: [
            "ERP stands for enterprise resource planning. In practice it is one packaged system that holds several back-office jobs together: accounting, stock, purchasing, orders, sometimes staff and payroll. The idea is that everyone works from the same data.",
            "It is built for the way most businesses in a sector work. That is its strength and its limit.",
          ],
        },
        {
          h2: "Signs you need one",
          body: [
            "Several departments enter the same data twice. Month-end takes days because numbers from different places must be matched by hand. You run several sites that must follow the same standard process. Or your process is close to what the ERP already does, so you would change little.",
            "In those cases a ready-made ERP is often the right answer. Buy it rather than build it.",
          ],
        },
        {
          h2: "Signs it will not fit",
          body: [
            "Your team keeps a spreadsheet next to the ERP because it cannot do what they need. Every change to the ERP needs a consultant. Your way of working is what makes your business different, and the ERP wants it done the standard way.",
            "When that happens you end up paying for the ERP and for the spreadsheets.",
          ],
        },
        {
          h2: "A third way: your own system beside the tools you keep",
          body: [
            "A custom system does not have to replace everything. A good first version handles the jobs that are specific to you, such as orders, jobs, stock or scheduling, and connects to the accounting tool or payment service you already use.",
            "It costs more at the start and less to run, and you own the code, the accounts and the logins. Our guide to custom business management software goes through it job by job: what to build and what to buy.",
          ],
        },
        {
          h2: "Questions to ask before you buy an ERP",
          body: [
            "Who customises it, and what does a change cost? Can we export all our data if we leave? In whose name are the accounts? How long until the team really uses it? And which of our spreadsheets would still be needed after launch?",
            "If the answer to the last one is most of them, the ERP is probably not the right fit.",
            "If you have a company in France or Germany, ask one more: how does it handle the e-invoicing deadlines for 2027, and at what price?",
          ],
        },
      ],
      faq: [
        {
          q: "Do small businesses need an ERP?",
          a: "Not always. A business whose process is close to the standard one often does well with a ready-made ERP or accounting tool. A business whose way of working is its edge, and whose team keeps working around the tools in spreadsheets, may be better served by a system built for it.",
        },
        {
          q: "Is a custom system cheaper than an ERP?",
          a: "It usually costs more at the start and less to run, because you do not pay per user or per module for features you do not use. If a standard ERP fits how you work, buying it is the sensible choice.",
        },
        {
          q: "Can a custom system work with our accounting tool?",
          a: "Yes. A good first version keeps the tools that work, such as accounting or payments, and connects to them.",
        },
        {
          q: "How do we start?",
          a: "With a Blueprint Sprint: two weeks and €300 for a blueprint, a roadmap and a working demo. It shows what your own system would look like next to the tools you keep, before you commit.",
        },
        {
          "q": "Which ERP is right for a small business?",
          "a": "The one that handles your own cases without workarounds, not the one with the longest feature list. Write one page on how an order or a purchase moves through your business, ask two or three vendors to show you that case, and compare the cost over three years, setup and changes included."
        },
      ],
    },


    "custom-software-development-steps": {
      "navLabel": "Steps to custom software",
      "seoTitle": "Custom software development: the 6 steps, from the owner's side · PRIONATION",
      "metaDescription": "What you do, what you receive and what to check at each of the six steps of a custom software project, so you never pay for the next step blind.",
      "badge": "Guide · Process",
      "tldr": "A custom software project has six steps: describe the job, map data and tools, see a working demo, build the first version, move the data and train the team, then run and improve it. Most guides describe these steps for the developer. This one describes them for the owner: what you do, what you receive and what to check before you pay for the next step. The step that protects you most is the demo, because it comes before the large commitment.",
      "h1": "Custom software development: the six steps, from the owner's side",
      "intro": [
        "Most guides on creating software are written for the person who will write the code. They tell you to choose a programming language and an architecture. If you run a business of 20 to 200 people, those are not your decisions.",
        "Your decisions are different: what the system must do, whom to trust with it, when to pay, and when to stop. This guide follows a project step by step from that side."
      ],
      "sections": [
        {
          "h2": "The six steps at a glance",
          "body": [
            "Each step ends with something you can hold and check. If a step ends with nothing to look at, ask why. If you are still deciding whether to build at all, start with when custom software for a small business pays off."
          ],
          "table": {
            "head": [
              "Step",
              "What you do",
              "What you receive",
              "What to check"
            ],
            "rows": [
              [
                "1. Describe the job",
                "Write one page: who, what data, which tools, which rules",
                "A shared understanding",
                "Could a new employee follow the page?"
              ],
              [
                "2. Map data and tools",
                "Give access to your files and tools",
                "A blueprint and a roadmap",
                "Are your exceptions written down?"
              ],
              [
                "3. Working demo",
                "Try it with your own cases",
                "A demo you can click",
                "Does it handle a real order from start to end?"
              ],
              [
                "4. First version",
                "Answer questions, test each week",
                "A system your team can use",
                "Is one job complete, not five half done?"
              ],
              [
                "5. Move data and train",
                "Clean the old data, free time for the team",
                "Your data in the new system",
                "Do the totals match the old file?"
              ],
              [
                "6. Run and improve",
                "Report what slows people down",
                "Fixes and new features",
                "Are the accounts in your name?"
              ]
            ]
          }
        },
        {
          "h2": "Steps 1 and 2: describe the job before anyone writes code",
          "body": [
            "A project fails more often from a vague request than from bad code. Write one page about the job the system must do: who uses it, which data, which tools, which rules. Our guide on writing a software project brief gives a template.",
            "Then someone has to look at your real files and tools. This is where the exceptions appear: the customer who pays differently, the product that is counted in two units. A blueprint that lists them is worth more than a long list of features."
          ]
        },
        {
          "h2": "Step 3: ask for a working demo before a fixed price",
          "body": [
            "A demo is the cheapest way to find out whether the developer understood you. It should run on your own cases, not on sample data, and you should be able to click through one job from start to end.",
            "It is also what makes a fixed price honest. A price given before anyone has seen your data includes a large margin for the unknown, or it changes later."
          ]
        },
        {
          "h2": "Steps 4 and 5: build one job, then move the data",
          "body": [
            "A good first version does one job completely and keeps the tools that already work, such as your accounting. You should see progress every week and test it yourself.",
            "Moving the data is real work. Clean it first: one date format, one spelling per customer. Copy it across, check the totals against the old file, and keep the old file read-only until the numbers match. Plan time for the team to learn the new screens.",
            "Before launch, you test the system yourself on real cases: this acceptance check is your job, not the developer's. Write down what has to work, such as one real order from the first message to the invoice, and sign off only when it does."
          ]
        },
        {
          "h2": "Step 6: run it, and make sure it is yours",
          "body": [
            "After launch you pay for hosting, the services the system uses, and the time of whoever improves it. Ask in whose name those accounts are. If they are in yours, you see every invoice and you can change developer.",
            "Support should be a choice. Some owners keep a developer month by month, others hand the system to their own team."
          ]
        },
        {
          "h2": "What creating custom software costs",
          "body": [
            "At every step the cost follows the same three things: how many jobs the system runs, how many tools it connects to, and the state of your data. That is why a fair price comes after step 3, once someone has seen your files and tried your tools. Our guide on what custom software costs explains each factor and how to compare quotes.",
            "Spread the cost across the steps rather than paying for everything up front: first the plan and the demo, then the first version at a fixed price, then ongoing work month by month. A fixed price or hourly work carry different risks, and you can stop between any two steps and keep what was made.",
            "For an order of magnitude, Clutch's reviews from verified clients put most custom software projects at $10,000 to $49,999. Kolonell, an agency that publishes its ranges in French, puts a minimum viable product at €30,000 to €60,000 excluding VAT, built in 8 to 16 weeks. These are other firms' figures, and our cost guide compares them."
          ]
        },
        {
          "h2": "Can you build it without a developer?",
          "body": [
            "Sometimes. If the job is a shared list, a form or a simple approval, a no-code tool such as Airtable, Glide or Softr can be live in days, and that is the right answer. Our comparison of custom, no-code and off-the-shelf options shows where each one stops.",
            "No-code stops fitting when the rules multiply, when several roles need different screens, or when the per-user bill grows with the team. At that point the steps above apply, and the no-code version you built becomes a useful first draft of the plan."
          ]
        },
        {
          "h2": "How these steps look at PRIONATION",
          "body": [
            "Steps 1 to 3 are the Blueprint Sprint: two weeks and €300 for a blueprint, a roadmap and a working demo. The €300 counts toward your build, and you can stop after the sprint and keep what was made.",
            "Step 4 and 5 are the MVP Launch: one month, at a fixed price you receive after the demo. Step 6 is the Development Partner stage, month by month. Your code, your accounts and all logins are handed over."
          ]
        }
      ],
      "faq": [
        {
          "q": "What are the steps to create custom software?",
          "a": "Describe the job on one page, map your data and tools, see a working demo, build a first version that does one job completely, move the data and train the team, then run and improve the system. Each step should end with something you can check."
        },
        {
          "q": "How long does it take to build custom software?",
          "a": "It depends on how many jobs the system handles and how many tools it connects to. At PRIONATION the blueprint and demo take two weeks, and a first version that handles one job takes one month."
        },
        {
          "q": "What should I prepare before contacting a developer?",
          "a": "One page that says who will use the system, which data it holds, which tools it must work with and which rules it must enforce. Send the same page to every developer so their answers can be compared."
        },
        {
          "q": "Who owns the software at the end?",
          "a": "It should be you: the code, the accounts and every login. Ask for this in writing before the project starts."
        },
        {
          "q": "Can I create custom software without coding?",
          "a": "For a simple job, yes: no-code tools such as Airtable, Glide or Softr cover shared lists, forms and approvals. When the rules, roles or data grow beyond them, a developer builds the system, and your no-code version becomes the starting point of the plan."
        },
        {
          "q": "Do I need a written specification before starting?",
          "a": "You need one page, not a long document: who uses the system, what data it holds, which tools it works with and which rules it applies. The rest is mapped with you in the first two steps. At PRIONATION that is the first week of the Blueprint Sprint."
        },
        {
          "q": "How much does it cost to create custom software?",
          "a": "It depends on how many jobs the system runs, how many tools it connects to and the state of your data, so a fair price comes after a working demo. At PRIONATION the plan and the demo cost €300 over two weeks, and the first version has a fixed price given after the demo. For an order of magnitude, Clutch reports that most custom software projects reviewed on its site cost $10,000 to $49,999, and Kolonell puts a minimum viable product at €30,000 to €60,000 excluding VAT."
        }
      ]
    },

    "custom-erp-for-small-business": {
      "navLabel": "Custom ERP",
      "seoTitle": "Custom ERP for a small business: when building is worth it · PRIONATION",
      "metaDescription": "Configure, extend or build: what a custom ERP can mean, when each route is worth it at 20 to 200 people, and why you should rarely rebuild accounting.",
      "badge": "Guide · Custom ERP",
      "tldr": "A custom ERP can mean three things: a standard ERP configured for you, a standard ERP with custom modules added, or a system built from nothing. For a business of 20 to 200 people, building everything from nothing is rarely sensible, because accounting, payroll and compliance already exist and are well made. What is often justified is building only the part that is specific to how you work, and connecting it to the accounting tool you keep.",
      "h1": "Custom ERP for a small business: when to buy, when to extend and when to build",
      "intro": [
        "People who search for a custom ERP usually have a standard tool that does not fit, and a set of spreadsheets filling the gaps. The question is not whether custom is better in general. It is which part of your business deserves it.",
        "We build custom systems, and we say plainly that most small businesses should buy their accounting and payroll."
      ],
      "sections": [
        {
          "h2": "Three things a custom ERP can mean",
          "body": [
            "The three routes differ in cost, in risk and in who maintains the result.",
            "For scale: Eurostat's 2025 survey found ERP software in 41% of small EU businesses (10 to 49 people) and in 89% of large ones (250 or more). Between those two sizes, the choice is genuinely open."
          ],
          "table": {
            "head": [
              "Route",
              "What it is",
              "Fits when",
              "Main risk"
            ],
            "rows": [
              [
                "Configure a standard ERP",
                "A ready-made ERP set up for your business (for example Odoo, NetSuite or Business Central)",
                "Your way of working is close to the standard one",
                "Staff keep spreadsheets beside it"
              ],
              [
                "Standard ERP plus your own system",
                "You keep accounting, and build the part specific to you",
                "One or two jobs make your business different",
                "The connection between the two must be kept working"
              ],
              [
                "Build everything",
                "All modules written for you",
                "Almost never at this size",
                "You pay to rebuild accounting and keep it compliant"
              ]
            ]
          }
        },
        {
          "h2": "Why you should rarely build the accounting part",
          "body": [
            "Accounting, invoicing rules and payroll change with the law. A vendor spreads the cost of following those changes across thousands of customers. If you build that part yourself, you carry it alone, every year.",
            "Even vendors of standard ERPs make this point, and on this they are right. Buy what is the same for everyone."
          ]
        },
        {
          "h2": "The part worth building",
          "body": [
            "The part worth building is the job that makes your business different: how an order moves from the first message to delivery, how jobs are planned, how stock is counted across sites. This is where standard tools force people back to spreadsheets.",
            "A system built for that job, connected to the accounting tool you keep, gives you your own screens and rules without rebuilding what already works. The same split applies to custom business management software in general, job by job."
          ]
        },
        {
          "h2": "Questions that decide it",
          "body": [
            "Which of our spreadsheets would still be needed after a standard ERP is installed? Who changes the system when our way of working changes, and what does a change cost? Can we export all our data if we leave? In whose name are the accounts?",
            "If most spreadsheets would stay, a standard ERP alone will not solve the problem.",
            "The grid below turns those questions into a first answer."
          ],
          "table": {
            "head": [
              "Your situation",
              "What usually fits"
            ],
            "rows": [
              [
                "Most of your processes look like others in your sector",
                "Configure a market ERP and train the team on it"
              ],
              [
                "One or two processes make your difference and live in spreadsheets",
                "Keep the ERP or accounting tool, build those processes and connect them"
              ],
              [
                "Your ERP works, but the team re-enters the same data elsewhere",
                "Build a connection or one module around the ERP"
              ],
              [
                "Your processes still change every month",
                "Wait: settle the process in a shared sheet first"
              ],
              [
                "You want to rebuild accounting and payroll",
                "Don't: buy them, and build around them"
              ]
            ]
          }
        },
        {
          "h2": "How we approach it at PRIONATION",
          "body": [
            "We start with a Blueprint Sprint: two weeks and €300 for a blueprint, a roadmap and a working demo of your own system beside the tools you keep. If the honest answer is that a standard ERP fits, the blueprint says so.",
            "Epidom is an example of the middle route. Cafés, bakeries and restaurants use it for the till, stock and staff, the jobs specific to their trade."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is a custom ERP?",
          "a": "The term covers a standard ERP configured for your business, a standard ERP extended with custom modules, or a system built from nothing. For a small business the useful version is usually the middle one: keep standard accounting and build only what is specific to you."
        },
        {
          "q": "Is a custom ERP worth it for a small business?",
          "a": "Building a complete ERP rarely is. Building the one or two jobs that make your business different, and connecting them to standard accounting, often is, when your team keeps working around the standard tool with spreadsheets."
        },
        {
          "q": "Can a custom system work with our existing ERP or accounting tool?",
          "a": "Yes. A good first version keeps the tools that work and exchanges data with them."
        },
        {
          "q": "How do we start?",
          "a": "Write one page about the job your current tools handle badly. A Blueprint Sprint then turns it into a blueprint, a roadmap and a working demo in two weeks, for €300."
        },
        {
          "q": "How much does a custom ERP cost?",
          "a": "It depends on the route. Configuring a market ERP is mostly licences and set-up time; building your own processes around it depends on how many processes, tools and data sources are involved. At PRIONATION a fair price for the part worth building comes after a two-week, €300 Blueprint Sprint that ends with a working demo."
        },
        {
          "q": "Custom ERP or Odoo?",
          "a": "If your processes fit Odoo's modules once it is configured, use Odoo: it covers sales, stock and accounting and is built to be set up for each business. If your team still keeps spreadsheets beside it for one or two processes, build those processes and connect them to Odoo rather than replacing it."
        }
      ]
    },

    "replace-excel-with-web-app": {
      "navLabel": "Replace Excel: 6 options",
      "seoTitle": "Replace Excel in 2027: 6 options, from Airtable to custom software · PRIONATION",
      "metaDescription": "Six ways to replace a spreadsheet in 2027, from a shared sheet and Airtable to custom software: what each fits, where each stops and how to choose in ten minutes.",
      "badge": "Guide · Replace Excel",
      "tldr": "There are six ways to replace an Excel file in 2027: share it online, publish it with a converter, move it to a no-code database, put an app builder on top, buy ready-made software for the job, or build your own system. The lighter options are the right choice more often than developers admit. Build your own system when several people, firm rules and other tools depend on the file.",
      "h1": "Replace Excel in your business: six options compared, from a shared sheet to custom software",
      "intro": [
        "If you look for a spreadsheet-to-app converter, you will find products that promise an app in minutes. Some of them deliver exactly that, and for many files it is enough.",
        "This guide compares the six routes without selling one of them. We build custom systems, and we tell owners when they do not need one."
      ],
      "sections": [
        {
          "h2": "The six options at a glance",
          "body": [
            "Start from what your file does today, not from the tool. These are the six ways owners replace a spreadsheet in 2027, from the lightest to the most complete."
          ],
          "table": {
            "head": [
              "Option",
              "Examples",
              "Fits",
              "Where it stops"
            ],
            "rows": [
              [
                "Share the sheet online",
                "Google Sheets, Excel for the web",
                "A few people reading or filling in simple lists",
                "No rules between files; Google Sheets stops at 20 million cells"
              ],
              [
                "Spreadsheet-to-app converter",
                "SpreadsheetWEB, Sheetcast",
                "A calculator, a quote form, a report",
                "The file stays the database"
              ],
              [
                "No-code database",
                "Airtable, NocoDB, Baserow",
                "A team's lists and simple workflows",
                "Rules live in formulas; Airtable caps a base at 50,000 records on Team"
              ],
              [
                "No-code app builder",
                "Glide, Softr, AppSheet",
                "Forms and phone screens on top of your data",
                "Limited by the data and rules underneath"
              ],
              [
                "Ready-made software",
                "A CRM, an ERP, a booking or stock app",
                "Jobs that work the same in every business",
                "Your team exports to Excel to finish the job"
              ],
              [
                "Your own system",
                "Custom software built around your process",
                "Several roles, firm rules, links to other tools",
                "Higher cost at the start; you own the code"
              ]
            ]
          }
        },
        {
          "h2": "When a shared sheet or a converter is enough",
          "body": [
            "If people only need to read the data or fill in a simple list, keep the spreadsheet and share it online. It is free or nearly free, and everyone already knows how to use it.",
            "Converters such as SpreadsheetWEB or Sheetcast publish an Excel file as a web application and keep its formulas. That suits a pricing calculator, a quote form or a report that people only need to fill in or read.",
            "Check three things with your own file before you commit: whether your macros work, how it behaves when two people use it at once, and whether you can get your data out again.",
            "Keep one limit in mind: a converter leaves the sheet as the database, so it keeps the sheet's weak point too. Reviewing fifteen years of studies, Raymond Panko found that “spreadsheet errors are both common and non-trivial”. If mistakes in the sheet already cost you money, screens on top will not remove them."
          ]
        },
        {
          "h2": "When a no-code database or an app builder fits better",
          "body": [
            "No-code databases such as Airtable, NocoDB or Baserow replace the grid with real tables, linked records, forms and views. NocoDB and Baserow can also run on your own server. They suit a team's lists: requests, contacts, a simple stock count.",
            "App builders such as Glide, Softr or AppSheet put forms and phone screens on top of a sheet or a database. They are a quick way to give a field team an app. If you have a developer in-house, internal tool builders such as Retool or Appsmith sit between these tools and a custom system.",
            "They reach a limit when rules must always hold or when each role needs its own screens. Our guide on moving off Airtable describes those signs."
          ]
        },
        {
          "h2": "When ready-made software is the right answer",
          "body": [
            "If the job works the same in every business like yours, buy the software made for it: accounting, payroll, a CRM for a sales team, a booking or stock app. Thousands of companies have already paid for those features.",
            "Test it on one real week of work before you sign. If your team still exports to Excel to finish the job, it does not fit, and you will end up paying for both."
          ]
        },
        {
          "h2": "When to build your own system",
          "body": [
            "Build when the file has become the place where the business runs: several people edit it, mistakes cost money, and its data is copied by hand into other tools.",
            "A custom system costs more at the start and less to run, and it is yours. It does not have to replace everything. A good first version handles one job and connects to the tools you keep."
          ]
        },
        {
          "h2": "When not to replace the spreadsheet",
          "body": [
            "Keep the spreadsheet when one or two people use it, when it is an analysis rather than the record of daily work, when the process still changes every month, or when a mistake in it costs little. A spreadsheet is the cheapest place to find out how a job should work.",
            "Replacing a file that works is a cost, not an improvement. Spend the money where the file already causes errors, double entry or waiting. If the file itself is the weak point, a better file is enough: our free Excel cash book, for example, adds up each month by itself."
          ]
        },
        {
          "h2": "How to choose in ten minutes",
          "body": [
            "Count the people who edit the file, the rules that must never be broken, and the tools its data is copied into. With one or two people and no firm rule, use a converter or keep the sheet. With a team and simple rules, try a no-code database. With several roles, firm rules and other tools, look at a custom system.",
            "If the job is the same in every business like yours, compare two or three ready-made apps before anything else.",
            "Our Excel to web app guide has a one-minute check that gives the same answer from eight questions."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the best spreadsheet to app converter?",
          "a": "It depends on the file. Test two or three with your own workbook and check your macros, simultaneous use and data export. A converter is a good choice for a calculator or a form, and a poor one for a file that several people edit all day."
        },
        {
          "q": "Can I replace Excel with a web app without coding?",
          "a": "Yes. Converters and no-code databases need no code and suit simple files and team lists. Code becomes worth paying for when rules must be enforced and other tools must be connected."
        },
        {
          "q": "Will my Excel formulas still work?",
          "a": "In a converter, usually yes, although macros may need changes. In a no-code database or a custom system they are rebuilt, which is also the moment to check that each one is still right."
        },
        {
          "q": "How long does it take to replace a spreadsheet with custom software?",
          "a": "A first version that handles one job takes weeks, not months, when it is scoped tightly. At PRIONATION you see a working demo of your own system at the end of the two-week Blueprint Sprint, and the build is then quoted at a fixed price. Plan a short period where the old file and the new system run side by side until the numbers match."
        },
        {
          "q": "How much does it cost to replace Excel with custom software?",
          "a": "It depends on the number of roles, rules and tools to connect, so an honest price comes after someone has seen your file. No-code tools charge per user each month; a custom system costs more at the start and less to run. At PRIONATION the first step is the €300 Blueprint Sprint, which ends with a blueprint, a working demo and a fixed price for the build. The €300 counts toward it."
        },
        {
          "q": "How do we start if we need a custom system?",
          "a": "Write one page about the job the file does. A Blueprint Sprint turns that page into a blueprint, a roadmap and a working demo in two weeks, for €300."
        }
      ]
    },

    "erp-cost-for-small-business": {
      "navLabel": "ERP pricing",
      "seoTitle": "ERP pricing: published plans and the 6 real costs of an ERP · PRIONATION",
      "metaDescription": "Published ERP prices and the six items on the real bill, from subscription to changes, with a calculator to compare two quotes over three years.",
      "badge": "Guide · ERP cost",
      "tldr": "An ERP costs more than its subscription. For a business of 20 to 200 people the bill has six parts: the subscription or licence, the setup, moving your data, training, connecting your other tools, and every change after launch. The last one is the one most estimates leave out. The honest way to compare two ERPs, or an ERP with your own system, is to add up these items over three years, on your own processes, before you sign.",
      "h1": "ERP pricing for a small business: published plans and every item on the bill",
      "intro": [
        "Ask an ERP vendor for a price and you will usually get the subscription per user. That is the easiest number to give and rarely the largest part of what you will pay.",
        "This guide lists the items you pay for, when each one arrives and what to ask about it. Where a vendor publishes its prices we show what they cover, but prices change often and depend on your scope, so the point is to know which questions make a quote complete."
      ],
      "sections": [
        {
          "h2": "The six items on the bill",
          "body": [
            "Each item arrives at a different time. Ask for each one separately, in writing.",
            "Odoo shows why the subscription is only one line. Its pricing page gives a price per user per month, in the visitor's local currency, and says its plans include support, hosting and maintenance. Implementation is a separate cost: project management, analysis of your needs, data import, customisations and training. Odoo says companies under 50 employees usually buy it from Odoo as Success Packs, and larger ones work with a partner."
          ],
          "table": {
            "head": [
              "Item",
              "When you pay",
              "What to ask"
            ],
            "rows": [
              [
                "Subscription or licence",
                "Every month or year, often per user or per module",
                "What happens to the price when we add people or a module?"
              ],
              [
                "Setup",
                "Once, at the start",
                "Who configures it, and how many days are included?"
              ],
              [
                "Moving your data",
                "Once, at the start",
                "Who cleans and imports our existing records?"
              ],
              [
                "Training",
                "At the start, then for each new hire",
                "How long before the team works in it without help?"
              ],
              [
                "Connections to other tools",
                "At the start, then when a tool changes",
                "Which of our tools connect out of the box, and which need work?"
              ],
              [
                "Changes after launch",
                "Every time your way of working changes",
                "Who makes a change, and what does one cost?"
              ]
            ]
          }
        },
        {
          "h2": "ERP pricing: what the platforms publish",
          "body": [
            "Few ERP vendors publish a full price. Those that do quote a subscription per user per month, and implementation is quoted separately. The figures below were read on each vendor's own pricing page on 26 December 2026. Prices change, so check the page before you rely on them.",
            "ERPs are priced in one of three ways: per user per month (the most common), per module added to a base plan, or a licence paid once plus yearly maintenance. Whatever the model, ask what one more user or one more module adds, because that is how the bill grows."
          ],
          "table": {
            "head": [
              "Platform",
              "Published price",
              "Not included"
            ],
            "rows": [
              [
                "Microsoft Dynamics 365 Business Central (ERP)",
                "Essentials $80 and Premium $110 per user per month, paid yearly (US page)",
                "Implementation, usually by a partner. Microsoft notes that local prices vary by country and currency."
              ],
              [
                "Odoo (ERP)",
                "A price per user per month, shown in the visitor's own currency",
                "Implementation: Success Packs from Odoo under 50 employees, a partner above"
              ],
              [
                "Vendors without a public price",
                "Quote on request",
                "Ask for each of the six items above, in writing"
              ]
            ]
          }
        },
        {
          "h2": "The cost most estimates leave out",
          "body": [
            "Changes after launch are where budgets slip. A business changes: a new product line, a new site, a new way of paying suppliers. In an ERP each change goes through configuration, sometimes through a consultant, and each one is billed.",
            "Ask the vendor for two or three examples of changes their customers made in the past year and what they cost. The answer tells you more than the price list."
          ]
        },
        {
          "h2": "The cost of the spreadsheets that stay",
          "body": [
            "If your team keeps spreadsheets beside the ERP because it does not do what they need, you pay twice: for the ERP and for the time spent copying data between the two. That time appears on no invoice, but it is real.",
            "Before signing, list the spreadsheets your team uses today and ask, one by one, which of them the ERP will replace."
          ]
        },
        {
          "h2": "How to compare two options over three years",
          "body": [
            "Add up all six items over three years for each option, using your own processes rather than the vendor's demo. Include your team's time for training and data cleaning. The cheapest subscription is often not the cheapest option.",
            "Do the same for the alternative: keep a standard accounting tool and build your own system for the part that is specific to you. It costs more at the start and less to run, because you do not pay per user or per module. The calculator on this page adds up two quotes over three years and shows which of the six items each one leaves out."
          ]
        },
        {
          "h2": "Getting a figure you can rely on",
          "body": [
            "A price given before anyone has seen your processes and data is an estimate with a margin for everything unknown. Ask for a demo on one of your real cases before you ask for a firm price, whether you are looking at an ERP or at your own system.",
            "At PRIONATION this is the Blueprint Sprint: two weeks and €300 for a blueprint, a roadmap and a working demo. The fixed price for the first version comes after the demo, and the €300 counts toward it."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much does an ERP cost for a small business?",
          "a": "It depends on the vendor, the number of users and modules, the setup, the data to move, training, connections and the changes you make after launch. Compare the total over three years on your own processes, not the subscription alone. Vendors such as Odoo publish a price per user per month, but implementation is billed separately."
        },
        {
          "q": "How much does an ERP cost per user per month?",
          "a": "Among vendors that publish a price, Microsoft Dynamics 365 Business Central lists $80 (Essentials) and $110 (Premium) per user per month, paid yearly, on its US page. Odoo shows its price per user per month in your own currency. Implementation is extra in both cases."
        },
        {
          "q": "What are the hidden costs of an ERP?",
          "a": "Changes after launch, connections to tools the ERP does not support out of the box, and the staff time spent on spreadsheets the ERP did not replace."
        },
        {
          "q": "Is a custom system cheaper than an ERP?",
          "a": "It usually costs more at the start and less to run, because there is no fee per user or per module. It makes sense for the part of your business that is specific to you, next to standard accounting."
        },
        {
          "q": "How do we get a firm price?",
          "a": "Ask for a working demo on one of your real cases first. A Blueprint Sprint gives you a blueprint, a roadmap and a demo in two weeks for €300, and the fixed price for the first version follows."
        }
      ]
    },

    "custom-business-management-software": {
      "navLabel": "Business management software",
      "seoTitle": "Custom management software: what to build, what to buy · PRIONATION",
      "metaDescription": "Job by job: which parts of running a business of 20 to 200 people to buy as standard software, which to build, and how the two work together.",
      "badge": "Guide · Management software",
      "tldr": "Business management software covers many jobs: accounting, payroll, invoicing, orders, stock, planning and customer follow-up. You rarely need custom software for all of them. Buy the jobs that work the same in every business, such as accounting and payroll. Consider building the jobs where your way of working is what makes you different, usually orders, planning or stock, and connect them to the tools you keep.",
      "h1": "Custom business management software: which jobs to build and which to buy",
      "intro": [
        "When owners look for custom management software, they often picture one system that does everything. That is the most expensive way to get there, and rarely the best.",
        "A better question is job by job: which parts of running the business are the same as everyone else's, and which parts are yours."
      ],
      "sections": [
        {
          "h2": "Build or buy, job by job",
          "body": [
            "Most businesses of 20 to 200 people end up with a mix: standard tools for the common jobs, and one system of their own for the jobs that set them apart. For route planning in particular, see what software for a delivery or transport business should handle.",
            "Invoicing is one to buy, because the rules change for everyone at once: see the e-invoicing deadlines for 2027 in France and Germany.",
          ],
          "table": {
            "head": [
              "Job",
              "Usually",
              "Why"
            ],
            "rows": [
              [
                "Accounting and tax",
                "Buy",
                "Rules set by law, the same for everyone"
              ],
              [
                "Payroll",
                "Buy",
                "Rules change with the law every year"
              ],
              [
                "Invoicing",
                "Buy, or generate from your own system",
                "A standard format, often fed by your orders"
              ],
              [
                "Orders, from request to delivery",
                "Build when it is specific to you",
                "This is where most businesses differ"
              ],
              [
                "Planning of jobs, staff or rounds",
                "Build when standard tools force workarounds",
                "The constraints are specific to your trade"
              ],
              [
                "Stock across sites or by recipe",
                "Build when counts follow your own rules",
                "Standard tools count units, not your way of producing"
              ],
              [
                "Customer follow-up",
                "Buy a CRM, unless it is part of your service",
                "Standard CRMs cover most needs"
              ]
            ]
          }
        },
        {
          "h2": "Custom business software, an ERP or SaaS: compared",
          "body": [
            "The three are often combined: standard accounting software, a SaaS for payroll, and custom business software for the job that sets you apart."
          ],
          "table": {
            "head": [
              "",
              "Custom business software",
              "ERP",
              "Specialist SaaS"
            ],
            "rows": [
              [
                "What it covers",
                "One or two jobs specific to you, end to end",
                "All of management, the standard way",
                "One job, the standard way"
              ],
              [
                "What it costs",
                "More at the start, no fee per user",
                "A subscription per user or module, plus setup",
                "A monthly subscription, little setup"
              ],
              [
                "When it fits badly",
                "When the job is the same as everywhere else",
                "When the team works around it with spreadsheets",
                "When several tools must share the same data"
              ],
              [
                "What you own",
                "The data, the code and the accounts",
                "The data, inside the vendor's tool",
                "The data, inside the vendor's tool"
              ]
            ]
          }
        },
        {
          "h2": "Two examples: resource planning and project invoicing",
          "body": [
            "A service business that schedules technicians, rooms or machines often ends up with its planning in a spreadsheet, because the standard tool does not know its constraints: skills, areas, equipment. A custom planning module starts from those rules and feeds invoicing.",
            "A consultancy tracks projects by time spent or at a fixed price, with milestones. A standard invoicing tool can invoice, but rarely ties together the hours logged, the project budget and progress. Building that link, and leaving the invoice to the accounting tool, is often the right split."
          ]
        },
        {
          "h2": "Signs a standard tool no longer fits",
          "body": [
            "Your team keeps a spreadsheet beside the software because it does not handle a case you meet every week. Data is typed twice, once in the tool and once somewhere else. Every change to your way of working needs a consultant or a workaround.",
            "One sign is an annoyance. When all three appear on the same job, that job is a candidate for your own system."
          ]
        },
        {
          "h2": "What your own system should do, and not do",
          "body": [
            "It should handle the specific job from start to end, with a screen for each role and the rules your team applies today. It should send data to your accounting tool rather than replace it.",
            "It should not try to copy every feature of a standard suite. A first version that covers one job completely is worth more than a large system that covers five jobs halfway."
          ]
        },
        {
          "h2": "How the pieces work together",
          "body": [
            "Your own system and your standard tools exchange data: an order created in your system becomes an invoice in your accounting tool, and a payment received updates the order. The connection is part of the project, and it should be tested on real cases before launch.",
            "The accounts for every tool, including your own system, should be in your name."
          ]
        },
        {
          "h2": "An example",
          "body": [
            "Epidom, our own product for cafés, bakeries and restaurants, follows this pattern. It handles the jobs specific to food service: orders from every channel in one queue, the till, stock drawn by recipe, staff scheduling, and finance reports by item and shift. 12 cafés, bakeries and restaurants in France and Indonesia use it every day. What software for a café or restaurant has to handle, job by job, is in our dedicated guide. For a bakery, see also our guide to bakery management software."
          ]
        },
        {
          "h2": "How to start",
          "body": [
            "Pick the one job that hurts most and write one page about it: who uses it, which data, which tools, which rules. A Blueprint Sprint turns that page into a blueprint, a roadmap and a working demo in two weeks, for €300."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is custom business management software?",
          "a": "Software built for how your business runs a specific job, such as orders, planning or stock, instead of a standard tool built for how most businesses run it. It usually works next to standard accounting and payroll tools."
        },
        {
          "q": "What is the difference between custom business software and an ERP?",
          "a": "An ERP covers all of management in the standard way for your sector. Custom business software covers one or two jobs that are specific to you, end to end, and connects to the accounting and payroll tools you keep."
        },
        {
          "q": "Should a small business build its own management software?",
          "a": "Only for the jobs where its way of working is what makes it different, and where standard tools push the team back to spreadsheets. Accounting and payroll are almost always better bought."
        },
        {
          "q": "Can custom software connect to our accounting tool?",
          "a": "Yes. A good first version sends data to the accounting tool you keep instead of replacing it."
        },
        {
          "q": "How long does a first version take?",
          "a": "At PRIONATION the blueprint and demo take two weeks, and a first version that handles one job takes one month."
        }
      ]
    },

    "custom-delivery-transport-software": {
      "navLabel": "Delivery and transport software",
      "seoTitle": "Custom delivery and transport software: what it should handle · PRIONATION",
      "metaDescription": "Quotes, payment, drivers and tracking in one system: when a delivery business outgrows spreadsheets, and what we learned building one for a logistics group.",
      "badge": "Guide · Delivery",
      "tldr": "Delivery and transport businesses outgrow spreadsheets and no-code tools quickly, because one job touches the quote, the payment, the driver, the tracking and the customer at once. A custom system is worth it when those steps must share one set of data and one price. Route optimisation is a separate problem that specialised tools already solve; a custom system should connect to them, not rebuild them. Our work for a French logistics group, Expedion and Expeditop, is the example used here.",
      "h1": "Custom software for a delivery or transport business: what it should handle",
      "intro": [
        "A delivery business can run for a long time on spreadsheets, messaging apps and a no-code tool. It stops working when volume grows and the same job is copied into several places: the quote, the payment, the driver's list, the customer's updates.",
        "This guide describes what a custom system for delivery or transport should handle, what it should leave to specialised tools, and what we learned building one."
      ],
      "sections": [
        {
          "h2": "The jobs in a delivery business",
          "body": [
            "Most delivery and transport businesses share the same chain of jobs. The question is which links your current tools handle well."
          ],
          "table": {
            "head": [
              "Job",
              "What goes wrong without one system",
              "What a custom system does"
            ],
            "rows": [
              [
                "Quote",
                "Prices differ depending on who answers",
                "One pricing rule for every channel"
              ],
              [
                "Payment",
                "Paid jobs are checked by hand",
                "A job is ready for a driver once it is paid"
              ],
              [
                "Driver assignment",
                "Jobs wait in a chat until someone notices",
                "Unassigned jobs are flagged or passed on after a set delay"
              ],
              [
                "Tracking",
                "Customers call to ask where their delivery is",
                "Status updates reach the customer from one feed"
              ],
              [
                "Outside carriers",
                "Offers arrive by phone and e-mail",
                "Carriers send offers in one place, and a person approves them"
              ]
            ]
          }
        },
        {
          "h2": "When spreadsheets and no-code tools stop being enough",
          "body": [
            "The signs are concrete: two people quote the same run at different prices, a paid job waits because nobody saw it, a customer gets no update because the driver's status lives in a different tool.",
            "No-code tools such as Airtable can carry a delivery business further than many expect. They reach their limit when the rules multiply and every change to one automation risks breaking another."
          ]
        },
        {
          "h2": "What to leave to specialised tools",
          "body": [
            "Route optimisation, mapping and payment processing are solved problems with good tools behind them. A custom system should connect to them rather than rebuild them.",
            "What deserves to be built is the flow specific to your business: how a job is priced, who can take it, when it is passed on, and what the customer sees.",
            "If planning drivers and vehicles is the hard part, read when custom scheduling software is worth building and which ready-made tools to try first.",
          ]
        },
        {
          "h2": "Delivery routes: optimise, or connect?",
          "body": [
            "Route planning software works out the order of stops, the loading and the time slots. It is a well-solved problem, and a specialist vendor will do it better than an in-house build.",
            "What is worth building is everything around the route: which jobs go into it (paid, confirmed, with a checked address), who takes it, and what comes back into your system afterwards (delivered, refused, postponed). A custom system sends the day's jobs to the routing tool and pulls the statuses back, instead of someone copying both by hand."
          ]
        },
        {
          "h2": "Delivery notes and proof of delivery",
          "body": [
            "The delivery note is the document the customer signs and the invoice relies on. On paper it comes back to the office at the end of the day, when it comes back at all, and the invoice waits.",
            "Delivery software should create the note from the job, have it signed on the driver's phone, with a photo when needed, and attach it to the job. The signed note then reaches the office with the status, and the invoice can go out the same day.",
            "Customers who can open their own order ask fewer questions. That is the job of a custom client portal.",
          ]
        },
        {
          "h2": "An off-the-shelf TMS or custom software?",
          "body": [
            "A TMS (transport management system) covers what a conventional carrier needs: transport orders, chartering, routes and invoicing. If your business looks like the one it was designed for, buy it.",
            "Custom software makes sense when the way you sell or price is what sets you apart: a marketplace with outside carriers, quotes worked out by your own rules, or a business that mixes delivery with something else, like auctions for Expedion. Keep the standard building blocks (maps, routing, payment) and build the flow between them."
          ]
        },
        {
          "h2": "What sets the price of delivery software",
          "body": [
            "Four things move a quote: the number of roles (customer, office, driver, outside carrier), the pricing rules, the tools to connect (payment, routing, accounting) and the existing data to bring over. A driver app on the phone is a line of its own.",
            "To compare quotes without trusting the first figure, our guide to what custom software costs explains what you pay for. Ask for a demo on one of your real jobs before a firm price."
          ]
        },
        {
          "h2": "What we learned building Expedion and Expeditop",
          "body": [
            "A French logistics group runs two brands. Expedion ships lots won at auction to the buyer's door, and Expeditop is a transport marketplace where vetted carriers send offers. We built both on one database, so a job and the listing it may become are linked records, not two copies kept in sync. Expedion's 4,656 existing quotes were moved from Airtable into that database in September 2026.",
            "Prices come from one shared pricing service, so the two brands never quote the same run differently. A paid job with no driver after 48 hours is posted to the marketplace automatically, and an outside carrier's status updates are written back, so the buyer follows one delivery feed. A person approves every driver before they start. About 70 updates were shipped between 23 September and 26 November 2026."
          ]
        },
        {
          "h2": "How to start",
          "body": [
            "Write one page about the job that breaks most often: a quote, a hand-over to a driver, an update to a customer. A Blueprint Sprint turns that page into a blueprint, a roadmap and a working demo in two weeks, for €300. The €300 counts toward the first version if you continue."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do we need custom software for a delivery business?",
          "a": "Not always. Spreadsheets and no-code tools work while volume is small and rules are simple. Custom software is worth it when quotes, payments, drivers and tracking must share one set of data and one price."
        },
        {
          "q": "What software do I need to manage delivery routes?",
          "a": "A specialist routing tool for the order of stops and the time slots, connected to your own system for the jobs to deliver and the statuses that come back. Rebuilding route optimisation as custom software costs a lot and returns little."
        },
        {
          "q": "Can delivery software handle delivery notes?",
          "a": "Yes. The note is created from the job, signed on the driver's phone and attached to the job, so you can invoice the same day instead of waiting for the paper to come back."
        },
        {
          "q": "How much does custom delivery software cost?",
          "a": "It depends on the number of roles, the pricing rules, the tools to connect and the data to bring over. Ask for a demo on one of your real jobs before a firm price: that is what a Blueprint Sprint does, in two weeks for €300."
        },
        {
          "q": "Can custom delivery software optimise routes?",
          "a": "Route optimisation is better handled by specialised tools. A custom system connects to them and handles the flow specific to your business: pricing, assignment, hand-over and customer updates."
        },
        {
          "q": "Can we move off Airtable without stopping deliveries?",
          "a": "Yes, if the move is done one job at a time. Records are copied into the new database and checked against the old tool before anyone relies on them, and the old tool stays available until the numbers match."
        },
        {
          "q": "How do we start?",
          "a": "Write one page about the job that breaks most often. A Blueprint Sprint turns it into a blueprint, a roadmap and a working demo in two weeks, for €300."
        }
      ]
    },

    "cafe-bakery-restaurant-software": {
      "navLabel": "Café and restaurant software",
      "seoTitle": "Café and restaurant software: till, stock and true recipe costs · PRIONATION",
      "metaDescription": "Orders, till, stock by recipe, staff and the real margin on each item: what a café, bakery or restaurant needs from its software, and when one system beats several.",
      "badge": "Guide · Food service",
      "tldr": "A café, bakery or restaurant needs software for five jobs: taking orders, the till, stock, staff and knowing the margin on each item. Many venues use a separate tool for each and a spreadsheet to join them. The margin is where that breaks, because it needs sales, recipes and purchase prices in one place. Epidom, our own product, is built around that single flow, and 12 cafés, bakeries and restaurants in France and Indonesia use it every day.",
      "h1": "Software for a café, bakery or restaurant: till, stock and the cost of each item",
      "intro": [
        "Most food-service owners start with a till, then add an ordering app, a stock spreadsheet and a staff planner. Each works on its own. Knowing what a latte or a croissant really earns needs all of them at once.",
        "This guide explains what each job needs from the software, where separate tools fall short, and how to cost a recipe so the margin is real."
      ],
      "sections": [
        {
          "h2": "The five jobs and what each one needs",
          "body": [
            "Each job is simple on its own. The difficulty is that the margin needs data from all of them."
          ],
          "table": {
            "head": [
              "Job",
              "What it needs",
              "Where separate tools fall short"
            ],
            "rows": [
              [
                "Orders",
                "Counter, phone and delivery-app orders in one queue",
                "Each channel has its own screen"
              ],
              [
                "Till",
                "Fast sales, payment methods, shifts",
                "Sales are not linked to stock"
              ],
              [
                "Stock",
                "Drawn from each sale, by recipe or by batch",
                "Counted by hand in a spreadsheet"
              ],
              [
                "Staff",
                "Rosters and hours",
                "Hours are not set against sales"
              ],
              [
                "Margin",
                "Revenue minus the cost of each item, by shift and channel",
                "Needs data from every other tool"
              ]
            ]
          }
        },
        {
          "h2": "How to cost a recipe",
          "body": [
            "The cost of an item is the sum of what goes into it at today's purchase prices: for a latte, the milk, the coffee and the cup. Write each recipe down with quantities, enter the purchase price of each ingredient, and update those prices when your supplier changes them.",
            "Two kinds of products need different treatment. An item made to order, such as a latte, draws its ingredients at the moment of sale. An item baked in batches, such as a croissant, draws from a counted stock of finished goods, and its ingredients are drawn when the batch is made. For a bakery that produces mostly in batches, our guide to bakery management software covers production, unsold items and product costs."
          ]
        },
        {
          "h2": "Why the margin breaks across separate tools",
          "body": [
            "The till knows what was sold, the stock sheet knows what was bought, and the recipes live in someone's head or in a third file. Joining them takes an evening of copying every week, and the result is out of date as soon as a price changes.",
            "Delivery apps add a commission that changes the margin by channel. Without it, an item that sells well on a delivery app can look profitable when it is not."
          ]
        },
        {
          "h2": "One system or several",
          "body": [
            "Separate tools are fine for a single venue with a small menu and an owner who does the counts. One system pays off when there are several staff on the till, a menu with recipes, more than one channel, or more than one site.",
            "Whichever you choose, check that you can export your sales and stock data, and that the accounts are in your name."
          ]
        },
        {
          "h2": "Epidom, our product for food service",
          "body": [
            "Epidom is PRIONATION's own product, built around that single flow. An order from the customer's phone, from the counter or from a delivery app lands in one queue and goes to the kitchen display. When it is delivered, stock is drawn by recipe or from a batch, and the finance reports show revenue, cost of goods and margin by item, by shift and by channel, with delivery-app commission included.",
            "It started with one café and a spreadsheet that kept breaking. Today 12 cafés, bakeries and restaurants in France and Indonesia use it every day, and owners can connect it to Claude to ask about sales, stock and staff in plain words."
          ]
        },
        {
          "h2": "If your venue needs something different",
          "body": [
            "Some venues need a job that no standard product covers, such as a production kitchen supplying several shops. That is custom work. A Blueprint Sprint, two weeks and €300, shows what it would look like before you commit."
          ]
        }
      ],
      "faq": [
        {
          "q": "What software does a café or restaurant need?",
          "a": "Software for orders, the till, stock, staff and the margin on each item. These can be separate tools or one system; one system pays off once there are recipes, several staff or several channels."
        },
        {
          "q": "How do I calculate the cost of a recipe?",
          "a": "List each ingredient with its quantity, multiply by today's purchase price, and add packaging such as the cup. Update the purchase prices when suppliers change them, or the margin will drift."
        },
        {
          "q": "Can stock be deducted automatically from sales?",
          "a": "Yes, when each item has a recipe or is counted as a batch. Each sale then draws the right ingredients or finished goods from stock."
        },
        {
          "q": "What is Epidom?",
          "a": "PRIONATION's own system for cafés, bakeries and restaurants: ordering, a web till, a kitchen display, stock, staff scheduling and finance reports in one place."
        }
      ]
    },
    "build-business-software-with-ai": {
      "navLabel": "Building with AI",
      "seoTitle": "Can AI build your business software in 2027? · PRIONATION",
      "metaDescription": "What ChatGPT and AI app builders like Lovable or Replit can build for a business, what they cost, five checks before real data goes in, and when to hire someone.",
      "badge": "Guide · AI",
      "tldr": "Yes, AI can build a working first version of simple business software, often for less than $30 a month, and it is the cheapest way to find out what you want. It is not enough on its own once the tool holds customer data, takes payments or runs work that cannot stop, because someone must check access, backups and mistakes. A good route is to build the draft yourself, use it for two weeks with invented data, then decide whether to keep it, have it checked or have it rebuilt.",
      "h1": "Can AI build your business software in 2027? What works, what breaks and when to hire",
      "intro": [
        "You can now describe an app in plain words and get screens you can click the same day. So before paying anyone, it is fair to ask whether you need them.",
        "We build custom software and use AI to do it, so we gain if you decide to hire. We have tried to be exact about when you should not."
      ],
      "sections": [
        {
          "h2": "Build it with AI, have it checked, or hire: a table",
          "body": [
            "The right answer depends less on the size of the tool than on what happens when it is wrong."
          ],
          "table": {
            "head": [
              "Your situation",
              "Best route",
              "Why"
            ],
            "rows": [
              [
                "A calculator, a form, a small list for yourself",
                "Build it with AI",
                "A mistake costs you ten minutes"
              ],
              [
                "A prototype to show your team what you mean",
                "Build it with AI",
                "Nothing explains an idea better than a screen"
              ],
              [
                "An internal tool for a few people, no personal data",
                "Build it, then have it checked",
                "Someone should test access and backups"
              ],
              [
                "Customer data, staff files or health data",
                "Have it built or fully reviewed",
                "You are responsible for a leak, not the AI"
              ],
              [
                "Payments, stock or orders the business runs on",
                "Have it built",
                "It must work on the day you are busiest"
              ],
              [
                "A standard job such as accounting or payroll",
                "Buy a ready-made app",
                "It exists, and the rules change every year"
              ]
            ]
          }
        },
        {
          "h2": "What AI app builders cost",
          "body": [
            "These are the entry prices published on each site, read on 30 December 2026. Most plans count credits, so a long afternoon of corrections can use up a month."
          ],
          "table": {
            "head": [
              "Tool",
              "First paid plan",
              "What to know"
            ],
            "rows": [
              [
                "Lovable",
                "Pro, $5 a month for 20 credits",
                "Business starts at $50 a month for 100 credits"
              ],
              [
                "Bolt",
                "Pro, $25 a month",
                "A free plan with daily limits"
              ],
              [
                "Replit",
                "Core, $20 a month",
                "Pro, for professional builds, is $100 a month"
              ],
              [
                "Base44",
                "Starter, $16 a month, billed yearly",
                "A free plan with 25 message credits"
              ]
            ]
          }
        },
        {
          "h2": "Where AI-built software breaks",
          "body": [
            "The screens are rarely the problem. The parts you cannot see are. Veracode tested code from more than 100 AI models in 2025 and found that 45% of the samples failed its security tests. Lovable's own documentation lists missing access rules in the database among the common risks, and offers checks to run before you publish.",
            "Three faults come back most often: anyone with the link can read the data, a password or key is left inside the page, and a change to one screen quietly breaks another. None of them shows in a demo."
          ]
        },
        {
          "h2": "Five checks before real data goes in",
          "body": [
            "1. Open the app in a private window without signing in. Can you see anything you should not?",
            "2. Create two accounts and try to open the first one's records from the second.",
            "3. Export everything, delete one record, and see whether you can get it back.",
            "4. Find out whose account holds the hosting and the database. It should be yours.",
            "5. Ask someone who writes software to spend an hour on it. If the tool will hold names, addresses or payments, do not skip this one."
          ]
        },
        {
          "h2": "A prompt that gives a better first version",
          "body": [
            "Most people type one sentence and spend the day correcting. Paste this instead and fill in the brackets.",
            "\"I run a [type of business] with [number] people. Today we do [job] in [tool], and the problem is [problem]. Build a first version for [who uses it] that does only this: [three actions]. The data is [list]. Only [roles] may see [sensitive part]. Before you build, ask me the questions you need answered, and list what this version will not do.\"",
            "The same text works as a brief for a human. Our free software project brief template has the longer version."
          ]
        },
        {
          "h2": "Our predictions for 2027",
          "body": [
            "These are opinions, not facts. We expect most owners to arrive at a first meeting with something they built using AI, and we think that is good news: a rough prototype says more than a ten-page document.",
            "We expect the price of a first draft to keep falling, and the price of making it safe, connected and maintained to fall far less. We would be wrong if AI builders began to take responsibility for security and data loss in their contracts. If that happens by the end of 2027, more businesses should build alone."
          ]
        },
        {
          "h2": "When to bring it to someone",
          "body": [
            "Stop building alone when the same fault comes back a third time, when a second team wants to use the tool, or when you hesitate to change it because it might break.",
            "Bring the prototype, whatever its state. In a Blueprint Sprint we start from it: two weeks and €300 for a blueprint, a roadmap and a working demo on your own case. Sometimes the honest answer is that a ready-made app does the job."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can ChatGPT build software for my business?",
          "a": "It can write the code for a small tool and explain how to run it. An AI app builder also hosts it for you. For anything that holds customer data or takes payments, have the result checked by someone who writes software."
        },
        {
          "q": "Is it cheaper to build an app with AI than to hire a developer?",
          "a": "The first version is much cheaper: published plans start between $5 and $25 a month. The cost comes later, in your own time, corrections and risk, so compare a full year and not the first week."
        },
        {
          "q": "Is an app built with AI secure?",
          "a": "Not by default. Veracode found that 45% of AI-written code samples failed its security tests in 2025. Check access without signing in, test with two accounts and have it reviewed before you add real data."
        },
        {
          "q": "Can a developer take over an app I built with AI?",
          "a": "Usually, yes, if you can export the code and the data. Sometimes rebuilding is quicker, and the prototype still saves time because it shows exactly what you want."
        }
      ]
    },

    "choose-custom-software-development-company": {
      "navLabel": "Choosing a software company",
      "seoTitle": "How to choose a custom software development company · PRIONATION",
      "metaDescription": "Ten questions to ask a custom software development company before you sign: code ownership, accounts, fixed price, who does the work, and the answers to refuse.",
      "badge": "Guide · Choosing",
      "tldr": "To choose a custom software development company, ask to see something working on your own case before you commit to the full budget. Then check four points in writing: the code is transferred to you, the accounts are in your name, the price covers a defined result, and you know who does the work and who fixes it after launch. Compare two or three companies on the same one-page brief. The best proposal is the one that says what it will not do.",
      "h1": "How to choose a custom software development company: 10 questions before you sign",
      "intro": [
        "Most advice on this subject is written for technical directors. This guide is for an owner who has never bought software before and has to judge people whose work they cannot read.",
        "We are one of the companies you could choose, so read us with the same suspicion. Every question below can be put to us, and our own answers are near the end."
      ],
      "sections": [
        {
          "h2": "Freelancer, agency, small studio or ready-made software?",
          "body": [
            "The first choice is the kind of supplier, not the name. Each one fits a different situation."
          ],
          "table": {
            "head": [
              "Option",
              "Fits when",
              "Main risk",
              "What to check"
            ],
            "rows": [
              [
                "Freelancer",
                "One clear job, a small budget, someone on your side to follow it",
                "One person: illness or a better contract stops the work",
                "Who can take over, and where the code is kept"
              ],
              [
                "Small studio",
                "One system that runs a core part of the business",
                "Limited capacity, so the start date may move",
                "Whether the people you meet are the people who build"
              ],
              [
                "Large agency",
                "Several teams, strict purchasing rules, heavy integration",
                "Your project is small for them, and layers of management are in the price",
                "Who works on it day to day"
              ],
              [
                "Ready-made software",
                "Your process is the same as everyone else's",
                "Your team works around the gaps",
                "Whether you can export all your data"
              ],
              [
                "Hiring a developer",
                "Software is a permanent part of what you sell",
                "Salary all year, and one person's knowledge",
                "Who reviews the work"
              ]
            ]
          }
        },
        {
          "h2": "Using ChatGPT to make the shortlist",
          "body": [
            "Many buyers now start with an AI assistant. In a 2026 study by Wynter, 67% of 200 business buyers said the AI put a company they had not considered on their shortlist. The same study found that the usual first question contained only one detail about the buyer, so the assistant had to guess the rest.",
            "Give it the facts: \"I run a [type of business] with [number] people in [country]. We need [job] and must keep [tools]. Our budget is [range]. Suggest five companies that do this for businesses our size, say why each one fits, give me the page where you read it, and say what you could not verify.\" Then open those pages. An assistant can name a company that closed, or repeat what the company says about itself."
          ]
        },
        {
          "h2": "The 10 questions to ask before you sign",
          "body": [
            "Send the same questions to every company on your list, and ask for written answers. The refusal is often more useful than the answer."
          ],
          "table": {
            "head": [
              "Question",
              "A good answer",
              "An answer to refuse"
            ],
            "rows": [
              [
                "1. Can I see it working on my case before I commit?",
                "A demo with your own data or your own screens",
                "A slide deck and a list of technologies"
              ],
              [
                "2. Who owns the code?",
                "You do, with a transfer written into the contract",
                "\"You get a licence\" or \"we will see at the end\""
              ],
              [
                "3. In whose name are the accounts?",
                "Yours: domain, hosting, database, payments",
                "\"We manage all that for you\", with no access"
              ],
              [
                "4. What exactly does the price cover?",
                "A list of what is included and what is not",
                "One total with no list"
              ],
              [
                "5. What happens when I change my mind?",
                "A price for each change, agreed before the work",
                "\"We are flexible\""
              ],
              [
                "6. Who will do the work?",
                "Names, and a call with them",
                "\"Our team\""
              ],
              [
                "7. How often will I see progress?",
                "Something to click every week or two",
                "A delivery date months away"
              ],
              [
                "8. How will my existing data be moved?",
                "A trial import, checked by your team",
                "\"You can re-enter it\""
              ],
              [
                "9. Who fixes a fault after launch, and how fast?",
                "A period, a contact and a delay in writing",
                "\"Call us\""
              ],
              [
                "10. When would you advise me not to build?",
                "A real example",
                "\"Custom is always better\""
              ]
            ]
          }
        },
        {
          "h2": "Who owns the code: paying is not enough",
          "body": [
            "Many owners believe that paying the invoice makes the software theirs. In several countries it does not. The rights stay with whoever wrote the code until a written document transfers them.",
            "In the United Kingdom, an assignment of copyright has no effect unless it is in writing and signed by the person giving it up (Copyright, Designs and Patents Act 1988, section 90). In France, article L131-3 of the intellectual property code asks for each right transferred to be named separately, with its scope, place and duration. In Indonesia, article 36 of the 2014 copyright law gives commissioned work to the party that made it, unless the contract says otherwise.",
            "So ask for a transfer clause, ask when it takes effect (on delivery, on each payment or on the last one), and ask what happens to parts the company reuses from other projects. Have a lawyer in your country read that clause. This page is not legal advice."
          ]
        },
        {
          "h2": "How to compare quotes that look nothing alike",
          "body": [
            "Three companies can quote three very different amounts for the same sentence, because each imagined a different project. Write a one-page brief first: the job to fix, the people, the data, the tools to keep, the rules and the date. Our free software project brief template walks you through it.",
            "Then compare line by line: what is included, what is excluded, data migration, training, hosting, support and the price of a change. Clutch's 2026 pricing guide shows how wide the market is, so a price far below the others usually means something was left out. Ask what."
          ]
        },
        {
          "h2": "Warning signs",
          "body": [
            "Be careful when a company gives a firm price after one short call, asks for most of the money before anything can be seen, will not let you speak to the person who builds, or agrees with everything you say.",
            "Check references yourself. Ask a past client two things: what went wrong, and how it was handled. Every project has a problem at some point, so a client who remembers none has not been asked properly."
          ]
        },
        {
          "h2": "Our own answers",
          "body": [
            "PRIONATION is a small studio for businesses of 20 to 200 people. You see a working demo first: the Blueprint Sprint takes two weeks, costs €300 and gives you a demo, a blueprint and a roadmap that you keep if you stop there. In 2026, 62% of these sprints went on to a first version.",
            "The accounts and the code are yours, the first version has a fixed price, and we advise against building when a ready-made app does the job. We are the wrong choice if you need a large team on site, a mobile game or the lowest price."
          ]
        }
      ],
      "faq": [
        {
          "q": "How do I choose a custom software development company?",
          "a": "Shortlist two or three, send them the same one-page brief, and ask each to show something working on your case. Then check in writing who owns the code, whose name the accounts are in, what the price covers and who fixes faults after launch."
        },
        {
          "q": "Do I own the code if I paid for it?",
          "a": "Not automatically. In the UK, France and Indonesia the rights stay with the maker unless a written contract transfers them. Ask for a transfer clause and have a lawyer read it."
        },
        {
          "q": "Is a freelancer or an agency better for custom software?",
          "a": "A freelancer suits one clear job with a small budget. A studio or agency suits a system the business depends on every day, because more than one person can keep it running. In both cases, check who can take over."
        },
        {
          "q": "How many quotes should I ask for?",
          "a": "Two or three are enough if all of them answer the same brief. More quotes on a vague request only give you more numbers that cannot be compared."
        }
      ]
    },

    "bakery-management-software": {
      "navLabel": "Bakery software",
      "seoTitle": "Bakery management software: production, margin and stock · PRIONATION",
      "metaDescription": "Batches, unsold items, product costs, ingredient stock and the till: what a bakery needs from its management software, and when part of it should be built for you.",
      "badge": "Guide · Bakery",
      "tldr": "A bakery needs software that follows production as closely as sales: each day's batches, unsold items, the cost of each product and the stock of flour, butter and eggs. A till alone is not enough, because most of the work happens before opening. Bakery software should tie batches to sales so that margins and supplier orders are right. When several shops are supplied by a central kitchen, part of the system often has to be built.",
      "h1": "Bakery management software: production, unsold items, product costs and stock",
      "intro": [
        "In a bakery the day is decided at four in the morning: how many loaves, croissants and tarts to bake. Too many, and unsold items eat the margin. Too few, and customers leave empty-handed at noon.",
        "This guide covers what bakery management software should do, from the batch to the till, how to work out the cost of a product, and when a bakery needs more than standard software."
      ],
      "sections": [
        {
          "h2": "What a bakery needs from its software",
          "body": [
            "A bakery runs two trades at once: production, before opening, and selling, all day. A till covers the second. The first often lives in a notebook or a spreadsheet."
          ],
          "table": {
            "head": [
              "Job",
              "What it needs",
              "Where the notebook or spreadsheet fails"
            ],
            "rows": [
              [
                "Production",
                "Quantities to bake per product and per day",
                "Decided from memory, without the sales of the same weekday in past weeks"
              ],
              [
                "Unsold items and waste",
                "A count per product, every evening",
                "Thrown away uncounted, so missing from the margin"
              ],
              [
                "Product cost",
                "A recipe per product, with the batch yield",
                "Worked out once, never updated when butter goes up"
              ],
              [
                "Ingredient stock",
                "Flour, butter, eggs and chocolate deducted as batches are baked",
                "Counted by hand, ordered at the last minute"
              ],
              [
                "Till",
                "Fast counter sales at peak times",
                "Sales are not linked to batches"
              ],
              [
                "Staff",
                "Shifts that start before dawn",
                "Hours are not compared with production"
              ]
            ]
          }
        },
        {
          "h2": "Planning batches without a spreadsheet",
          "body": [
            "The best starting point for the day's quantities is what sold on the same weekday over the past few weeks, corrected for unsold items. A Monday is not a Saturday, and a Saturday in December is not a Saturday in August.",
            "Software can show those figures product by product every evening. The baker still decides: they know the weather, the local market and the order from the restaurant next door. The software only saves them from deciding from memory."
          ]
        },
        {
          "h2": "The cost of a bakery product",
          "body": [
            "Product cost starts from the batch recipe: the ingredients and quantities for one batch, and the number of pieces it yields. Divide the cost of the ingredients at today's purchase prices by that number, and add the packaging. For a product sold by weight or by the slice, such as a tart, work out the cost per slice.",
            "Two mistakes often skew the result: purchase prices that are out of date, and a theoretical yield when the real batch gives fewer sellable pieces. Update prices with each supplier invoice, and check the real yield from time to time."
          ]
        },
        {
          "h2": "Unsold items and waste: the margin nobody sees",
          "body": [
            "An unsold item cost its ingredients and the baker's time and brought nothing in. If it is not counted, the margin shown by the till looks better than it is.",
            "Count unsold items per product every evening, separately from what is given away, reused or eaten by the team. After a few weeks the products that too often end up in the bin stand out, and the next day's quantities adjust."
          ]
        },
        {
          "h2": "One shop, several shops, a central kitchen",
          "body": [
            "A single shop does well with software that ties the till, stock and batches together. Several shops raise a question: does each one bake, or does a central kitchen supply them?",
            "With a central kitchen, each shop orders from the kitchen, the kitchen plans production from all the orders, then delivers. Few standard products handle that flow well, and that is where custom software makes sense, connected to the till and accounting you keep.",
            "One small shop can count its ingredients with our free Excel stock template before paying for anything.",
          ]
        },
        {
          "h2": "What Epidom does for a bakery",
          "body": [
            "Epidom is PRIONATION's product for cafés, bakeries and restaurants. It started with one café and a spreadsheet that kept breaking; today 12 cafés, bakeries and restaurants in France and Indonesia use it every day. Orders from the counter, the customer's phone and delivery platforms arrive in one queue. Stock is deducted by batch for items baked ahead and by recipe for items made to order. Waste is recorded, supplier orders are prepared from stock levels, and reports show the margin per item, per service and per channel.",
            "Staff rosters and hours sit in the same place. What Epidom does not do, such as production for a kitchen that supplies several shops, can be built alongside it."
          ]
        },
        {
          "h2": "How to choose bakery software",
          "body": [
            "Ask five questions before you buy. Does it tell items baked in batches apart from items made to order? Can you count unsold items per product? Does product cost update when a purchase price changes? Can you export sales and stock? And are the accounts in your name?",
            "If your bakery works in a way no product follows, a Blueprint Sprint shows in two weeks, for €300, what your own would look like, with a working demo to try on your own products."
          ]
        }
      ],
      "faq": [
        {
          "q": "What software does a bakery need?",
          "a": "Software that ties together the till, batches, ingredient stock and the margin on each product. A till alone is not enough, because production and unsold items need tracking too. Check that it tells items baked in batches apart from items made to order."
        },
        {
          "q": "How can a bakery reduce unsold items?",
          "a": "Count unsold items per product every evening, and set the next day's quantities from the sales of the same weekday over the past few weeks. The products that keep coming back soon stand out, and their batches shrink."
        },
        {
          "q": "Can software forecast the day's production?",
          "a": "It can suggest quantities from past sales and unsold items, product by product. The baker still decides, because they know what the software does not: the weather, a local event, a special order."
        },
        {
          "q": "Do several shops and a central kitchen need different software?",
          "a": "Often, yes. The flow of shop orders, kitchen production and delivery is rarely covered well by standard software. That is the part worth building, connected to the till and accounting you already use."
        }
      ]
    },

    "custom-system-vs-no-code-vs-off-the-shelf": {
      navLabel: "Custom, no-code or off-the-shelf",
      seoTitle: "Custom system, no-code or off-the-shelf? How to choose · PRIONATION",
      metaDescription:
        "When a spreadsheet or no-code tool is still right, the signs you have outgrown it, when a ready-made app fits and when your own system is worth it.",
      badge: "Guide · Choosing",
      tldr: "Stay on a spreadsheet or a no-code tool while your process is still changing and few people use it. Buy an off-the-shelf app when your process is the same as everyone else's. Build your own system when the way you work is what makes your business different and your team keeps working around the tools. Most businesses end up with a mix: one system of their own for the core job, connected to ready-made tools for the rest.",
      h1: "Custom system, no-code tool or off-the-shelf app: which one fits your business",
      intro: [
        "Owners who have outgrown Excel usually hear three answers. Move everything to a no-code tool such as Airtable or Notion. Buy an app made for your industry. Or have a system built for you. Each answer is right for some businesses and wrong for others.",
        "We build custom systems, and we also work with Airtable, Notion and Google Sheets every week. This guide says plainly when each option fits, including when you should not hire someone like us.",
      ],
      sections: [
        {
          h2: "The three options in plain words",
          body: [
            "A no-code tool is a smarter spreadsheet. You build your own tables, forms and automations without a developer. It is quick to start and easy to change.",
            "An off-the-shelf app is a finished product made for a common job: accounting, payroll, a restaurant till, a booking calendar. You adapt your way of working to the app.",
            "A custom system is built around how your business already works. It costs more at the start, and it is the only one of the three where the screens, the rules and the data are decided by you.",
          ],
        },
        {
          h2: "When a spreadsheet or a no-code tool is still the right choice",
          body: [
            "Stay where you are if your process is still changing every month. A spreadsheet is the cheapest place to find out how the job should work, and building a system around a process that is not settled wastes money.",
            "Stay if only a few people use it and they sit near each other. Most spreadsheet problems come from many hands and many copies, and a small team can avoid both.",
            "A no-code tool is a good next step when the spreadsheet has become several linked sheets and you want forms, views and simple automations without paying for a build.",
          ],
        },
        {
          h2: "Signs you have outgrown it",
          body: [
            "The same data is typed in two places, and the two do not always match.",
            "An automation stopped working and nobody noticed for days, because it failed without telling anyone.",
            "Only one person understands how the base is wired, and everyone is afraid to change it.",
            "Your team in the field needs it on a phone, and the screens were made for a desk.",
            "You need different people to see different things, and the tool shares either everything or nothing.",
            "The bill grows with every person you add, while most of them only need to tick a box.",
          ],
        },
        {
          h2: "When an off-the-shelf app fits",
          body: [
            "Buy a ready-made app when the job is the same in every business like yours. Accounting, payroll and email are the clear cases. Thousands of companies have paid for those features already, and you will not build them better.",
            "Test it on one real week of work before you commit. If your team can do every step inside the app, keep it. If they export to Excel to finish the job, the app does not fit, and you will end up paying for both.",
            "The CRM is where most owners meet this choice first. Our page on what a custom CRM costs includes a calculator that compares three years of each.",
          ],
        },
        {
          h2: "When your own system is worth it",
          body: [
            "Build when the way you take orders, plan jobs or price work is what makes customers choose you, and no ready-made app follows it.",
            "Build when several tools each hold a part of the job and your team is the glue between them, copying from one to the other all day.",
            "One of our clients, the French transport marketplace Expeditop, went from Airtable and n8n to its own platform, with about 70 updates in two months. The no-code setup was the right way to start, and it showed what the business needed before anything was built. What to expect from custom software for a small business, and what to ask a developer, is covered in its own guide.",
          ],
        },
        {
          h2: "You do not have to choose only one",
          body: [
            "The best result is usually a mix. Keep the accounting tool, the payment service and the messaging app your team already knows. Build one system for the core job, and connect it to the rest so data is typed once.",
            "This also keeps the first version small. A system that handles one job from start to finish and sends its numbers to the tools you already have can be live much sooner than one that tries to replace everything. Our guide to custom business management software shows the usual split, job by job.",
          ],
        },
        {
          h2: "How to decide in two weeks",
          body: [
            "If you are not sure which side of the line you are on, a Blueprint Sprint answers it. In week one we map your problems, data and tools and write the blueprint and roadmap. In week two we build a working demo you can click.",
            "It costs €300, and you keep the blueprint, the roadmap and the demo even if you stop. Sometimes the honest result of week one is that a ready-made app would do the job, and we will tell you so.",
            "Before you compare quotes, write the page every supplier should receive: our free software brief builder turns six short answers into a Word file.",
            "Once you have three names, score them on your own needs with our software comparison tool.",
            "To keep the answers side by side, use our free vendor comparison template.",
            "To plan ovens and batches by the hour, try our free production schedule.",
          ],
        },
      ],
      faq: [
        {
          q: "Should we move from Excel to Airtable or to a custom system?",
          a: "Move to a no-code tool such as Airtable if your process is still changing and a small team uses it. Choose a custom system when the same data is typed twice, automations fail without anyone noticing, or the team in the field cannot use it on a phone.",
        },
        {
          q: "When is an off-the-shelf app the better choice?",
          a: "When the job is the same in every business like yours, such as accounting or payroll. Test the app on one real week of work. If the team can finish every step inside it without going back to Excel, it fits.",
        },
        {
          q: "What are the signs that we have outgrown a no-code tool?",
          a: "Data typed in two places, automations that break quietly, one person who alone understands how it is wired, screens that do not work on a phone, no way to show different things to different people, and a bill that grows with every user.",
        },
        {
          q: "Do we have to replace all our tools if we build a custom system?",
          a: "No. A good first version keeps the tools that work, such as your accounting tool and your payment service, and connects to them. It replaces only the job where your team is copying data by hand.",
        },
        {
          q: "Can PRIONATION work with the no-code tools we already have?",
          a: "Yes. We work with Google Sheets, Airtable, Notion, Stripe, Slack and WhatsApp. A new system can read from them, send data to them, or replace them step by step.",
        },
        {
          q: "How do we find out which option fits us?",
          a: "A two-week Blueprint Sprint for €300 maps your problems, data and tools and ends with a working demo. You keep the blueprint, the roadmap and the demo, and if a ready-made app would do the job, we say so.",
        },
      ],
    },
  },

  showcases: {
    epidom: {
      navLabel: "Epidom",
      seoTitle: "Café and restaurant POS used daily by 12 venues: how we built it · PRIONATION",
      metaDescription:
        "Epidom began as one café's broken spreadsheet. Today 12 cafés, bakeries and restaurants in France and Indonesia run orders, stock and staff on it every day.",
      badge: "Showcase · 🇫🇷 France · F&B · Our product",
      tldr: "Epidom is PRIONATION's own product, not a client engagement: an all-in-one system for cafés, restaurants and bakeries that starts with a free ordering page and grows into a web POS, kitchen display, stock, staff scheduling and finance reports. Our team builds it and runs it in production — 44 releases between mid-October and late November 2026 alone — and since November 2026 an owner can connect it to their own Claude and ask about sales, stock, staff and finance in plain words.",
      h1: "How we built a POS that 12 cafés and restaurants use every day",
      intro: [
        "Epidom is the product PRIONATION builds and operates for itself. Its entry point today is a free public ordering page for food and beverage businesses — one link that replaces a link-in-bio page, a PDF menu and ordering over WhatsApp — and behind it sits a full operating system: a web POS that keeps selling offline, kitchen and customer displays, recipe-level stock, staff rosters with clock-in, and finance reports across outlets. It is live at epidom.fr, for France first, then Indonesia, and since November 2026 in Thai as well.",
        "Because Epidom is ours, this page is not a client profile. It starts with the problem, what we built and the result, then shows what it takes to ship and operate a production product end to end: the architecture, where AI sits in it, the compliance work, and what was deliberately kept out.",
      ],
      quote: {
        text: "I started Epidom with one café and a spreadsheet that broke. Darwin's team turned it into a POS that 12 cafés, bakeries and restaurants use every day.",
        name: "Evan Cao",
        role: "Founder of Epidom, Chief Revenue Officer at PRIONATION",
      },
      sections: [
        {
          h2: "The problem",
          body: [
            "One café, one spreadsheet. Orders, stock and staff hours were typed by hand, and the sheet kept breaking.",
          ],
        },
        {
          h2: "What we built",
          body: [
            "A POS, stock and staff system that runs in the browser on any device. It works offline, and the data is backed up daily.",
          ],
        },
        {
          h2: "The result",
          body: [
            "12 cafés, bakeries and restaurants in France and Indonesia use it every day.",
          ],
        },
        {
          h2: "What Epidom is",
          body: [
            "Epidom is sold as a ladder rather than a suite. The free tier is the storefront: a page at epidom.fr/@name with the menu, photos, opening hours, links and a printable QR code. The POS plan adds ordering from that page, the cashier, the order queue, a kitchen display, tables, receipts and a customer-facing display. The Operations plan adds products, materials, recipes and suppliers, stock movements, staff scheduling and the finance reports, for up to three outlets. Beyond that, Enterprise is a service: a group of four or more outlets, or a business that wants its own system built, is scoped with the PRIONATION team.",
            "Each layer replaces a job the merchant already does by hand. The storefront replaces a scattered link-in-bio and a PDF menu; the POS replaces a notebook and a calculator; Operations replaces the spreadsheet where someone works out what a dish really costs. The product's own documentation names the trigger for each upgrade — a cashier hired, a second shift, a second outlet, ingredient costs that start to hurt — so the pricing follows the operation rather than a feature list.",
          ],
        },
        {
          h2: "One order, from the customer's phone to the margin",
          body: [
            "The core of Epidom is a single order flow. A customer orders from the storefront on their phone and pays at the counter; the order lands in the same queue as a walk-in sale rung up on the till, goes to the kitchen display by department, and is marked delivered when it leaves the pass. Orders from delivery apps can join that queue too: Epidom reads the aggregator's order e-mails with a language model and tags each order with its channel. That is a first version; direct partner integrations are not built.",
            "When an order is delivered, stock is drawn inside one serializable database transaction. Each product declares how it is stocked: a croissant baked in batches draws from a counted balance, a latte made to order explodes its recipe into milk, coffee and cup, and some items are not tracked at all. Every unit moves through one ledger — purchase, production, sale, adjustment, waste, return — tagged with the order or batch that caused it, and a nightly job reconciles the balances so drift is caught before the merchant notices it. The finance reports read the same data: revenue, cost of goods and margin by item, by shift, by payment method and by channel, with delivery-app commission priced in.",
          ],
        },
        {
          h2: "Claude as a way into the store's data",
          body: [
            "Since November 2026 an owner can add Epidom as a connector in their own Claude — on claude.ai, in the desktop and mobile apps or in Claude Code — and ask in plain words how last week compared with the week before, what is running low, who works on Saturday or which dishes earn the most. Epidom exposes the store through a Model Context Protocol (MCP) server, and the AI runs on the owner's own Claude plan, not on ours. The connector is in beta.",
            "Access was the hard part, so it was designed first. When someone connects, Epidom asks what Claude may do: reading is the default and comes with the Operations plan; changes — menu items, stock adjustments and waste, supplier orders, rosters, expenses and customers — need the Enterprise plan and an explicit tick. Staff who connect see only what their own access at the store allows. Every menu change can be previewed before it is made, up to 50 items change at once or not at all, and each change is kept with what it looked like before, so it can be undone for 30 days — and the undo is refused if anything touched the same items since. Payments, refunds, the till and clocking in stay in the Epidom app, and every change made from Claude appears in the store's activity log.",
          ],
        },
        {
          h2: "Where else AI sits",
          body: [
            "AI shows up in Epidom where a merchant would otherwise spend an evening typing. Smart import reads a messy menu or stock spreadsheet, proposes how each column maps onto Epidom's data model, and remembers the merchant's corrections for next time; it also recognises build-your-own menus — a base, a protein, a sauce — and turns them into numbered choice steps.",
            "None of these features writes anything on its own. An import is a proposal the merchant confirms, a parsed delivery-app order is tagged with where it came from, and Claude asks before each change. That is the rule across the product: the AI fills the form, a person presses the button.",
          ],
        },
        {
          h2: "Compliance, and the unglamorous work that keeps it running",
          body: [
            "A till sold in France has to meet the anti-fraud VAT law (article 286 of the French tax code). Epidom records every paid sale, refund and cancellation in a fiscal journal where each record is signed and chained to the one before; a correction is always a new record, never an edit. Days, months and years are closed into signed archives, the whole journal can be re-verified on demand, and it is kept for six years even if the account is closed. The publisher's attestation that proves it is announced but not yet available, so this page does not call the till certified.",
            "The rest is operations work that never makes a feature list: a nightly database backup with a freshness alarm, an uptime monitor added after a database quota outage on 21 November 2026 that now checks the sign-in path every 15 minutes, a separate development database for previews, and an audit log of sensitive owner and admin actions. Epidom runs on Next.js 16 and React 19 with PostgreSQL and Prisma, Better Auth, Stripe for subscriptions, Inngest for background jobs and Resend for e-mail, hosted on Vercel. It has more than 600 test files, and version 3.52.0 shipped on 22 November 2026.",
          ],
        },
        {
          h2: "Four languages, 156 currencies, one codebase",
          body: [
            "Epidom's market is France first and Indonesia second, and since 22 November 2026 it also speaks Thai. Every screen, e-mail and error message exists in French, Indonesian, Thai and English, and a test fails the build when a text exists in one language but not in the others, or when a placeholder is lost in translation. Prices are stored in a base currency and shown in any of 156 ISO currencies; outlets that sell in different currencies are reported side by side and never added together.",
            "Some of the hardest localisation bugs were physical rather than linguistic. Thermal receipt printers cannot print Thai letters as text, so Thai store and item names came out as question marks; each printer now has an opt-in switch that prints non-Latin text as an image, off by default until the merchant has run a test print. The till itself works offline — sales queue on the device and sync when the network returns — because a shop that loses its connection still has customers at the counter.",
          ],
        },
        {
          h2: "What was deliberately not built",
          body: [
            "Some things were left out on purpose. Online card payment on the storefront is built but switched off: customers order from their phone and pay at the counter, which keeps money handling in one place while the order flow proves itself. Direct integrations with the delivery apps are not built — their orders arrive through e-mail parsing instead — and custom domains and white-label storefronts are still on the list.",
            "The Claude connector cannot take payments, issue refunds, run the till or clock anyone in, and it cannot draw charts yet. Those limits are written into the product itself, on the connector's settings page, rather than left for the merchant to discover. The pattern is the same everywhere in Epidom: ship the narrow, checkable version first, and widen it once real stores have used it.",
          ],
        },
        {
          h2: "The transferable lesson",
          body: [
            "Running our own product changes how we build for clients. Every engagement PRIONATION scopes benefits from problems already paid for on Epidom: sales that must survive a dropped connection, stock that has to match the till, a tax-law journal, four languages kept in step, and AI that touches real business data without being trusted blindly.",
            "The specific lesson from the Claude connector is that the interesting work is not the model. It is the permission model, the preview, the undo and the audit trail around it. An AI that can change a menu is only useful if the owner can see what it will do, say no, and take it back. Our guide to software for a café or restaurant turns this into a checklist any owner can use.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Epidom a PRIONATION client?",
          a: "No. Epidom is PRIONATION's own product: our team builds it and runs it in production at epidom.fr. It appears here as a showcase of the work, not as a client result.",
        },
        {
          q: "What does Epidom do?",
          a: "It is an all-in-one system for cafés, restaurants and bakeries: a free ordering page with a QR code, a web POS with kitchen and customer displays that keeps working offline, recipe-level stock, staff scheduling with clock-in, and finance reports across outlets.",
        },
        {
          q: "What is the Epidom Claude connector?",
          a: "An MCP server that lets an owner add Epidom to their own Claude and ask about sales, stock, staff and finance in plain words. Reading comes with the Operations plan; changes need the Enterprise plan, are previewed first, and menu changes can be undone for 30 days. It is in beta.",
        },
        {
          q: "Which languages and markets does Epidom support?",
          a: "France first, then Indonesia, and Thailand since November 2026. The product is in French, Indonesian, Thai and English, and prices can be shown in 156 currencies.",
        },
        {
          q: "Does the Epidom till meet the French anti-fraud VAT rules?",
          a: "It keeps the fiscal journal that article 286 of the French tax code calls for: signed, chained records, signed closures for each day, month and year, and six-year retention. The publisher's attestation is announced but not yet available, so certification is not claimed here.",
        },
        {
          q: "Where are the usage numbers?",
          a: "12 cafés, bakeries and restaurants in France and Indonesia use Epidom every day. Other usage figures will be added once they can be verified.",
        },
        {
          q: "How would a similar build start for my business?",
          a: "With a two-week Blueprint Sprint for €300: a blueprint, a roadmap and a working demo before anything bigger is built. A group of four or more outlets, or a business that needs its own system, can also start from Epidom's Enterprise plan, which is scoped with the PRIONATION team.",
        },
      ],
    },
    expeditop: {
      navLabel: "Expeditop",
      seoTitle: "Leaving Airtable and n8n: a transport marketplace's own platform · PRIONATION",
      metaDescription:
        "How a French transport marketplace moved off Airtable and n8n to its own platform, with Stripe payments and an AI request form. About 70 updates, Sep to Nov 2026.",
      badge: "Showcase · 🇫🇷 France · Logistics",
      tldr: "One French logistics group runs two brands. Expedion ships lots won at auction to the buyer's door. Expeditop — called Expeditoo until November 2026 — is a transport marketplace where anyone can post an item, furniture or a home move and vetted carriers send offers, and where the group's paid auction jobs go when its own drivers cannot take them. PRIONATION built both on one database: an LLM vision model reads the auction invoice, a shared pricing service quotes it, a paid job with no driver after 48 hours is posted to the marketplace automatically, and a second model turns a one-sentence request into a filled-in form.",
      h1: "From Airtable and n8n to its own platform, with about 70 updates in 2 months",
      intro: [
        "Expedion and Expeditop belong to the same French group. Expedion is the auction side: someone who has just won a lot at an auction house sends the auction invoice (the bordereau d'adjudication), gets a fixed delivery price, pays online and follows the delivery. Expeditop is the open side: a web marketplace at expeditop.fr where anyone describes what needs moving, in France or abroad, and vetted carriers send their price. It was called Expeditoo until 20 November 2026, when it was renamed and moved to its own domain.",
        "PRIONATION built both products — the Expedion app in Flutter and the Expeditop platform in Next.js — and the integration between them. This page covers how the two share one system, where AI actually sits in it, and what was deliberately left out. Business results will be published once the client has measured them.",
      ],
      quote: {
        text: "We moved off Airtable and n8n to our own platform. Darwin's team shipped about 70 updates in 2 months.",
        name: "Nicolas Rémy",
        role: "Expeditop",
      },
      sections: [
        {
          h2: "The problem",
          body: [
            "A French transport marketplace running on Airtable and n8n. It worked, but it was slow to change and hard to grow.",
          ],
        },
        {
          h2: "What we built",
          body: [
            "Its own platform, with Stripe payments and an AI request form.",
          ],
        },
        {
          h2: "The result",
          body: [
            "About 70 updates shipped between 23 September and 26 November 2026.",
          ],
        },
        {
          h2: "Two businesses, one shipment",
          body: [
            "An auction buyer wants one fixed price, a pickup before storage fees start running at the auction house, optional insurance on the lot, and a single place to follow the delivery. Someone moving a sofa across the country wants to describe it once and compare prices. A carrier wants a clear brief, a fair price for the run and a guaranteed payment. Expedion serves the first; Expeditop serves the other two.",
            "The group's own drivers handle what they can. The hard part is the overflow: when the fleet is full or the run is specialised, the job has to reach an outside carrier quickly — without anyone re-typing the order, re-quoting it, or losing track of where the lot is.",
          ],
        },
        {
          h2: "Reading the auction invoice with a vision model",
          body: [
            "The slowest step to do by hand is the first one: working out what was bought, where it sits and what it is from a PDF or a phone photo of the auction invoice. Expedion sends that document to an LLM vision model — OpenAI's GPT-4.1 at temperature 0, constrained to a strict JSON schema — with Gemini as a fallback provider. The buyer then reviews the extracted details on a confirmation screen before any quote is made.",
            "The model also reports its own confidence. Below a fixed threshold, the upload is treated as not being an auction invoice at all and the buyer is asked for the right document. If the extraction service is unavailable, the request still goes through with a notice and the slip is checked by a person — an outage slows the funnel down instead of closing it.",
          ],
        },
        {
          h2: "Describing a request in one sentence",
          body: [
            "Requests posted directly on Expeditop start with a second, smaller model. At the top of the request form, a signed-in customer types or dictates what needs moving — « un canapé 3 places de Lyon à Bordeaux » — and an OpenAI model (gpt-4o-mini, with dictation transcribed by gpt-4o-mini-transcribe) shows what it understood: the item, an estimated size and weight, the towns and the dates. If something is missing, it asks for it, and the answer is added to what was already said.",
            "The assistant never posts anything. It fills the form; the customer checks each step — dates, addresses, budget — and presses Publish, and the size and weight are estimates they can correct. The privacy notice says the text or dictation is read by an AI service. It is the same shape as the invoice reader: the model does the transcription, a person keeps the decision.",
          ],
        },
        {
          h2: "One database, one price, one tracking feed",
          body: [
            "Both products run on the same PostgreSQL database. An Expedion quote and the Expeditop listing it may become are linked records, not two copies kept in sync — the founding architecture decision, because escalating a job across two databases would have been a distributed transaction waiting to go wrong. Expedion previously ran on Airtable; its 4,656 existing quotes were migrated into the shared database in September 2026.",
            "Prices come from one place too: Expedion's automatic quote reuses Expeditop's pricing service, so the two products can never quote the same run differently. And when an outside carrier takes a job, their status updates are written back to Expedion, so the buyer follows one delivery feed whether the driver comes from the group's pool or from the marketplace.",
          ],
        },
        {
          h2: "Escalation without a dispatcher",
          body: [
            "When a buyer pays, the quote is stamped with a deadline 48 hours out. Every ten minutes a scheduled job looks for paid quotes that still have no carrier after that deadline and posts each one to Expeditop as a listing that carries its Expedion reference. Operators can also escalate a job by hand from the admin console, next to assigning a driver, re-pricing a quote or managing storage.",
            "On Expeditop, carriers send offers with a price, time slots and a vehicle. An operator awards the escalated Expedion jobs; on a request posted directly, the customer chooses — the cheapest offer does not win automatically — and can propose another price. Drivers come in two kinds: in-house drivers, who are assigned runs and never see a price, and outside carriers, who send offers and are paid. A person approves every driver before they start, and carriers send their company number, insurance certificate, transport licence, ID and bank details; since November 2026 companies registered outside France can apply too.",
          ],
        },
        {
          h2: "Money moves only when a person says so",
          body: [
            "On Expedion, payment goes through Stripe Checkout, and the server confirms each session with Stripe before reporting the payment to Expeditop. On a request posted directly, nothing is charged until the customer accepts an offer; the payment is taken at that moment, and a job cancelled before pickup is refunded. On the carrier side, Expeditop keeps a 10% commission and credits the rest to the carrier's balance. A carrier can request a withdrawal from €20; an operator makes the bank transfer and records its reference.",
            "That last rule is deliberate. Automatic payouts are built but switched off: turning them on means choosing a payment rail and a legal framework for paying drivers, a question that sits with the client's lawyer. Until then, a manual step with a recorded reference is slower, but every payout has a person and a bank reference behind it.",
          ],
        },
        {
          h2: "Engineering that holds up in production",
          body: [
            "Expeditop runs on Next.js with Drizzle and PostgreSQL on Neon, Better Auth, Stripe, Cloudflare R2 for documents and Resend for email, hosted on Vercel; the operator dashboard refreshes from Ably signals rather than polling. Expedion is a Flutter app that signs in through the same auth service with a bearer token — a native app has no browser cookie jar — and keeps a narrow Firebase fallback so accounts created before the migration still work.",
            "The platform is covered by Vitest and Playwright, with 3,541 unit tests passing in the latest full recorded run, and Expeditop is in production at version 2.98.0. Since November 2026 every change runs on a separate test site first, and reaches production through a gated launch that applies its own database migrations. Small constraints shaped real decisions: uploads are capped at 3 MB to stay under the hosting body limit, HEIC photos are refused because the vision API rejects them, and the escalation sweep runs on GitHub Actions because the hosting plan limits scheduled jobs.",
          ],
        },
        {
          h2: "What was deliberately not built",
          body: [
            "Expeditop began in 2025 as a broader marketplace that also auctioned goods. The 2026 rebuild dropped that: there are no goods auctions, only the reverse auction on transport, where carriers compete on price. Carrier tracking APIs, auction-house integrations and a native iOS app for carriers were left for later, and while a pickup or a delivery can now be anywhere in the world, customs paperwork is not handled.",
            "Several questions stay open on purpose: the commission split on escalated jobs, the vendors for insurance and identity checks, and automatic route matching. Carriers can declare the trips they already make, search the board along a route and plan a multi-stop run with its distance and driving time, but the platform does not match jobs to routes by itself — bidding is the product, routes make it more efficient later. And the rebuilt Expedion app, which no longer depends on Airtable or n8n for any flow, has not yet been deployed in place of the client's current app.",
          ],
        },
        {
          h2: "The transferable lesson",
          body: [
            "Two products that serve two sides of the same transaction should share a spine, not an integration. Here the spine is one quote record, one pricing service and one tracking feed; the buyer's app, the marketplace and the operator console are views on top of it.",
            "The AI sits where a person was doing slow, error-prone transcription — an auction invoice, or a customer's description of a sofa. It reports what it understood, a person confirms it, and the funnel keeps working when it fails. That is usually the right shape for a first AI feature in an operations business: narrow, checkable, and never alone on the critical path. We wrote the general version up as a guide: what software for a delivery or transport business should handle, and what to leave to specialist tools.",
          ],
        },
      ],
      faq: [
        {
          q: "What did PRIONATION build for Expedion and Expeditop?",
          a: "Both products and the link between them: the Expedion buyer app (Flutter), which reads the auction invoice, quotes a fixed price and tracks the delivery; the Expeditop marketplace (Next.js), where customers post transport requests and vetted carriers send offers, escalated Expedion jobs included; and the operator console that runs both.",
        },
        {
          q: "How does the auction-invoice reading work?",
          a: "An LLM vision model (GPT-4.1, with Gemini as a fallback) extracts the lot and pickup details into a strict JSON schema with a confidence score. The buyer confirms the details; low-confidence uploads are rejected as not being an auction invoice, and if the service is down a person checks the slip.",
        },
        {
          q: "What does the request assistant do?",
          a: "A customer describes the job in one sentence, typed or dictated, and an OpenAI model fills in the request form: the item, an estimated size and weight, the towns and the dates. It asks for what is missing and never posts on its own; the customer checks every step and publishes.",
        },
        {
          q: "When does a job go to an outside carrier?",
          a: "When a paid Expedion quote still has no driver 48 hours after payment, or when an operator escalates it. A scheduled sweep posts it to Expeditop automatically, and the carrier's status updates are written back to the buyer's tracking.",
        },
        {
          q: "Is Expeditop the same platform as Expeditoo?",
          a: "Yes. The platform was called Expeditoo until 20 November 2026, when it was renamed Expeditop and moved to www.expeditop.fr. Accounts, jobs and offers carried over unchanged.",
        },
        {
          q: "Are Expedion and Expeditop separate companies?",
          a: "No. Both brands belong to the same French logistics group: Expedion is the front door for auction buyers, and Expeditop is the group's open transport marketplace and carrier network.",
        },
        {
          q: "Where are the business metrics?",
          a: "Not published yet. What is documented is engineering-side: 4,656 existing quotes migrated into the shared database, 3,541 unit tests passing in the latest full recorded run, and Expeditop live in production at version 2.98.0. Operational results will be added once the client has measured them.",
        },
      ],
    },
    "the-lead-agent": {
      navLabel: "The Lead Agent",
      seoTitle: "Real estate lead automation: The Lead Agent case study · PRIONATION",
      metaDescription:
        "A platform that automates lead generation and appointment setting for Australian estate agents, and how to tell if your pipeline has the same bottleneck.",
      badge: "Showcase · 🇦🇺 Australia · Real estate",
      tldr: "The Lead Agent, an Australian real estate operation, ran lead generation and appointment setting through manual pipeline work that capped how many agents it could support. PRIONATION built a production platform that automates the pipeline. This page profiles the engagement and the lesson for sales-driven operators.",
      h1: "The Lead Agent: automating the real estate lead pipeline",
      intro: [
        "The Lead Agent is an Australian real estate operation whose growth was limited by the manual work of generating, qualifying, and booking leads. In sales-driven businesses this pipeline work is both essential and the first thing that fails to scale.",
        "This page profiles the engagement: the bottleneck, the build, and the transferable lesson for any operator whose growth is gated by manual pipeline management. Quantified results publish as finalised.",
      ],
      sections: [
        {
          h2: "The bottleneck",
          body: [
            "Lead generation and appointment setting done by hand has a hard ceiling: every additional agent multiplies the manual coordination, and quality slips exactly when volume rises. The constraint is not effort — it is that the pipeline does not scale without a system to run it.",
            "For The Lead Agent the bottleneck was this manual pipeline, which capped how many ambitious agents the operation could support at once.",
          ],
        },
        {
          h2: "How PRIONATION approached the build",
          body: [
            "The build targeted the pipeline as the operation, not lead generation as a feature: a client-facing web platform that automates pipeline management end to end, so coordination that was manual becomes systematic. The target was defined before the build — what a correctly managed pipeline looks like — and the system built to deliver it.",
            "It was delivered as a production platform the client owns and operates across the Australian market.",
          ],
        },
        {
          h2: "What it changed",
          body: [
            "Manual pipeline coordination was replaced by a platform that automates it, raising the number of agents the operation can support without a proportional rise in manual work. The public project summary describes a full lead generation and appointment-setting platform that automates pipeline management.",
            "Conversion and throughput metrics are being prepared for publication and will appear here and on the transparency page.",
          ],
        },
        {
          h2: "The transferable lesson",
          body: [
            "The lesson for sales-driven operators: the bottleneck is usually the pipeline, not the leads. Generating more leads into a manual pipeline just moves the bottleneck downstream. Automating the coordination — qualification and booking — is what actually raises capacity.",
            "And there is an honest limit: a system raises the ceiling on pipeline volume and consistency, but it does not replace the judgement of a good agent. The win is removing the manual coordination, not the human relationship.",
          ],
        },
        {
          h2: "Why this bottleneck recurs in real estate",
          body: [
            "Estate agency is a relationship business that runs on a pipeline most operators never see as a system. A lead arrives — a portal enquiry, a referral, a missed call — and from that moment it must be qualified, matched to an agent, contacted while it is still warm, and converted into a booked appraisal or viewing. Each step is small; the failure is that the steps live in separate heads, inboxes, and calendars, reconciled by hand. The work feels like 'just following up,' which is exactly why it is rarely budgeted as infrastructure until it caps growth.",
            "The constraint compounds with ambition rather than easing. Adding agents does not divide the coordination load — it multiplies it, because every new agent introduces another calendar to reconcile, another set of leads to route, and another inconsistent definition of a 'good' lead. The honest framing is that the pipeline degrades fastest precisely when the operation is winning: a marketing push or a strong market raises lead volume, and the manual layer that worked at low volume becomes the thing that drops conversations on the floor.",
            "This is why the pattern is structural, not a sign of a poorly run business. The Lead Agent's manual pipeline was a rational way to start — until scale turned coordination from a task into a tax. Most sales-driven operations hit the same wall at the same point: the moment growth depends on people remembering to do the same thing consistently, every time, under load.",
          ],
        },
        {
          h2: "The engineering reasoning behind the build",
          body: [
            "The first move was not to write automation but to map the domain — to make the implicit pipeline explicit. What counts as a lead, when it becomes qualified, who it belongs to, what 'booked' means, and what the operation does when two of those facts disagree. In a manual pipeline these definitions live as habits, and habits vary by person and by day. Naming them is unglamorous work, and it is the work that determines whether anything built on top is trustworthy. You cannot automate a process the operation has not agreed on.",
            "From that map follows one source of truth. The recurring defect in sales pipelines is that the same lead exists in several places at once — a spreadsheet, an inbox, an agent's memory — and no copy is authoritative. Centralising the pipeline into a single client-facing platform means every downstream action reads from and writes to the same record, so qualification and booking stop drifting apart. This is the same architectural instinct PRIONATION applies across engagements: centralise the truth first, because every later decision inherits its reliability from that one source.",
            "The platform was then built into infrastructure The Lead Agent owns and operates across the Australian market, rather than rented back as a service. For a sales operation the pipeline is the operation — the record of who is in play and what was promised. Owning it means the operational history, the routing logic, and the data stay with the business. The system is leverage the client keeps, not a dependency that turns the pipeline itself into something held by a vendor.",
          ],
        },
        {
          h2: "What was deliberately not built",
          body: [
            "A platform like this invites scope creep toward a full agency operating system — commission tracking, marketing automation, portal integrations, predictive valuation, a mobile app for every contingency. The discipline was to build the pipeline that was the actual constraint and stop. The bottleneck was coordination between a lead and a booked conversation; everything outside that arc was left out on purpose, because a fixed clock turns 'what could we build?' into 'what is the single highest-value thing that removes the constraint?' Breadth would have diluted the build and delayed the only outcome that mattered.",
            "It also did not try to replace the agent's judgement with a model. The system standardises and routes; it does not decide which vendor to take on or how to handle a delicate negotiation. The line was drawn deliberately at coordination, not relationship. Automating the repetitive handoffs raises the ceiling on volume and consistency; pretending software can conduct the human side of an estate sale would have produced an impressive demo and a worse business. Naming what a build will not do is as much a part of honest scope as naming what it will.",
          ],
        },
        {
          h2: "How to tell if the same pattern applies to you",
          body: [
            "The diagnostic question is not 'do we need more leads?' but 'where does a lead stall?' If conversations are lost between arrival and booking — leads contacted late, follow-ups forgotten, the same prospect worked by two people or none — the constraint is the pipeline, and more supply will only deepen the backlog. A reliable tell is that your best month for lead volume is also your worst month for response time: that inversion means the manual layer, not the market, is the limit.",
            "A second tell is definitional disagreement. Ask three people in the operation what makes a lead qualified, who owns it, and when it counts as booked, and if the answers differ, there is no single source of truth to automate against — there is a process that has not yet been agreed. That is a precondition, not a disqualification: making those definitions explicit is the first deliverable of a Diagnostic, and it is cheap to resolve on paper and expensive to discover in production.",
            "The honest counter-signal is just as useful. If the real constraint is genuinely a shortage of leads, a market that has stopped buying, or agents who would not trust a routing decision they did not make, then automating coordination raises a ceiling you are not yet hitting. Software is leverage on a sound sales operation; it does not manufacture demand, and the Diagnostic exists partly to say so before anyone commits to a build.",
          ],
        },
      ],
      faq: [
        {
          q: "What did PRIONATION build for The Lead Agent?",
          a: "A full lead generation and appointment-setting platform — a client-facing web system that automates pipeline management for estate agents operating across Australia.",
        },
        {
          q: "What was the operational bottleneck?",
          a: "Manual lead generation and appointment setting that did not scale: every additional agent multiplied the manual coordination, capping how many the operation could support.",
        },
        {
          q: "Where are the detailed conversion metrics?",
          a: "Conversion and throughput results are being prepared and will be published here and on the transparency page. This profile describes the engagement and the transferable lesson.",
        },
        {
          q: "What is the transferable lesson for sales teams?",
          a: "The bottleneck is usually the pipeline, not the leads. Automating qualification and booking raises capacity; generating more leads into a manual pipeline just moves the bottleneck downstream.",
        },
        {
          q: "What can't automation fix here?",
          a: "It raises the ceiling on pipeline volume and consistency but does not replace a good agent's judgement. The win is removing manual coordination, not the human relationship.",
        },
        {
          q: "Why start by mapping the pipeline instead of building automation?",
          a: "Because you cannot automate a process the operation has not agreed on. In a manual pipeline, what counts as 'qualified' or 'booked' lives as habits that vary by person and day. Mapping those definitions first turns implicit habits into an explicit, agreed process — the foundation everything built on top depends on for reliability.",
        },
        {
          q: "Why does a single source of truth matter for a sales pipeline?",
          a: "The recurring defect is that the same lead exists in several places — a spreadsheet, an inbox, an agent's memory — with no authoritative copy. Centralising the pipeline so every action reads and writes one record stops qualification and booking from drifting apart. Every downstream decision inherits its reliability from that one source, which is why it comes first.",
        },
        {
          q: "What was intentionally left out of the build?",
          a: "Everything outside the coordination arc between a lead and a booked conversation — commission tracking, marketing automation, predictive valuation, broad agency-OS features. A fixed clock forces building the single highest-value thing that removes the constraint and stopping. The system also does not replace agent judgement; the line was drawn deliberately at coordination, not the human relationship.",
        },
        {
          q: "Why does owning the platform matter for a sales operation specifically?",
          a: "For a sales business the pipeline is the operation — the record of who is in play and what was promised. Owning the platform means the operational history, routing logic, and data stay with the business rather than being rented back. The system becomes leverage the client keeps, not a dependency that turns the pipeline itself into something a vendor holds.",
        },
      ],
    },
    "serrurier-paris-express": {
      navLabel: "Serrurier Paris Express",
      seoTitle: "Locksmith website in Paris: public prices, no fake reviews · PRIONATION",
      metaDescription:
        "A bilingual, price-first site for an independent Paris locksmith: a public price grid, 68 pages per language for real searches and a hardened quote form.",
      badge: "Showcase · 🇫🇷 Paris · Local services",
      tldr: "In emergency locksmithing, customers fear the bill more than the broken lock. PRIONATION built Serrurier Paris Express around that fear: the price grid is public, every price is confirmed in writing before work starts, and no review is invented. The site has 68 pages per language in French and English, a quote form that emails the artisan directly, a postcode and location check, and structured data that search engines and AI assistants can read.",
      h1: "Serrurier Paris Express: a locksmith site that leads with the price",
      intro: [
        "Serrurier Paris Express is an independent locksmith working across Paris and Île-de-France — a direct artisan, not a lead broker reselling calls. The brief was a site that turns urgent searches such as “porte claquée”, “clé cassée dans la serrure” or “serrurier Paris 11” into phone calls and written quote requests.",
        "This page covers the positioning, the page structure, how leads are captured and protected, and what was kept off the site on purpose. Lead and traffic figures will be published once measurement is in place.",
      ],
      sections: [
        {
          h2: "The bottleneck: trust, not traffic",
          body: [
            "Someone searching for a locksmith in an emergency decides fast, under stress, in a trade known for surprise bills. The usual answers — badges, star widgets, “cheapest in Paris” — are exactly what make people suspicious. The site had to earn trust with something the customer can check.",
            "So the headline is the thesis: “Serrurier à Paris : le prix d'abord, l'outil ensuite” — the price first, the tools second. Service pages show their price, the full grid is public on the pricing page, and the copy repeats one promise the artisan can keep: the price is agreed by phone and confirmed in writing before any work starts.",
          ],
        },
        {
          h2: "A public price grid that holds up",
          body: [
            "The price grid lives in one file and feeds every page that shows a price, so a change is made once. Prices are stored including VAT, the pre-tax figure is derived from them, and they are rounded up to the nearest ten, never down.",
            "The figures started from a market reference grid the client supplied, and they were challenged where they did not hold: an €80 door-reinforcement price that contradicted market evidence was reopened and corrected to €1,070 including VAT before launch. A price grid is only a trust signal if it survives a customer's comparison.",
          ],
        },
        {
          h2: "68 pages per language, each for a real search",
          body: [
            "The site is in French and English, with 68 pages in each: seven services (five for households, two for businesses — securing commercial premises and maintenance contracts), five emergency pages written around what people actually type, five guides, and 41 location pages, plus pricing, quote, contact, about and legal pages.",
            "The location pages follow a hub structure — the 20 Paris arrondissements, the seven Île-de-France départements and eight nearby towns — with real local references on each page rather than one template with the name swapped. Six pages for other French cities are explicitly labelled as covered through a network, so the site never implies the Paris artisan travels there. Pages are prerendered to static HTML; the only server code is the form endpoint.",
          ],
        },
        {
          h2: "Lead capture that reaches the artisan",
          body: [
            "The quote form posts to a single server route that emails the request through Resend to the artisan, with a monitored copy. The customer's confirmation email is sent only once the team's copy has gone out, so nobody is told “we received your request” when nobody did. After submitting, the customer is offered WhatsApp as a faster channel — offered, not forced.",
            "At the client's request the form has no CAPTCHA; it is protected instead by a hidden honeypot field, a same-origin check, a limit of 15 requests per minute per IP address and a cap of three emails per hour per recipient. A postcode check tells visitors straight away whether they are in Paris, in Île-de-France or outside the zone, and a “use my position” button finds the address through IGN's Géoplateforme, the French national mapping service; the position is used once and not stored.",
          ],
        },
        {
          h2: "Readable by search engines and AI assistants",
          body: [
            "Every page carries structured data: a Locksmith business entity, each service with its price as an Offer, FAQ answers and breadcrumbs, plus a sitemap with French and English alternates. The robots file explicitly allows AI crawlers such as GPTBot, ClaudeBot and PerplexityBot, so an assistant asked what a locksmith costs in Paris can read the real grid.",
            "What the structured data leaves out matters as much: there is no AggregateRating and no review markup, because there are no verified reviews yet — and the reviews section on the page says exactly that instead of filling the space.",
          ],
        },
        {
          h2: "Analytics that wait for consent",
          body: [
            "Eight conversion events are wired — call clicks, WhatsApp clicks, form submissions, location lookups and others — and they fire only after the visitor accepts cookies, in line with CNIL rules. The tag manager is not connected yet, so nothing is collected today; when it is, the events are already in place.",
          ],
        },
        {
          h2: "What was kept off the site",
          body: [
            "No invented reviews, no rating stars without ratings, no “cheapest in Paris”. Legal details the business has not supplied yet are shown as pending rather than filled with plausible-looking numbers.",
            "When the client asked to soften the anti-scam tone of the marketing copy, the guides kept their practical advice on avoiding locksmith scams. That content is there to help the reader, not to sell.",
          ],
        },
        {
          h2: "The transferable lesson",
          body: [
            "For a local service business, the most persuasive thing a website can show is what competitors hide. Here it is the price. Publishing it forces the rest of the system to be honest: the grid has to be defensible, the written quote has to match it, and the form has to reach a real person.",
            "That is also why the build started from content and structure — services, emergencies, locations, prices — before visuals. Pages that answer one specific question are the pages search engines and AI assistants send people to.",
          ],
        },
      ],
      faq: [
        {
          q: "What did PRIONATION build for Serrurier Paris Express?",
          a: "The whole website in French and English: 68 pages per language covering services, emergencies, locations and guides, the public price grid, the quote form with email delivery and spam protection, the postcode and location check, structured data and consent-based analytics.",
        },
        {
          q: "Why publish prices on a locksmith site?",
          a: "Because surprise bills are the main fear in this market. A public grid, confirmed in writing before any work, is a trust signal a customer can check — unlike badges or star ratings.",
        },
        {
          q: "How are quote requests delivered?",
          a: "A server route emails each request to the artisan through Resend and only then confirms receipt to the customer. WhatsApp is offered afterwards as a faster channel.",
        },
        {
          q: "Does the site show customer reviews?",
          a: "Not yet, and it says so. No reviews or ratings are shown or marked up until verified ones exist.",
        },
        {
          q: "Where are the results?",
          a: "Search Console and the tag manager are not connected yet. Lead and traffic figures will be published here once they are measured.",
        },
      ],
    },
    "glvitr-clean": {
      navLabel: "GLVitr'Clean",
      seoTitle: "Cleaning company website: 224 local pages, real jobs shown · PRIONATION",
      metaDescription:
        "GLVitr'Clean's bilingual site in Essonne: 224 pages for local searches, real before-and-after jobs, a quote form and tax-credit claims checked for compliance.",
      badge: "Showcase · 🇫🇷 Essonne · Home services",
      tldr: "GLVitr'Clean cleans windows, terraces, shutters, façades, solar panels and homes in Essonne and Seine-et-Marne. PRIONATION built its site as a static export in French and English — 224 pages, most of them answering “[service] in [town]” — with a quote form on an edge function, real before-and-after photos of client jobs, and a compliance check that only lets the 50% tax-credit claim appear where it is actually allowed. Lighthouse mobile scores 97–99 for performance and 100 for accessibility, best practices and SEO.",
      h1: "GLVitr'Clean: a local cleaning business, findable town by town",
      intro: [
        "GLVitr'Clean is a multi-service cleaning company based in Linas, in Essonne, working for households and businesses in Essonne and Seine-et-Marne: windows, terraces, shutters and doors, façades, solar panels, bins and home cleaning. The site is live at glvitr-clean.com.",
        "This page covers how the site is structured for local search, how quote requests reach the team, how the tax-credit claim is kept legally safe, and what is still waiting on the client. Lead and traffic figures will be published once they are measured.",
      ],
      sections: [
        {
          h2: "The bottleneck: being found in the next town",
          body: [
            "A local cleaning business is chosen by people searching for a service where they live — “nettoyage de vitres Arpajon”, “nettoyage terrasse Brétigny”. A single homepage cannot answer that for every town and every service, and generic pages with the town name swapped are exactly what search engines learn to ignore.",
            "So the site was built as a grid of real answers: every service, every commune served, and every combination of the two, each with its own local paragraph.",
          ],
        },
        {
          h2: "224 pages, none of them invented",
          body: [
            "The site is a Next.js static export in French and English: 112 pages in each language. That is a homepage, service and zone hubs, seven service pages, twelve commune pages in Essonne, 84 service-by-commune pages, and pages for the tax credit, professional clients, completed jobs, the quote form and the legal notices.",
            "The client also serves Seine-et-Marne, but has not yet named the towns there, so no Seine-et-Marne commune pages exist. Inventing them would have meant thin pages and claims nobody had confirmed. They will be added when the client names them.",
          ],
        },
        {
          h2: "A quote form on an edge function",
          body: [
            "A static export has no server, and the email provider's API key must never reach the browser. The quote form therefore posts to a separate Vercel Edge Function that sends the request through Resend to the team's three addresses, then sends the customer a confirmation — only if the team's copy went out.",
            "The function checks the request origin, rate-limits per IP address and per recipient, rejects bodies over 16 KB and carries a honeypot field. After submitting, the customer can open WhatsApp with a pre-filled message naming the chosen service, so they can send a photo of the job straight away.",
          ],
        },
        {
          h2: "The tax credit, behind a compliance check",
          body: [
            "Household services in France can qualify for a 50% tax credit, which is a strong selling point — and a legal risk when it is claimed for services that do not qualify, since that can amount to a misleading commercial practice. On this site, eligibility is a data field on each service, and the 50% figure renders only on the four eligible services; façades, solar panels, bins and business services never show it.",
            "A compliance-check script fails the build if the claim leaks onto the wrong page, and the official credential stays in pending mode until the client's registration number exists. The marketing claim is only as strong as the paperwork behind it.",
          ],
        },
        {
          h2: "Real jobs, labelled stock",
          body: [
            "The before-and-after section uses three real client jobs — a tiled terrace, a veranda glass roof and a paved terrace on video — with a draggable comparison slider. Where real photos do not exist yet, in the hero, the about section and the contact block, the stock images are labelled on screen as illustrations, and they will be replaced as the client's photo archive arrives.",
            "The “write to us” panel is deliberately not a chat widget. It is a static panel offering a phone call, WhatsApp or the form, because a hosted chat would add cookies, does not fit a static export, and would promise live answers that nobody is there to give.",
          ],
        },
        {
          h2: "Fast, valid and readable",
          body: [
            "Lighthouse on mobile scores 97 to 99 for performance and 100 for accessibility, best practices and SEO on every page type measured. Every page has structured data — a home-services business, services with their area served, FAQ answers and breadcrumbs — plus French, English and default language alternates, an llms.txt file and IndexNow pings.",
            "The domain move showed why checks matter. A stale environment variable had kept every canonical URL on the old domain; after the fix — the site URL is now hard-coded and verified by a host-check script — a live audit on 5 October 2026 counted 224 of 224 pages valid on the new domain, up from zero.",
          ],
        },
        {
          h2: "What is still waiting on the client",
          body: [
            "Review markup stays dormant until verified reviews exist, the professional-insurance details are marked “to be completed”, and no prices are published until the client sets them. The Seine-et-Marne towns and the full photo archive are the other open items.",
            "None of these gaps is papered over. Each one shows as pending or simply does not render, so the site never claims more than the business can back.",
          ],
        },
        {
          h2: "The transferable lesson",
          body: [
            "For a local service business, the site is mostly structure: the right page for every service in every town, fast and valid, with one clear way to ask for a quote. That structure is what turns a small business into a findable one.",
            "And claims that carry legal weight — a tax credit, a certification, a review score — belong in data with a check on them, not in copy. A build that fails when a claim leaks is cheaper than a complaint.",
          ],
        },
      ],
      faq: [
        {
          q: "What did PRIONATION build for GLVitr'Clean?",
          a: "The full bilingual website at glvitr-clean.com: 224 pages for services and communes, the quote form on an edge function with email delivery, the before-and-after gallery, structured data, and the build checks that guard the tax-credit claim and the canonical domain.",
        },
        {
          q: "Why so many pages for a local business?",
          a: "Because customers search for a service in their town. Each service-by-commune page answers one such search with its own local content, instead of one generic page trying to rank everywhere.",
        },
        {
          q: "How is the tax-credit claim handled?",
          a: "Eligibility is stored per service and the 50% figure appears only on the four eligible services. A compliance script fails the build if it appears anywhere else, and the official credential stays pending until the client's registration number exists.",
        },
        {
          q: "Are the photos real?",
          a: "The before-and-after jobs are real client work. Stock images elsewhere are labelled as illustrations on the page and are being replaced as the client's photos arrive.",
        },
        {
          q: "Where are the results?",
          a: "Technical results are measured: Lighthouse mobile 97–99 for performance and 100 for accessibility, best practices and SEO, and 224 of 224 pages valid after the domain move. Lead and traffic figures will be published once they are measured.",
        },
      ],
    },
    // PRIONATION's own product (homepage Lab dock), not a client case study.
    clipbored: {
      navLabel: "Clipbored",
      seoTitle: "Clipbored: free clipboard history and to-do app, no account · PRIONATION",
      metaDescription: "Our own free app: clipboard history and a to-do list in one place. It works offline, needs no account and speaks 5 languages. Try it right on this page.",
      badge: "Showcase · Our own product · Free",
      tldr: "Clipbored is a free web app made and run by PRIONATION. It is our own product, not a client project. It keeps what you copy and what you need to do in one place: a clipboard with a searchable history, and a to-do list that understands “Call Evan tomorrow 4pm”. It works offline and without an account, installs on a phone or a computer, and comes in 5 languages and 25 themes. Cloud sync between devices is the paid option.",
      h1: "Clipbored: our own clipboard and to-do app, free to use",
      intro: [
        "Clipbored is a product we own and run ourselves, live at clip.prionation.io. Nobody commissioned it. The first version shipped in June 2025, and we rebuilt it in November and December 2026 so that it is dependable enough to use every day.",
        "This page covers what it does, how it is built, and why a studio that builds software for other businesses keeps a product of its own. The pictures below come from the real app. On a computer you can also run it right here, without leaving this page.",
      ],
      sections: [
        {
          h2: "What it does",
          body: [
            "Clipbored has two parts. The clipboard holds whatever you paste or type, with a history you can search, pin and tag. Links, colours, email addresses and images are recognised, so you can filter by type. The to-do list has priorities, deadlines and an archive.",
            "Tasks can be typed in plain words: “Call Evan tomorrow 4pm p1” becomes a task due tomorrow at 4 pm with top priority. One shortcut, Ctrl or ⌘ K, opens a palette that runs any command, finds a clip or saves a new task. On a wide screen the two parts sit side by side; on a phone they are two tabs within thumb reach.",
          ],
        },
        {
          h2: "Your data stays on your device",
          body: [
            "Clipbored is local-first. Everything is saved on the device, in the browser's own storage, so the app works without an account and without a connection. A service worker keeps the app itself available offline, and it can be installed on a phone or a computer like any other app.",
            "A clipboard sees sensitive text. History therefore has a retention setting of 24 hours, 7 days or 30 days, and an optional rule that skips passwords and keys. Pins and tags are never synced; they stay on the device.",
          ],
        },
        {
          h2: "Sync that tolerates a bad connection",
          body: [
            "Cloud sync between devices is the one paid option. When it is on, each change is queued on the device and sent when the connection allows, with retries and timeouts, so a change made offline is sent later instead of being dropped.",
            "On the server, each row can be read only by its owner, and users cannot grant themselves premium. Payment is manual for now: a request form, payment instructions from our team, a receipt upload and an approval.",
          ],
        },
        {
          h2: "Reminders, even with the app closed",
          body: [
            "Signed-in users who turn reminders on get a push notification 15 minutes before a deadline, even when the app is closed. A scheduled job looks for due reminders every minute, and each reminder is claimed once so that it is sent once.",
            "On an iPhone, push only reaches the installed app (Add to Home Screen, iOS 16.4 or later). Without signing in, reminders still appear while the app is open.",
          ],
        },
        {
          h2: "5 languages and 25 themes",
          body: [
            "The app is available in English, French, Spanish, Indonesian and Chinese. It has 25 themes: clean workspaces, retro handhelds with pixel type, raised cards that tilt under the pointer, and five with a small pixel mascot that follows your clicks.",
            "The mascots never block a click and can be hidden. The card tilt and the mascots' movement are switched off for people who ask their device to reduce motion.",
          ],
        },
        {
          h2: "How we know it works",
          body: [
            "Unit tests cover the parts that are easy to get subtly wrong: the plain-words task parser, clip types, storage, sync and push. The database migrations have their own tests on a throwaway Postgres. End-to-end tests run a production build on desktop Chrome, an Android phone profile and an iPhone profile, including automated accessibility checks, and a smoke test can be run against the live site.",
            "The app's store screenshots and the images on this page are generated from the real app by the same test tooling, with sample data. They show what the app looks like because they are the app.",
          ],
        },
        {
          h2: "Why a studio keeps its own product",
          body: [
            "Client work ends at handover. A product of our own does not: we live with every decision, from offline storage to the payment flow, and the bug reports come to us.",
            "The patterns in Clipbored are the ones many small-business tools need: an installable web app, storage that works without signal, push notifications, and sync that tolerates a bad connection. If your business needs a tool like that, a Blueprint Sprint is where we scope it.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Clipbored free?",
          a: "Yes. The clipboard, its history, the to-do list, the themes and offline use are free. The one paid option is cloud sync between devices.",
        },
        {
          q: "Do I need an account?",
          a: "No. Clipbored works without an account. Signing in is only needed for cloud sync, and for push reminders that arrive while the app is closed.",
        },
        {
          q: "Where is my data stored?",
          a: "On your device, in the browser's storage. If you turn cloud sync on, your clipboard text, history and to-dos are also stored on our server so that they reach your other devices.",
        },
        {
          q: "Is Clipbored a client project?",
          a: "No. PRIONATION designed it, built it and runs it. It is shown here as our own product, separate from client work.",
        },
        {
          q: "Can PRIONATION build an app like this for my business?",
          a: "Yes. Installable web apps that work offline, send notifications and sync between devices are the kind of tool we build. The first step is a Blueprint Sprint.",
        },
      ],
    },
  },

  intelligence: {
    "ai-bottlenecks-mid-market-logistics": {
      navLabel: "AI bottlenecks in logistics",
      seoTitle: "AI in logistics: 3 bottlenecks it fixes, and what it can't · PRIONATION",
      metaDescription:
        "Scattered visibility, manual coordination and stale data: where AI earns its place in a logistics business, what it cannot fix and where automation should stop.",
      badge: "Intelligence · Logistics",
      tldr: "In mid-market logistics, AI earns its place against a few recurring operational bottlenecks: fragmented visibility across sites and systems, manual coordination that does not scale, and decisions made on stale data. This briefing names those patterns, the architecture that addresses each, and the limits — drawn from PRIONATION's work in logistics operations and marketplaces.",
      h1: "AI bottlenecks in mid-market logistics: what actually breaks",
      intro: [
        "Logistics is where operational bottlenecks are most visible, because the cost of a manual process compounds with every shipment, site, and counterparty. Mid-market operators feel this acutely: too large for spreadsheets, too specific for generic SaaS.",
        "This briefing is a first-party view of the patterns AI consistently breaks in mid-market logistics — and the ones it does not. It draws on PRIONATION's engagements in logistics operations and marketplaces.",
      ],
      sections: [
        {
          h2: "What we see across logistics engagements",
          body: [
            "The same constraints recur regardless of the specific operation: visibility is fragmented across sites and tools, coordination that worked at small scale becomes a manual tax as volume grows, and the data that decisions depend on is often stale by the time it is used. None of these is a strategy problem; all of them are operational.",
            "The common thread is that the bottleneck is rarely the absence of information — it is that the information is scattered, manual to reconcile, and late.",
          ],
        },
        {
          h2: "The patterns AI breaks",
          body: [
            "Three patterns recur. Fragmented visibility yields to a centralised source of truth — the single highest-leverage first build, because every downstream decision improves once the data is unified. Manual coordination yields to systematic automation of the repetitive steps, removing the tax that grows with volume. And stale-data decisions yield to instrumentation that surfaces the current state continuously rather than in periodic manual pulls.",
            "In each case the architecture is unglamorous and specific: model the domain, centralise the truth, automate the repetitive coordination, and instrument what matters. The win comes from doing this against the one workflow that costs the most, not from a broad platform.",
          ],
        },
        {
          h2: "What AI cannot fix in logistics",
          body: [
            "AI does not fix a broken physical process, a counterparty who will not share data, or an operation that has not decided what 'correct' means. It removes the manual tax around a process; it does not invent the process. Where the constraint is physical or organisational, software makes it visible but cannot resolve it.",
            "This is the honest limit: AI in logistics is leverage on a sound operation, not a substitute for one. The Blueprint Sprint exists partly to tell operators when the bottleneck is not one AI should touch.",
          ],
        },
        {
          h2: "The transferable framework",
          body: [
            "For a mid-market logistics operator, the order of operations is consistent: centralise the source of truth first, automate the highest-volume manual coordination second, instrument for current-state decisions third. Each step de-risks the next, and each is bounded enough to ship in weeks.",
            "The mistake is starting with the visible symptom — a dashboard, a forecast — before the underlying data is unified. Sequence matters more than ambition.",
          ],
        },
        {
          h2: "Why the integration surface is the real cost in logistics",
          body: [
            "The published patterns describe what AI breaks; the part operators underestimate is what it costs to reach those systems in the first place. A mid-market logistics estate is rarely one stack — it is a transport management system bought a decade ago, a warehouse system from a different vendor, carrier portals that each speak their own dialect, a finance package, and a layer of spreadsheets and email that quietly holds the operation together. Centralising the source of truth means reconciling all of these, and the difficulty is almost never the model — it is the connectors, the field-by-field mapping, and the silent disagreements between systems about what a shipment, a stop, or a status even means.",
            "This is why PRIONATION treats the integration surface as scope, not detail. During the Blueprint Sprint the bottleneck is mapped against the systems it actually touches, because a connector to a legacy TMS with no clean API behaves very differently from a modern carrier with a documented webhook. The honest framing is that data plumbing — not modelling — is where a logistics build spends most of its time, and pricing that does not say so is hiding the work. Owned infrastructure matters most precisely here: the connectors and the canonical data model are the durable asset, and they belong to the client so the next integration does not start from zero.",
          ],
        },
        {
          h2: "Data quality sets the ceiling before any model does",
          body: [
            "No amount of model sophistication lifts an output above the quality of the data feeding it, and logistics data is unusually dirty: addresses that do not geocode, weights and dimensions entered by hand, carrier statuses that lag the physical reality by hours, and reference numbers that mean different things in two systems. An AI that reasons over this without acknowledging it produces answers that are confident and wrong — the most dangerous failure mode in an operation where a routing decision moves a real lorry.",
            "The discipline that contains this is evals before features. The golden dataset is built from the operator's own messy records, not idealised examples, so the eval suite scores the system against the data it will actually meet — including the malformed, the missing, and the contradictory. Where the data simply cannot support a reliable decision, the right design is to surface that uncertainty to a human rather than to guess. The transferable rule is blunt: measure the data before promising the outcome. A Blueprint Sprint that finds the underlying records cannot support the desired decision has done its job, even when the answer is 'fix the data capture first.'",
          ],
        },
        {
          h2: "Exceptions are where logistics automation should stop, by design",
          body: [
            "Logistics runs on a long tail of exceptions — the missed pickup, the damaged pallet, the customs hold, the customer who changes the delivery window an hour out. The temptation is to automate these too, because they are the most painful manual work. This is usually the wrong instinct. Exceptions are precisely the cases where context is incomplete, stakes are high, and a wrong automated action is expensive to unwind. The leverage AI offers is not deciding the exception — it is detecting it early, assembling the relevant context, and routing it to the right person with the decision pre-framed.",
            "The architecture that respects this draws a deliberate line: automate the high-volume, well-defined coordination, and build the exception path as an assisted-human workflow rather than a fully autonomous one. Telemetry earns its place here. Every exception the system surfaces, every human override, and every case it misclassified flows back as evidence, so the boundary between 'automate' and 'escalate' is moved on data rather than ambition. Over time the well-understood exceptions migrate into automation as the evidence accumulates; the genuinely novel ones stay with a human. The honest limit is that some exceptions will always need judgement, and a system that pretends otherwise fails loudly on exactly the days the operation can least afford it.",
          ],
        },
        {
          h2: "The second-order effects of unifying logistics data",
          body: [
            "Centralising the source of truth changes more than the workflow it was built for, and operators should plan for the consequences rather than be surprised by them. The first is that long-tolerated data discrepancies become undeniable: once two systems are reconciled into one canonical view, the gaps that everyone privately worked around are now visible to everyone, and someone has to own resolving them. This is healthy, but it is organisational work, not engineering work, and it lands on real people.",
            "The second effect is that roles shift. When coordination that consumed a planner's day is automated, that capacity does not vanish — it moves toward exception handling and counterparty relationships, the parts of the job software cannot do. Operators who treat this as headcount reduction tend to lose the institutional knowledge that made the automation possible to specify in the first place; those who treat it as capacity reallocation compound the gain. The third effect is dependency: a unified source of truth quickly becomes load-bearing, which raises the bar on reliability and observability. This is the strongest argument for owned infrastructure and telemetry from day one — the moment the system becomes indispensable is exactly when you need to own it outright and be able to see, at any hour, whether it is still telling the truth.",
          ],
        },
      ],
      faq: [
        {
          q: "What operational bottlenecks does AI break in logistics?",
          a: "Fragmented visibility across sites and tools, manual coordination that does not scale with volume, and decisions made on stale data. Each yields to a specific, unglamorous architecture rather than a broad platform.",
        },
        {
          q: "What is the highest-ROI first AI build in logistics?",
          a: "Usually centralising the source of truth. Fragmented data is the root constraint, and every downstream decision improves once it is unified — which is why it comes first.",
        },
        {
          q: "What can't AI fix in logistics operations?",
          a: "A broken physical process, a counterparty who won't share data, or an operation that hasn't defined what 'correct' means. AI removes the manual tax around a sound process; it does not invent the process.",
        },
        {
          q: "Is this based on real engagements?",
          a: "Yes — it is a first-party view drawn from PRIONATION's logistics operations and marketplace work. Detailed per-engagement metrics are published on the showcase and transparency pages as they are finalised.",
        },
        {
          q: "Where should a logistics operator start?",
          a: "With a two-week Blueprint Sprint that identifies which bottleneck is both highest-cost and appropriate for AI — and, just as importantly, which are not.",
        },
        {
          q: "We have a dozen disconnected systems — does that rule us out?",
          a: "No, that is the typical mid-market starting point and usually the reason there is a bottleneck at all. It does mean the integration surface is real scope, mapped during the Blueprint Sprint, not a detail. The connectors and canonical data model built to reconcile those systems become a durable, client-owned asset, so each later integration starts from the foundation rather than from zero.",
        },
        {
          q: "Should we automate exception handling first, since it hurts most?",
          a: "Usually not. Exceptions are where context is incomplete and a wrong automated action is expensive to reverse. The higher-leverage build automates high-volume, well-defined coordination and treats exceptions as an assisted-human workflow — detecting them early, assembling context, routing them with the decision pre-framed. Telemetry then migrates the well-understood cases into automation gradually, on evidence.",
        },
        {
          q: "Will an AI logistics system reduce our headcount?",
          a: "That is the wrong frame, and operators who use it tend to lose the institutional knowledge the automation depends on. Automating coordination reallocates capacity toward exception handling and counterparty relationships — the parts of the job software cannot do. The honest case for these builds is leverage on a sound operation, not a substitute for the people who run it.",
        },
        {
          q: "What if our data is too messy to trust?",
          a: "Then the eval suite is built from that messy data, not idealised examples, so the system is scored against what it will actually meet. Where the records cannot support a reliable decision, the right design surfaces the uncertainty to a human rather than guessing. A Blueprint Sprint that concludes 'fix the data capture before building' has done its job — measuring the data ceiling before promising the outcome.",
        },
      ],
    },

    "ai-lead-generation-mid-market": {
      navLabel: "AI for lead generation",
      seoTitle: "AI for lead generation: what works, and what it can't fix · PRIONATION",
      metaDescription:
        "AI's real gain sits between the lead and the booked call: qualification and coordination, not more leads. What works, what does not and what to measure first.",
      badge: "Intelligence · Lead generation",
      tldr: "In mid-market lead generation, AI's real leverage is on the pipeline — qualification and coordination — not on manufacturing more leads. The bottleneck is almost always the manual work between a lead and a booked conversation. This briefing names what works, what doesn't, and the transferable framework, drawn from PRIONATION's lead-gen work.",
      h1: "AI for mid-market lead generation: what actually works",
      intro: [
        "Most lead-generation AI is sold as a way to produce more leads. In mid-market operations the real constraint is rarely lead volume — it is the manual pipeline that turns a lead into a qualified, booked conversation, which does not scale with headcount.",
        "This briefing is a first-party view of where AI actually helps in mid-market lead generation, and where it does not. It draws on PRIONATION's work building a lead pipeline platform.",
      ],
      sections: [
        {
          h2: "What we see in lead-gen engagements",
          body: [
            "The recurring pattern is that the bottleneck sits after the lead, not before it. Teams can generate or buy leads; what caps growth is the manual coordination of qualifying them, routing them, and booking the conversation — work that multiplies with every agent and degrades when volume spikes.",
            "More leads into that manual pipeline do not raise output; they raise the backlog. The constraint is throughput, not supply.",
          ],
        },
        {
          h2: "What AI actually does well here",
          body: [
            "AI's leverage is on the repetitive judgement and coordination in the pipeline: qualifying against consistent criteria, prioritising, drafting first-touch responses, and automating the scheduling handoffs. Done well, this raises the number of leads a given team can convert without a proportional rise in manual work.",
            "The effective build targets the pipeline as a system — consistent qualification and automated coordination — rather than a single clever model bolted onto a manual process.",
          ],
        },
        {
          h2: "What AI cannot fix in lead generation",
          body: [
            "AI does not close deals, build trust, or replace the judgement of a strong agent in a real conversation. It raises the ceiling on how many qualified conversations reach a human; it does not have the conversation. Treating it as a salesperson rather than a pipeline is the common, expensive mistake.",
            "It also cannot fix a weak offer or a list of poorly matched leads. Automating coordination around a bad-fit pipeline just produces bad-fit meetings faster.",
          ],
        },
        {
          h2: "The transferable framework",
          body: [
            "The framework for sales-driven operators: fix the pipeline before the supply. Map where leads stall between arrival and a booked conversation, automate that coordination, and keep the human where judgement matters — the conversation itself. Measure throughput of qualified conversations, not raw lead count.",
            "Volume is a vanity metric if the pipeline cannot convert it. Capacity to convert is the number that moves the business.",
          ],
        },
        {
          h2: "The qualification layer is the real build, not the responses",
          body: [
            "The visible part of lead-gen AI is the drafted reply or the booked meeting, so that is what operators ask for first. The part that actually carries the leverage is upstream and invisible: a qualification layer that scores every inbound lead against the same criteria, in the same way, on every shift. Human qualification drifts — by agent, by mood, by how busy the queue is — and that drift is the quiet reason throughput caps below where the offer should take it. A consistent scoring layer is what turns an erratic manual filter into a predictable one.",
            "Building it well is an evals problem before it is a model problem. 'Qualified' is not a universal definition; it is this operation's definition, and it usually lives only in a senior agent's head. The work in a Blueprint Sprint is to extract that definition into a golden dataset of real past leads — the ones that converted, the ones that wasted a slot, the borderline cases that experienced agents argue about — and to agree the scoring thresholds before any prompt is written. Without that, the system automates a standard nobody actually wrote down, and it will be confidently wrong on exactly the leads that matter.",
            "The second-order effect is that qualification becomes auditable. Once every lead carries a score and the reasoning behind it, a sales manager can ask why a lead was deprioritised and get an answer, rather than a shrug. That auditability is what makes the rest of the pipeline safe to automate — you can hand off routing and scheduling with confidence only when the decision feeding them is consistent and inspectable.",
          ],
        },
        {
          h2: "Sequencing: instrument the pipeline before you automate it",
          body: [
            "The instinct is to automate the most painful step first — usually the back-and-forth of scheduling. The more reliable order is to instrument before automating: measure where leads actually stall between arrival and a booked conversation, with timestamps at each stage, before deciding what to build. Operators are routinely wrong about their own bottleneck. The step that feels painful is not always the step that loses the most leads; the loss often hides in a silent gap — a queue that ages overnight, a routing rule that sends good leads to a busy desk — that nobody is measuring because nobody is timing it.",
            "With that telemetry in place, the build targets the stage with the largest measurable leak, not the loudest complaint. This is the same discipline the methodology applies everywhere: telemetry from day one, so the first iteration is aimed at evidence rather than anecdote. It also makes the fixed clock realistic — a pod can ship a bounded improvement to one stage and prove its effect, instead of attempting a full pipeline rebuild that has no honest finish line.",
            "The sequencing has a commercial benefit too. A narrow, instrumented first build is exactly what a Blueprint Sprint followed by a fixed-price MVP Launch is designed to scope. It surfaces whether the constraint is one AI should touch at all — sometimes the leak is a CRM misconfiguration or an offer problem, and the honest outcome of the Blueprint Sprint is that no AI build is warranted yet.",
          ],
        },
        {
          h2: "Second-order effects on the team and the data",
          body: [
            "Automating qualification and coordination changes what the sales team spends its day on, and that shift is the point — but it has to be designed for, not assumed. When the manual triage disappears, agents are left with more conversations and fewer excuses to avoid the hard ones. Teams that treat the AI as a way to do the same job faster see modest gains; teams that reorganise around the new constraint — more selling time, tighter follow-up on the conversations that reach a human — see the real movement. The technology raises capacity; the operating model decides whether that capacity is used.",
            "There is also a data flywheel that compounds quietly. Every qualified-and-converted lead, every booked-but-no-show, every human override of the AI's score becomes labelled data flowing back into the golden dataset. Over a Development Partner phase, that feedback is what keeps qualification accurate as the lead mix shifts — a new campaign, a new market, a new product all change what 'good' looks like. The honest framing is that this flywheel only turns if the telemetry and override capture were built in from the start; bolted on later, the early months of signal are simply lost.",
          ],
        },
        {
          h2: "Where this pattern does not apply",
          body: [
            "The pipeline-over-supply framing holds for operations where leads genuinely arrive and the constraint is converting them — inbound-heavy, marketplace, or high-volume outbound motions. It applies less cleanly at the extremes. In a long-cycle, high-touch enterprise sale with a handful of named accounts, there is no throughput bottleneck to relieve; the work is relationship and judgement end to end, and automating coordination around a dozen deals a quarter solves a problem that was never the constraint. Here the honest answer is that AI's leverage is marginal.",
            "It also breaks down when the upstream supply is the genuine ceiling — a niche product with a small, finite market where the pipeline already converts most of what enters it. Optimising throughput on a pipeline that is rarely full is effort spent on the wrong end. The diagnostic question is simple: are qualified conversations limited by the team's capacity to handle them, or by how many viable leads exist at all? Only the first case is the one this briefing describes.",
            "Finally, the pattern assumes a defensible offer and a list that matches it. AI on the pipeline is amplification, and amplification is neutral — it scales a strong offer and a bad-fit list with equal efficiency. Where the underlying go-to-market is unproven, the right sequence is to fix the offer manually until it converts, then automate the coordination around something that already works. Automating first only buys faster confirmation that it does not.",
          ],
        },
      ],
      faq: [
        {
          q: "Does AI generate more leads?",
          a: "It can, but that is rarely the bottleneck in mid-market operations. The real leverage is on the pipeline — qualification and coordination — which is what actually caps how many leads a team can convert.",
        },
        {
          q: "What does AI do well in lead generation?",
          a: "Repetitive judgement and coordination: qualifying against consistent criteria, prioritising, drafting first-touch responses, and automating scheduling handoffs — raising conversion capacity without a proportional rise in manual work.",
        },
        {
          q: "What can't AI fix in lead gen?",
          a: "It does not close deals, build trust, or replace a strong agent in a real conversation. It also cannot fix a weak offer or poorly matched leads — automating a bad-fit pipeline just produces bad-fit meetings faster.",
        },
        {
          q: "What should we measure?",
          a: "Throughput of qualified conversations, not raw lead count. Volume is a vanity metric if the pipeline cannot convert it; capacity to convert is what moves the business.",
        },
        {
          q: "Is this based on a real engagement?",
          a: "Yes — a first-party view drawn from PRIONATION's lead-pipeline work. Per-engagement metrics are published on the showcase and transparency pages as finalised.",
        },
        {
          q: "How does the AI qualification layer fit with our existing CRM and SDR tools?",
          a: "It sits inside them, not beside them. The qualification and coordination logic is built into your own stack — your CRM, your scheduling, your accounts — so leads keep flowing through the systems your team already uses. The build adds a consistent scoring and routing layer on infrastructure you own, rather than introducing another tool the team has to adopt or log into separately.",
        },
        {
          q: "How do you stop the AI from disqualifying leads a good agent would have pursued?",
          a: "By defining 'qualified' from real past leads before building — including the borderline cases experienced agents argue about — and capturing every human override in production. The score is auditable, so a manager can see why a lead was deprioritised and correct it. Those corrections feed back into the golden dataset, which is how the system stays aligned with judgement rather than drifting from it.",
        },
        {
          q: "Will this reduce the sales headcount we need?",
          a: "That is the wrong frame. It raises the conversion capacity of the team you have, so the gain shows up as more qualified conversations per agent, not fewer agents. Teams that simply do the old job faster see modest results; those that reorganise around more selling time and tighter follow-up see the real movement. The capacity is created by the system; what you do with it is an operating-model decision.",
        },
        {
          q: "When is lead-gen AI not worth building yet?",
          a: "When the constraint is upstream — a niche market where the pipeline is rarely full, or a long-cycle enterprise sale with a handful of accounts and no throughput bottleneck. And when the offer itself is unproven: AI amplifies a pipeline, and amplifying a bad-fit list just produces bad-fit meetings faster. Fix the offer manually until it converts, then automate the coordination around something that already works.",
        },
      ],
    },
  },
};
