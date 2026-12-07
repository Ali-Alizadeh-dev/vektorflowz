import { COMPANY, PRODUCT } from "@/lib/site";
import type { de } from "./de";

/** English copy. Same structure as de.ts (enforced by the type below). */
export const en: typeof de = {
  meta: {
    title: `${COMPANY}: tailored AI solutions for businesses, based in Hamburg`,
    description: `${COMPANY} from Hamburg builds tailored AI solutions for businesses that fit your workflows and systems. Plus our product ${PRODUCT}: an AI agent for every department.`,
    ogLocale: "en_US",
  },

  productMeta: {
    title: `${PRODUCT}: an AI agent for every department | ${COMPANY}`,
    description: `${PRODUCT} brings your company knowledge together and gives every department its own AI agent. Every answer comes with a source, nothing goes out without your approval. Made by ${COMPANY} in Hamburg.`,
  },

  nav: {
    links: [
      { href: "#leistungen", label: "Services" },
      { href: "#ablauf", label: "Process" },
      { href: "#kundenstimmen", label: "Reviews" },
      { href: "#ueber-uns", label: "About" },
      { href: "#faq", label: "FAQ" },
    ],
    cta: "Book an intro call",
    switch: { href: "/en/solvo-os", label: PRODUCT },
    menu: "Open menu",
    close: "Close menu",
    language: "Language",
    skip: "Skip to content",
  },

  productNav: {
    links: [
      { href: "#plattform", label: "Platform" },
      { href: "#ablauf", label: "How it works" },
      { href: "#agenten", label: "Agents" },
      { href: "#integrationen", label: "Integrations" },
      { href: "#faq", label: "FAQ" },
    ],
    cta: "Book a demo",
  },

  depts: {
    sales: { name: "Sales", agent: "Sales agent", line: "targeting · outreach · follow-up" },
    marketing: { name: "Marketing", agent: "Marketing agent", line: "content · campaigns · reach" },
    service: { name: "Customer service", agent: "Service agent", line: "enquiries · tickets · knowledge" },
    operations: { name: "Operations", agent: "Operations agent", line: "projects · scheduling · processes" },
    finance: { name: "Finance", agent: "Finance agent", line: "invoices · payments · cash" },
    admin: { name: "Back office", agent: "Back office agent", line: "documents · contracts · deadlines" },
    people: { name: "People", agent: "People agent", line: "hiring · onboarding · leave" },
    insights: { name: "Insights", agent: "Insights agent", line: "metrics · reports · market" },
  },

  hero: {
    titleA: "Your company keeps working.",
    titleB: "Even after your team clocks out.",
    sub: `${PRODUCT} gives every department its own AI agent. It knows your company, works inside your apps and runs recurring jobs on a schedule. Anything that leaves your business waits for your approval first.`,
    cta: "Book a demo",
    cta2: "How it works",
    try: "Try:",
    placeholder: "Ask your company …",
    send: "Send",
    searching: "Searching {n} sources",
    meta: "{n} sources · 1.4s",
    asked: "You asked",
    statusAsking: "Asking",
    statusThinking: "Thinking",
    statusAnswering: "Answering …",
    statusDone: "Answered in 1.4s",
    caption: "COMPANY KNOWLEDGE",
    demos: [
      {
        dept: "sales",
        q: "What did we quote Müller GmbH?",
        tools: ["googledrive", "gmail", "hubspot"],
        a: "On 12 September, quote A-2041 for €18,400 went to Müller GmbH [1]. Mr Kaya followed up on the 19th [2], and the deal is marked “negotiation” in HubSpot [3].",
        sources: [["googledrive", "Quote A-2041.pdf"], ["gmail", "Re: Your quote"], ["hubspot", "Deal · Müller GmbH"]],
      },
      {
        dept: "service",
        q: "What were the most common questions this week?",
        tools: ["zendesk", "gmail", "notion"],
        a: "Most were about delivery times (41 requests) [1] and invoice copies (23) [2]. Both already have answers in your knowledge base [3].",
        sources: [["zendesk", "Tickets · week 45"], ["gmail", "Support inbox"], ["notion", "Internal FAQ"]],
      },
      {
        dept: "finance",
        q: "Which invoices are more than 30 days overdue?",
        tools: ["datev", "stripe", "gmail"],
        a: "Six invoices are more than 30 days overdue, €21,300 in total [1]. Two clients already had a reminder [2]. The remaining reminders are drafted and waiting for your approval.",
        sources: [["datev", "Open items"], ["gmail", "Payment reminders"]],
      },
      {
        dept: "marketing",
        q: "Which post drove the most enquiries last month?",
        tools: ["googleanalytics", "linkedin", "mailchimp"],
        a: "The warehouse automation case study drove 38 of 112 enquiries [1]. LinkedIn posts with a client quote got twice the clicks [2], and the October newsletter added 21 more [3].",
        sources: [["googleanalytics", "Enquiries · October"], ["linkedin", "Post analytics"], ["mailchimp", "October newsletter"]],
      },
    ],
  },

  band: { label: "Works with the tools you already use" },

  compare: {
    eyebrow: `Without and with ${PRODUCT}`,
    title: "Everything in one place.\nAnd every agent knows you.",
    sub: `Without ${PRODUCT} your work is spread across many websites and AI providers, and every AI starts from zero. With ${PRODUCT} all agents work in one place and share the same company knowledge.`,
    off: `Without ${PRODUCT}`,
    on: `With ${PRODUCT}`,
    you: "You",
    greet: "How can I help?",
    context: "Quick context on our company: we are …",
    explained: "Company explained {n}×",
    agents: "8 agents",
    memory: "Shared company knowledge",
    facts: ["Who you are", "What your company does", "Your files and templates", "What you teach the agents"],
    models: "AI models",
    tools: "Your tools",
    offList: [
      ["Every AI in its own tab.", "ChatGPT here, Claude there, plus mail, CRM and spreadsheets."],
      ["Starting over every time.", "Each new chat starts from zero, so you explain your company again."],
      ["No overview.", "Who asked what, which answer is right, where is that file?"],
    ],
    onList: [
      ["One place for everything.", "All agents, AI models and tools in one window."],
      ["One memory for every agent.", "Every agent knows who you are and what your company does."],
      ["The overview at a glance.", "See which agent is working on what right now."],
    ],
  },

  how: {
    eyebrow: "How it works",
    title: "Connect. Set the jobs. Let it run.",
    connectLabel: "Connect your apps",
    connect: "Connect",
    connected: "Connected",
    auditLabel: "Setting up departments",
    audited: "{n} of 8 set up",
    workLabel: "Agents at work",
    status: { queued: "Queued", working: "Working", done: "Done" },
    workRows: [
      { dept: "sales", job: "Write openers", result: "12 drafts written" },
      { dept: "finance", job: "Prepare reminders", result: "6 reminders ready" },
      { dept: "service", job: "Answer tickets", result: "18 replies drafted" },
    ],
    steps: [
      { title: "Connect your apps", text: "Connect your inbox, files, CRM and accounting in a few clicks. Your documents, emails and website become the company knowledge every agent works from." },
      { title: "Set the jobs", text: "Tell an agent in the chat what it should take care of. That becomes a job that runs on a schedule or whenever a new email or file arrives." },
      { title: "Let the agents work", text: "The agents do their jobs and show you anything that is about to go out. You approve, edit or reject it." },
    ],
  },

  features: {
    eyebrow: `What ${PRODUCT} does`,
    title: "Knows your company.\nDoes the work.",
    answers: {
      title: "Answers with sources.",
      text: "Ask anything about your business. Under every answer you see the file, email or record it came from.",
      q: "What payment terms did we agree with Becker & Sons?",
      steps: [["googledrive", "Searched Google Drive", "14 files"], ["gmail", "Read the renewal thread", "6 emails"], ["datev", "Checked invoices in DATEV", "2 records"]],
      answered: "Answered from 3 sources",
      a: "Net 30, with 2% off for payment within 10 days [1]. That applies since the March renewal [2], and the last two invoices were paid on time [3].",
      sources: [["Master agreement v3.pdf", "Page 4"], ["Re: Renewal", "12 March"], ["INV-2207, INV-2231", "DATEV"]],
      followup: "Ask a follow-up …",
    },
    agents: {
      title: "An agent for every department.",
      text: "Each agent has its own tone, rules and department knowledge. A central agent keeps the overview and hands tasks to the right one.",
      running: "Running",
      skills: "jobs",
      counts: [18, 14, 16, 15, 17, 12, 10, 11],
    },
    models: {
      title: "The right model for every agent.",
      text: "Each agent gets the model that suits its work, plus up to three fallback models. If one provider goes down, the agent carries on with the next.",
      label: "Model for the finance agent",
      more: "+ up to 3 fallback models",
      runs: "Runs this month",
      runsCount: "1,284",
    },
    spend: {
      title: "Full cost control.",
      text: "Set a monthly budget and see in euros what each department spends. Once the budget is used up, the agents stop.",
      of: "of €600 this month",
      pause: "Pause at limit",
    },
    skills: {
      title: "Jobs in your own words.",
      text: "Describe in the chat what needs doing. The agent turns it into a job and asks when it should run.",
      tag: "Sales · New job",
      name: "Due follow-ups",
      rows: [["WHEN", "Every weekday at 8 am"], ["DO", "Check open contacts, draft follow-up emails"], ["THEN", "Put each email up for approval"]],
    },
    briefing: {
      title: "A daily briefing for everyone.",
      text: "Every morning each person sees what the agents finished, what is waiting for approval, and which meetings and emails are coming up. It can also arrive by email.",
      from: "Daily briefing",
      time: "Tue, 7:30",
      hello: "Good morning, Sam.",
      rows: [["Approvals waiting for you", "3"], ["Runs finished overnight", "12"], ["Meetings today", "2"], ["Important emails", "5"], ["Yesterday's meeting summarised", "1"]],
    },
    private: {
      title: "Every app for the right people only.",
      text: "For each app you decide who may use it: everyone, admins only or specific departments. Private chats are visible only to the person who started them.",
      connecting: "Setting up …",
      rows: [["gmail", "info@yourcompany.com", "Everyone", "all"], ["hubspot", "CRM", "Sales", "lock"], ["datev", "Accounting", "Finance", "lock"], ["stripe", "Payments", "Admins only", "lock"], ["linkedin", "Company page", "Marketing", "lock"]],
    },
    providers: {
      title: "Any AI provider. Local AI too.",
      text: "Claude, GPT, Gemini, Mistral or an open model on your own server: you are not tied to any provider. With local AI, your data never leaves the building.",
      cloud: "Cloud providers",
      local: "Your server",
      cloudRows: [["claude", "Anthropic"], ["openai", "OpenAI"], ["gemini", "Google"], ["mistral", "Mistral AI"]],
      localRows: ["Llama", "Qwen", "Gemma", "Mistral"],
      localSub: "Open model, runs on your hardware",
      cloudNote: "Switch provider per agent",
      localNote: "No data leaves the building",
    },
  },

  team: {
    eyebrow: "Agents",
    title: "Meet your team.",
    sub: "One agent per department, each with its own jobs. Pick a department and a job, then watch the agent work.",
    startWith: "Start with",
    jobsToRun: "Jobs to run",
    worksWith: "Works with",
    used: "Used",
    working: "Working …",
    done: "Done",
    message: "Message the {agent}",
    user: "SL",
    depts: {
      sales: {
        more: ["Turn enquiries into leads", "Chase open quotes", "Keep the CRM up to date", "Summarise call notes"],
        tools: ["hubspot", "linkedin", "gmail", "googlesheets"],
        jobs: [
          { title: "Build a target account list", prompt: "Find trade businesses in Hamburg with 20 to 80 staff.", steps: [["linkedin", "Searched LinkedIn and company records", "214 firms"], ["hubspot", "Matched against your ideal customer", "48 matches"]], a: "48 businesses fit your ideal customer [1], and 31 have a named decision maker [2].", result: "Target list ready", lines: ["48 accounts, 31 with a contact", "Saved to HubSpot · Q4 targets"] },
          { title: "Write personalised openers", prompt: "Write openers for the Q4 target accounts.", steps: [["hubspot", "Loaded targets from HubSpot", "48 accounts"], ["googledocs", "Drafted in your tone of voice", "48 drafts"]], a: "Each message picks up a recent project of the business [1] and follows your outreach playbook [2].", result: "48 drafts ready", lines: ["Ready for review in HubSpot sequences", "“We noticed your harbour renovation …”"] },
          { title: "Run follow-up sequences", prompt: "Follow up with everyone who hasn't replied in 5 days.", steps: [["gmail", "Checked every open thread", "63 threads"], ["hubspot", "Scheduled follow-ups", "19 contacts"]], a: "19 contacts get a second message [1]. The sequence stops the moment someone replies [2].", result: "19 follow-ups scheduled", lines: ["Sends Tue to Thu, 9 to 11 am", "Stops on any reply"] },
        ],
      },
      marketing: {
        more: ["Write a LinkedIn post", "Collect customer quotes", "Check website copy", "Find post topics"],
        tools: ["linkedin", "mailchimp", "googleanalytics", "meta"],
        jobs: [
          { title: "Plan the week's posts", prompt: "Plan five LinkedIn posts about our new case study.", steps: [["googledrive", "Read the case study and client quotes", "3 documents"], ["linkedin", "Found the best posting times", "90 days"]], a: "Five posts with different hooks are drafted [1], scheduled for your highest-reach times [2].", result: "5 posts scheduled", lines: ["Mon to Fri, 8:30 am", "Waiting for your approval"] },
          { title: "Draft the newsletter", prompt: "Draft the November newsletter from this month's news.", steps: [["notion", "Collected news from Notion", "7 entries"], ["mailchimp", "Prepared template and list", "1,240 recipients"]], a: "The newsletter covers three topics with a clear call to book an intro call [1]. Two subject lines are ready for an A/B test [2].", result: "Newsletter draft ready", lines: ["2 subject lines to test", "Scheduled: Tue, 10 am"] },
          { title: "Review campaigns", prompt: "Which campaign performed best in October?", steps: [["googleanalytics", "Grouped enquiries by source", "112 enquiries"], ["meta", "Matched ad spend", "4 campaigns"]], a: "The case study campaign led at €9.80 per enquiry [1]; brand ads cost almost three times as much [2].", result: "Report ready", lines: ["Suggestion: shift budget", "Saved as PDF in Drive"] },
        ],
      },
      service: {
        more: ["Pre-sort emails", "Schedule call-backs", "Keep the FAQ current", "Escalate complaints"],
        tools: ["zendesk", "gmail", "whatsapp", "notion"],
        jobs: [
          { title: "Answer new tickets", prompt: "Answer the tickets that came in overnight.", steps: [["zendesk", "Read new tickets", "23 tickets"], ["notion", "Found matching answers", "18 matches"]], a: "18 tickets have a ready reply from your knowledge base [1]. Five need a person and are assigned to the team [2].", result: "18 replies drafted", lines: ["5 tickets handed to the team", "Avg. response time: 4 minutes"] },
          { title: "Turn common questions into knowledge", prompt: "Which questions are still missing from our FAQ?", steps: [["zendesk", "Grouped the last 30 days of tickets", "412 tickets"], ["notion", "Compared with the FAQ", "26 articles"]], a: "Seven common questions have no article yet [1]. Drafts are waiting in Notion for review [2].", result: "7 new FAQ articles", lines: ["Drafts in Notion", "Covers 14% of tickets"] },
          { title: "Reply to reviews", prompt: "Reply to the new Google reviews.", steps: [["gmail", "Collected new reviews", "9 reviews"], ["notion", "Applied your tone guide", "1 guide"]], a: "All nine reviews have a personal reply [1]. The two critical ones are flagged for you [2].", result: "9 replies drafted", lines: ["2 critical for review", "7 ready to approve"] },
        ],
      },
      operations: {
        more: ["Coordinate appointments", "Reorder materials", "Share meeting notes", "Track deadlines"],
        tools: ["asana", "googlecalendar", "slack", "googlesheets"],
        jobs: [
          { title: "Set up a new project", prompt: "Set up the project for Müller GmbH.", steps: [["asana", "Applied the project template", "12 tasks"], ["googlecalendar", "Booked the kickoff", "Tue, 10 am"]], a: "The project is set up with every task and owner [1]. The kickoff is in everyone's calendar [2].", result: "Project ready", lines: ["12 tasks assigned", "Kickoff: Tuesday, 10 am"] },
          { title: "Send weekly status updates", prompt: "Send clients their weekly status.", steps: [["asana", "Checked progress on every project", "8 projects"], ["gmail", "Wrote the updates", "8 emails"]], a: "Every client gets a short update with what's done and what's next [1]. Two delays are named openly [2].", result: "8 updates ready", lines: ["2 delays flagged", "Sends after your approval"] },
          { title: "Spot bottlenecks", prompt: "Where are things stuck this week?", steps: [["asana", "Looked for overdue tasks", "14 tasks"], ["slack", "Read team questions", "3 channels"]], a: "Three projects are waiting on materials [1] and two on client sign-off [2]. The owners have been told.", result: "Bottleneck overview ready", lines: ["5 projects affected", "Shared in Slack"] },
        ],
      },
      finance: {
        more: ["Check incoming payments", "Match receipts", "Create invoices", "Plan cash flow"],
        tools: ["datev", "stripe", "gmail", "googlesheets"],
        jobs: [
          { title: "Chase overdue invoices", prompt: "Chase every invoice that's more than 30 days overdue.", steps: [["datev", "Checked open items in DATEV", "14 invoices"], ["gmail", "Read past reminders", "6 threads"]], a: "Six invoices are more than 30 days overdue, €21,300 in total [1]. Reminders are drafted in your tone and send from your own inbox [2].", result: "6 reminders drafted", lines: ["€21,300 outstanding", "Sent from your own inbox"] },
          { title: "Report margin by client", prompt: "What was our margin per client in October?", steps: [["datev", "Matched revenue and costs", "38 clients"], ["googlesheets", "Loaded hours from time tracking", "1,120 hrs"]], a: "Average margin was 34% [1]. Three clients are below 15%, mostly due to unplanned extra hours [2].", result: "Margin report ready", lines: ["3 clients below 15%", "Saved as a sheet in Drive"] },
          { title: "Prepare the month-end close", prompt: "Prepare the October month-end close.", steps: [["stripe", "Matched payouts with the bank", "412 transactions"], ["datev", "Matched receipts", "389 receipts"]], a: "412 transactions are matched [1]. Three receipts are still missing, including a €2,400 Stripe payout [2].", result: "Close prepared", lines: ["3 items to review", "Report sent to your accountant"] },
        ],
      },
      admin: {
        more: ["File contracts", "Send deadline reminders", "Fill in forms", "Route incoming mail"],
        tools: ["googledrive", "docusign", "outlook", "notion"],
        jobs: [
          { title: "Sort incoming mail", prompt: "Sort today's scanned mail.", steps: [["googledrive", "Read and recognised scans", "27 documents"], ["outlook", "Routed to the right people", "6 people"]], a: "All 27 documents are recognised and filed [1]. Two letters have a deadline and sit at the top of your list [2].", result: "Mail routed", lines: ["2 deadlines flagged", "Filed in your folder structure"] },
          { title: "Watch contract deadlines", prompt: "Which contracts expire in the next 90 days?", steps: [["googledrive", "Searched contracts", "64 contracts"], ["notion", "Updated the deadline list", "5 deadlines"]], a: "Five contracts expire in the next 90 days [1]; for two, the notice period ends in three weeks [2].", result: "Deadline overview ready", lines: ["2 urgent", "Reminders in your calendar"] },
          { title: "Send a quote for signature", prompt: "Send quote A-2041 for signature.", steps: [["googledrive", "Found the final version", "Quote A-2041"], ["docusign", "Created the signing envelope", "2 signers"]], a: "The quote is out for e-signature [1]. You'll hear as soon as both sides have signed [2].", result: "Sent for signature", lines: ["2 signers", "Reminder after 3 days"] },
        ],
      },
      people: {
        more: ["Write job ads", "Reply to applicants", "Record leave", "Draft references"],
        tools: ["personio", "gmail", "googlecalendar", "notion"],
        jobs: [
          { title: "Pre-screen applications", prompt: "Pre-screen applications for the project lead role.", steps: [["personio", "Read applications", "37 applications"], ["notion", "Compared with the role profile", "1 profile"]], a: "Nine applicants meet every must-have [1]. Each has a short summary with strengths and open questions [2].", result: "9 candidates suggested", lines: ["Summaries in Personio", "The decision stays with you"] },
          { title: "Prepare onboarding", prompt: "Prepare onboarding for Lena starting 1 December.", steps: [["notion", "Created the onboarding plan", "14 steps"], ["googlecalendar", "Booked intro sessions", "5 sessions"]], a: "Lena's first two weeks are planned [1]. Accounts are requested and the team is informed [2].", result: "Onboarding ready", lines: ["5 intro sessions", "Accounts requested"] },
          { title: "Answer leave questions", prompt: "How many leave days does the team have left?", steps: [["personio", "Read leave balances", "22 people"], ["googlecalendar", "Checked planned absences", "December"]], a: "On average, 6 days are left [1]. In the week before Christmas, 9 of 22 people are already off [2].", result: "Overview ready", lines: ["Gap in week 51", "Note sent to team leads"] },
        ],
      },
      insights: {
        more: ["Report daily numbers", "Analyse surveys", "Watch market prices", "Build the monthly report"],
        tools: ["googleanalytics", "googlesheets", "hubspot", "postgresql"],
        jobs: [
          { title: "Weekly report for leadership", prompt: "Create the weekly report for leadership.", steps: [["hubspot", "Loaded pipeline and wins", "42 deals"], ["googlesheets", "Combined the metrics", "4 sources"]], a: "Revenue is 8% above plan [1] and the pipeline grew by €60,000 [2]. Worth noting: response time in service went up [3].", result: "Weekly report ready", lines: ["1 page, 6 metrics", "By email at 8 am"] },
          { title: "Watch competitors", prompt: "What did our competitors change this month?", steps: [["googledocs", "Compared websites and price lists", "5 vendors"], ["linkedin", "Collected news", "12 updates"]], a: "Two vendors raised their prices [1], and one now offers a package for trade businesses [2].", result: "Competitor update ready", lines: ["2 price changes", "1 new offer"] },
          { title: "Explain a change", prompt: "Why did enquiries drop in October?", steps: [["googleanalytics", "Compared visitors and sources", "2 months"], ["postgresql", "Loaded enquiries from the database", "1,904 rows"]], a: "Almost the entire drop comes from Google Ads, paused on 9 October [1]. Organic enquiries actually went up [2].", result: "Cause found", lines: ["Ads paused since 9 Oct", "Organic +12%"] },
        ],
      },
    },
  },

  integrations: {
    eyebrow: "Integrations",
    title: "Connects to the tools you already use.",
    sub: "Grouped by what they do. If an app is missing, add it as your own connector or let us do it for you.",
    all: "All",
    cats: {
      project: "Projects", finance: "Finance", mail: "Email", comms: "Communication", crm: "CRM & support",
      storage: "Storage", docs: "Docs", scheduling: "Scheduling & forms", marketing: "Marketing & shop", data: "Data & automation",
    },
    prev: "Previous",
    next: "Next",
    page: "Page {n}",
    missingTitle: "Don't see yours?",
    missingText: "Tell us which one you use. We build the connector.",
    missingCta: "Request a connector",
  },

  founder: {
    eyebrow: "About us",
    title: "The person accountable for your outcome.",
    name: "Ali Alizadeh",
    role: "Founder",
    bio: [
      "Ali Alizadeh founded Solvomind in Hamburg and looks after every project personally, from the first analysis to day-to-day operation.",
      "That gives you one contact who knows your business, builds the solution and stays reachable after launch.",
    ],
    principles: {
      eyebrow: "Principles",
      title: "What you can hold us to.",
      items: [
        ["A direct line", "You always talk to the person building your project. By phone, email or video."],
        ["On your systems", "We build on the tools you already use instead of starting from scratch."],
        ["A person approves", "AI handles the routine. Someone on your team always confirms the decisions that matter."],
        ["Success defined up front", "Before we start, we agree together on how success is measured."],
      ],
      cta: "Book an intro call",
    },
  },

  data: {
    eyebrow: "Your data",
    title: "Your data stays yours.",
    items: [
      ["Never used for training", "Your content is never used to train AI models."],
      ["Separate per company", "Every company has its own company knowledge, kept apart from everyone else."],
      ["GDPR & EU processing", "Processed to European data protection standards, in your own environment if you like."],
      ["A person approves", "Someone on your team always confirms the steps that matter."],
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    items: [
      [`What is ${PRODUCT}?`, `With ${PRODUCT}, AI agents work in the background of your company. Each department gets its own agent. It accesses your connected systems, such as email, CRM, accounting and files, and does the jobs you described to it on its own. Everything stays transparent: you see every step, and nothing goes out before a person has approved it.`],
      ["How does an agent do a job?", "You describe the job in plain sentences, for example: \"Check open invoices every morning and prepare payment reminders.\" The agent then works on a schedule or whenever a new email or file arrives. It reads your systems, uses your company knowledge and backs every answer with a source. It brings the result to you for approval."],
      ["Which AI does it use?", `You decide. ${PRODUCT} works with Claude, GPT, Gemini, Mistral and other providers, including open models on your own server. For each agent you pick a model and up to three fallbacks.`],
      ["What can the agents do without me?", "Read, search and write drafts. Anything that changes something or leaves your business, such as an email, a post or a CRM entry, waits for your approval first. Scheduled jobs always ask. Every action is logged, and your daily briefing shows what is done and what is waiting for you."],
      ["How do I keep costs under control?", "Every answer shows what it cost, in euros. You set a monthly budget for the whole company and for individual agents. Once it is used up, the agents stop."],
      ["What happens to our data?", "Your data is never used to train AI models. Every company has its own company knowledge, kept separate. If you want everything in-house, run Solvo OS on your own server. We set that up for you."],
      ["Do we need technical knowledge?", `No. You create agents and jobs in the chat, in plain sentences. If you would like help with setup, ${COMPANY} takes care of it.`],
    ],
    more: "More questions?",
    moreCta: "Write to us",
  },

  final: {
    title: `Ready for your own ${PRODUCT}?`,
    sub: `In 15 minutes we show you ${PRODUCT} and look at which jobs your agents could take on first.`,
    cta: "Book a demo",
    cta2: "Send a message",
    foot: "Free · 15 minutes · by video",
  },

  contact: {
    eyebrow: "Demo",
    title: "Pick a time that suits you.",
    sub: "15 minutes by video, free and with no strings attached. You get a confirmation with the call link right after booking.",
    alt: "No suitable slot? Email us directly:",
  },

  origin: {
    eyebrow: "Who is behind it",
    title: `${PRODUCT} is made by ${COMPANY}.`,
    text: [
      `${COMPANY} is an AI agency from Hamburg that builds tailored AI solutions for businesses. ${PRODUCT} is our own product, and we use it every day in marketing, sales and accounting.`,
      `Need something built for you, or want to run ${PRODUCT} on your own server? Talk to us.`,
    ],
    cta: `More about ${COMPANY}`,
  },

  reviews: {
    eyebrow: "Client reviews",
    title: "What clients say about working with us.",
    count: "{n} reviews on Google",
    source: "Google review (German)",
    view: "View",
    all: "All reviews on Google",
    notice: "From Google Maps, sorted by relevance. Google does not verify reviews.",
    open: "“",
    close: "”",
  },

  agency: {
    hero: {
      eyebrow: "AI agency from Hamburg",
      titleA: "Tailored AI solutions",
      titleB: "for your business.",
      sub: "We look at where your company loses time and build the AI solution that fits your workflows and systems. From the first analysis to day-to-day operation.",
      cta: "Free intro call",
      cta2: "See services",
    },
    services: {
      eyebrow: "Services",
      title: "What we take off your plate.",
      sub: "From the first analysis to day-to-day operation, with one person you can call.",
      items: [
        ["Process analysis", "We go through your workflows department by department and show you where AI really saves time, and where it does not pay off.", "Workflows · Systems · Priorities"],
        ["Tailored AI solutions", "We build around the tools you already use, so your team does not have to learn anything new to benefit.", "Email · Customer enquiries · Scheduling · Outreach"],
        [`${PRODUCT} on your server`, `${PRODUCT} runs on your own infrastructure with the AI you choose, including open models without any cloud. Your data stays in the building.`, "Own server · Own AI · Own company knowledge"],
        ["Rollout and support", "We set everything up, show your team how to work with it, and stay reachable when new tasks come along.", "Setup · Training · Ongoing development"],
      ],
    },
    product: {
      eyebrow: "Our product",
      title: `${PRODUCT}: an AI agent for every department.`,
      text: `${PRODUCT} brings your company knowledge together and gives every department its own AI agent. It works in your apps and runs recurring jobs on a schedule. Anything that leaves the company needs your approval first.`,
      cta: `See ${PRODUCT}`,
    },
    method: {
      eyebrow: "Process",
      title: "From the first call to day-to-day operation.",
      steps: [
        ["Intro call", "15 minutes, free", "You tell us where things get stuck. We tell you honestly whether and how AI can help."],
        ["Analysis", "", "We look at your workflows and systems and agree together on how success will be measured."],
        ["Build", "", "We build the solution into your systems and test it together with your team."],
        ["Operation", "", "Your team works with the solution. When a new task comes up, we extend it."],
      ],
      cta: "Book an intro call",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions, answered.",
      items: [
        [`How is this different from ${PRODUCT}?`, `${PRODUCT} is our product: AI agents that do your departments' jobs in the background, with your approval. You set it up and use it yourself. As an agency we build tailored AI solutions for you: connections to your systems, your own AI agents, or ${PRODUCT} on your own server.`],
        ["How long does it take?", "That depends on the scope. In the free intro call we look at what you have in mind and then tell you how long it will realistically take."],
        ["Does it work with our software?", "In most cases, yes. We connect CRM, calendars, accounting, phone systems and internal databases. If a connector is missing, we build it."],
        ["Do we need technical knowledge?", "No. We handle design, development and setup. You know how you work, we take care of the rest."],
        ["How safe is our data?", "You decide where your data is processed: with local AI models on your own servers or with European cloud services. Every access stays traceable, and your data is never used to train AI models."],
        ["What does it cost?", "The intro call is free. After that, you get a fixed proposal for each step, with no hidden costs."],
      ],
      more: "More questions?",
      moreCta: "Write to us",
    },
    contact: {
      eyebrow: "Intro call",
      title: "Let's talk about how you work.",
      sub: "15 minutes by video, free and with no strings attached. You get a confirmation with the call link right after booking.",
      alt: "No suitable slot? Email us directly:",
    },
  },

  consent: {
    title: "Privacy settings",
    text: "This website uses no tracking and no advertising cookies. Our booking calendar is provided by Cal.com and only loads with your consent. Cal.com may then set cookies and transfer data such as your IP address, including to the USA. You can change your choice at any time via “Cookie settings” in the footer.",
    privacy: "Read the privacy policy",
    necessary: "Necessary only",
    all: "Accept all",
    calTitle: "Load the booking calendar",
    calText: "The calendar is provided by Cal.com. Loading it transfers data such as your IP address to Cal.com, including to the USA.",
    calLoad: "Load calendar",
  },

  footer: {
    claim: `${COMPANY} builds tailored AI solutions for businesses. Our product ${PRODUCT} gives every department its own AI agent.`,
    product: PRODUCT,
    company: COMPANY,
    legal: "Legal",
    follow: "Follow",
    links: {
      platform: "Platform", how: "How it works", integrations: "Integrations", agents: "Agents",
      services: "Services", about: "About us", faq: "FAQ", contact: "Contact", imprint: "Legal notice", privacy: "Privacy",
      guide: "Guides (German)",
    },
    rights: "All rights reserved.",
    made: "Made in Hamburg.",
    cookies: "Cookie settings",
  },

  legal: {
    back: "Back",
    badge: "Legal",
    germanOnly: "This page is provided in German, which is the legally binding version.",
  },
};
