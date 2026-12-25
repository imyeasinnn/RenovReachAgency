/**
 * Content for the marketing pages: eight service pages and five city pages.
 * Every page has its own copy, headings, FAQs and internal links.
 * No page claims an office, customers, rankings or testimonials in these cities.
 */

export type LandingSection = {
  h2: string;
  paras?: string[];
  bullets?: string[];
};

export type LandingPage = {
  slug: string;
  kind: "service" | "city";
  navLabel: string;
  eyebrow: string;
  title: string;
  h1: string;
  description: string;
  intro: string[];
  sections: LandingSection[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const servicePages: LandingPage[] = [
  {
    slug: "contractor-seo",
    kind: "service",
    navLabel: "Contractor SEO",
    eyebrow: "Contractor SEO",
    title: "Contractor SEO Services for Home Services",
    h1: "Contractor SEO that brings in quote requests, not just visits",
    description:
      "SEO for contractors: service pages, local search, Google Business Profile work and weekly content that helps homeowners find your business and call.",
    intro: [
      "Homeowners search for a trade by problem, not by company name. When the water heater leaks, they type a phrase like \"water heater repair near me\" and call one of the first businesses that looks credible. Contractor SEO is the work of showing up in those searches with a page that answers the question.",
      "Renov Reach builds that page structure, keeps your Google Business Profile accurate, and adds new content every week. You get a record of what changed, and you do not have to learn a dashboard to use it.",
    ],
    sections: [
      {
        h2: "Where contractors usually lose search traffic",
        paras: [
          "Most contractor sites have one page for each service and nothing else. They miss the city, the neighborhood and the specific problem the customer typed. A page titled \"Services\" rarely ranks for \"furnace not heating in winter\".",
          "The second common gap is the Google Business Profile. Incomplete hours, no service list, and an old address send signals that the business may be closed. Small fixes there often move visibility faster than a full website rebuild.",
        ],
        bullets: [
          "One page per service, not one page for all services",
          "Service-area pages with real local content",
          "Accurate categories, hours and services on Google",
          "Page titles and headings that match how people search",
        ],
      },
      {
        h2: "What we do each month",
        paras: [
          "We audit the site and profile, then fix the basics: titles, headings, internal links, page speed and structured data. After that we publish one researched blog post a week that answers a question your customers ask, and we link it from the right service page.",
          "We report what changed and what we saw in Search Console. We do not promise a position, because no one controls Google's results.",
          "For the standard we work to, read the [service page checklist](/blog/contractor-service-page-seo-checklist) and the guide to [service area pages that are not doorway pages](/blog/contractor-service-area-pages-without-doorway-pages).",
        ],
      },
      {
        h2: "How this fits the $297 plan",
        paras: [
          "Contractor SEO is not a separate invoice. It is part of the monthly plan with your website, hosting, content, quote forms, missed-call text-back, review requests and CRM.",
          "That matters because SEO fails when the site, the profile and the follow-up are handled by three vendors who never speak. One team can fix the page and the phone number on it in the same week.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long before I see results from contractor SEO?",
        a: "Profile and page fixes often show movement in a few weeks. Competitive service terms usually take months. We report changes monthly so you can see progress before rankings move.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No. Nobody can, and anyone who promises it is guessing. We improve the pages and the profile, then measure what happens.",
      },
      {
        q: "Do I need a new website to start SEO?",
        a: "Not always. If your current site is fast and has clear service pages, we can work with it. If it is slow or has one page for everything, we rebuild it inside the same monthly price.",
      },
    ],
    related: ["local-seo-services", "website-design-for-contractors", "home-service-business-marketing"],
  },
  {
    slug: "website-design-for-contractors",
    kind: "service",
    navLabel: "Contractor Website Design",
    eyebrow: "Website design",
    title: "Website Design for Contractors",
    h1: "Website design for contractors that turns visitors into booked jobs",
    description:
      "Contractor website design and development: fast, mobile-first sites with service pages, quote forms, click-to-call and hosting in one $297 monthly plan.",
    intro: [
      "A contractor website has one job: help a homeowner decide to call you. That takes a clear service list, proof that you do the work, and a phone number that is easy to tap on a phone.",
      "We design and build the site, host it, and keep editing it while you are on the plan. No setup fee, no separate design invoice, no plugin bill.",
    ],
    sections: [
      {
        h2: "What a contractor site needs on every page",
        paras: [
          "The first screen should say what you do and where you do it. The next screen should make it easy to ask for a quote. Everything else supports those two steps.",
          "Most visitors arrive on a phone, often outdoors or in a basement. Large tap targets, short sentences and a form that works with one thumb matter more than a decorative animation.",
        ],
        bullets: [
          "Service name and city in the main heading",
          "Click-to-call and a short quote form above the fold",
          "Photos of real work, with clear alt text",
          "Reviews and license details where they are true",
          "Fast loading on a mobile connection",
        ],
      },
      {
        h2: "Built to be edited after launch",
        paras: [
          "Your prices change, you add a service, you hire a technician. The site should not need a developer for that. We keep the structure simple and make the edits for you as part of the plan.",
          "You keep your domain and your content. If you leave, we help you export the material and point the domain where you want it.",
          "Speed is part of the build, not a later fix. The [core web vitals guide](/blog/contractor-website-speed-core-web-vitals) explains the three numbers we design to, and the [service page checklist](/blog/contractor-service-page-seo-checklist) covers what each page needs before it goes live.",
        ],
      },
      {
        h2: "Design that fits the trade",
        paras: [
          "A plumbing site and a roofing site should not look the same. We adjust the layout, the photos and the wording to the trade and the customer: emergency work reads differently from a kitchen remodel.",
          "We avoid stock images that show a different kind of business, and we avoid invented badges. If you have a license number or a real review, we show it. If not, we leave it out.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a contractor website take?",
        a: "Most sites are ready for your review two to three weeks after we get your details, photos and service list.",
      },
      {
        q: "Is hosting included?",
        a: "Yes. Hosting, SSL, monitoring and routine maintenance are part of the $297 monthly plan.",
      },
      {
        q: "Can you use the website I already have?",
        a: "Yes. We can keep the design and fix the pages, or rebuild it if the structure is holding you back. We review the current site on the first call.",
      },
    ],
    related: ["contractor-seo", "local-seo-services", "home-service-business-marketing"],
  },
  {
    slug: "plumber-marketing",
    kind: "service",
    navLabel: "Plumber Marketing",
    eyebrow: "Plumber marketing",
    title: "Plumber Marketing for More Booked Jobs",
    h1: "Marketing for plumbers who cannot afford to miss a call",
    description:
      "Plumber marketing that combines a fast website, local SEO, missed-call text-back and automated review requests for one monthly price.",
    intro: [
      "Plumbing work is urgent. A customer with water on the floor calls the first plumber who answers and looks legitimate. That gives you two jobs: be visible at that moment, and answer the call.",
      "Renov Reach handles both. We build the pages homeowners find for emergencies and routine work, then add text-back so an unanswered call still turns into a conversation.",
    ],
    sections: [
      {
        h2: "Emergency searches and planned work need different pages",
        paras: [
          "Someone with a burst pipe searches for a repair now. Someone planning a bathroom refit reads for a week and compares three plumbers. One page cannot serve both well.",
          "We build separate pages for emergency repairs, installations and maintenance, each with the details that help a homeowner choose: response time, service area, license details and what a visit involves.",
        ],
        bullets: [
          "Burst pipe, leak and drain pages",
          "Water heater repair and replacement pages",
          "Repiping and bathroom remodel pages",
          "Service-area pages for the towns you drive to",
        ],
      },
      {
        h2: "Text-back protects the calls you cannot answer",
        paras: [
          "You are under a sink when the phone rings. Missed-call text-back sends a short message to that caller right away, so they know you are real and will get back to them.",
          "The reply, the text thread and the new lead all show up in one inbox connected to your CRM. Nothing sits in a personal phone that only one person can see.",
        ],
      },
      {
        h2: "Reviews that reflect the work",
        paras: [
          "After a job is marked complete, the system texts the customer a direct link to your Google review page. It does not filter out unhappy customers, and it does not write anything for them.",
          "That keeps the process honest and gives future customers a reason to call you instead of the next plumber.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you only work with plumbers?",
        a: "No. We work with plumbing, electrical, HVAC, roofing, remodeling and other home-service businesses. The plan is the same; the content and design change for each trade.",
      },
      {
        q: "What happens when I miss a call?",
        a: "The caller gets an automatic text from your business number. Their reply lands in your inbox with the rest of your leads.",
      },
      {
        q: "Is there a setup fee?",
        a: "No setup fee. The plan is $297 a month, month to month, and you can cancel any time.",
      },
    ],
    related: ["local-seo-services", "contractor-seo", "website-design-for-contractors"],
  },
  {
    slug: "hvac-marketing",
    kind: "service",
    navLabel: "HVAC Marketing",
    eyebrow: "HVAC marketing",
    title: "HVAC Marketing for Every Season",
    h1: "HVAC marketing built around peak season and slow weeks",
    description:
      "HVAC marketing with local SEO, seasonal service pages, missed-call text-back, review requests and a CRM for heating and cooling companies.",
    intro: [
      "HVAC demand swings hard. One week the phone does not stop; three weeks later the schedule has gaps. Marketing that only runs in summer leaves money on the table in the shoulder season.",
      "We build pages for both peaks and the quiet months, then keep local visibility, review requests and follow-up running all year.",
    ],
    sections: [
      {
        h2: "Seasonal pages, ready before the rush",
        paras: [
          "The week a heat wave starts is too late to publish your AC repair page. We plan content around your climate: cooling pages live before summer, heating pages before the first freeze.",
          "Maintenance plans get their own page too. They smooth out slow months and give your team predictable work.",
        ],
        bullets: [
          "AC repair, installation and tune-up pages",
          "Furnace, heat pump and boiler pages",
          "Indoor air quality and ductwork pages",
          "Commercial HVAC pages where you do that work",
        ],
      },
      {
        h2: "Follow-up for a long sales cycle",
        paras: [
          "A full system replacement is a large purchase. Most homeowners get three quotes and decide weeks later. If nobody follows up, the cheapest quote usually wins.",
          "Your CRM keeps every quote request, call and text in one record with a stage, so you can see which estimates are still open and send one reminder.",
          "Missed calls are the other half of that gap. The guide to [missed call text back for HVAC](/blog/missed-call-text-back-for-hvac) covers the message to send and how to set it up.",
        ],
      },
      {
        h2: "Why one team helps in peak season",
        paras: [
          "When the phone volume triples, small gaps become lost jobs: a missed call, a form with no reply, a review request nobody sent. Automated text-back and review requests run without your office staff.",
          "Website edits are included too, so a seasonal promotion or a new service line can go live while your team is on calls.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you write content for both heating and cooling?",
        a: "Yes. We publish weekly blog posts and service pages for both seasons, planned around your local climate and the work you actually do.",
      },
      {
        q: "Do you manage Google Ads?",
        a: "No. Paid ads are not part of the plan. This is website, local SEO, content, automation and CRM work.",
      },
      {
        q: "How does the CRM help an HVAC company?",
        a: "It keeps every quote request, call and text on one customer record with a stage, so open estimates do not get forgotten.",
      },
    ],
    related: ["contractor-seo", "local-seo-services", "home-service-business-marketing"],
  },
  {
    slug: "electrician-marketing",
    kind: "service",
    navLabel: "Electrician Marketing",
    eyebrow: "Electrician marketing",
    title: "Electrician Marketing for More Qualified Calls",
    h1: "Marketing for electricians, from panel upgrades to rewires",
    description:
      "Electrician marketing with a professional website, local SEO, quote forms, missed-call text-back and automated review requests.",
    intro: [
      "Electrical work attracts two very different customers: a homeowner with a dead outlet who wants someone today, and an owner planning a panel upgrade or a rewire who compares three electricians for a month.",
      "Your site and your follow-up have to handle both without making either customer wait.",
    ],
    sections: [
      {
        h2: "Pages that separate small jobs from big projects",
        paras: [
          "Emergency repairs, panel upgrades, EV charger installs and whole-home rewires carry different prices and different questions. Grouping them on one page forces the customer to guess.",
          "We write a page for each service with the details that reduce tire-kicking calls: what the visit includes, typical timelines and what the customer should prepare.",
        ],
        bullets: [
          "Panel replacement and service upgrade pages",
          "EV charger and generator installation pages",
          "Lighting, outlet and troubleshooting pages",
          "Commercial and new-construction pages where relevant",
        ],
      },
      {
        h2: "Qualify leads before they reach your phone",
        paras: [
          "A short quote form asks for the service, the property type and the problem. That lets you sort real projects from quick questions before you call back.",
          "Every submission lands in your CRM with the customer record, so you can follow up once and close the loop.",
        ],
      },
      {
        h2: "Look like the licensed, careful choice",
        paras: [
          "Electrical work is a trust purchase. A clean site with license details, clear service descriptions and recent reviews does more for conversion than a discount banner.",
          "We ask every finished customer for a Google review through an automatic text. What they write is up to them.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the site explain permit and inspection steps?",
        a: "Yes. We write service content that covers permits or inspections where that is part of the work in your area.",
      },
      {
        q: "Do you handle both residential and commercial work?",
        a: "Yes. We can split the site into residential and commercial paths so each customer sees the right services.",
      },
      {
        q: "What if I already have a website?",
        a: "We review it first. Sometimes the pages only need structure and speed fixes; sometimes a rebuild is cheaper than patching.",
      },
    ],
    related: ["contractor-seo", "website-design-for-contractors", "local-seo-services"],
  },
  {
    slug: "roofing-company-marketing",
    kind: "service",
    navLabel: "Roofing Marketing",
    eyebrow: "Roofing marketing",
    title: "Roofing Company Marketing for Qualified Leads",
    h1: "Marketing for roofing companies in storm season and slow months",
    description:
      "Roofing marketing with service pages, local SEO, storm-season content, quote forms, missed-call text-back and review requests.",
    intro: [
      "Roofing leads are expensive and often shared. The company that answers first and looks credible usually gets the inspection. Everything else is a race for second place.",
      "We help you look credible before the call, and make sure the call is answered or texted back within seconds.",
    ],
    sections: [
      {
        h2: "Storm season is a content deadline",
        paras: [
          "After a hail event, searches for roof inspection spike in your area. A business with a clear inspection page, a simple form and working phone links wins those searches; a business with a contact page and a logo does not.",
          "We prepare pages for inspection, repair, replacement and insurance documentation before the season, not during it.",
        ],
        bullets: [
          "Roof inspection and storm damage pages",
          "Repair versus replacement guidance",
          "Insurance claim documentation explained",
          "Service-area pages for the towns you cover",
        ],
      },
      {
        h2: "Stop paying for leads you never call back",
        paras: [
          "A missed call during a storm can be a $15,000 job. Text-back sends the caller a message in seconds, and the thread lands in your inbox with the lead.",
          "Your CRM keeps the lead, the inspection date and the estimate in one place, so follow-up does not depend on one salesperson's memory.",
        ],
      },
      {
        h2: "Reviews do the trust work",
        paras: [
          "Roofing has a trust problem: homeowners worry about storm chasers. Reviews from real local customers are the strongest answer you have.",
          "We automate the request after each completed job. We never filter, script or buy reviews.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you help with storm-season landing pages?",
        a: "Yes. We build inspection and storm damage pages and keep them current, along with weekly content for the searches that follow a storm.",
      },
      {
        q: "Do you guarantee leads?",
        a: "No. We improve visibility and follow-up. We do not promise a lead count or a ranking.",
      },
      {
        q: "Can the site collect insurance details?",
        a: "The quote form can ask about the claim stage and roof age, so your team knows what kind of conversation to expect.",
      },
    ],
    related: ["local-seo-services", "contractor-seo", "website-design-for-contractors"],
  },
  {
    slug: "local-seo-services",
    kind: "service",
    navLabel: "Local SEO Services",
    eyebrow: "Local SEO",
    title: "Local SEO Services for US Contractors",
    h1: "Local SEO services that make nearby customers find you",
    description:
      "Local SEO for contractors: Google Business Profile optimization, Google Maps profile work, local pages, citations, reviews and monthly reporting.",
    intro: [
      "Local search is where home-service work is won. Most jobs come from a short list of nearby businesses, and Google decides who makes that list from signals you can improve.",
      "We work on the three that matter most for a contractor: a complete Google Business Profile, pages that match local searches, and a steady flow of real reviews.",
    ],
    sections: [
      {
        h2: "The Google Business Profile is your front door",
        paras: [
          "Categories, service list, service area, hours, photos and posts all affect whether Google shows your profile for a search. Missing details are common and cheap to fix.",
          "We set the profile up or clean it up, keep the service list accurate, and add photos and posts that show current work. The [Google Business Profile guide](/blog/google-business-profile-for-contractors) covers the fields, the review time on edits and how to answer reviews.",
        ],
        bullets: [
          "Primary and secondary categories",
          "Services and service areas",
          "Hours, contact details and website link",
          "Google Maps profile optimization, photos and posts",
        ],
      },
      {
        h2: "Local pages that say something",
        paras: [
          "A service-area page that repeats the same paragraph with a new city name does not help. We write pages with real local detail: the housing stock, the climate, the problems that come up in that area.",
          "Each page links to related services and to the towns nearby, which helps both readers and crawlers understand the site. The [service area page guide](/blog/contractor-service-area-pages-without-doorway-pages) explains where that work stops being useful and starts being a doorway page.",
        ],
      },
      {
        h2: "Reviews, citations and reporting",
        paras: [
          "We automate review requests after each job and keep your name, address and phone details consistent wherever they appear. Inconsistent details confuse both customers and search engines. The [review request guide](/blog/contractor-review-requests-without-fake-reviews) covers the FTC rule on fake reviews and the honest way to ask.",
          "Each month you get a short report: what changed, what we published, and what we saw in search. No fake benchmarks.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you need access to my Google Business Profile?",
        a: "Yes, we ask for manager access so we can update the profile. You keep ownership of it.",
      },
      {
        q: "Can you fix a suspended profile?",
        a: "We can review the profile and correct likely causes, but reinstatement is decided by Google. We do not promise an outcome.",
      },
      {
        q: "Is local SEO included in the monthly plan?",
        a: "Yes. Local SEO, Google Business Profile work and weekly content are all part of the $297 monthly plan.",
      },
    ],
    related: ["contractor-seo", "plumber-marketing", "home-service-business-marketing"],
  },
  {
    slug: "home-service-business-marketing",
    kind: "service",
    navLabel: "Home Service Marketing",
    eyebrow: "Home service marketing",
    title: "Home Service Marketing: One Simple Plan",
    h1: "Marketing for home-service businesses that do not have a marketing team",
    description:
      "Home service business marketing: website, local SEO, weekly content, missed-call text-back, review requests, forms and CRM for $297 a month.",
    intro: [
      "Most home-service businesses do not need a marketing department. They need a site that loads, a profile that is complete, a phone that gets answered, and a follow-up that happens without nagging.",
      "That is the whole plan. One team, one invoice, one place to see leads.",
    ],
    sections: [
      {
        h2: "Why buying tools one at a time fails",
        paras: [
          "A website from one vendor, SEO from another, a texting app from a third and a spreadsheet for leads adds up to five logins and four people who blame each other. The gaps are where jobs disappear.",
          "We replace that with one monthly plan. The website, the forms, the numbers and the follow-up are built together and fixed by the same team.",
        ],
        bullets: [
          "Website and hosting",
          "Local SEO and Google Business Profile",
          "Weekly blog content",
          "Missed-call text-back",
          "Automated review requests",
          "Quote forms, CRM and one inbox",
          "Edits and support",
        ],
      },
      {
        h2: "What changes in the first month",
        paras: [
          "The first week is a call and a details request. Then we build the site, write the first service pages, set up the profile and connect your business number.",
          "By launch, calls and forms route into one inbox, text-back is live, and review requests start after your next completed jobs. Content continues weekly from there. The [contractor SEO checklist](/blog/contractor-service-page-seo-checklist) shows the standard each page is held to.",
        ],
      },
      {
        h2: "What we will not do",
        paras: [
          "We will not promise a ranking, buy reviews, or show you a report full of numbers that do not affect your phone. We will not lock you into a year-long contract either.",
          "If something is outside the plan, such as paid ads or a custom app, we say so before you sign up.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which trades do you work with?",
        a: "Plumbing, electrical, HVAC, roofing, remodeling, landscaping, cleaning, pest control, painting and similar local service businesses.",
      },
      {
        q: "Do I have to sign a contract?",
        a: "No. The plan is month to month. Cancel in writing before your next billing date and we help you export your content.",
      },
      {
        q: "What does it cost?",
        a: "$297 per month with a $0 setup fee. Hosting, SMS usage and support are included.",
      },
    ],
    related: ["contractor-seo", "local-seo-services", "website-design-for-contractors"],
  },
];

export const cityPages: LandingPage[] = [
  {
    slug: "seo-for-contractors-indianapolis",
    kind: "city",
    navLabel: "Indianapolis, IN",
    eyebrow: "Indianapolis, Indiana",
    title: "SEO for Contractors in Indianapolis, IN",
    h1: "SEO for contractors in Indianapolis, Indiana",
    description:
      "Contractor SEO in Indianapolis: local pages for Marion County and the north-side suburbs, Google Business Profile work and lead follow-up. $297 a month.",
    intro: [
      "Indianapolis is a steady market for the trades: older neighborhoods where pipes, panels and roofs need work, and fast-growing suburbs where new homeowners need a plumber or an electrician they can trust. Search competition is real but local, which means a focused site can compete with bigger companies.",
      "Renov Reach works remotely with contractors in Indianapolis and across Indiana. We do not have an office in the city, and we do not claim one. What we do is build the site, the local pages and the follow-up that turn searches into calls.",
    ],
    sections: [
      {
        h2: "What Indianapolis search looks like",
        paras: [
          "The city spans Marion County and a ring of suburbs with their own search behavior. A customer in Carmel or Fishers often searches with the suburb name, not \"Indianapolis\". A customer near Broad Ripple or Fountain Square is more likely to search the neighborhood or the near-north side.",
          "That means one city page is not enough. We build pages for the places you actually drive to, and write about the housing and weather that drive the work there.",
        ],
        bullets: [
          "Freeze-thaw winters: frozen and burst pipes, sump pump failures",
          "Older housing stock: panel upgrades, knob-and-tube wiring, drain repairs",
          "Hail and wind events: roof inspections and insurance documentation",
          "Suburbs: Carmel, Fishers, Noblesville, Westfield, Greenwood, Avon",
        ],
      },
      {
        h2: "A remote team that still shows up in search",
        paras: [
          "A local page only helps if the business behind it is real to the reader. We do not write invented local stories or fake reviews. We write about the area, the work and the questions homeowners ask there.",
          "Your Google Business Profile stays in your name and uses your real address or service area. We ask for manager access and keep the details consistent with your site.",
        ],
      },
      {
        h2: "What we build for an Indianapolis contractor",
        paras: [
          "A fast site with a page for each service and each suburb you cover, quote forms and click-to-call, plus text-back for missed calls and automatic review requests after the job.",
          "Content is planned around Indiana seasons: frozen pipes in January, AC calls in July, gutters and roofs after spring storms.",
        ],
      },
      {
        h2: "What the $297 plan covers in Indianapolis",
        paras: [
          "It is one price for the whole system: a fast website with a page for each service and each suburb, local SEO and Google Business Profile work, a weekly blog post, missed-call text-back, automatic review requests, quote forms and a lead CRM. $297 a month, $0 setup fee, month to month.",
          "Most Indianapolis contractors start with the trade page that earns the most calls: [plumber marketing](/plumber-marketing), [electrician marketing](/electrician-marketing) or [HVAC marketing](/hvac-marketing). The [blog](/blog) shows the kind of page we write before you buy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you have an office in Indianapolis?",
        a: "No. Renov Reach is a remote service provider. We work with businesses across the United States and do not claim a local office.",
      },
      {
        q: "How do you handle Indianapolis suburbs?",
        a: "We write separate service-area pages for the suburbs you cover, and we avoid copying the same paragraph across them.",
      },
      {
        q: "What does the service cost?",
        a: "$297 per month with a $0 setup fee. Website, hosting, local SEO, weekly content, text-back, reviews, forms and CRM are included.",
      },
      {
        q: "Can you work with remodelers and general contractors in Indianapolis?",
        a: "Yes. Remodelers get project and service pages, and general contractors get a separate path for builder and property-manager inquiries. The plan covers every home-service trade.",
      },
    ],
    related: ["contractor-seo", "local-seo-services", "website-design-for-contractors"],
  },
  {
    slug: "seo-for-contractors-laredo",
    kind: "city",
    navLabel: "Laredo, TX",
    eyebrow: "Laredo, Texas",
    title: "SEO for Contractors in Laredo, TX",
    h1: "SEO for contractors in Laredo, Texas",
    description:
      "Contractor SEO in Laredo: English and Spanish pages, local search work and Google Business Profile help for HVAC, plumbing and roofing crews. $297 a month.",
    intro: [
      "Laredo is a border city with a bilingual customer base and a climate that punishes air conditioning. Much of the work is residential repair and replacement, plus commercial and logistics properties near the interstate corridors.",
      "Renov Reach works remotely with contractors in Laredo and across South Texas. We do not have a local office, and we do not pretend to. We build pages, profiles and follow-up that work for the customers you actually serve.",
    ],
    sections: [
      {
        h2: "Search behavior in a bilingual market",
        paras: [
          "Many Laredo homeowners search in English, many in Spanish, and some switch between the two in the same conversation. A site that only speaks one language leaves searches on the table.",
          "We can write Spanish versions of your main service pages, with proper headings and titles rather than machine translation, and link the two versions so Google understands both.",
        ],
        bullets: [
          "English and Spanish service pages",
          "Spanish quote form labels and confirmation text",
          "Reviews requested in the customer's language where practical",
          "Separate pages for cooling, plumbing and roofing work",
        ],
      },
      {
        h2: "Heat, dust and long cooling seasons",
        paras: [
          "Air conditioning in Laredo runs for most of the year, so tune-ups, refrigerant leaks and full replacements are the core searches. Roofs take sun damage, and plumbing problems cluster around older lines and hard water.",
          "We plan content around those realities rather than copying a northern seasonal calendar.",
        ],
      },
      {
        h2: "Follow-up when the customer is comparing prices",
        paras: [
          "Replacement jobs are big purchases. Most homeowners get several quotes and take their time. The business that follows up once, politely, usually gets the answer.",
          "Quote forms land in your CRM, missed calls get an automatic text, and review requests go out after the job. All of it runs in English or Spanish.",
        ],
      },
      {
        h2: "One monthly plan, and what it includes in Laredo",
        paras: [
          "The price is the same here as everywhere we work: $297 a month, $0 setup fee, no long-term contract. It covers the website and hosting, local SEO, Google Business Profile work, weekly content, missed-call text-back, review requests, quote forms and the CRM.",
          "If cooling work is your biggest line, start with [HVAC marketing](/hvac-marketing); the guide to [urgent AC calls in Laredo](/blog/laredo-emergency-ac-repair-calls) shows the page structure. Roofers can start with [roofing company marketing](/roofing-company-marketing).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you build Spanish versions of the whole website?",
        a: "We can build Spanish versions of your main service and contact pages. We quote the scope on the first call based on how many pages you need.",
      },
      {
        q: "Are you based in Laredo?",
        a: "No. We are a remote provider serving businesses across the United States. We do not claim a local office or local staff.",
      },
      {
        q: "Can you work with commercial contractors too?",
        a: "Yes. We can add commercial service pages and a separate quote path for property managers and general contractors.",
      },
      {
        q: "Is the $297 price higher for a border market like Laredo?",
        a: "No. It is one plan at $297 a month with a $0 setup fee, month to month, wherever your business is in the United States.",
      },
    ],
    related: ["hvac-marketing", "local-seo-services", "contractor-seo"],
  },
  {
    slug: "seo-for-contractors-el-paso",
    kind: "city",
    navLabel: "El Paso, TX",
    eyebrow: "El Paso, Texas",
    title: "SEO for Contractors in El Paso, TX",
    h1: "SEO for contractors in El Paso, Texas",
    description:
      "Contractor SEO in El Paso: desert-climate service pages, bilingual content and Google Business Profile work for local crews. $297 a month, $0 setup.",
    intro: [
      "El Paso sits in the Chihuahuan desert, ringed by the Franklin Mountains, with a customer base that moves between English and Spanish every day. Cooling, roofing and plumbing work follow the desert rhythm: brutal summers, monsoon storms, and a winter cold enough to freeze exposed pipes.",
      "Renov Reach works remotely with contractors in El Paso and the surrounding region. We are not a local firm and we do not claim to be. We build the website, local pages and follow-up that help nearby customers find and contact you.",
    ],
    sections: [
      {
        h2: "Desert climate, specific services",
        paras: [
          "Cooling systems work hard from May through September, and evaporative coolers are still common in older homes. Roofs take intense sun, and monsoon rain finds every weak flashing detail.",
          "We write service pages that match that reality: AC repair and replacement, cooler service, roof coatings and repairs, and slab leak detection.",
        ],
        bullets: [
          "AC repair, replacement and maintenance",
          "Evaporative cooler service",
          "Roof repair, coating and replacement",
          "Slab leaks and hard-water plumbing issues",
        ],
      },
      {
        h2: "Neighborhood and suburb pages",
        paras: [
          "El Paso is large and stretched out. Customers on the west side, in the northeast, and in Horizon City or Socorro search with their own area in mind.",
          "We build service-area pages for the parts of the city and the nearby towns you cover, each with real detail about the housing and the work.",
        ],
      },
      {
        h2: "Bilingual pages and follow-up",
        paras: [
          "We can publish Spanish versions of your key pages and set your text-back and review messages to match the language your customer used.",
          "That matters when a homeowner is deciding between three companies and only one answers in the language they are comfortable with.",
        ],
      },
      {
        h2: "What the monthly plan covers in El Paso",
        paras: [
          "One invoice covers the website and hosting, local SEO, Google Business Profile work, weekly blog posts, missed-call text-back, review requests, quote forms and CRM. It is $297 a month with a $0 setup fee, and you can cancel any month.",
          "Cooling and roofing carry most of the search demand in the desert, so those pages come first: [HVAC marketing](/hvac-marketing) and [roofing company marketing](/roofing-company-marketing). The rest are on the [services page](/services). The guide to [AC and swamp cooler pages in El Paso](/blog/el-paso-ac-and-swamp-cooler-pages) shows the page structure we would build first.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you have an El Paso office?",
        a: "No. We are a remote service provider for businesses across the United States. We do not invent a local address.",
      },
      {
        q: "Can you target Fort Bliss and nearby areas?",
        a: "Yes. We can build pages for military families and nearby neighborhoods, using accurate local details rather than copied text.",
      },
      {
        q: "Is paid advertising included?",
        a: "No. The plan covers the website, local SEO, weekly content, text-back, reviews, forms, CRM and support.",
      },
      {
        q: "Do you write separate Spanish pages for El Paso, or translate the English ones?",
        a: "We write them as separate pages with their own headings and examples, then link the two versions together. A straight machine translation reads badly and rarely ranks.",
      },
    ],
    related: ["hvac-marketing", "roofing-company-marketing", "local-seo-services"],
  },
  {
    slug: "seo-for-contractors-corpus-christi",
    kind: "city",
    navLabel: "Corpus Christi, TX",
    eyebrow: "Corpus Christi, Texas",
    title: "SEO for Contractors in Corpus Christi, TX",
    h1: "SEO for contractors in Corpus Christi, Texas",
    description:
      "Contractor SEO in Corpus Christi: coastal roofing, AC and plumbing pages, storm-season content and review requests. $297 a month, month to month.",
    intro: [
      "Corpus Christi contractors work in salt air, high humidity and hurricane season. Roofs age faster than inland roofs, cooling systems run almost year-round, and storm preparation is part of the job.",
      "Renov Reach works remotely with contractors in Corpus Christi, the Coastal Bend and Padre Island. We do not have a local office. We build the site, the local pages and the lead follow-up that help you win nearby customers.",
    ],
    sections: [
      {
        h2: "Coastal conditions change the content",
        paras: [
          "Salt spray and humidity shorten roof life, corrode fasteners and push homeowners to ask about material choices. Wind ratings and insurance questions come up in almost every roofing conversation.",
          "We write about those questions directly: metal versus shingle in coastal air, wind mitigation details, and what an inspection should cover.",
        ],
        bullets: [
          "Roof inspection, repair and replacement",
          "Storm and hurricane preparation pages",
          "AC repair, replacement and humidity control",
          "Plumbing repair and repiping in older homes",
        ],
      },
      {
        h2: "Seasonal demand, all year",
        paras: [
          "Summer brings cooling calls and storm damage. Winter brings snowbird traffic and rental turnover. Spring and fall bring roof and exterior work.",
          "We plan the content calendar around those cycles so your site has the right page live before the rush, not after it.",
        ],
      },
      {
        h2: "Answer first, quote second",
        paras: [
          "Coastal customers often have an insurance deadline. A missed call can mean a lost claim job. Text-back replies in seconds, and the thread lands in your CRM with the lead.",
          "After the work, an automatic text asks for a Google review. Real reviews from local homeowners are the strongest trust signal in a market full of storm chasers.",
        ],
      },
      {
        h2: "Storm weeks and quiet weeks cost the same",
        paras: [
          "The monthly price does not change when a storm hits or when the phone is quiet. $297 covers hosting, local SEO, profile work, weekly content, text-back, reviews, forms and the lead CRM, with a $0 setup fee and no long-term contract.",
          "Roofing and cooling pages usually earn the most in the Coastal Bend: [roofing company marketing](/roofing-company-marketing) and [HVAC marketing](/hvac-marketing). The local guides cover [coastal roofing pages](/blog/corpus-christi-roofing-salt-air-wind) and [humidity and storm pages](/blog/corpus-christi-ac-humidity-and-hurricane-prep). The [blog](/blog) answers the questions customers ask before they call.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are you located in Corpus Christi?",
        a: "No. We are a remote provider serving businesses across the United States. We do not claim a local office or local customers.",
      },
      {
        q: "Can you write about wind mitigation and insurance?",
        a: "Yes. We can explain inspection and documentation steps in plain language, without giving legal or insurance advice.",
      },
      {
        q: "Do you cover Padre Island and nearby towns?",
        a: "Yes. We build service-area pages for the areas you serve, including the island, Portland, Rockport and surrounding communities.",
      },
      {
        q: "What happens to my site when a hurricane approaches?",
        a: "We can publish a storm-preparation page before the season and add a temporary notice to the homepage when one is coming. Your quote form and text-back stay live.",
      },
    ],
    related: ["roofing-company-marketing", "hvac-marketing", "local-seo-services"],
  },
  {
    slug: "seo-for-contractors-enid",
    kind: "city",
    navLabel: "Enid, OK",
    eyebrow: "Enid, Oklahoma",
    title: "SEO for Contractors in Enid, OK",
    h1: "SEO for contractors in Enid, Oklahoma",
    description:
      "Contractor SEO in Enid: hail, wind and freeze content, service pages for the towns you cover, and follow-up that catches missed calls. $297 a month.",
    intro: [
      "Enid sits in northwest Oklahoma, where oil, gas and wheat set the local economy and the weather does most of the marketing. Hail, straight-line wind and hard freezes create roof, exterior and plumbing work every year.",
      "Renov Reach works remotely with contractors in Enid and the surrounding counties. We do not have an office there, and we do not pretend to. We build a site and a follow-up system that compete in a smaller market where most competitors still have a one-page website.",
    ],
    sections: [
      {
        h2: "A smaller market rewards the basics",
        paras: [
          "In a city this size, a complete Google Business Profile and a fast service page can be enough to win a category. Many local businesses have neither.",
          "We start with the profile, the service pages and the phone links. That is usually where the fastest movement comes from.",
        ],
        bullets: [
          "Complete Google Business Profile with services and hours",
          "One page per service, with city and county context",
          "Click-to-call and a short quote form",
          "Review requests after each completed job",
        ],
      },
      {
        h2: "Rural service areas need their own pages",
        paras: [
          "Enid contractors often drive to smaller towns and farm properties. Customers there search with the town name, and a page that mentions the area honestly helps.",
          "We write pages for the towns you cover, with real detail about the work: rural water lines, well systems, outbuildings, long driveways and wide roofs.",
        ],
      },
      {
        h2: "Weather-driven demand, planned ahead",
        paras: [
          "Spring hail means roof inspections. Summer heat means cooling repair. Winter freezes mean burst pipes and heating calls. We publish pages and blog posts before each season so they are indexed when demand arrives.",
          "Text-back covers the calls you miss while you are on a roof or under a house, and every lead lands in one inbox. The local guides go into the detail: [hail, wind and roofing permits](/blog/enid-roofing-hail-wind-and-registration), [heat, freeze and HVAC permits](/blog/enid-hvac-heat-freeze-and-permits), and [well water, lead and frozen pipes](/blog/enid-plumbing-groundwater-lead-and-freezes).",
        ],
      },
      {
        h2: "A small market on a simple plan",
        paras: [
          "The plan is $297 a month with a $0 setup fee: website and hosting, local SEO, Google Business Profile work, weekly blog posts, text-back, review requests, quote forms and CRM. In a smaller market you do not need a bigger budget. You need the basics finished.",
          "Start with [contractor SEO](/contractor-seo) and [local SEO services](/local-seo-services). The [blog](/blog) shows the guides we write for each trade and city.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you have an Enid office?",
        a: "No. Renov Reach is remote and serves businesses across the United States. We do not claim a physical office in Enid.",
      },
      {
        q: "Can you cover nearby towns like Perry or Woodward?",
        a: "Yes. We build service-area pages for the towns you actually drive to, written individually rather than copied.",
      },
      {
        q: "Is the plan different for a small market?",
        a: "No. It is the same $297 monthly plan, month to month, with website, hosting, local SEO, content, text-back, reviews, forms and CRM.",
      },
      {
        q: "Do I need a large website to compete in Enid?",
        a: "No. Most contractors start with four or five service pages, a contact page and a complete Google Business Profile. More pages are added as the plan continues.",
      },
    ],
    related: ["contractor-seo", "local-seo-services", "roofing-company-marketing"],
  },
];

export const landingPages: LandingPage[] = [...servicePages, ...cityPages];

export const landingBySlug = new Map(landingPages.map((page) => [page.slug, page]));
