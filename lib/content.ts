export const site = {
  name: "Renov Reach",
  domain: "renovreach.com",
  url: "https://renovreach.com",
  email: "contact@renovreach.com",
  tagline: "Your website, local SEO and follow-up in one plan.",
  description:
    "Renov Reach gives contractors and local service businesses one monthly plan: a professional website, local SEO, missed-call text-back, review requests, quote forms and a lead CRM.",
  price: 347,
  setupFee: 0,
};

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  icon: string;
  short: string;
  headline: string;
  description: string;
  benefit: string;
  features: string[];
  demo: string;
};

export const services: Service[] = [
  {
    slug: "website-design",
    title: "Website Design & Development",
    navTitle: "Website Design",
    icon: "layout",
    short: "A fast site that turns visitors into quote requests.",
    headline: "A website that books work.",
    description:
      "A fast, mobile-first site built to turn visitors into quote requests.",
    benefit: "Fast, credible, mobile-first",
    features: [
      "Custom design",
      "Service pages",
      "Service-area pages",
      "Quote forms",
    ],
    demo: "website",
  },
  {
    slug: "local-seo",
    title: "Local SEO & Google Business Profile",
    navTitle: "Local SEO",
    icon: "map-pin",
    short: "Get found when nearby customers search your trade.",
    headline: "Be the local result.",
    description: "Better listings and page structure so nearby customers find you.",
    benefit: "Found in local search",
    features: [
      "Google profile setup",
      "Local keywords",
      "Page structure",
      "Visibility reporting",
    ],
    demo: "seo",
  },
  {
    slug: "seo-blog-content",
    title: "Weekly SEO Blog Content",
    navTitle: "Blog Content",
    icon: "pen-line",
    short: "Weekly articles that answer real customer questions.",
    headline: "Content every week.",
    description: "Weekly researched articles that answer the questions your customers ask.",
    benefit: "Fresh content, handled",
    features: ["Topic research", "Weekly articles", "Titles and meta", "Internal links"],
    demo: "blog",
  },
  {
    slug: "missed-call-text-back",
    title: "Missed-Call Text Automation",
    navTitle: "Missed-Call Text-Back",
    icon: "phone-missed",
    short: "Automatic text back when you cannot answer.",
    headline: "Never lose a missed call.",
    description: "An automatic text keeps the conversation alive when you cannot pick up.",
    benefit: "Missed calls answered",
    features: [
      "Automatic text-back",
      "Custom wording",
      "Replies in one thread",
      "Instant lead alerts",
    ],
    demo: "missed-call",
  },
  {
    slug: "google-review-automation",
    title: "Automated Google Review Requests",
    navTitle: "Review Requests",
    icon: "star",
    short: "Ask every happy customer for a Google review.",
    headline: "Reviews on autopilot.",
    description: "A simple request flow that points happy customers to your Google page.",
    benefit: "More review requests sent",
    features: [
      "Automatic requests",
      "Google review link",
      "Timing rules",
      "Opt-out handling",
    ],
    demo: "reviews",
  },
  {
    slug: "quote-request-forms",
    title: "Lead Capture & Quote Request Forms",
    navTitle: "Quote Forms",
    icon: "file-text",
    short: "Forms that collect the details before you call.",
    headline: "Better details, faster quotes.",
    description: "Short forms that collect the job details before you pick up the phone.",
    benefit: "Fewer back-and-forth messages",
    features: ["Custom forms", "Validation", "Photo uploads", "CRM routing"],
    demo: "quote",
  },
  {
    slug: "crm-unified-inbox",
    title: "CRM & Centralized Inbox",
    navTitle: "CRM & Inbox",
    icon: "inbox",
    short: "Every lead and message in one inbox.",
    headline: "One inbox for every lead.",
    description: "Website inquiries, texts and call records land in one place.",
    benefit: "Nothing gets lost",
    features: [
      "SMS conversations",
      "Website inquiries",
      "Call records",
      "Pipeline stages",
    ],
    demo: "crm",
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance & Ongoing Support",
    navTitle: "Maintenance",
    icon: "wrench",
    short: "Hosting, updates and edits handled for you.",
    headline: "Your site stays current.",
    description: "We host, update and edit your site so it stays current.",
    benefit: "Hosting and edits included",
    features: ["Hosting", "Content edits", "Monitoring", "Email support"],
    demo: "maintenance",
  },
];

export const planIncludes = [
  "Business website",
  "Mobile-first design",
  "Hosting and management",
  "Local SEO",
  "Google profile optimization",
  "Weekly blog content",
  "Missed-call text-back",
  "Review requests",
  "Quote forms",
  "Lead CRM",
  "One inbox",
  "Edits and support",
];

export const problems = [
  {
    icon: "monitor-x",
    title: "Outdated website",
    body: "Slow, dated pages send visitors back to search.",
  },
  {
    icon: "search-x",
    title: "Weak local visibility",
    body: "Incomplete listings hide you from nearby customers.",
  },
  {
    icon: "phone-missed",
    title: "Missed calls",
    body: "You are on site. The caller dials the next number.",
  },
  {
    icon: "clock",
    title: "Slow follow-up",
    body: "A lead that waits a day is already gone.",
  },
  {
    icon: "star",
    title: "No review requests",
    body: "Happy customers are never asked to say so.",
  },
  {
    icon: "layers",
    title: "Leads everywhere",
    body: "Texts, forms and voicemails in five places.",
  },
];

export const steps = [
  {
    number: "01",
    title: "Tell us your business",
    body: "A 15-minute call.",
  },
  {
    number: "02",
    title: "We build it",
    body: "Site, forms and automation.",
  },
  {
    number: "03",
    title: "Launch and connect",
    body: "Calls and forms go live.",
  },
  {
    number: "04",
    title: "We keep it working",
    body: "Content, edits and reviews.",
  },
];

export type Faq = { q: string; a: string; group: string };

export const faqs: Faq[] = [
  {
    group: "Website",
    q: "What is in the website build?",
    a: "A homepage, service pages, a contact page, quote forms and click-to-call links. Design, build and hosting are all in the plan.",
  },
  {
    group: "Website",
    q: "Do I need to send photos?",
    a: "You can send photos of completed work. If you do not have any, we use clean imagery that fits your trade.",
  },
  {
    group: "Website",
    q: "Who owns the website?",
    a: "Your content, domain and business details stay yours. We handle hosting while you are on the plan.",
  },
  {
    group: "Hosting",
    q: "Is hosting included?",
    a: "Yes. Hosting, SSL, monitoring and routine maintenance are in the $347 monthly plan.",
  },
  {
    group: "SEO",
    q: "Will I rank first on Google?",
    a: "No one can promise a ranking position. We improve your profile, page structure and local content, and report what changed.",
  },
  {
    group: "SEO",
    q: "How long does local SEO take?",
    a: "Months, not weeks. Profile and page fixes usually show first, then broader movement as content builds up.",
  },
  {
    group: "Content",
    q: "What do the articles cover?",
    a: "Questions your customers ask: spotting a problem, what a job involves, seasonal upkeep and local advice.",
  },
  {
    group: "Missed calls",
    q: "How does text-back work?",
    a: "When an eligible call goes unanswered, the system texts the caller. The reply lands in your inbox as a lead.",
  },
  {
    group: "Missed calls",
    q: "Which calls count as missed?",
    a: "Unanswered calls to your business number, using the hours you set. Calls you answer are never texted.",
  },
  {
    group: "Reviews",
    q: "Do you guarantee good reviews?",
    a: "No. We automate the invitation and link to your Google page. What customers write is up to them.",
  },
  {
    group: "Pricing",
    q: "Is there a setup fee?",
    a: "No. The plan is $347 per month with a $0 setup fee, and it includes all eight services.",
  },
  {
    group: "Pricing",
    q: "Are SMS charges included?",
    a: "Yes. SMS and calling usage is included in the $347 monthly plan. No contract, and you can cancel any time.",
  },
  {
    group: "Cancellation",
    q: "Is there a contract?",
    a: "Month to month. Cancel in writing before your next billing date. We help you export your data.",
  },
];
