import type { LocalePages } from "./types";

export const pagesEn: LocalePages = {
  common: {
    backToHome: "← Back to home",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Start with a Blueprint Sprint",
    ctaBody:
      "Two weeks. €300. A blueprint, a roadmap and a working demo you can click. The €300 counts toward your build, and you can stop after the sprint.",
    ctaButton: "Start for €300",
    anchorLabel: "AI Product Engineering",
  },

  methodology: {
    "evals-before-features": {
      navLabel: "Evals before features",
      seoTitle: "Evals before features · PRIONATION.io",
      metaDescription:
        "Why PRIONATION writes the eval suite before the prompt — the engineering principle that makes fixed-price production AI honest.",
      badge: "Methodology · 01",
      tldr: "Evals before features means writing the test suite that defines 'working' before building the AI that has to pass it. It is the principle that makes a fixed price possible: without an agreed measure of done, neither the client nor the builder can say whether the system succeeded.",
      h1: "Evals before features: the test suite before the prompt",
      intro: [
        "In conventional software, tests check that code does what it should. In AI, the equivalent — evals — do something more fundamental: they define what 'should' even means for a probabilistic system. PRIONATION writes them first, before any prompt or model is chosen.",
        "This is not a process preference. It is the mechanism that lets a fixed-scope, fixed-price engagement be honest, because the definition of success is agreed and measurable before the build begins.",
      ],
      sections: [
        {
          h2: "What this principle means",
          body: [
            "An eval is a repeatable test that scores an AI system's output against a defined standard: a set of representative inputs, an expected behaviour, and a scoring method. A suite of them turns the vague question 'is the AI good enough?' into a number everyone agreed on in advance.",
            "Writing them first inverts the usual order. Instead of building a feature and then asking whether it works, PRIONATION specifies what 'works' is — the golden dataset, the pass thresholds, the failure cases — and only then builds the system to meet it.",
          ],
        },
        {
          h2: "The anti-pattern",
          body: [
            "The common failure mode is demo-driven development: a prototype looks impressive on a few hand-picked inputs, everyone is excited, and it ships. In production it meets inputs no one tested, fails quietly, and the debate becomes subjective — 'the model is wrong' versus 'the prompt is fine' — with no shared standard to settle it.",
            "Without evals there is also no honest warranty. If 'done' was never defined, there is no way to say whether a later regression is a bug to fix for free or new work to quote. The absence of evals is what makes most AI engagements quietly open-ended.",
          ],
        },
        {
          h2: "How PRIONATION implements it",
          body: [
            "Every MVP Launch starts by constructing a golden dataset from real, representative inputs and defining the scoring rubric for each — exact-match where appropriate, model-graded where judgement is needed, with explicit thresholds. These become automated regression checks that run in CI on every change.",
            "The definition of 'working' is agreed during the two-week Blueprint Sprint, alongside the blueprint, the roadmap and a working demo you can click, before the MVP Launch price is given. That is deliberate: that definition is the contract, and the eval suite is how it is measured. It is what the fixed price is priced against.",
          ],
        },
        {
          h2: "How it connects to the other three principles",
          body: [
            "Evals feed telemetry: the same scoring logic that gates the build runs against production traffic, so live performance is measured on the same yardstick as the build. They depend on owned infrastructure, because the golden dataset and the eval harness are client assets that ship with the code.",
            "And they make lean pods possible. A small team can move fast precisely because the eval suite catches regressions automatically, removing the manual QA that would otherwise slow a small senior team to a crawl.",
          ],
        },
        {
          h2: "Why it is the structural foundation for fixed-price delivery",
          body: [
            "A fixed price is only honest if 'finished' is defined before the number is agreed. Evals are that definition. They convert an open-ended research problem into a bounded engineering one: build the system that scores above the threshold on the agreed suite.",
            "This is why PRIONATION agrees the definition of done during the Blueprint Sprint, before the MVP Launch is priced. Once it exists, the MVP Launch is de-risked for both sides — the scope cannot silently expand, and the result cannot be argued about.",
          ],
        },
        {
          h2: "Where teams get this wrong",
          body: [
            "The most common mistake is treating evals as a QA step at the end rather than the specification at the start. Written last, they only confirm what was already built; written first, they constrain what gets built at all. The order is the whole point.",
            "The second mistake is grading on vibes — a handful of cherry-picked examples that look good in a demo. A real suite includes the inputs that break the system: the edge cases, the adversarial phrasings, the formats no one expected. Those are the cases that decide whether a system survives contact with production.",
          ],
        },
      ],
      faq: [
        {
          q: "What is an AI eval?",
          a: "A repeatable test that scores an AI system's output against a defined standard — a set of representative inputs, an expected behaviour, and a scoring method. Evals turn 'is the AI good enough?' into an agreed number.",
        },
        {
          q: "Why write evals before the prompt?",
          a: "Because the eval defines what 'working' means. Writing it first makes success measurable and agreed before the build, which is what allows a fixed price. Building first and testing later leaves 'done' undefined.",
        },
        {
          q: "How does this make a fixed price possible?",
          a: "A fixed price is only honest if the finish line is defined in advance. The eval suite is that finish line: the MVP Launch is priced against passing it, so scope cannot silently expand.",
        },
        {
          q: "Do evals slow the build down?",
          a: "They speed it up. Automated eval checks in CI catch regressions instantly, removing manual QA cycles. That is what lets a small senior team move quickly without breaking things.",
        },
        {
          q: "Who owns the eval suite?",
          a: "The client. The golden dataset and the eval harness ship with the code as part of owned infrastructure, so the same standard keeps running after the engagement ends.",
        },
        {
          q: "What does an eval suite actually contain?",
          a: "Three things: a golden dataset of representative inputs, the expected behaviour or acceptance criteria for each, and a scoring method that turns raw outputs into a pass, a fail, or a number. The hardest part is rarely the tooling — it is agreeing what a good answer looks like.",
        },
        {
          q: "Can you write evals when the requirements are still vague?",
          a: "Writing the evals is how vague requirements become concrete. Specifying inputs, expected outputs, and thresholds forces the ambiguity into the open while it is still cheap to resolve — long before it would otherwise surface as a production incident.",
        },
      ],
    },

    "telemetry-from-day-one": {
      navLabel: "Telemetry from day one",
      seoTitle: "Telemetry from day one · PRIONATION.io",
      metaDescription:
        "How PRIONATION instruments production AI from the first deployment — the observability practice that ends 'the model is wrong' debates.",
      badge: "Methodology · 02",
      tldr: "Telemetry from day one means instrumenting an AI system to record what it did, on what input, and how well — from its very first production request. It turns 'the model feels off' into evidence, and it is how the Development Partner phase and every later iteration stay grounded in reality rather than opinion.",
      h1: "Telemetry from day one: production data over opinion",
      intro: [
        "Most AI systems are deployed blind. They produce outputs, those outputs reach users, and no one can say afterwards what the system actually did or why. PRIONATION instruments from the first request, so the system explains itself.",
        "Telemetry is the difference between iterating on data and iterating on anecdotes. It is also what makes the eval suite a living thing rather than a one-time gate.",
      ],
      sections: [
        {
          h2: "What this principle means",
          body: [
            "Telemetry is the structured record of an AI system in production: the input it received, the output it produced, the model and prompt version, the eval-relevant scores, latency, cost, and any human correction. It is logged from the first deployment, not bolted on after something breaks.",
            "The point is observability — being able to answer, for any production decision the system made, what happened and whether it met the standard, without re-running or guessing.",
          ],
        },
        {
          h2: "The anti-pattern",
          body: [
            "The failure mode is the untraceable complaint. A stakeholder says the AI is 'getting worse,' and with no telemetry the team cannot confirm it, locate it, or measure it. Debugging becomes archaeology, and changes are made on hunches that may make things worse.",
            "The second anti-pattern is vanity logging: capturing everything and nothing useful — raw request dumps with no scores, no versions, no link to the eval criteria — so the data exists but cannot answer the only question that matters: is it still good enough?",
          ],
        },
        {
          h2: "How PRIONATION implements it",
          body: [
            "Instrumentation is part of the build, not an afterthought. Each production interaction is logged with the input, output, model and prompt version, and the same scores the eval suite uses, so production quality is tracked on the identical yardstick as the build. Costs and latency are tracked alongside, because in production those are quality attributes too.",
            "The telemetry pipeline writes into the client's own infrastructure. Dashboards surface drift against eval thresholds, and flagged cases flow back into the golden dataset, closing the loop between production reality and the next iteration.",
          ],
        },
        {
          h2: "How it connects to the other three principles",
          body: [
            "Telemetry is the runtime half of evals: the suite defines the standard, telemetry measures it continuously against real traffic. It lives on owned infrastructure, so the operational record — often the most valuable asset a build produces — belongs to the client.",
            "It also keeps lean pods honest over time. Ongoing support is only worth paying for if its effect is visible; telemetry makes each iteration's impact measurable, so Development Partner work is judged on movement in real numbers.",
          ],
        },
        {
          h2: "Why it is the structural foundation for fixed-price delivery",
          body: [
            "Fixes after launch are meaningless without telemetry. To fix what has fallen below the eval thresholds, you must be able to see, in production, whether it has. Telemetry is what makes post-launch support measurable rather than a slogan.",
            "It also bounds the Development Partner phase. Because impact is observable, ongoing work is scoped against real signals instead of an open-ended 'keep improving it,' which is exactly the kind of variance that makes fixed, predictable pricing possible.",
          ],
        },
      ],
      faq: [
        {
          q: "What is AI telemetry?",
          a: "The structured record of a production AI system: each input, output, model and prompt version, eval-relevant score, latency and cost, plus any human correction. It makes the system's behaviour observable and measurable.",
        },
        {
          q: "Why instrument from day one instead of when something breaks?",
          a: "Because problems in AI are often silent and drift slowly. Without telemetry from the first request you cannot confirm, locate, or measure a regression — debugging becomes guesswork and fixes are made on hunches.",
        },
        {
          q: "How is telemetry different from normal application logging?",
          a: "General logging records that something happened. AI telemetry records how well it happened, scored on the same standard as the eval suite, and tied to the exact model and prompt version — so it can answer whether the system is still good enough.",
        },
        {
          q: "Where does the telemetry data live?",
          a: "In the client's own infrastructure. It is part of owned infrastructure, so the operational record stays with the client and keeps working after the engagement ends.",
        },
        {
          q: "How does telemetry support the work after launch?",
          a: "After launch, the Development Partner phase covers support, fixes from feedback and new features. Telemetry is how you see when production quality has fallen below the agreed eval thresholds, and it makes each iteration's impact measurable, so ongoing work is judged on real numbers.",
        },
        {
          q: "What do you actually log in an AI system?",
          a: "The inputs, the model's outputs, the retrieved context, latency, cost, and any guardrail or validation result — enough to reconstruct why a given answer happened. The point is not dashboards for their own sake; it is being able to answer 'why did it do that?' the first time it matters.",
        },
        {
          q: "Isn't logging model inputs a privacy risk?",
          a: "It can be, which is why telemetry is designed around it: redaction at capture, retention limits, and client-owned storage. Done properly, observability and data protection are not in tension — the same controls that keep logs useful keep them compliant.",
        },
      ],
    },

    "owned-infrastructure": {
      navLabel: "Owned infrastructure",
      seoTitle: "Owned infrastructure · PRIONATION.io",
      metaDescription:
        "Why PRIONATION clients hold the code, hosting, data, and models at the end of every engagement — the engineering case against AI vendor lock-in.",
      badge: "Methodology · 03",
      tldr: "Owned infrastructure means the client holds the code, the hosting, the data, and the model accounts — from day one, not as an end-of-project handover. It is the engineering expression of a simple commercial stance: control over dependency. When the engagement ends, the client keeps running without PRIONATION.",
      h1: "Owned infrastructure: control over dependency",
      intro: [
        "Many AI vendors build a system, host it themselves, and rent it back. The client gets an output but never the asset, and leaving means losing everything. PRIONATION builds the opposite way: into the client's environment, with the client holding every key.",
        "This is the principle clients feel most directly, because it is the one that determines what they have left when the relationship ends.",
      ],
      sections: [
        {
          h2: "What this principle means",
          body: [
            "Owned infrastructure means that at every point — not just at the end — the production system runs on accounts and repositories the client controls: the GitHub organisation, the cloud project, the model-provider accounts, the database, and the telemetry store. PRIONATION operates inside that environment as a builder, not a landlord.",
            "The deliverable is therefore not access to a system but the system itself, with no component held hostage by the vendor.",
          ],
        },
        {
          h2: "The anti-pattern",
          body: [
            "The lock-in pattern is familiar: the vendor's name is on the cloud account, the code lives in the vendor's private repo, the API keys are the vendor's, and the data passes through the vendor's pipeline. The client's leverage erodes month by month, and the switching cost becomes a moat the vendor never has to defend on merit.",
            "The subtler version is the 'platform' that technically gives access but encodes the real logic in a proprietary layer you cannot export. You can leave — but not with anything that runs.",
          ],
        },
        {
          h2: "How PRIONATION implements it",
          body: [
            "Provisioning happens in the client's accounts on the first day of the MVP Launch. Code is committed to the client's repository; infrastructure is defined as code so it is reproducible and inspectable; secrets belong to the client from the start. A handover runbook documents every credential, service, and operational procedure.",
            "Nothing essential routes through PRIONATION-owned services. The test is simple and applied deliberately: if PRIONATION disappeared overnight, the system keeps running and the client's own team can operate it.",
          ],
        },
        {
          h2: "How it connects to the other three principles",
          body: [
            "Owned infrastructure is where evals and telemetry come to rest: the golden dataset, the eval harness, and the production telemetry are all client assets, so the standards and the operational record stay with the client. It is what makes those principles durable rather than borrowed.",
            "It also shapes the lean-pod relationship: because the client owns everything, continuing with a Development Partner is a genuine choice made on value, not a dependency they cannot exit.",
          ],
        },
        {
          h2: "Why it is the structural foundation for fixed-price delivery",
          body: [
            "Owned infrastructure aligns incentives in a way that makes fixed price coherent. A vendor who profits from lock-in is rewarded for dependency; a foundation that hands over everything is rewarded only for shipping something that works. The second is the only stance under which a fixed price and a clean exit are mutually honest.",
            "It also keeps scope concrete. Building in the client's real environment from day one surfaces integration realities early, when they can be priced, rather than late, when they become disputes.",
          ],
        },
      ],
      faq: [
        {
          q: "What does 'the client owns the infrastructure' include?",
          a: "The code repository, the cloud accounts and hosting, the model-provider accounts, the database, and the telemetry data — all on accounts the client controls from day one, plus a handover runbook documenting every credential and procedure.",
        },
        {
          q: "When does the handover happen?",
          a: "There is no migration event. PRIONATION builds inside the client's environment from the first day, so ownership is the default state throughout, not a transfer at the end.",
        },
        {
          q: "What is AI vendor lock-in, concretely?",
          a: "When the vendor holds the cloud account, the private repo, the API keys, or encodes the core logic in a proprietary layer you cannot export. You can leave, but nothing leaves with you that still runs.",
        },
        {
          q: "Can we operate the system without PRIONATION?",
          a: "Yes — that is the explicit design test. Infrastructure-as-code, a documented runbook, and client-held credentials mean your own team can run it, and continuing with PRIONATION as a Development Partner is a choice rather than a necessity.",
        },
        {
          q: "How does ownership relate to data and compliance?",
          a: "Because the data and hosting live in your accounts, you control residency and access. Client infrastructure can remain within compliant hosting where required, without routing through a third party.",
        },
        {
          q: "Does owning the infrastructure mean we have to maintain it ourselves?",
          a: "No. Ownership is about control and exit, not obligation. You hold the code, hosting, and accounts, and you can run them yourself, keep PRIONATION on as a Development Partner, or hand them to any other team — the point is that the choice is always yours, not locked to one vendor.",
        },
        {
          q: "What stops this from becoming our problem the day you leave?",
          a: "The same things that make the build honest: evals, telemetry, and documentation ship with the system. A handover is not a pile of code — it is a running service with a test suite that tells you when something breaks and instrumentation that tells you why.",
        },
      ],
    },

    "lean-pods-fixed-clocks": {
      navLabel: "Lean pods, fixed clocks",
      seoTitle: "Lean pods, fixed clocks · PRIONATION.io",
      metaDescription:
        "How a small senior team and a fixed clock make fixed-price AI delivery possible — the link between PRIONATION's methodology and its commercial model.",
      badge: "Methodology · 04",
      tldr: "Lean pods, fixed clocks means a small senior team delivering on a fixed clock — a working demo in two weeks, a first version live in about six — rather than an open-ended timeline. It is the commercial expression of the other three principles: only because evals, telemetry, and owned infrastructure remove variance can a fixed clock and a fixed price be promised honestly.",
      h1: "Lean pods, fixed clocks: how fixed price becomes possible",
      intro: [
        "Most AI engagements are sold by the hour or the month because the work feels unpredictable. PRIONATION sells a fixed scope on a fixed clock — and the reason it can is not optimism but method.",
        "This principle is where the engineering meets the commercial model. It explains why the Blueprint Sprint comes first and why a small team is a feature, not a limitation.",
      ],
      sections: [
        {
          h2: "What this principle means",
          body: [
            "A pod is a small, senior, cross-functional team that owns a build end to end: Darwin leads every project, and a senior team in Bali builds it. A fixed clock is the schedule the pod commits to: a working demo in two weeks, a first version live in about six. The combination is deliberately constrained: small enough to move without coordination overhead, time-boxed enough to force prioritisation.",
            "The constraint is the point. A fixed clock turns 'what could we build?' into 'what is the single highest-value thing we can ship in about six weeks?'",
          ],
        },
        {
          h2: "The anti-pattern",
          body: [
            "The open-ended engagement is the anti-pattern: a large team, a vague scope, and a timeline that slips because nothing forces a decision about what 'done' is. Cost scales with time, and the vendor's incentive quietly favours more time, not more value.",
            "The opposite failure is the heroic solo contractor with no method — fast until they hit the variance that evals and telemetry exist to absorb, at which point the timeline becomes unknowable.",
          ],
        },
        {
          h2: "How PRIONATION implements it",
          body: [
            "The clock has a shape. The two-week Blueprint Sprint comes first: week one produces a blueprint and a roadmap from your problems and data, week two a working demo you can click. The one-month MVP Launch follows: the system is set up, your tools are connected and the first version goes live. The pod is small enough that everyone holds the whole system in their head, which is what keeps a fixed clock realistic.",
            "Crucially, the fixed MVP Launch price is only given after the demo, at the end of the two-week Blueprint Sprint, because that is when the scope is mapped. PRIONATION does not quote a fixed MVP Launch price on an unmapped problem.",
          ],
        },
        {
          h2: "How it connects to the other three principles",
          body: [
            "This principle is downstream of the other three. Evals bound the work by defining done; telemetry makes iteration measurable so hardening is targeted; owned infrastructure removes the integration surprises that blow up timelines. Remove any one and the fixed clock stops being honest.",
            "In other words, lean pods on fixed clocks is not a scheduling trick — it is what becomes possible once variance has been engineered out by the first three principles.",
          ],
        },
        {
          h2: "Why it is the structural foundation for fixed-price delivery",
          body: [
            "Fixed price and fixed clock are the same promise viewed commercially and operationally. The promise is only safe to make when the methodology eats the variance — which is exactly what the Blueprint Sprint verifies before a number is given.",
            "This is why no honest fixed price exists without the method behind it. Agencies that quote fixed price on AI work without evals, telemetry, and owned infrastructure are either absorbing hidden risk or quietly converting to time-and-materials when it bites.",
          ],
        },
      ],
      faq: [
        {
          q: "What is a PRIONATION pod?",
          a: "A small, senior team that owns a build end to end on a fixed clock: Darwin leads every project, and a senior team in Bali builds it. Small by design, so the team moves without coordination overhead and holds the whole system in mind.",
        },
        {
          q: "Why a fixed clock?",
          a: "A fixed clock forces prioritisation: it turns an open question into 'what is the single highest-value thing we can ship in about six weeks?' The cadence is a two-week Blueprint Sprint that ends in a working demo, then a one-month MVP Launch that puts the first version live.",
        },
        {
          q: "Why does the Blueprint Sprint come before a fixed price?",
          a: "Because a fixed price is only honest once the scope is mapped. The two-week Blueprint Sprint does that, with a blueprint, a roadmap and a working demo; PRIONATION does not quote a fixed MVP Launch price on an unmapped problem.",
        },
        {
          q: "Isn't a small team a limitation?",
          a: "It is a feature. A small senior pod avoids the coordination overhead that slows large teams, and it is viable precisely because evals and telemetry automate the checks that would otherwise need a QA layer.",
        },
        {
          q: "How can fixed price work for AI when others charge hourly?",
          a: "It works only because the other three principles remove variance. Evals define done, telemetry makes iteration measurable, and owned infrastructure prevents integration surprises. Without that method, a fixed price hides risk rather than removing it.",
        },
      ],
    },
  },

  frameworks: {
    "ai-build-vs-buy-calculator": {
      navLabel: "Build vs buy calculator",
      seoTitle: "AI build vs buy calculator · PRIONATION.io",
      metaDescription:
        "A decision framework for mid-market operators: six inputs that tell you whether to build custom AI, buy SaaS, or run a hybrid.",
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
      seoTitle: "Pod vs hire — real cost model · PRIONATION.io",
      metaDescription:
        "The full loaded cost of a lean AI pod versus an in-house AI engineer hire — salary, benefits, recruitment, ramp, and risk, compared honestly.",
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
      seoTitle: "8-week build readiness checklist · PRIONATION",
      metaDescription:
        "A self-assessment across data, stakeholders, success criteria, infrastructure, and commitment — find out whether your company is ready for a fixed-price AI build.",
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

  guides: {
    "ai-consulting-cost-mid-market-companies": {
      navLabel: "AI consulting cost",
      seoTitle: "AI consulting cost for mid-market companies",
      metaDescription:
        "What AI engagements actually cost for owner-led businesses — Blueprint Sprint, MVP Launch, and Development Partner pricing, the three models compared, and where the hidden costs hide.",
      badge: "Guide · Pricing",
      tldr: "At PRIONATION, an AI engagement starts with a two-week Blueprint Sprint at €300; the one-month MVP Launch is a fixed price given after the demo; and the Development Partner phase runs three to six months, billed monthly. The number that matters more than the headline price is the pricing model, because it determines who carries the risk when the work turns out to be harder than expected.",
      h1: "AI consulting cost for mid-market companies",
      intro: [
        "The honest answer to 'what does AI consulting cost?' for an owner-led business with 20 to 200 staff starts with one small fixed number — and a warning that the number is the least important part. How the work is priced matters more than the number, because it decides who absorbs the inevitable variance.",
        "This guide gives the real figures, compares the three pricing models, and names the costs that vendors tend not to mention upfront.",
      ],
      sections: [
        {
          h2: "The real figures",
          body: [
            "PRIONATION's structure is fixed and public: a Blueprint Sprint at €300 over two weeks produces a blueprint and a roadmap from your problems and data in week one, and a working demo you can click in week two; an MVP Launch over one month, at a fixed price given after the demo, sets up the system, connects your tools and launches the first version; a Development Partner phase of three to six months, billed monthly, covers support, fixes from feedback and new features.",
            "The Blueprint Sprint is paid half to start and half when the demo is ready. The €300 counts toward the MVP, and you keep the blueprint, the roadmap and the demo even if you stop.",
          ],
        },
        {
          h2: "The three pricing models",
          body: [
            "AI work is sold three ways. Hourly or time-and-materials shifts all the risk of unpredictability onto you — the meter runs whether or not the work converges. Fixed-scope prices a defined outcome, so the vendor carries the variance. Retainer buys ongoing capacity at a predictable monthly rate.",
            "The structural point: time-and-materials rewards the vendor for the work taking longer. Fixed scope only works if the vendor has a method that removes variance — which is why fixed price and methodology are inseparable.",
          ],
        },
        {
          h2: "Where the hidden costs hide",
          body: [
            "The costs vendors underplay are ramp, integration, and lock-in. Ramp is the weeks billed while a team learns your domain. Integration is the unglamorous work of connecting to your real systems, often scoped vaguely and billed as it expands. Lock-in is the deferred cost of a system you cannot operate or leave without the vendor.",
            "A fixed-scope engagement with owned infrastructure removes all three: ramp and integration are inside the fixed price, and there is nothing to be locked into because you hold everything.",
          ],
        },
        {
          h2: "How to budget",
          body: [
            "Budget the Blueprint Sprint first — it is small, and it is what makes the MVP Launch price reliable. Treat any vendor who quotes a fixed build price without a scoping step as either guessing or planning to bill the difference later.",
            "For total cost of ownership, count what you keep: with owned infrastructure the build is a capital asset your team can run, not a subscription to someone else's system.",
          ],
        },
        {
          h2: "Comparing quotes that are not comparable",
          body: [
            "The hardest part of an AI buying decision is rarely the headline number — it is that two quotes for the 'same' project describe different things. One vendor's €30,000 covers a working prototype; another's covers a production system with evals, telemetry and a handover. Neither is lying, but they are not comparable, and a side-by-side spreadsheet of day rates obscures exactly the difference that matters. The only way to compare honestly is to normalise on the deliverable, not the price: what runs in production at the end, who holds it, and how 'done' is defined.",
            "A practical method is to write your own definition of done first — the workflow, the measurable success criterion, the systems it must connect to — and ask every vendor to price against that single specification. When the deliverable is fixed, the prices become comparable and the gaps become visible: a quote far below the others is usually missing integration, evals, or ownership, and that omission is a cost you will pay later rather than a saving. This is the same discipline a Blueprint Sprint applies, which is why a price given after a Blueprint Sprint is more reliable than one given cold.",
            "The honest limit is that no specification removes all judgement — a cheaper team may simply be more efficient, and a dearer one may be padding. But a fixed deliverable converts a vague 'who is cheaper?' into a precise 'what is each price actually buying?', and that question almost always answers itself once the deliverables are laid side by side.",
          ],
        },
        {
          h2: "The cost of the cheap quote",
          body: [
            "The lowest quote is frequently the most expensive engagement, because the gap between it and the others is rarely margin — it is scope that has been quietly left out. A price that omits eval scaffolding ships a system no one can prove is working; one that omits telemetry ships a system no one can debug; one that omits owned infrastructure ships a dependency you pay for indefinitely through a hosting or 'platform' fee. The cheap number buys the build and defers the rest into costs that surface after the contract is signed, when your leverage is lowest.",
            "The pattern to watch for is the fixed price quoted with no scoping step. A vendor who names a build figure before mapping your data, your integration points and your definition of 'working' is either absorbing hidden risk they will later renegotiate, or planning to convert to time-and-materials the moment the work proves harder than the demo suggested. Both routes end at the same place: the quoted number was a marketing figure, not a commitment, and the real cost is discovered in flight.",
            "What this cannot fix is a buyer who optimises for the lowest line on a quote regardless of what it contains. The defence is to price total cost of ownership, not the build alone — count the recurring fees, the work you will have to redo, and the exit cost — and to treat a suspiciously low quote as a question to ask rather than a saving to bank.",
          ],
        },
        {
          h2: "Total cost of ownership over a multi-year horizon",
          body: [
            "A build is a one-off line; ownership is a recurring one, and the two behave very differently over three to five years. A rented system — hosted by the vendor, with the logic in a proprietary layer — has a low entry price and a monthly fee that never ends, plus an exit cost that grows the longer you stay. An owned system has a higher visible build cost and then a running cost you control: model-provider usage, hosting in your own accounts, and whatever maintenance you choose, whether that is an optional Development Partner or your own team. Over a multi-year horizon, the recurring line dominates the comparison, and the cheaper-looking rented option is frequently dearer by the second year.",
            "The variable most buyers underweight is the exit. With a rented system, leaving means rebuilding, because nothing portable comes with you. With owned infrastructure — code in your repository, infrastructure defined as code, model accounts and telemetry in your names — the exit cost is effectively zero, and that optionality is worth real money even if you never use it. A Development Partner in this model is a choice made on value rather than a fee you cannot escape, which keeps the ongoing cost honest: it runs three to six months, is billed monthly, and you own the code, the accounts and all logins throughout.",
            "Modelling total cost of ownership properly also reframes the build figure itself. A fixed-price build that produces a capital asset your team can run is not the same kind of spend as the same sum paid for access to a system you never hold — the first appears once on the balance sheet as something you own, the second recurs forever as something you rent.",
          ],
        },
        {
          h2: "What to ask a vendor before you commit",
          body: [
            "The most useful questions about price are not about the number at all. Ask who holds the code, the cloud accounts and the model keys at the end — if the answer is 'we host it for you', the headline price is an entry fee to a subscription, not the cost of an asset. Ask how 'done' is defined and measured — if there is no eval suite, there is no agreed finish line, and any fixed price quoted against an undefined finish is a guess. Ask what happens if production quality drifts after launch — a real warranty names a measurable threshold and a window; a vague 'we'll support you' is not a commitment you can hold anyone to.",
            "Then ask the incentive question directly: under your model, do you earn more by finishing or by continuing? The answer reveals whether the vendor's interest is aligned with yours before a single line is written. Pair it with a request to see the scoping step — a vendor confident in a fixed price will have a mechanism, like a paid scoping sprint, that maps the variance before committing to a number, and will be able to explain why the price holds rather than asking you to trust that it will.",
            "A red flag worth naming plainly: a vendor who resists every one of these questions, or who answers them only with reassurance rather than mechanism. Ownership, evals and a scoping step are not premium extras — they are the structure that makes a fixed price honest, and their absence is not a discount but a deferred bill.",
          ],
        },
      ],
      faq: [
        {
          q: "How much does AI consulting cost for a mid-market company?",
          a: "At PRIONATION: €300 for a two-week Blueprint Sprint, then a one-month MVP Launch at a fixed price given after the demo, then a Development Partner phase of three to six months, billed monthly. Quoted in euros.",
        },
        {
          q: "Why is the pricing model more important than the price?",
          a: "Because it decides who carries the risk when work is harder than expected. Time-and-materials puts that risk on you and rewards the vendor for taking longer; fixed scope puts it on the vendor, but only works with a real method.",
        },
        {
          q: "What are the hidden costs in AI engagements?",
          a: "Ramp (weeks billed while a team learns your domain), integration (vaguely scoped connection work that expands), and lock-in (a system you cannot operate or leave). Fixed scope with owned infrastructure removes all three.",
        },
        {
          q: "Why start with a Blueprint Sprint?",
          a: "Because it makes the MVP Launch price reliable. A fixed build price quoted without a scoping step is a guess. The Blueprint Sprint produces the blueprint, the roadmap and the working demo the price is based on.",
        },
        {
          q: "What can we cancel, and what do we keep?",
          a: "The Blueprint Sprint carries no obligation to proceed to an MVP Launch: you keep the blueprint, the roadmap and the demo even if you stop, and if you continue the €300 counts toward the MVP. The Development Partner phase runs three to six months and is billed monthly.",
        },
        {
          q: "How do we compare AI consulting quotes fairly?",
          a: "Normalise on the deliverable, not the day rate. Write one definition of done — the workflow, a measurable success criterion, and the systems to connect — and ask every vendor to price against it. When the deliverable is fixed, prices become comparable, and a quote far below the others usually reveals missing evals, integration, or ownership rather than a genuine saving.",
        },
        {
          q: "Why might the cheapest quote cost the most?",
          a: "Because the gap is usually omitted scope, not margin. A low price that skips eval scaffolding, telemetry, or owned infrastructure defers those costs past the signature, where your leverage is lowest. Watch especially for a fixed build price quoted with no scoping step — it is either hiding risk to renegotiate later or planning to convert to time-and-materials when the work gets hard.",
        },
        {
          q: "What is the total cost of owning an AI system over several years?",
          a: "Over three to five years the recurring line dominates. A rented system has a low entry price but a monthly fee that never ends and an exit cost that grows. An owned system costs more visibly upfront, then runs on costs you control — model usage, your own hosting, an optional Development Partner — with an effectively zero exit cost. The owned route is frequently cheaper by the second year.",
        },
        {
          q: "What should we ask a vendor before committing to a price?",
          a: "Ask who holds the code, cloud accounts, and model keys at the end; how 'done' is defined and measured; and what happens if quality drifts after launch. Then ask directly: under your model, do you earn more by finishing or by continuing? A confident fixed-price vendor will show a scoping step that maps the variance before quoting, not just reassurance.",
        },
      ],
    },

    "scoping-ai-build-engagement": {
      navLabel: "Scoping an AI build",
      seoTitle: "How to scope an AI build engagement · PRIONATION",
      metaDescription:
        "The six components every AI scope document needs before you talk to a vendor — with good and bad examples — and the scoping mistakes that kill projects.",
      badge: "Guide · Scoping",
      tldr: "A good AI scope has six components: the workflow target, the success metric, a data inventory, the integration points, the constraints, and a timeline anchor. Most failed AI projects were under-scoped on one of these before the contract was signed. This guide shows what good and bad look like for each.",
      h1: "How to scope an AI build engagement",
      intro: [
        "The single biggest predictor of whether an AI build succeeds is the quality of the scope written before it starts. Vague scope is not a paperwork problem — it is the mechanism by which budgets double and timelines slip.",
        "This guide breaks scope into six components, with a good and a bad example for each, so you can pressure-test a scope before committing.",
      ],
      sections: [
        {
          h2: "Why scope decides the outcome",
          body: [
            "AI work has more inherent uncertainty than ordinary software, so loose scope compounds faster. When 'build an AI assistant' is the scope, every party fills the gaps with a different assumption, and the gap becomes a dispute the moment the bill arrives.",
            "Good scope does not eliminate uncertainty; it locates it. It says exactly what is being built, how success is measured, and what is explicitly out of bounds — so the unknowns that remain are small and named.",
          ],
        },
        {
          h2: "The six components",
          body: [
            "1) Workflow target — the specific operation being changed, not a capability. 2) Success metric — a measurable definition of done. 3) Data inventory — what data exists, where, and in what state. 4) Integration points — the exact systems to connect to. 5) Constraints — data residency, latency, budget, non-negotiables. 6) Timeline anchor — a fixed date the work is paced against.",
            "Each maps to something concrete: the success metric becomes the eval suite; the data inventory determines feasibility; the integration points are where most hidden cost lives.",
          ],
        },
        {
          h2: "Good scope vs bad scope",
          body: [
            "Bad: 'Use AI to improve customer support.' Good: 'Draft first-response replies for billing tickets, scored against a 200-ticket golden set, integrated with our help desk, with no customer data leaving our cloud, live in six weeks.' The second is buildable and quotable; the first is an invitation to bill by the hour.",
            "The test for any scope line is whether two vendors would price it the same. If they would not, the line is too vague to commit to.",
          ],
        },
        {
          h2: "The mistakes that kill projects",
          body: [
            "The fatal scoping mistakes are: defining a capability instead of a workflow; leaving success undefined; discovering the data is unusable after signing; and treating integration as a detail. Each one converts a fixed engagement into an open-ended one.",
            "A Blueprint Sprint exists to produce exactly this scope — but you can do much of it yourself first, and arrive at the conversation with the unknowns already narrowed.",
          ],
        },
        {
          h2: "How scope connects to the four principles",
          body: [
            "Scope is not a procurement formality that happens before the real engineering; it is the first engineering act, and each of its six components feeds directly into one of the four methodology principles. The success metric becomes the eval suite — evals before features only works if the scope already names what 'working' looks like in numbers. The data inventory and integration points decide where telemetry must be instrumented, because you cannot record quality on a path the scope never traced. The constraints — data residency, latency, budget — determine how owned infrastructure is shaped, since they dictate which cloud, which model accounts, and which storage the system has to run on.",
            "The timeline anchor is what makes a lean pod on a fixed clock viable at all. A small senior pod working a fixed clock can only commit to a date if the scope has bounded what it is committing to. Read the other way round, this is a useful test of your own scope: take each line and ask which principle it serves. If a line maps to none of them — if it neither defines done, nor names where to measure, nor shapes what you own, nor paces the clock — it is probably decoration, and decoration in a scope is where cost quietly accumulates.",
            "This is also why a vendor's methodology and your scope cannot be assessed separately. A scope written for a vendor who has no eval discipline will still drift, because there is nothing downstream to hold the success metric to account. The strongest scope in the world cannot rescue a delivery model that profits from the work continuing — and the leanest, most disciplined pod cannot rescue a scope that never said what done means.",
          ],
        },
        {
          h2: "Questions to ask a vendor before you sign",
          body: [
            "A scope is tested in the conversation that follows it, and the questions a vendor asks back tell you more than the proposal they send. The first thing to probe is the success metric: ask how they intend to turn your definition of done into something automated and repeatable. A serious vendor will talk about a golden dataset, scoring rubrics, and thresholds; a weaker one will reassure you that they will 'know it when they see it,' which is precisely the open-endedness good scope exists to prevent. Ask, too, what they would refuse to quote until they had seen your data — a vendor who will price any scope sight-unseen is either padding heavily or planning to bill the difference later.",
            "The second line of questioning is about variance and what happens when the build turns out harder than expected. Ask directly: under your model, do you earn more by finishing or by continuing? Ask what the scoping step produces, whether the price is fixed against it, and how 'done' is measured. The honest answers here are specific — a fixed price quoted only after a scoping step, a definition of done measured against agreed eval thresholds, a clear statement of what is out of scope. Vagueness in the answers is a forecast of vagueness in the invoice.",
            "Finally, ask what you will hold when the engagement ends. Where will the code live, whose cloud account runs it, who owns the model keys and the telemetry store. The answers separate a builder from a landlord — and the distinction matters most precisely when the relationship is going well, because that is when a buyer is least inclined to check. Scope the exit before you scope the build; it is far cheaper to negotiate ownership on the way in than to discover its absence on the way out.",
          ],
        },
        {
          h2: "Sequencing the scope: what to settle first",
          body: [
            "The six components are not equally urgent, and trying to perfect all of them in parallel is itself a scoping mistake. There is an order that de-risks the work fastest. Settle the data inventory first, because it is the component most likely to be wrong in a way that invalidates everything downstream — a workflow target and a success metric built on data that turns out to be incomplete, inaccessible, or legally encumbered are sophisticated answers to the wrong question. Confirm the data exists, that you can lawfully use it, and that it is representative of production before you invest effort anywhere else.",
            "With the data confirmed, fix the workflow target and the success metric together, because they constrain each other: the metric is only meaningful against a specific operation, and the operation is only worth changing if its success can be measured. Then map integration points, which is where the largest unbudgeted cost usually hides — the unglamorous work of connecting to systems that behave nothing like their documentation. Constraints and the timeline anchor come last not because they matter least but because they are the easiest to state once the substance is settled; a date and a residency rule are quick to write and quick to verify.",
            "The honest limit of doing this yourself is the data and integration work. You can write a strong workflow target, a testable success metric, and a clear set of constraints without a vendor in the room. What you usually cannot fully resolve alone is whether the data will actually support the metric and whether the integrations are as clean as they look — and that uncertainty is exactly what the two-week Blueprint Sprint is built to resolve before the MVP Launch price is given.",
          ],
        },
        {
          h2: "Common misconceptions about scoping",
          body: [
            "The most persistent misconception is that detailed scope slows a project down — that pinning everything before the build is bureaucratic overhead that delays the interesting work. The opposite is true for AI specifically, because the uncertainty that loose scope leaves unresolved does not disappear; it is merely deferred to a moment when it is far more expensive to confront. A success metric left vague at signing becomes a dispute at delivery. An integration assumed at scoping becomes a fortnight of unplanned work at build. Detail is not the cost; it is the thing that prevents the cost.",
            "A second misconception is that a longer scope is a better scope. Length is not the signal — testability is. A page of buildable, priceable lines beats ten pages of aspiration, and padding a scope with capabilities the project does not need is a reliable way to inflate both the quote and the risk surface. The discipline is subtractive: a good scope is as much a record of what is explicitly out of bounds as of what is in. Naming the exclusions plainly is what keeps a fixed clock honest.",
            "The third misconception is that scope is fixed once signed. In practice scope is a living constraint that telemetry and evals keep honest — the success metric agreed up front is the yardstick production data is later measured against, and a regression below it is measured against that same yardstick rather than reopening the scope. What must not move is the definition of done; what can be learned is how reality compares to it. Treating scope as a one-time document rather than a measured commitment is how engagements that started well still drift in their second half.",
          ],
        },
      ],
      faq: [
        {
          q: "What should an AI scope document include?",
          a: "Six components: the workflow target, a measurable success metric, a data inventory, the integration points, the constraints (residency, latency, budget), and a timeline anchor. Each removes a class of later dispute.",
        },
        {
          q: "What does a good AI scope look like?",
          a: "Specific and testable: the exact workflow, a measurable definition of done, the systems to integrate, the data constraints, and a fixed date. The test is whether two vendors would price it identically.",
        },
        {
          q: "What's the most common scoping mistake?",
          a: "Defining a capability ('use AI for support') instead of a workflow ('draft first replies for billing tickets, scored against a golden set'). Capabilities cannot be priced or finished; workflows can.",
        },
        {
          q: "How does scope relate to the eval suite?",
          a: "The success metric in the scope becomes the eval suite. A scope with no measurable success criterion cannot produce evals, which is why such projects end up open-ended and disputed.",
        },
        {
          q: "Can the Blueprint Sprint do the scoping for us?",
          a: "Yes — producing this scope is exactly what the two-week Blueprint Sprint delivers, as a blueprint and a roadmap with a working demo to test them against. Doing the groundwork yourself first lets the Blueprint Sprint go further in its two weeks.",
        },
        {
          q: "Who should write the scope — us or the vendor?",
          a: "Both, in sequence. You can write the workflow target, the success metric, and the constraints before any vendor is involved, which sharpens every conversation that follows. What you usually cannot finish alone is confirming the data supports the metric and the integrations are clean — that is what the two-week Blueprint Sprint resolves before an MVP Launch price is given. Arriving with the unknowns already narrowed lets the Blueprint Sprint go further in its two weeks.",
        },
        {
          q: "How detailed should an AI scope be before we talk to a vendor?",
          a: "Detailed enough that two vendors would price it the same, and no more. The signal is testability, not length: a single page of buildable, priceable lines beats ten pages of aspiration. Pin the workflow, the measurable success criterion, and what is explicitly out of bounds. Leave the data feasibility and integration depth as named unknowns — those are precisely what a scoping step exists to resolve, and guessing at them only creates false precision.",
        },
        {
          q: "What scope red flags should make us walk away from a vendor?",
          a: "Three. A fixed build price quoted with no scoping step is a guess or a plan to bill the difference later. A success criterion the vendor describes as 'we'll know it when we see it' has no eval behind it and will drift. And a system that lives in the vendor's cloud, repo, or model accounts is lock-in by design. Each red flag converts a defined engagement into an open-ended one.",
        },
        {
          q: "Can scope change after the MVP Launch starts?",
          a: "The definition of done should not. That is the one thing the fixed price and the eval suite both depend on — move it mid-launch and the engagement becomes open-ended. What can change is your understanding of how reality compares to that definition, surfaced by telemetry. A regression below the agreed thresholds is measured against that same definition, not a reason to renegotiate it. Genuine new scope is new work, quoted separately, not absorbed silently into the original clock.",
        },
      ],
    },

    "fixed-price-vs-hourly-ai-consulting": {
      navLabel: "Fixed-price vs hourly",
      seoTitle: "Fixed-price vs hourly AI consulting · PRIONATION",
      metaDescription:
        "The four AI pricing models, the incentive each creates for the vendor, and why fixed-price AI only works when the methodology removes the variance.",
      badge: "Guide · Pricing models",
      tldr: "There are four ways to pay for AI work — hourly, fixed-scope, milestone-based, and retainer — and each creates a different incentive for the vendor. Hourly rewards slowness; fixed-scope rewards efficiency but only works with a real method. Choosing the model is really choosing whose interest is aligned with finishing.",
      h1: "Fixed-price vs hourly AI consulting: which model protects you",
      intro: [
        "Most buyers compare AI vendors on rate and capability. The more important comparison is the pricing model, because the model decides whether the vendor profits from finishing or from continuing.",
        "This guide lays out the four models, the incentive each one builds in, and why a fixed price is only trustworthy when there is a methodology behind it.",
      ],
      sections: [
        {
          h2: "The four models",
          body: [
            "Hourly / time-and-materials bills for time spent, regardless of outcome. Fixed-scope prices a defined deliverable for a set price. Milestone-based ties payment to staged deliverables. Retainer buys ongoing capacity for a flat monthly fee.",
            "Each is legitimate in the right context. The mistake is choosing a model without seeing the incentive it creates — because that incentive shapes the vendor's every decision once the work is underway.",
          ],
        },
        {
          h2: "The incentive each creates",
          body: [
            "Hourly rewards the vendor when work takes longer — not through dishonesty, but because the meter and the interest run the same direction. Fixed-scope rewards efficiency: the vendor keeps the upside of finishing fast, so their interest aligns with yours. Milestone-based aligns payment with progress but can fragment a system into demo-able pieces. Retainer rewards a steady relationship but can drift without a measure of value.",
            "The question to ask any vendor is simple: under your model, do you earn more by finishing or by continuing?",
          ],
        },
        {
          h2: "Why fixed-price AI is different",
          body: [
            "Fixed price is the model most aligned with the buyer — but it is also the one most vendors cannot honestly offer for AI, because AI work carries variance that a fixed price has to absorb. Offered without a method, a fixed price is either padded heavily or quietly abandoned the moment the work gets hard.",
            "This is why PRIONATION couples fixed price to evals, telemetry, and owned infrastructure. The methodology removes the variance that would otherwise make a fixed price reckless — and the Blueprint Sprint is where that variance is measured before a number is given.",
          ],
        },
        {
          h2: "How to choose",
          body: [
            "Prefer fixed-scope for a defined build, and insist on seeing the method that makes it safe — a scoping step and an eval-based definition of done. Use a retainer for genuinely ongoing work, scoped against telemetry. Be cautious of hourly for anything that can be defined, and of a fixed price offered with no scoping step at all.",
            "The right model is the one under which the vendor only wins when you do.",
          ],
        },
        {
          h2: "Reading the change-request clause",
          body: [
            "The pricing model on the cover page is not where the real incentive lives — it lives in how change is handled once work begins. An hourly contract has no change-request clause because everything is a change: every new idea simply adds hours. A fixed-scope contract must define what happens when the brief moves, and that definition is where an honest vendor and an opportunistic one separate. The clause to read is the one that says what is in scope, what is explicitly out, and how an out-of-scope request gets priced.",
            "A vendor with a method writes a tight scope precisely because they intend to hit it; the scope is their commitment, not a trap for you. A vendor without one writes a loose scope so that almost anything can be billed as an extra. The tell is specificity: a real fixed-scope agreement names the eval thresholds the build is priced against, so a change is anything that moves those thresholds — not anything the vendor would prefer to bill separately. PRIONATION sets that line in the Blueprint Sprint, before the MVP Launch price is given, which is why the scope can be tight without being adversarial.",
            "The honest limit is that genuine changes do happen, and a fixed price cannot pretend otherwise. What it can do is make the boundary legible: when a new requirement appears mid-build, it is quoted as its own bounded piece of work against a revised eval, not absorbed silently or argued about at the deadline. That is the difference between a fixed price that holds and one that quietly becomes time-and-materials the first time the brief shifts.",
          ],
        },
        {
          h2: "How the model shapes what you actually receive",
          body: [
            "Pricing is not only a question of cost — it quietly determines the shape of the artefact you end up owning. Hourly work tends to produce whatever was in front of the engineer that week, because there is no structural pressure toward a coherent whole; the system accretes rather than gets designed. Milestone-based work pulls toward demo-able fragments, since each payment is released against something that can be shown, and the parts that make a system production-grade — error handling, telemetry, the unglamorous hardening — are the parts no one demos.",
            "A fixed-scope build priced against an eval suite pulls the other way. Because the vendor is paid for the system clearing an agreed bar in production, the incentive is to spend on exactly the work that moves that bar, including the invisible parts. This is why the four principles are not a separate methodology bolted onto the commercial model — they are what a fixed price, properly structured, naturally rewards. Evals define the bar, telemetry proves it was cleared, owned infrastructure means the result is yours, and a lean pod is the only team shape that can be paid this way without padding.",
            "The practical consequence for a buyer is that the pricing model is a reasonable proxy for build quality before you have seen a line of code. Ask not just what you will pay but what the model rewards the vendor for producing — a running, instrumented, owned system, or a sequence of impressive moments that do not add up. The two can cost the same and leave you with very different assets.",
          ],
        },
        {
          h2: "Total cost of ownership beyond the invoice",
          body: [
            "The headline price is the smallest part of what an AI engagement costs you. The larger costs arrive afterwards: the model-provider usage bills, the hosting, the engineering time to keep the system current as models and dependencies move, and — most expensively — the cost of switching vendors if the relationship sours. A cheap hourly rate that produces a system you cannot operate or exit is not cheap; it is a deferred bill with no ceiling. A fixed price that hands you a system your own team can run is the opposite: a known cost now in exchange for a controllable cost later.",
            "This is where owned infrastructure changes the arithmetic. When the code, the hosting, the data, and the model accounts sit in your environment from day one, the post-engagement cost is one you control and can shop around — you can run it in-house, keep PRIONATION on as a Development Partner, or move to another team. When any of those sit with the vendor, the post-engagement cost is whatever they decide to charge, because leaving means rebuilding. The pricing model on the proposal tells you almost nothing about this; the ownership terms tell you everything.",
            "Weigh ongoing support in the same frame. PRIONATION's Development Partner phase runs three to six months and is billed monthly; it is a real commitment, and it should be measured against the telemetry that shows what each iteration changed — not bought as insurance against a system you were never given the keys to. Ongoing support attached to owned infrastructure is a choice you make on value. Ongoing support attached to a system you cannot run is just lock-in with a monthly invoice.",
          ],
        },
      ],
      faq: [
        {
          q: "Is fixed-price or hourly better for AI work?",
          a: "Fixed-scope is more aligned with the buyer because the vendor keeps the upside of finishing fast. But it is only trustworthy with a real method behind it; without one, a fixed price is padded or quietly abandoned when the work gets hard.",
        },
        {
          q: "Why do most vendors charge hourly for AI?",
          a: "Because AI work carries variance, and hourly shifts that risk onto the client. It is the safe choice for a vendor without a methodology to remove the variance — but it rewards the vendor for taking longer.",
        },
        {
          q: "How can a fixed price be honest for unpredictable AI work?",
          a: "Only if a methodology removes the unpredictability first. Evals define done, telemetry makes iteration measurable, owned infrastructure prevents integration surprises, and a Blueprint Sprint maps the scope before the price is set.",
        },
        {
          q: "What is milestone-based pricing good for?",
          a: "Tying payment to staged delivery on larger programmes. The risk is fragmenting a system into demo-able pieces that do not add up to a coherent production result, so milestones must be defined against real outcomes.",
        },
        {
          q: "What should I ask a vendor about pricing?",
          a: "One question: under your model, do you earn more by finishing or by continuing? Then ask to see the method — a scoping step and an eval-based definition of done — that makes a fixed price safe.",
        },
        {
          q: "Why a small pod instead of a larger team?",
          a: "Because coordination cost grows faster than headcount. A small senior team that holds the whole system in its head ships faster than a larger team that spends its time syncing. The fixed clock is what keeps the small pod honest about scope.",
        },
        {
          q: "What happens if the work doesn't fit the fixed clock?",
          a: "Then the scope was wrong, and that is a scoping failure to fix in the Blueprint Sprint, not a surprise to absorb mid-launch. The fixed clock forces the hard prioritisation conversations up front, where they are cheap, instead of at the deadline, where they are not.",
        },
        {
          q: "Doesn't a fixed price just mean we pay a premium for the vendor's risk?",
          a: "It does if there is no method behind it — an unmethodical vendor pads the number to cover variance they cannot control. The point of evals, telemetry, and owned infrastructure is to remove that variance before the price is set, in the Blueprint Sprint. A fixed price built on a mapped scope is priced against known work, not padded against unknown risk.",
        },
        {
          q: "Can we start hourly and switch to fixed price later?",
          a: "The Blueprint Sprint is effectively that path, done deliberately. It is a small, two-week, €300 engagement that produces a blueprint, a roadmap and a working demo — the scoping work an open-ended hourly arrangement would do unboundedly. Once it exists, a fixed MVP Launch price can be given honestly. Open-ended hourly that never converts to a defined scope is the pattern to avoid.",
        },
        {
          q: "How do we compare two fixed-price quotes that differ a lot?",
          a: "Compare the scopes, not the totals. A higher quote with named eval thresholds and owned infrastructure may cost less in total ownership than a lower quote that omits them. Ask each vendor what their price is measured against and what you hold when they leave. If one cannot answer in concrete terms, the gap is risk you would absorb, not savings.",
        },
        {
          q: "What pricing model fits ongoing improvement after launch?",
          a: "A retainer-style arrangement, but only scoped against telemetry so each iteration's impact is visible. PRIONATION's version is the Development Partner phase: three to six months, billed monthly, covering support, fixes from feedback and new features for a system you already own. Avoid an open-ended 'keep improving it' arrangement with no measure of value — that is the retainer drifting into the hourly anti-pattern under a different name.",
        },
      ],
    },
  },

  showcases: {
    epidom: {
      navLabel: "Epidom",
      seoTitle: "How we built a POS that 12 cafés and restaurants use every day · PRIONATION",
      metaDescription:
        "Epidom started with one café and a spreadsheet that kept breaking. Today 12 cafés, bakeries and restaurants in France and Indonesia use its POS, stock and staff system every day.",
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
            "The specific lesson from the Claude connector is that the interesting work is not the model. It is the permission model, the preview, the undo and the audit trail around it. An AI that can change a menu is only useful if the owner can see what it will do, say no, and take it back.",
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
      seoTitle: "Expeditop: from Airtable and n8n to its own platform · PRIONATION",
      metaDescription:
        "Expeditop, a French transport marketplace, moved off Airtable and n8n to its own platform, with Stripe payments and an AI request form. About 70 updates shipped between 23 September and 26 November 2026.",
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
            "The AI sits where a person was doing slow, error-prone transcription — an auction invoice, or a customer's description of a sofa. It reports what it understood, a person confirms it, and the funnel keeps working when it fails. That is usually the right shape for a first AI feature in an operations business: narrow, checkable, and never alone on the critical path.",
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
      seoTitle: "The Lead Agent — real estate lead gen, Australia · PRIONATION",
      metaDescription:
        "How PRIONATION built a lead generation and appointment-setting platform for The Lead Agent, automating pipeline management for Australian estate agents — and the transferable lesson.",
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
    acte: {
      navLabel: "ACTE",
      seoTitle: "ACTE — legal time tracking and billing, France · PRIONATION",
      metaDescription:
        "How PRIONATION built the beta of ACTE, time tracking and billing for French law firms: per-firm encryption, a pseudonymised AI assistant, a correct billing ledger — and an eval set before any AI case matching.",
      badge: "Showcase · 🇫🇷 France · Legal tech",
      tldr: "ACTE turns a lawyer's working day into validated, billable time linked to the right case. PRIONATION took the founder's prototype to a tested production codebase: a web app and API with per-firm AES-256 encryption, case budgets, one-click validation, CSV export and invoice drafts, and an assistant whose language model only ever sees pseudonymised data. Automatic case matching is the next stage, and it starts with an eval set, not a model. The product is in beta with synthetic data.",
      h1: "ACTE: billable time for law firms, built privacy-first and eval-first",
      intro: [
        "ACTE is time tracking and billing for French law firms. The idea: a lawyer works as usual, ACTE records the work in a daily journal, links each task to the right case with a confidence score, and the lawyer only has to validate. Validated time becomes billable time, CSV exports and invoice drafts.",
        "PRIONATION builds the product for its founder. This page covers what is built and running in the beta today, how confidentiality shaped the architecture, where AI sits — and where it deliberately does not yet. Results from law-firm pilots will be published once those pilots exist.",
      ],
      sections: [
        {
          h2: "The problem: billable time that never gets recorded",
          body: [
            "Lawyers who bill by the hour lose time in the gap between doing the work and writing it down. Timesheets are filled in from memory at the end of the day or the month, entries get rounded or forgotten, and the case they belong to is reconstructed after the fact. ACTE's answer is to capture the work as it happens and leave the lawyer one job: checking.",
            "The constraint that shapes everything is confidentiality. A law firm cannot send document contents or client emails to a third party to find out how long someone spent on a case, so the product had to be designed around what never leaves the lawyer's machine.",
          ],
        },
        {
          h2: "From prototype to production codebase",
          body: [
            "ACTE's founder had already designed the product as a detailed HTML prototype of the dashboard. PRIONATION turned it into a production system: a pnpm and Turborepo monorepo with a Next.js 15 web app on React 19, a NestJS API, Drizzle on PostgreSQL, Better Auth, and a shared package of Zod schemas that every payload between the web app and the API is validated against.",
            "The web app is a faithful port of the prototype's nine views, so the founder's design decisions survived intact. The work went into making them real: firm accounts and invitations, cases with hour budgets and statuses, time entries, one-click and whole-day validation, CSV export, and invoice drafts generated from validated time.",
          ],
        },
        {
          h2: "Privacy as architecture, not a promise",
          body: [
            "Sensitive fields are encrypted in the application with AES-256-GCM, using a random 256-bit key per firm that is itself wrapped by a master key, so one firm's data cannot be read with another firm's key. The marketing site self-hosts its fonts so that visitors' IP addresses are not sent to a font CDN.",
            "The planned capture layer follows the same rule: raw content stays on the device and only the metadata needed for billing is uploaded, through a local encrypted queue. The beta runs on Vercel with a Neon database in Frankfurt; hosting in France, on Scaleway in Paris, is planned and not yet in place.",
          ],
        },
        {
          h2: "Where AI is — and where it is not yet",
          body: [
            "ACTE's Brain gives the lawyer a summary of the day inside the journal: deterministic insights such as pending tasks and low-confidence entries, plus an optional chat backed by a language model — Mistral's small model, called through a provider-agnostic client so the provider can change by configuration. Before anything reaches the model, names, titles, emails and URLs are pseudonymised; the model only sees aggregates and opaque references. The pseudonymiser alone is covered by around 60 test cases.",
            "Automatic case matching — the confidence score at the heart of the product — is deliberately not built yet. The plan starts with the eval suite, not the model: more than 200 labelled examples and a weighted rules baseline scored from 0 to 100, with explicit targets (at least 85% of matches correct, and the 90-plus confidence band right at least 90% of the time) before anything more sophisticated is tried. Until then, confidence scores in the beta are demo data, and the product says so.",
          ],
        },
        {
          h2: "Correct about money before clever about time",
          body: [
            "A billing product has to be right about money before it is smart about anything else. Two rules were written into the data model after review: a task keeps the hourly rate it was validated at, so changing a rate never re-prices past work, and a piece of time can appear on only one invoice, so it cannot be billed twice.",
            "Security got the same treatment. The first version of firm invitations was found unsafe in an adversarial review before it was ever pushed, and was rebuilt so that an invitation is bound to a token rather than to an email address. Email verification became mandatory after a review found that a sign-in link could wipe an unverified account's password. And deploys now run from CI with database migrations applied first, after a manual deploy once shipped code ahead of its schema.",
          ],
        },
        {
          h2: "Tested end to end",
          body: [
            "The beta is covered at every layer: 124 API tests, 21 contract tests, 32 route tests and an end-to-end suite of 40 scenarios, all passing. The full loop works on the live beta with synthetic data — create a firm, open cases, enter time, validate it, export it to CSV and draft an invoice.",
            "At the last status review, on 1 October 2026, 32 features were working, 14 were partial and 14 were not yet built. No firm has used ACTE with real case data yet; pilots with two or three firms are the next milestone.",
          ],
        },
        {
          h2: "What was deliberately not built",
          body: [
            "The desktop capture app is the centrepiece of the product, and it is the part that was deliberately not rushed. How to capture work — a desktop agent using operating-system APIs, Office add-ins, or a browser extension — is still an open decision, because each option carries different privacy and installation trade-offs for a law firm. The web app already lists a firm's devices and issues activation keys, so the companion app can plug in when it exists.",
            "Card payments (the subscription screen is a mock), invoice PDFs and sending, account deletion, and connectors to practice-management software such as Secib, Kleos or Jarvis are also outside the first build, along with Factur-X e-invoicing, voice and mobile.",
          ],
        },
        {
          h2: "The transferable lesson",
          body: [
            "When the data is confidential, decide what never leaves the device before deciding what the AI does with the rest. ACTE's order of work — encryption and pseudonymisation first, a correct billing ledger second, an evaluation set for matching third, the model last — is slower to demo but much faster to trust.",
            "Build the manual path first, too. A lawyer can already run their day in ACTE without automatic capture; automation will make a working path faster instead of replacing a path that never worked.",
          ],
        },
      ],
      faq: [
        {
          q: "What is ACTE?",
          a: "Time tracking and billing for French law firms: work is recorded in a daily journal, linked to a case with a confidence score, validated by the lawyer and turned into billable time, CSV exports and invoice drafts.",
        },
        {
          q: "What did PRIONATION build?",
          a: "The production codebase behind the beta: the Next.js web app and public site, the NestJS API, the database and per-firm encryption, authentication and firm invitations, ACTE's Brain with its pseudonymised language-model chat, and the test suites.",
        },
        {
          q: "Does ACTE use AI to match time to cases?",
          a: "Not yet. Automatic matching is the next stage and starts from an evaluation set of more than 200 labelled examples and a rules baseline with explicit accuracy targets. Confidence scores in today's beta are demo data and are labelled as such.",
        },
        {
          q: "Is client data sent to an AI model?",
          a: "Only pseudonymised aggregates. Names, titles, emails and URLs are replaced before any text reaches the language model behind ACTE's Brain, and the chat is optional.",
        },
        {
          q: "Is ACTE live?",
          a: "It is a working beta running on synthetic data. Pilots with law firms are the next milestone; results will be published here once they exist.",
        },
      ],
    },
    "serrurier-paris-express": {
      navLabel: "Serrurier Paris Express",
      seoTitle: "Serrurier Paris Express — locksmith lead site, Paris · PRIONATION",
      metaDescription:
        "How PRIONATION built a bilingual, price-first lead site for an independent Paris locksmith: a public price grid, 68 pages per language for real searches, a hardened quote form and no invented reviews.",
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
      seoTitle: "GLVitr'Clean — local cleaning company site, Essonne · PRIONATION",
      metaDescription:
        "How PRIONATION built GLVitr'Clean's bilingual site: 224 pages for local searches, real before-and-after jobs, a quote form on an edge function, and tax-credit claims that a compliance check keeps honest.",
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
      seoTitle: "Clipbored — free clipboard and to-do app, built in-house · PRIONATION",
      metaDescription: "Clipbored is PRIONATION's own free app: a clipboard with history and a to-do list in one place. It works offline and without an account, in 5 languages. Try it on this page.",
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
      seoTitle: "AI bottlenecks in mid-market logistics · PRIONATION",
      metaDescription:
        "The operational bottlenecks AI consistently breaks in mid-market logistics — and the ones it can't — drawn from PRIONATION's logistics engagements.",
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
      seoTitle: "AI for mid-market lead generation · PRIONATION",
      metaDescription:
        "What actually works when AI meets mid-market lead generation — and what it can't fix — drawn from PRIONATION's lead-gen engagement.",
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
