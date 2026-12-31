/**
 * SEO articles.
 *
 * Every article is written for one trade in one market, with its own title,
 * meta description, H1, copy and internal links. Local facts carry a source in
 * `sources`; nothing here claims a client, a result, a ranking or a local office.
 * Renov Reach works remotely, and the copy says so.
 *
 * `published` controls two things: the page exists at /blog/<slug>, and the URL
 * goes into the sitemap. A draft stays out of both.
 */

export type ArticleSection = {
  id: string;
  h2: string;
  paras?: string[];
  bullets?: string[];
};

export type ArticleSource = {
  label: string;
  publisher: string;
  url: string;
};

export type ArticleFaq = { q: string; a: string };

export type Article = {
  slug: string;
  published: boolean;
  market: string;
  marketHref: string;
  trade: string;
  tradeHref: string;
  title: string;
  description: string;
  h1: string;
  dek: string;
  datePublished: string;
  dateModified: string;
  readMinutes: number;
  takeaways: string[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  sources: ArticleSource[];
  relatedPages: { label: string; href: string }[];
  related: string[];
};

const indianapolis = {
  market: "Indianapolis, IN",
  marketHref: "/seo-for-contractors-indianapolis",
};

const laredo = {
  market: "Laredo, TX",
  marketHref: "/seo-for-contractors-laredo",
};

const elPaso = {
  market: "El Paso, TX",
  marketHref: "/seo-for-contractors-el-paso",
};

const corpusChristi = {
  market: "Corpus Christi, TX",
  marketHref: "/seo-for-contractors-corpus-christi",
};

const enid = {
  market: "Enid, OK",
  marketHref: "/seo-for-contractors-enid",
};

export const articles: Article[] = [
  {
    slug: "indianapolis-plumber-frozen-burst-pipes",
    published: true,
    ...indianapolis,
    trade: "Plumbing",
    tradeHref: "/plumber-marketing",
    title: "Frozen Pipe Calls in Indianapolis",
    description:
      "Indianapolis gets its first hard freeze in early November. Here is the page, profile and text-back setup that turns frozen pipe searches into booked work.",
    h1: "Frozen and burst pipes in Indianapolis: how plumbers get the call",
    dek: "Central Indiana gets a hard freeze most years in early November. Most plumbing companies are still running a summer website when it happens.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readMinutes: 7,
    takeaways: [
      "Have a frozen pipe page and a burst pipe page live before the first cold night, not after it.",
      "Answer the three questions a panicking homeowner has: what to shut off, who to call, how fast you can come.",
      "Put your real emergency hours and service area on your Google Business Profile. An unanswered phone at 11pm loses the job.",
      "Missed-call text-back keeps the caller with you while your hands are under a sink.",
    ],
    sections: [
      {
        id: "why-indianapolis",
        h2: "Why this search behaves differently in Indianapolis",
        paras: [
          "The National Weather Service keeps the records for Central Indiana. At Indianapolis Airport, the normal date of the first 32°F freeze is October 26, and the normal date of the first hard freeze at 28°F is November 5. The normal January low is 20.9°F. Those are averages, not a schedule, and the coldest nights arrive with no warning beyond a forecast.",
          "The American Red Cross names the places that freeze first: pipes against exterior walls, and supply lines in unheated basements, crawl spaces, attics and garages. That description fits a large share of the housing in Marion County and the older suburbs, where supply lines often run through unheated space.",
          "The search that follows is short and urgent: \"burst pipe Indianapolis\", \"frozen pipes\", \"emergency plumber near me\". A homeowner typing that is not reading your company history. They want to know if you can come tonight.",
        ],
      },
      {
        id: "pages",
        h2: "The pages a plumbing company needs before the first cold night",
        paras: [
          "One page called \"Services\" will not rank for these searches and will not answer them. Split the work by what the customer fears.",
        ],
        bullets: [
          "Frozen pipe repair: what a frozen line looks like, why a trickle at the tap matters, and when to call instead of waiting.",
          "Burst pipe repair: shut-off steps, water damage, and what your team does first on arrival.",
          "Emergency plumbing: your real hours, your response area, and a phone number a thumb can hit.",
          "Winter plumbing maintenance: hose bibs, exposed lines, crawl space insulation, and shut-off valve checks.",
          "Water heater and sump pump pages, because cold snaps break both.",
        ],
      },
      {
        id: "answer",
        h2: "What the page must answer in ten seconds",
        paras: [
          "A person with water running down a wall is not going to scroll. Put the useful part at the top of the page, in plain words.",
        ],
        bullets: [
          "Where the main shut-off valve usually is, and what to do if they cannot find it.",
          "Whether you take emergency calls after hours, and until what time.",
          "The towns and suburbs you cover, named individually.",
          "What happens on the call: dispatch, arrival window, and how the visit is charged.",
          "A tap-to-call button that stays on screen on a phone.",
        ],
      },
      {
        id: "profile",
        h2: "Profile details that decide who gets the call",
        paras: [
          "For local searches, the Google Business Profile often shows before the website. It is also the fastest place to lose a job. If the profile shows 9am to 5pm and no emergency option, a caller at 10pm assumes you are closed and calls the next listing.",
          "Set the hours you really answer, add emergency service as a service, list the suburbs you drive to, and keep a recent photo of the team and the vans. The profile and the site should give the same answers. [Local SEO services](/local-seo-services) covers the full profile setup.",
        ],
      },
      {
        id: "text-back",
        h2: "Text-back is the difference between a lead and a lost job",
        paras: [
          "In a cold snap the phone rings while your plumber is under a house. Missed-call text-back sends a short message to that caller within seconds, from your business number, so they know a person will call back. The reply lands in one inbox with the rest of your leads, not on a personal phone.",
          "Read how it works in [missed-call text automation](/services#missed-call-text-back). The point is simple: the caller stays with you instead of working down the list.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews after an emergency carry more weight",
        paras: [
          "A burst pipe repair is memorable, and the customer usually says yes when you ask for a review the same day. An automatic text after the job closes sends them a direct link to your Google review page. You do not filter, script or buy reviews, and what they write stays their choice.",
          "Steady reviews from Indianapolis homeowners are the cheapest trust signal you have for the next cold snap. See [review request automation](/services#google-review-automation).",
        ],
      },
      {
        id: "connect",
        h2: "Connect the pages so a reader keeps moving",
        paras: [
          "Link the frozen pipe page to the burst pipe page, the emergency page and the service-area pages for the suburbs you cover. Link each service-area page back to the service pages. That structure helps a reader and helps a search engine understand what your business does and where.",
          "The Indianapolis market page covers the city and its suburbs in more detail: [SEO for contractors in Indianapolis](/seo-for-contractors-indianapolis).",
        ],
      },
      {
        id: "first-month",
        h2: "What we would do in the first month",
        paras: [
          "We would audit your current pages and profile, build or rewrite the frozen and burst pipe pages, add the emergency page with your real hours, connect text-back to your business number, and set the review request to go out after each completed job. Then we would publish a short blog post a week on the questions customers ask in winter.",
          "It is one monthly plan: $297, no setup fee, month to month. If you want to see whether it fits your business, [book a 15-minute call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "When should an Indianapolis plumber publish winter pages?",
        a: "Before the first freeze. The normal first 32°F freeze at Indianapolis Airport is October 26, so the pages should be live and linked by early October at the latest.",
      },
      {
        q: "Do I need a separate page for frozen pipes and burst pipes?",
        a: "Yes. The searches are different, the urgency is different and the customer needs different first steps. One page for both leaves one of the searches unanswered.",
      },
      {
        q: "Can Renov Reach answer my emergency calls?",
        a: "No. We do not run a call center. We set up missed-call text-back, so an unanswered call gets an immediate text and the reply lands in your inbox.",
      },
      {
        q: "Do you have an Indianapolis office?",
        a: "No. Renov Reach is a remote service provider. We work with contractors across the United States and do not claim a local office.",
      },
    ],
    sources: [
      {
        label: "Frost and freeze dates for Central Indiana, including the normal first 32°F and 28°F dates at Indianapolis Airport",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/frostfreezedate",
      },
      {
        label: "Indianapolis monthly climate normals, including the normal January low of 20.9°F",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/localcli",
      },
      {
        label: "Preventing and thawing frozen pipes: which pipes freeze first and how to thaw them safely",
        publisher: "American Red Cross",
        url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm/frozen-pipes.html",
      },
      {
        label: "Preventing frozen pipes",
        publisher: "Indiana Office of Utility Consumer Counselor",
        url: "https://www.in.gov/oucc/watersewer/tips-and-publications/preventing-frozen-pipes",
      },
    ],
    relatedPages: [
      { label: "Plumber marketing", href: "/plumber-marketing" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
      { label: "Indianapolis contractor SEO", href: "/seo-for-contractors-indianapolis" },
    ],
    related: ["indianapolis-hvac-seo-before-furnace-season", "indianapolis-roofer-storm-damage-searches"],
  },
  {
    slug: "indianapolis-hvac-seo-before-furnace-season",
    published: true,
    ...indianapolis,
    trade: "HVAC",
    tradeHref: "/hvac-marketing",
    title: "HVAC SEO in Indianapolis Before Furnace Season",
    description:
      "Furnace searches start before Indianapolis gets its first hard freeze. A month-by-month plan for HVAC service pages, profile work and follow-up.",
    h1: "Plan your HVAC SEO before furnace season starts in Indianapolis",
    dek: "The first hard freeze in Central Indiana normally comes in early November. Pages published that week are late.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readMinutes: 7,
    takeaways: [
      "Work backwards from the normal first hard freeze: November 5 at Indianapolis Airport.",
      "Build the no-heat, furnace repair and furnace replacement pages in late summer, so they have time to be found.",
      "Match page titles to what a cold homeowner types, not to your internal service names.",
      "Keep every replacement quote in a CRM with a stage, then follow up once.",
    ],
    sections: [
      {
        id: "season-start",
        h2: "Furnace season has a start date in Central Indiana",
        paras: [
          "The National Weather Service normal first 32°F freeze at Indianapolis Airport is October 26. The normal first hard freeze at 28°F is November 5. Long before either date, homeowners start thinking about the furnace: the first cold morning, the annual tune-up, the system that made a noise last winter.",
          "Search demand for heating terms climbs through September and October in most of the Midwest. That is not a guess about your business; it is the shape of the season. Your pages should already be there when the climb starts.",
        ],
      },
      {
        id: "too-late",
        h2: "Why a page published in November is too late",
        paras: [
          "A new page has to be crawled, indexed and then judged against pages that have been around for years. Nobody controls how long that takes, and nobody can promise a position. What you can control is whether the page exists before the demand arrives.",
          "Publish in late summer, link the page from your homepage and your services page, and give it a few weeks of quiet time before the phone starts ringing. Then update it in October with current pricing language and your real response times.",
        ],
      },
      {
        id: "pages",
        h2: "The pages to have ready before the cold",
        paras: [
          "Heating work splits into emergencies, planned replacements and maintenance. Three different customers, three different pages.",
        ],
        bullets: [
          "No heat / emergency furnace repair: your hours, your response area, and what the customer should check before you arrive.",
          "Furnace repair: the symptoms you fix, the brands you service, and how a diagnostic visit works.",
          "Furnace replacement: signs the system is done, what the estimate covers, and how long a swap takes.",
          "Furnace tune-up and maintenance plans: what is checked, and why fall is the right time.",
          "Heat pump and ductless pages, if you install them, because the searches are separate.",
          "Carbon monoxide and safety content, written carefully and without scare claims.",
        ],
      },
      {
        id: "titles",
        h2: "Write titles the way a cold homeowner searches",
        paras: [
          "Your internal name for the service is rarely the phrase a customer types. People search \"furnace not heating\", \"furnace blowing cold air\", \"no heat in house\", and the name of their suburb plus \"HVAC\".",
          "Use those phrases in the page title, the H1 and the first paragraph, in a sentence that reads like English. Then add the suburb names you actually serve. One page per service and city, written separately, not one paragraph with the city name swapped. The [HVAC marketing page](/hvac-marketing) shows how the plan fits together.",
        ],
      },
      {
        id: "profile",
        h2: "Set the profile for heating season",
        paras: [
          "On your Google Business Profile, confirm the hours you answer, add furnace repair and furnace installation to the service list, and post a short seasonal update with a real photo of a job. Keep the services and the service area the same as the ones on your site.",
          "If you offer after-hours emergency service, say so on the profile and on the site. If you do not, do not imply it. A homeowner who calls at 9pm and reaches voicemail will not try again in the morning.",
        ],
      },
      {
        id: "follow-up",
        h2: "Follow up on replacement quotes",
        paras: [
          "A furnace replacement is a large, sudden purchase. Homeowners often collect two or three estimates in a week and then go quiet. The company that follows up once, politely, usually hears back first.",
          "Put every quote request, call and text on one customer record with a stage. Then you can see which estimates are still open and send one reminder. That is the CRM part of the plan: [CRM and lead management](/services#crm-unified-inbox).",
        ],
      },
      {
        id: "calendar",
        h2: "A calendar you can actually run",
        paras: [
          "July and August: audit the site, write the heating pages, fix titles and internal links. September: publish the pages, update the profile, start the weekly blog posts. October: check Search Console, refresh the seasonal page, add the maintenance offer. November: watch the phone, keep the follow-up moving, and ask every finished customer for a review.",
          "After the heating peak, run the same cycle for cooling before May. One plan covers both seasons, which is the point of [contractor SEO](/contractor-seo).",
        ],
      },
      {
        id: "measure",
        h2: "What to measure, and what to ignore",
        paras: [
          "Watch calls and form submissions from the site, the search terms that brought people in, and how many heating quotes turned into jobs. A rising visit count with a flat phone is not progress.",
          "Ignore vanity numbers with no link to the schedule. If you want a plain monthly report of what changed and what we saw, [book a 15-minute call](/contact). The plan is $297 a month with no setup fee.",
        ],
      },
    ],
    faqs: [
      {
        q: "When should an Indianapolis HVAC company start heating content?",
        a: "Late summer. The normal first hard freeze at Indianapolis Airport is November 5, and heating searches start climbing well before that. Pages should be live and linked by September.",
      },
      {
        q: "Do I need a separate page for each suburb?",
        a: "Only for the places you really serve. Each page needs its own detail. Copying one paragraph and changing the city name does not help.",
      },
      {
        q: "Does Renov Reach run Google Ads?",
        a: "No. The plan covers the website, local SEO, weekly content, missed-call text-back, review requests, forms and CRM. Paid ads are not included.",
      },
      {
        q: "Can you write about brands and equipment we service?",
        a: "Yes. Send the list of brands and systems your team works on, and we write the pages around them.",
      },
    ],
    sources: [
      {
        label: "Normal first 32°F freeze (October 26) and first 28°F hard freeze (November 5) at Indianapolis Airport",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/frostfreezedate",
      },
      {
        label: "Central Indiana: when should you prepare for frost",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/WhenShouldYouPrepareforFrost",
      },
      {
        label: "Indianapolis monthly climate normals and heating degree days",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/media/ind/climatenormals.pdf",
      },
    ],
    relatedPages: [
      { label: "HVAC marketing", href: "/hvac-marketing" },
      { label: "CRM and lead management", href: "/services#crm-unified-inbox" },
      { label: "Indianapolis contractor SEO", href: "/seo-for-contractors-indianapolis" },
    ],
    related: ["indianapolis-plumber-frozen-burst-pipes", "indianapolis-roofer-storm-damage-searches"],
  },
  {
    slug: "indianapolis-roofer-storm-damage-searches",
    published: true,
    ...indianapolis,
    trade: "Roofing",
    tradeHref: "/roofing-company-marketing",
    title: "Storm Damage SEO for Indianapolis Roofers",
    description:
      "Hail and wind searches spike after a central Indiana storm. Here is the inspection page, the profile setup and the claim rules that keep roofing leads honest.",
    h1: "How Indianapolis roofers show up after storm damage",
    dek: "A storm turns roofing search into a race. The company with a clear inspection page and an answered phone usually gets the driveway.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readMinutes: 8,
    takeaways: [
      "The National Weather Service treats hail of 1 inch or more as severe. That is the size where roof damage usually gets reported.",
      "Build the storm inspection page and the insurance documentation page before the season, not during it.",
      "Indiana law bars a contractor from paying or rebating an insurance deductible to win a job (IC 24-5-11-10.5).",
      "A missed call during a storm can be a whole roof. Text-back answers it in seconds.",
    ],
    sections: [
      {
        id: "spike",
        h2: "Storm damage is a search spike, not a marketing plan",
        paras: [
          "When a severe thunderstorm crosses Marion County, roofing searches change within hours. People stop researching shingles and start typing \"hail damage roof inspection\", \"storm damage roofer near me\" and the name of their suburb.",
          "The National Weather Service calls hail of 1 inch or larger severe, and its storm reports record hail size, wind damage and the location. Those reports become the public record of what hit which part of the metro. Homeowners hear the same information on the news, then search.",
        ],
      },
      {
        id: "inspection-page",
        h2: "The inspection page wins the first click",
        paras: [
          "After a storm, most roofing sites look the same: a photo of a house, a phone number and a generic contact form. A page that says what an inspection covers, how long it takes, what it costs and when someone can come stands out immediately.",
        ],
        bullets: [
          "A clear H1: roof inspection after hail or wind in Indianapolis.",
          "The suburbs and counties you cover, listed honestly.",
          "What the inspection includes: shingles, flashing, vents, gutters, and photo documentation.",
          "Whether the inspection is free, and whether you meet the insurance adjuster.",
          "A short form that asks for the address, the roof age and the claim stage.",
        ],
      },
      {
        id: "storm-page",
        h2: "What belongs on the storm damage page",
        paras: [
          "Keep it practical. A homeowner with a tarp on the roof does not need a history of asphalt shingles.",
        ],
        bullets: [
          "Temporary protection: what you can do today, and what it costs.",
          "Photo documentation: how your team records damage for a claim.",
          "The claim sequence in plain words: report, adjuster visit, scope, work, final payment.",
          "Repair versus replacement: what decides it, without pretending to price a roof you have not seen.",
          "What the homeowner should not sign at the door.",
        ],
      },
      {
        id: "indiana-law",
        h2: "Indiana rules that protect you and the homeowner",
        paras: [
          "Indiana has specific rules for home improvement contracts paid by insurance. Under IC 24-5-11-10.5, a contractor may not advertise, offer or promise to pay or rebate any part of an insurance deductible to win the job. That covers discounts against the contract price, gifts, credits and referral fees. The same section bars a contractor from acting as a public adjuster.",
          "Under IC 24-5-11-10.6, a homeowner who signs a home improvement contract after June 30, 2017 may cancel before midnight on the third business day after the later of signing or the insurer's final written coverage decision. The contract must include the notice of cancellation form.",
          "Say this on your site in your own words. It shows a homeowner that you know the rules, and it separates you from the out-of-state crews that knock after every storm. This is general information, not legal advice.",
        ],
      },
      {
        id: "answer",
        h2: "Answer in seconds when the phone is busy",
        paras: [
          "During a storm week, your office cannot answer every call. Missed-call text-back sends the caller a message the moment the call goes unanswered, so they know you received it. The reply lands in your inbox as a lead with the phone number attached.",
          "That single step decides a lot of storm work. The homeowner with a leaking ceiling calls three companies; the one that texts back first is the one they remember. See [missed-call text automation](/services#missed-call-text-back).",
        ],
      },
      {
        id: "trust",
        h2: "Trust signals that survive a storm season",
        paras: [
          "Storm work attracts bad actors, and homeowners know it. Real reviews from Indianapolis customers are the strongest signal you can show, and they cannot be faked for long.",
          "Ask for a review after every completed job through an automatic text. Show your license and insurance details where they are true for your business. Do not invent badges, customer counts or awards. If a page claims something, be ready to prove it.",
        ],
      },
      {
        id: "before-may",
        h2: "What to build before storm season",
        paras: [
          "Central Indiana storms arrive in spring and in summer. The work to be ready starts months earlier: the inspection page, the storm damage page, the insurance page, the suburb pages, the profile with current hours, text-back on the business number, and a review request that runs after every job.",
          "The [roofing company marketing page](/roofing-company-marketing) shows how those pieces fit one monthly plan. To talk through your market, [book a 15-minute call](/contact). It is $297 a month, no setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "What hail size damages a roof?",
        a: "The National Weather Service treats hail of 1 inch or larger as severe. Damage depends on shingle age and material, so a roof should be inspected after a storm rather than judged from the ground.",
      },
      {
        q: "Can a contractor in Indiana pay my insurance deductible?",
        a: "No. IC 24-5-11-10.5 bars a contractor from advertising, offering or promising to pay or rebate any part of an insurance deductible to win a home improvement job.",
      },
      {
        q: "Can I cancel a roofing contract in Indiana?",
        a: "For contracts signed after June 30, 2017, the homeowner may cancel before midnight on the third business day after signing, or after the insurer's final written coverage decision if that is later. The contract must include the cancellation notice.",
      },
      {
        q: "Do you have roofing crews in Indianapolis?",
        a: "No. Renov Reach does marketing, websites and follow-up systems only. We are remote, we do not install roofs and we do not claim a local office.",
      },
    ],
    sources: [
      {
        label: "Severe weather criteria and storm reports: hail of 1 inch or larger is severe",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/stormreport",
      },
      {
        label: "Indiana Code 24-5-11-10.5: no deductible rebates and no acting as a public adjuster",
        publisher: "Indiana General Assembly",
        url: "https://iga.in.gov/ic/2026/Title_24/Article_5/Chapter_11.pdf",
      },
      {
        label: "Indiana Code 24-5-11-10.6: the homeowner's right to cancel a home improvement contract",
        publisher: "Indiana General Assembly",
        url: "https://iga.in.gov/ic/2026/Title_24/Article_5/Chapter_11.pdf",
      },
      {
        label: "Storm reports and the NOAA Storm Events Database",
        publisher: "National Centers for Environmental Information",
        url: "https://www.ncei.noaa.gov/stormevents/",
      },
    ],
    relatedPages: [
      { label: "Roofing company marketing", href: "/roofing-company-marketing" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
      { label: "Indianapolis contractor SEO", href: "/seo-for-contractors-indianapolis" },
    ],
    related: ["indianapolis-plumber-frozen-burst-pipes", "indianapolis-hvac-seo-before-furnace-season"],
  },
  {
    slug: "laredo-bilingual-google-business-profile",
    published: true,
    ...laredo,
    trade: "Local SEO",
    tradeHref: "/local-seo-services",
    title: "Bilingual Google Business Profile in Laredo",
    description:
      "86.8% of Laredo residents age 5 and over speak a language other than English at home. Here is how a profile and site should carry both languages.",
    h1: "Build a bilingual Google Business Profile for Laredo crews",
    dek: "Most households in Laredo speak Spanish at home. A profile and a website written in one language leave the other half of the street to your competitor.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "86.8% of Laredo residents age 5 and over speak a language other than English at home, per Census QuickFacts.",
      "Keep the business name exactly as it appears on your sign, your truck and your invoices. Google's guidelines require it.",
      "Use your 750-character description for both languages, written as sentences a person would say out loud.",
      "List services with the Spanish words customers use, and answer reviews in the language the customer wrote.",
    ],
    sections: [
      {
        id: "the-number",
        h2: "Start with the number, not with a hunch",
        paras: [
          "The Census Bureau's QuickFacts page for Laredo reports that 86.8% of residents age 5 and over speak a language other than English at home, in the 2020-2024 estimates. The same page lists 95.1% of residents as Hispanic or Latino, and a population estimate of 269,515 for July 2025.",
          "That does not mean every customer wants a Spanish page. It means a large share of your neighbors read and search in Spanish, or move between the two languages in one conversation. If your site and profile only exist in English, those searches never reach you.",
        ],
      },
      {
        id: "not-two-profiles",
        h2: "One profile, not two",
        paras: [
          "Google allows one Business Profile per business at a physical location. Creating a second profile in Spanish to catch more searches breaks the guidelines for representing your business, and it splits your reviews in two.",
          "The right move is one profile that serves both audiences well: a name you can prove, categories that match the work, honest hours, real photos and a description that reads like a person wrote it in both languages. Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) are short, and they decide what stays live.",
        ],
      },
      {
        id: "description",
        h2: "Write the description for both readers",
        paras: [
          "The business description field holds up to 750 characters and no links or HTML, according to Google's [edit your Business Profile](https://support.google.com/business/answer/3039617) help page. That is enough room for a short English paragraph and a short Spanish paragraph.",
        ],
        bullets: [
          "First sentence: what you do and where, in plain words. \"Plomería y fugas de agua en Laredo, Texas\" works better than a list of keywords.",
          "Second: what a customer gets, such as emergency hours or free estimates, if those things are true.",
          "Then the same message in the other language, not a word-for-word machine translation.",
          "No offers, no prices, no claims you cannot prove.",
        ],
      },
      {
        id: "services",
        h2: "Fill the service list with the words people use",
        paras: [
          "The service list is where a homeowner checks whether you do the job in front of them. Add the services in both languages where Google allows a custom name, and keep the wording close to what customers say: \"reparación de aire acondicionado\", \"fuga de agua\", \"cambio de techo\", \"panel eléctrico\".",
          "Then make sure your website uses the same phrases on the matching pages. A person who taps the profile lands on the page and should see the same words again, in the same order.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews arrive in both languages",
        paras: [
          "A customer who writes a review in Spanish is telling you which language they think in. Answer in that language. A short, specific reply that thanks them and names the work is enough, and it shows the next reader that a person is behind the profile.",
          "Ask for reviews after every finished job with a text message that carries the direct link. Do not filter, gate or buy reviews, and never write one on a customer's behalf. See [review request automation](/services#google-review-automation).",
        ],
      },
      {
        id: "website",
        h2: "Give Spanish its own real pages",
        paras: [
          "A translated menu is not a Spanish website. The Spanish version needs its own service pages with their own headings, photos and answers, and a link between the two versions so a reader can switch.",
          "Start with the three services you sell most, not with all eight. Write the Spanish page first for that trade, then link it from the English page and from the profile. [Bilingual website work](/website-design-for-contractors) fits inside the same monthly plan.",
        ],
      },
      {
        id: "what-to-measure",
        h2: "Measure the calls, not the translations",
        paras: [
          "Watch calls and form fills from each language version, the search terms that brought people in, and how many turned into jobs. If the Spanish pages get visits and no calls, the problem is usually the page, not the language.",
          "The Laredo market page explains how the pieces fit together: [SEO for contractors in Laredo](/seo-for-contractors-laredo). To walk through your own profile, [book a 15-minute call](/contact). The plan is $297 a month, no setup fee.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I make a separate Spanish Google Business Profile in Laredo?",
        a: "No. Google allows one profile per business location, and a second one can break its representation guidelines and split your reviews. Use one profile with a bilingual description and service list.",
      },
      {
        q: "How long can a Google Business Profile description be?",
        a: "Up to 750 characters, with no links or HTML, per Google's help page on editing your Business Profile.",
      },
      {
        q: "Do I need Spanish pages if my crew speaks English?",
        a: "The pages serve the customer, not the crew. In Laredo, 86.8% of residents age 5 and over speak a language other than English at home, so a share of your buyers read in Spanish first.",
      },
      {
        q: "Does Renov Reach translate existing pages?",
        a: "We write the Spanish pages as new pages with their own headings and examples, because a straight translation usually reads badly. We are remote; we do not claim a Laredo office.",
      },
    ],
    sources: [
      {
        label: "Laredo city, Texas: language spoken at home, Hispanic or Latino share and population estimates",
        publisher: "U.S. Census Bureau, QuickFacts",
        url: "https://www.census.gov/quickfacts/fact/table/laredocitytexas/PST045224",
      },
      {
        label: "Guidelines for representing your business on Google, including the one-profile rule and the business name rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Edit your Business Profile: description length, services, hours and the fields you control",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3039617",
      },
      {
        label: "How local results are ranked, and why the profile and the site should agree",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
      },
    ],
    relatedPages: [
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "Review request automation", href: "/services#google-review-automation" },
      { label: "Laredo contractor SEO", href: "/seo-for-contractors-laredo" },
    ],
    related: ["laredo-emergency-ac-repair-calls", "laredo-roof-heat-damage-pages"],
  },
  {
    slug: "laredo-emergency-ac-repair-calls",
    published: true,
    ...laredo,
    trade: "HVAC",
    tradeHref: "/hvac-marketing",
    title: "AC Repair SEO in Laredo: Win the Urgent Call",
    description:
      "The normal July high in Laredo is 100.3°F, so a dead air conditioner is an emergency. Here are the pages, profile hours and text-back that win the call.",
    h1: "How Laredo HVAC companies win the urgent AC call",
    dek: "A normal July afternoon in Laredo runs above 100°F. The homeowner with a hot house is not comparing brands, and not reading your About page.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 8,
    takeaways: [
      "1991-2020 normals for Laredo put the normal July high at 100.3°F and the July low at 77.1°F, so nights bring little relief.",
      "Build one page for each urgent symptom: not cooling, no power, water leaking, and a system that will not turn on.",
      "Put your real answering hours on the profile. An unanswered 8pm call goes to the next listing.",
      "Texas air conditioning contractors need a TDLR license. Show yours where it is true for your company.",
    ],
    sections: [
      {
        id: "the-heat",
        h2: "Why AC repair is not seasonal work in Laredo",
        paras: [
          "The National Centers for Environmental Information normals for 1991-2020, taken at the Laredo 2 station, put the normal July high at 100.3°F and the normal August high at 100.8°F. The normal July low is 77.1°F. A house that loses cooling overnight does not get a cool night to recover in.",
          "That is why the cooling season is long and the searches are urgent. The phrases look like \"AC not cooling\", \"aire acondicionado no enfría\", \"emergency AC repair near me\" and \"AC repair Laredo\". People type them from a hot living room, on a phone, with one hand.",
        ],
      },
      {
        id: "pages",
        h2: "One page for each thing that goes wrong",
        paras: [
          "A single \"Services\" page cannot answer four different emergencies. Split the work by symptom, because that is how people search.",
        ],
        bullets: [
          "AC not cooling: how to check the thermostat, filter and breaker before calling, and what you do first on arrival.",
          "AC not turning on at all: tripped breaker, float switch, capacitor, contactor, and the questions your dispatcher asks.",
          "Water leaking from the air handler: drain line, pan, and why a clogged line stops cooling.",
          "System replacement: how long a swap takes in summer, what the estimate covers, and whether financing exists.",
          "Maintenance and tune-ups: what a spring check covers, and what it prevents.",
        ],
      },
      {
        id: "above-the-fold",
        h2: "What the page must show in ten seconds",
        paras: [
          "The reader is uncomfortable and impatient. Put the useful part at the top, and put the phone number where a thumb can reach it.",
        ],
        bullets: [
          "Whether you take same-day calls, and until what hour.",
          "The parts of Laredo and Webb County you cover, named plainly.",
          "A diagnostic fee, if you charge one, stated as a number.",
          "A tap-to-call button that stays on screen while the page scrolls.",
          "Photos of your own vans and technicians, not stock pictures.",
        ],
      },
      {
        id: "licence",
        h2: "Show the license, because Texas requires one",
        paras: [
          "The Texas Department of Licensing and Regulation says contractors who install, repair or maintain air conditioning, refrigeration or heating systems must hold a TDLR license, and an ACR company must employ a licensed ACR contractor at each permanent location.",
          "Put the license number in the footer and on the service pages. It is a fact a homeowner can check, and it separates you from the truck that appears in a parking lot. Buyers in a hurry still look for it.",
        ],
      },
      {
        id: "refrigerant",
        h2: "The refrigerant question comes up now",
        paras: [
          "Under the EPA's Technology Transitions rules, new residential and light commercial air conditioning and heat pump systems have had a limit of 700 global warming potential since January 1, 2025, which moved new equipment away from the older refrigerants. The EPA has since revised some compliance dates, so check the current rule before you quote.",
          "A short page called \"refrigerant changes and your AC\" answers the question people bring to a replacement quote: does my old system still get serviced, and what changes with a new one. Write it with your supplier's facts, not with scare language.",
        ],
      },
      {
        id: "hours-and-text-back",
        h2: "The phone decides the job",
        paras: [
          "During a July heat wave your office cannot answer every call, and half of them arrive while a technician is on a roof. Two fixes carry most of the work. First, set the profile hours to the hours you actually answer, including weekend hours, so nobody assumes you are closed. Second, turn on missed-call text-back: the caller gets a text within seconds, from your business number, and the reply lands in one inbox with the rest of your leads.",
          "Read how it works in [missed-call text automation](/services#missed-call-text-back). The caller stays with you instead of working down the list, and your team sees every request in [one inbox](/services#crm-unified-inbox).",
        ],
      },
      {
        id: "first-month",
        h2: "What we would do in the first month",
        paras: [
          "Audit the current pages and profile, build the four cooling pages with real response times, add the license and service area to each page, connect text-back to the business number, and set a review request to go out after every completed job. Then publish one blog post a week on the questions your dispatchers hear.",
          "One plan, $297 a month, no setup fee, month to month. The [HVAC marketing page](/hvac-marketing) shows how the pieces fit, and the Laredo market page covers the city: [SEO for contractors in Laredo](/seo-for-contractors-laredo). To talk it through, [book a 15-minute call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How hot does it normally get in Laredo in summer?",
        a: "The 1991-2020 NOAA normals for the Laredo 2 station give a normal July high of 100.3°F, a normal August high of 100.8°F, and a normal July low of 77.1°F.",
      },
      {
        q: "Do Texas air conditioning contractors need a license?",
        a: "Yes. The Texas Department of Licensing and Regulation requires a TDLR license for contractors who install, repair or maintain air conditioning, heating or refrigeration systems, and ACR companies must employ a licensed ACR contractor at each permanent location.",
      },
      {
        q: "Should I publish a page in Spanish too?",
        a: "In Laredo, yes. Census QuickFacts reports that 86.8% of residents age 5 and over speak a language other than English at home, so a Spanish version of each urgent page earns its place.",
      },
      {
        q: "Does Renov Reach answer my emergency calls?",
        a: "No. We do not run a call center. We set up missed-call text-back so an unanswered call gets an immediate text, and your team replies from one inbox.",
      },
    ],
    sources: [
      {
        label: "Monthly climate normals for Laredo 2, Texas, 1991-2020: normal July high 100.3°F, August high 100.8°F, July low 77.1°F",
        publisher: "NOAA National Centers for Environmental Information, U.S. Climate Normals",
        url: "https://www.ncei.noaa.gov/access/us-climate-normals/",
      },
      {
        label: "Normals, records and rankings for Corpus Christi, Victoria and Laredo",
        publisher: "National Weather Service, Corpus Christi",
        url: "https://www.weather.gov/crp/localclimate",
      },
      {
        label: "Air Conditioning and Refrigeration Contractors: license required for installation, repair and maintenance in Texas",
        publisher: "Texas Department of Licensing and Regulation",
        url: "https://www.tdlr.texas.gov/acr",
      },
      {
        label: "Technology Transitions HFC restrictions by sector, including the 700 GWP limit for new residential and light commercial AC systems from January 1, 2025",
        publisher: "U.S. Environmental Protection Agency",
        url: "https://www.epa.gov/hfcs/technology-transitions-hfc-restrictions-sector",
      },
    ],
    relatedPages: [
      { label: "HVAC marketing", href: "/hvac-marketing" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
      { label: "Laredo contractor SEO", href: "/seo-for-contractors-laredo" },
    ],
    related: ["laredo-bilingual-google-business-profile", "laredo-roof-heat-damage-pages"],
  },
  {
    slug: "laredo-roof-heat-damage-pages",
    published: true,
    ...laredo,
    trade: "Roofing",
    tradeHref: "/roofing-company-marketing",
    title: "Roof Heat Damage SEO in Laredo, Texas",
    description:
      "Laredo roofs take years of 100°F afternoons, and Texas insurance rules decide who pays. Build the inspection, repair and claim pages before the busy season.",
    h1: "Sun-damaged roofs in Laredo: build the pages before the inspection call",
    dek: "Heat damage is slow and quiet. Most homeowners search only after a stain shows on a ceiling, which is why the inspection page has to be ready.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "Laredo's normal August high is 100.8°F, and the roof surface runs hotter than the air.",
      "Age and condition change what an insurer pays. Texas policies often pay replacement cost or actual cash value, and wind and hail may carry a separate deductible.",
      "Tell homeowners to photograph damage and make only temporary repairs before the adjuster sees it.",
      "One inspection page, one repair page and one claim page do more than a single roofing page.",
    ],
    sections: [
      {
        id: "slow-damage",
        h2: "Heat damage is slow, and that changes the search",
        paras: [
          "A hail storm produces a spike in one afternoon. Sun damage builds over years. The 1991-2020 normals for the Laredo 2 station give a normal August high of 100.8°F and a normal July high of 100.3°F, and a roof in that sun runs hotter than the air around it.",
          "That is why the searches look calm: \"roof repair Laredo\", \"roof leaking in ceiling\", \"roof inspection near me\", \"techo con goteras\". The homeowner is not panicking. They are deciding which company to call, and they will read two or three sites before they do.",
        ],
      },
      {
        id: "inspection-page",
        h2: "The inspection page is the one that earns the call",
        paras: [
          "An inspection is the low-risk first step for a homeowner who is not sure the roof is bad. Say exactly what it covers and what it costs.",
        ],
        bullets: [
          "A clear H1 that names the city and the service: roof inspection in Laredo.",
          "What the inspection checks: shingles, flashing, penetrations, vents, valleys and attic decking.",
          "Whether photos are provided, and whether you meet the insurance adjuster on site.",
          "The price, or that it is free, and how soon you can come.",
          "The parts of Laredo and Webb County you cover.",
        ],
      },
      {
        id: "repair-or-replace",
        h2: "Repair or replace: give the honest test",
        paras: [
          "Most homeowners want to know one thing: is this a patch or a new roof. A page that explains the test without pretending to price a roof it has not seen builds trust and filters out the wrong calls.",
        ],
        bullets: [
          "How old the roof is, and what the shingle warranty says about age.",
          "Whether the damage is in one area or across several slopes.",
          "Whether the decking under the shingles is soft.",
          "Whether the same leak has come back after a repair.",
          "What the estimate includes: tear-off, underlayment, flashing, ventilation and cleanup.",
        ],
      },
      {
        id: "texas-rules",
        h2: "Texas insurance rules a homeowner should hear from you first",
        paras: [
          "The Texas Department of Insurance explains that some policies pay the full cost to repair a roof at current prices, called replacement cost coverage, while others pay less when the roof is older or showing wear, called actual cash value coverage. It also points out that the deductible for wind and hail damage is often different, and higher, than for other damage.",
          "The same guidance says an insurance company will not pay for a new roof just because it is old or worn out. And it tells homeowners to photograph the damage, make only temporary repairs to keep water out, and leave permanent repairs until the adjuster has seen the damage.",
          "Put those three points on your claim page in your own words. A homeowner who understands them is less likely to sign with a crew that promises a free roof. This is general information, not legal advice.",
        ],
      },
      {
        id: "proof",
        h2: "Show proof you did the work here",
        paras: [
          "Photos of finished roofs in Laredo streets are the strongest content you can publish, and they cost nothing but a phone and a habit. Shoot before, during and after. Write one line about what changed: age of the roof, material, and how long the job took.",
          "Keep the captions honest. Do not publish a photo of a roof you did not install, and do not name a neighborhood you cannot prove. The [roofing company marketing page](/roofing-company-marketing) covers the full page set.",
        ],
      },
      {
        id: "text-back",
        h2: "Catch the call while you are on a roof",
        paras: [
          "A roofer on a ladder cannot answer the phone. Missed-call text-back sends a short message the moment a call goes unanswered, so the homeowner knows a person will call back, and the request lands in your inbox as a lead.",
          "That is often the whole difference in a normal week. See [missed-call text automation](/services#missed-call-text-back) and [review requests](/services#google-review-automation) so every finished roof asks for a review.",
        ],
      },
      {
        id: "start",
        h2: "Start before the busy months",
        paras: [
          "Build the inspection, repair, replacement and claim pages in the quiet part of the year, link them to each other, and add the Spanish version of the inspection page. Then let them sit and be found.",
          "If you want to see what that looks like for your company, [book a 15-minute call](/contact). One plan, $297 a month, no setup fee, month to month. The Laredo market page has the wider picture: [SEO for contractors in Laredo](/seo-for-contractors-laredo).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does heat damage a roof in Laredo?",
        a: "Sun and heat age roofing materials over time. The 1991-2020 normals for Laredo put the normal August high at 100.8°F, and a roof surface gets hotter than the air, so an older roof should be inspected rather than judged from the ground.",
      },
      {
        q: "Will insurance pay for an old roof in Texas?",
        a: "The Texas Department of Insurance says a company will not pay for a new roof just because it is old or worn out. Many policies reduce what they pay based on the roof's age and condition.",
      },
      {
        q: "What should a homeowner do before the adjuster visits?",
        a: "Photograph the damage, make only temporary repairs that keep water out, keep the receipts, and leave permanent repairs until the adjuster has seen the damage, per Texas Department of Insurance guidance.",
      },
      {
        q: "Do you install roofs in Laredo?",
        a: "No. Renov Reach builds websites, local SEO and follow-up systems for contractors. We are remote and do not claim a Laredo office or install any roofing.",
      },
    ],
    sources: [
      {
        label: "Monthly climate normals for Laredo 2, Texas, 1991-2020: normal July high 100.3°F and August high 100.8°F",
        publisher: "NOAA National Centers for Environmental Information, U.S. Climate Normals",
        url: "https://www.ncei.noaa.gov/access/us-climate-normals/",
      },
      {
        label: "Insurance and your roof: replacement cost versus actual cash value, wind and hail deductibles, and filing a claim",
        publisher: "Texas Department of Insurance",
        url: "https://www.tdi.texas.gov/tips/replacing-your-roof.html",
      },
      {
        label: "FAQ: homeowners insurance and disaster claims, including temporary repairs and adjuster inspections",
        publisher: "Texas Department of Insurance",
        url: "https://www.tdi.texas.gov/consumer/storms/home-damaged-faq.html",
      },
      {
        label: "Normals, records and rankings for Corpus Christi, Victoria and Laredo",
        publisher: "National Weather Service, Corpus Christi",
        url: "https://www.weather.gov/crp/localclimate",
      },
    ],
    relatedPages: [
      { label: "Roofing company marketing", href: "/roofing-company-marketing" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
      { label: "Laredo contractor SEO", href: "/seo-for-contractors-laredo" },
    ],
    related: ["laredo-bilingual-google-business-profile", "laredo-emergency-ac-repair-calls"],
  },
  {
    slug: "el-paso-ac-and-swamp-cooler-pages",
    published: true,
    ...elPaso,
    trade: "HVAC",
    tradeHref: "/hvac-marketing",
    title: "AC Repair Marketing in El Paso: Cooling Pages",
    description:
      "El Paso averages 26 days at 100°F or hotter. Here are the AC repair, replacement and evaporative cooler pages that turn desert cooling searches into calls.",
    h1: "AC repair and swamp cooler marketing in El Paso",
    dek: "El Paso gets about 26 triple-digit days in a normal year. Two kinds of cooling equipment do the work, and each one needs its own pages.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "El Paso averaged 26 days at 100°F or hotter per year from 1991 to 2020, per the National Weather Service.",
      "Refrigerated AC and evaporative coolers need separate pages. A homeowner searching for swamp cooler service is not shopping for a new condenser.",
      "Put the response time and the service area at the top of the page. Cooling searches in July are urgent.",
      "Missed-call text-back keeps a hot-weather caller with you while your crew is on another roof.",
    ],
    sections: [
      {
        id: "the-number",
        h2: "Start with the cooling load, not with a slogan",
        paras: [
          "The National Weather Service office in El Paso keeps the records for the city. From 1991 to 2020, El Paso averaged 26 days a year at 100°F or hotter. The city has reached 100°F or higher 2,193 times since 1887, and 2023 set the record with 70 such days, including a run of 44 in a row from June 16 to July 29.",
          "The [NWS climate normals](https://www.weather.gov/epz/epz_area_climate) put the normal June high at 97.1°F and the normal July high at 95.8°F, with July and August carrying most of the year's rain. So the cooling season starts in May and does not stop until late September, and the load lands on equipment that runs near its limit for months.",
          "That is what your customer is living through when they search. They do not want a brand story. They want cold air today.",
        ],
      },
      {
        id: "two-systems",
        h2: "Two cooling systems, two page sets",
        paras: [
          "El Paso has both refrigerated air conditioning and evaporative coolers, and the two are sold, serviced and priced differently. One page for \"cooling\" serves neither.",
          "The Department of Energy explains why coolers suit this climate: air passes over water-saturated pads and drops 15°F to 40°F before it enters the home, and the equipment costs about half as much to install as central air while using about a quarter of the energy. It also needs a water supply and more frequent maintenance than a condenser.",
        ],
        bullets: [
          "AC repair: no cold air, frozen coil, short cycling, tripped breaker, refrigerant leak.",
          "AC replacement: age of the unit, SEER2 comparison, line set and duct work, financing if you offer it.",
          "AC maintenance: spring tune-up, filter size, coil cleaning, and what a tune-up includes.",
          "Evaporative cooler repair: no water, pad scale, pump failure, belt, fan bearing, water smell.",
          "Cooler maintenance and shutdown: pad replacement, pan cleaning, winter drain-down.",
          "Cooler to refrigerated conversion: what changes, what it costs, and what the customer gains and loses.",
        ],
      },
      {
        id: "cooler-pages",
        h2: "Write the swamp cooler pages like a local",
        paras: [
          "A homeowner in the Northeast does not know what a swamp cooler is. A homeowner in El Paso has one on the roof and calls it a cooler. Use the word they use, and use both names once so search engines and readers connect them.",
          "The Department of Energy's [evaporative cooler guidance](https://www.energy.gov/energysaver/home-cooling-systems/evaporative-coolers) says pads should be checked monthly in hot climates where the unit runs often, and replaced at least twice in a cooling season. That fact alone makes a useful service page: most cooler problems in July are pad, water or belt problems, and the customer can be told what a service visit covers before they call.",
          "Add the monsoon problem too. In humid weather a cooler cools poorly by design, and customers call it broken. A short section that explains this, and says when a technician should still come out, prevents angry service calls and earns trust.",
        ],
      },
      {
        id: "profile",
        h2: "Set the profile for the season",
        paras: [
          "Your Google Business Profile is what shows up for \"ac repair near me\" on a phone. It needs the cooling work listed as services, real hours including weekend and after-hours if you answer then, and photos of actual installs rather than stock images.",
          "Add the seasonal offer as a post in May, not in August. List the neighborhoods and towns you cover in the service area: the west side, the northeast, Horizon City, Socorro, San Elizario, Canutillo and Santa Teresa if those are real for you. Do not list an area you will not drive to.",
        ],
      },
      {
        id: "timing",
        h2: "Publish before the heat, not during it",
        paras: [
          "Pages take weeks to settle in search results. A cooling page published in July misses the July calls. The work belongs in March and April: write and publish the repair, replacement and cooler pages, then let them index before the first 100°F day.",
          "The same rule runs the other way in winter. El Paso's mean first freeze is November 13, so the heating and frozen pipe pages should be live by October. [HVAC marketing](/hvac-marketing) covers the full page set for both seasons.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer the phone when it is 104°F",
        paras: [
          "In cooling season the phone rings while your technician is on a roof with gloves on. A call that goes to voicemail is usually a call to the next company. Missed-call text-back sends a short message with your booking link within seconds, so the caller stays with you.",
          "Then ask for the review after the job, by text, with a direct link. Reviews that name the work, such as a cooler pad replacement in the northeast, help the next person decide. Never offer anything in exchange for a review.",
          "If you want this built for your company, [book a 15-minute call](/contact). The plan is $297 a month with a $0 setup fee, month to month. The city page has the wider picture: [SEO for contractors in El Paso](/seo-for-contractors-el-paso).",
        ],
      },
    ],
    faqs: [
      {
        q: "Should a swamp cooler company and an AC company use the same pages?",
        a: "No. Evaporative cooler service and refrigerated AC repair are different searches, different equipment and different prices. Each needs its own page with its own answers. One company can rank for both with separate pages.",
      },
      {
        q: "How hot does El Paso get in a normal year?",
        a: "From 1991 to 2020, El Paso averaged 26 days a year at 100°F or hotter, according to the National Weather Service office in El Paso. The record is 70 days, set in 2023.",
      },
      {
        q: "Do you have an El Paso office?",
        a: "No. Renov Reach works remotely with contractors across the United States, including El Paso. We do not claim a local address or a local crew.",
      },
      {
        q: "What does the $297 plan include for an HVAC company?",
        a: "A fast website with a page for each service, local SEO, Google Business Profile work, weekly blog posts, missed-call text-back, review requests, quote forms and a lead CRM. $297 a month, $0 setup, month to month.",
      },
    ],
    sources: [
      {
        label: "El Paso's 100 degree days: the 1991-2020 average, the record year and the longest streak",
        publisher: "National Weather Service, El Paso",
        url: "https://www.weather.gov/epz/elpaso_100_degree_page",
      },
      {
        label: "1991-2020 climate normals for El Paso, including monthly normal highs and rainfall",
        publisher: "National Weather Service, El Paso",
        url: "https://www.weather.gov/epz/epz_area_climate",
      },
      {
        label: "Evaporative coolers: how the cooling works, the energy use and the maintenance schedule",
        publisher: "U.S. Department of Energy, Energy Saver",
        url: "https://www.energy.gov/energysaver/home-cooling-systems/evaporative-coolers",
      },
      {
        label: "El Paso extreme weather records, including the mean date of the first freeze in fall",
        publisher: "National Weather Service, El Paso",
        url: "https://www.weather.gov/epz/elpaso_extreme_weather",
      },
    ],
    relatedPages: [
      { label: "HVAC marketing", href: "/hvac-marketing" },
      { label: "El Paso contractor SEO", href: "/seo-for-contractors-el-paso" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
    ],
    related: ["el-paso-roofing-sun-and-monsoon", "el-paso-plumbing-slab-leaks"],
  },
  {
    slug: "el-paso-roofing-sun-and-monsoon",
    published: true,
    ...elPaso,
    trade: "Roofing",
    tradeHref: "/roofing-company-marketing",
    title: "Roofing SEO in El Paso: Sun, Wind and Monsoon",
    description:
      "El Paso gets 8.8 inches of rain a year and most of it in three months. Here are the roofing pages, coating content and storm follow-up that win local jobs.",
    h1: "Roofing marketing in El Paso: sun, wind and the monsoon",
    dek: "A desert roof fails in two ways: slow sun damage that nobody notices, and one monsoon storm that finds every weak flashing detail.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "El Paso averages 8.78 inches of rain a year, and July, August and September bring more than half of it.",
      "Cool roof coatings are a real product, not a pitch: the Department of Energy reports reflective surfaces can stay more than 50°F cooler than a dark roof in summer sun.",
      "Write a page for roof leaks under \"monsoon\", because that is the word customers use in July and August.",
      "Have the inspection and repair pages live by June, before the first storm, and keep a photo set of real local roofs.",
    ],
    sections: [
      {
        id: "the-rain",
        h2: "The rain is real, and it arrives in a hurry",
        paras: [
          "The [1991-2020 normals](https://www.weather.gov/epz/epz_area_climate) for El Paso show 8.78 inches of rain in a year, and the monthly split matters more than the total: July 1.58, August 1.67, September 1.52. May brings 0.43 and April 0.17. Three months carry more than half the year's water.",
          "That pattern produces the same call every July: a ceiling stain after the first hard storm, on a roof nobody looked at since the spring. The customer did not plan to buy a roof. They want the leak stopped before the next one.",
        ],
      },
      {
        id: "sun",
        h2: "Sun damage is the slow half of the problem",
        paras: [
          "Desert sun breaks down shingles, sealants and coatings long before it rips them off. Homeowners see chalky granules in the gutter, cracking around vents, or a dark patch where a sealant has failed, and they wait.",
          "Coatings are the product that fits this climate, and the pitch is honest: the Department of Energy's [cool roof guide](https://www.energy.gov/energysaver/cool-roofs) reports that conventional roofs can reach 150°F or more on a sunny afternoon, while a reflective roof can stay more than 50°F cooler under the same conditions. On a flat or low-slope roof, that is a comfort and energy argument a customer can feel in the room below.",
          "Say plainly what a coating does and does not fix. It will not repair a wet deck or a failed membrane. It does extend the life of a sound roof. That honesty is what turns a coating question into a coating job.",
        ],
      },
      {
        id: "pages",
        h2: "The pages an El Paso roofing company needs",
        paras: [
          "One \"roofing\" page leaves most of the local searches without a landing place. Split the work by job and by material.",
        ],
        bullets: [
          "Roof leak repair and storm damage, with the words \"monsoon\" and \"storm\" in the copy.",
          "Roof inspection, and what the inspection covers, including photographing the attic side if you check it.",
          "Shingle roof replacement, with material options and the wind rating of each.",
          "Flat and low-slope roof repair, foam or membrane, because this stock is common here.",
          "Roof coating and cool roof coating, with the reflectance and emittance explained in plain words.",
          "Metal roofing, including how painted metal compares with the bare or clear-coated product.",
        ],
      },
      {
        id: "storm-posts",
        h2: "Run the storm clock all summer",
        paras: [
          "When a monsoon cell drops rain on one side of the Franklin Mountains and not the other, search volume for roof leaks jumps the next morning. A page published in June is indexed by then. A page published after the storm is late for the calls that pay for the year.",
          "Keep a set of before-and-after photos from real local jobs, ready to post. Owners share storm photos, and a profile post with a real roof and a real street beats a stock image every time. Do not invent a job or borrow a photo from another company.",
        ],
      },
      {
        id: "trust",
        h2: "Answer the questions a storm customer asks",
        paras: [
          "After a leak, three questions decide who gets the call, and most roofing websites do not answer any of them.",
        ],
        bullets: [
          "Can you come out this week, and does the visit cost anything?",
          "Can you tarp it today if rain is coming back?",
          "Will my insurance cover it, and what do you give me for the claim?",
          "Do you pull permits, and who handles the inspection?",
        ],
      },
      {
        id: "worth-it",
        h2: "Measure the calls, then decide",
        paras: [
          "Track which page each call came from and what the job was worth. Most roofing companies find one page earns far more than the rest, and it is rarely the one they expected.",
          "The [roofing company marketing](/roofing-company-marketing) page covers the full page set. For the local picture, see [SEO for contractors in El Paso](/seo-for-contractors-el-paso). To talk through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there roofing work in El Paso in winter?",
        a: "Yes. The mean first freeze is November 13 and winter days are often clear and mild, so many crews install through the cooler months. That is also the quiet season for storm searches, which makes it the right time to build the pages.",
      },
      {
        q: "How much rain does El Paso get in the monsoon?",
        a: "The 1991-2020 normals show 1.58 inches in July, 1.67 in August and 1.52 in September, against 8.78 inches for the whole year.",
      },
      {
        q: "Do roof coatings really lower the temperature in the house?",
        a: "The Department of Energy reports that a reflective roof can stay more than 50°F cooler than a conventional roof on a sunny summer afternoon, which lowers the heat coming through the roof. A coating will not fix a wet deck or a failed membrane.",
      },
      {
        q: "Do you guarantee a ranking or a number of leads?",
        a: "No. Nobody can promise a position in Google for a local service. We build the pages, the profile and the follow-up that give you a fair chance, and we report what changed each month.",
      },
    ],
    sources: [
      {
        label: "1991-2020 climate normals for El Paso: monthly rainfall and normal high temperatures",
        publisher: "National Weather Service, El Paso",
        url: "https://www.weather.gov/epz/epz_area_climate",
      },
      {
        label: "Cool roofs: surface temperature, reflectance and the climates where they save the most energy",
        publisher: "U.S. Department of Energy, Energy Saver",
        url: "https://www.energy.gov/energysaver/cool-roofs",
      },
      {
        label: "El Paso extreme weather records, including the mean first freeze date and the hottest readings",
        publisher: "National Weather Service, El Paso",
        url: "https://www.weather.gov/epz/elpaso_extreme_weather",
      },
    ],
    relatedPages: [
      { label: "Roofing company marketing", href: "/roofing-company-marketing" },
      { label: "El Paso contractor SEO", href: "/seo-for-contractors-el-paso" },
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
    ],
    related: ["el-paso-ac-and-swamp-cooler-pages", "el-paso-plumbing-slab-leaks"],
  },
  {
    slug: "el-paso-plumbing-slab-leaks",
    published: true,
    ...elPaso,
    trade: "Plumbing",
    tradeHref: "/plumber-marketing",
    title: "Plumber Marketing in El Paso: Slab Leaks",
    description:
      "El Paso water is hard, homes sit on slabs, and the first freeze comes in November. Here are the plumbing pages and profile work that win those searches.",
    h1: "Plumbing marketing in El Paso: slab leaks, scale and the first freeze",
    dek: "Hard water wears on the equipment, a slab hides the leak, and a November freeze finds every exposed line.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "El Paso Water describes the city's water as moderately hard to hard, so scale and water heater sediment are local selling points.",
      "Teach the meter test on your leak page: with every tap off, a moving dial means a leak.",
      "The mean first freeze is November 13, with the latest on record on December 20, so the frozen pipe pages belong in place by October.",
      "Show your master plumber license and the Responsible Master Plumber on the page. Texas requires it, and customers check.",
    ],
    sections: [
      {
        id: "water",
        h2: "Hard water is a page, not a footnote",
        paras: [
          "El Paso Water's own [water quality FAQ](https://www.epwater.org/our-water/water-quality/water-quality-faq) describes city water as moderately hard to hard, because of the calcium and magnesium it carries. That is not a health problem, and the utility does not recommend a softener for drinking water.",
          "It is a plumbing problem. Scale collects in water heaters, on fixtures and inside older pipes, and it shortens the life of the equipment your customer paid for. A water heater page that talks about sediment, flushing and the sound a kettling tank makes will read as expert to a local homeowner, because they have heard that sound.",
        ],
      },
      {
        id: "slab",
        h2: "A slab leak page that helps before it sells",
        paras: [
          "Most El Paso houses sit on concrete slabs, so a supply or drain line can leak under the floor with nothing visible above it. The customer notices a bill, a warm tile or a hiss, and starts searching.",
          "El Paso Water publishes the [meter test](https://www.epwater.org/residential/services-and-information/leaks-and-property-protection/finding-leaks) on its own site: turn every tap off, find the meter, and watch the triangular dial. If it moves, there is a leak. Put that test on your page in three steps, in your own words, with a photo of a local meter box.",
          "Then explain what happens next: how you locate the leak, what detection equipment you use, whether you repair in place, reroute the line or repipe, and what the customer should do about flooring. A confident explanation of the process is the whole sale.",
        ],
      },
      {
        id: "freeze",
        h2: "The freeze page is annual work",
        paras: [
          "El Paso is a desert, but the [records](https://www.weather.gov/epz/elpaso_extreme_weather) show a mean first freeze of November 13, a latest first freeze of December 20, and a low of -8°F in January 1962. Exposed lines on a west-side house, a hose bib, or a backflow preventer can split in one cold night.",
          "Publish a frozen and burst pipe page before October every year, with the shut-off valve location, what to do first, and whether you take after-hours calls. It is the same page each year, updated, not a new one. Never publish two pages that compete for the same search.",
        ],
      },
      {
        id: "license",
        h2: "Show the license and the permit",
        paras: [
          "The [Texas State Board of Plumbing Examiners](https://tsbpe.texas.gov/license-types) licenses plumbers in Texas, and a company that contracts plumbing work to the public must be connected to a Responsible Master Plumber with insurance on file. Customers can look this up in the board's public search in a minute.",
          "So put it on the page: your license number, the name of your Responsible Master Plumber, and a line that you pull permits for water heater replacements and repipes. It is the cheapest trust signal a plumbing company has, and most competitors hide it in a footer.",
        ],
      },
      {
        id: "pages",
        h2: "The plumbing pages that earn calls in El Paso",
        paras: [
          "Group the work by what the customer is facing, not by your internal job codes.",
        ],
        bullets: [
          "Slab leak detection and repair, with the meter test and the repair options.",
          "Water heater repair and replacement, including sediment and scale from hard water.",
          "Frozen and burst pipes, live from October.",
          "Sewer line camera inspection and repair, because older cast iron and clay lines fail here.",
          "Backflow testing and repair, if you hold that work.",
          "Repiping, with the difference between a reroute and a full repipe explained.",
        ],
      },
      {
        id: "next",
        h2: "Put the phone first and measure the result",
        paras: [
          "A person with water under the floor does not fill in a long form. Keep a tap-to-call button on screen, answer the phone, and let missed-call text-back reply in seconds when you cannot.",
          "Then watch the calls from each page and the jobs they turn into. The [plumber marketing](/plumber-marketing) page covers the page set, and [SEO for contractors in El Paso](/seo-for-contractors-el-paso) covers the city. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is El Paso water hard?",
        a: "El Paso Water describes its water as moderately hard to hard in its water quality FAQ. That means more calcium and magnesium, more scale in water heaters and fixtures, and a good reason to talk about flushing and maintenance on your pages.",
      },
      {
        q: "How do I check for a slab leak before I call a plumber?",
        a: "Use the meter test: turn off every tap and appliance that uses water, find your meter, and watch the small triangular dial. If it moves, water is passing through, which usually means a leak. El Paso Water publishes the same test.",
      },
      {
        q: "Do El Paso pipes freeze?",
        a: "They can. The National Weather Service gives a mean first freeze of November 13 for El Paso, with the latest first freeze on record on December 20. Exposed and uninsulated lines are the ones that split.",
      },
      {
        q: "Do you write the pages, or do I?",
        a: "We write them, and you check the facts: your hours, your service area, your license number and what your crew actually does. We never invent a review, a job or a local address.",
      },
    ],
    sources: [
      {
        label: "Water quality FAQ: what makes El Paso water moderately hard to hard",
        publisher: "El Paso Water",
        url: "https://www.epwater.org/our-water/water-quality/water-quality-faq",
      },
      {
        label: "Finding leaks: the water meter test for a leak with every tap off",
        publisher: "El Paso Water",
        url: "https://www.epwater.org/residential/services-and-information/leaks-and-property-protection/finding-leaks",
      },
      {
        label: "El Paso extreme weather records: mean and latest first freeze dates, and the record low",
        publisher: "National Weather Service, El Paso",
        url: "https://www.weather.gov/epz/elpaso_extreme_weather",
      },
      {
        label: "Plumbing license types in Texas and the Responsible Master Plumber rule",
        publisher: "Texas State Board of Plumbing Examiners",
        url: "https://tsbpe.texas.gov/license-types",
      },
    ],
    relatedPages: [
      { label: "Plumber marketing", href: "/plumber-marketing" },
      { label: "El Paso contractor SEO", href: "/seo-for-contractors-el-paso" },
      { label: "Review request automation", href: "/services#google-review-automation" },
    ],
    related: ["el-paso-ac-and-swamp-cooler-pages", "el-paso-roofing-sun-and-monsoon"],
  },
  {
    slug: "corpus-christi-roofing-salt-air-wind",
    published: true,
    ...corpusChristi,
    trade: "Roofing",
    tradeHref: "/roofing-company-marketing",
    title: "Coastal Roofing SEO in Corpus Christi",
    description:
      "Corpus Christi roofs face salt spray, a 120 mph design wind and windstorm insurance rules. Here are the pages and proof that win coastal roofing jobs.",
    h1: "Roofing marketing in Corpus Christi: salt air, wind and insurance",
    dek: "Salt spray eats the fasteners, the wind zone sets the roof spec, and a re-roof may need a certificate before an insurer will look at it.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "FEMA reports that salt spray and humidity corrode metal connectors and fasteners on the coast, and that failures often start at the connections.",
      "Corpus Christi falls in the Texas windstorm program's Inland I zone, with a 120 mph 3-second gust design wind speed. The seaward zone is 130 mph.",
      "Most roof replacements in Nueces County need a windstorm inspection and a certificate of compliance.",
      "Publish the inspection, wind mitigation and insurance pages before June 1, when hurricane season starts.",
    ],
    sections: [
      {
        id: "salt-air",
        h2: "Salt air attacks the parts nobody photographs",
        paras: [
          "A coastal roof looks the same from the street as an inland roof. Under it, the difference is the metal. FEMA's [technical bulletin on corrosion protection](https://www.fema.gov/sites/default/files/2020-07/tb8-corrosion_protection_metal_connectors_coastal_areas.pdf) reports that post-disaster assessments of wood-framed buildings often find failures at the connections rather than in the framing, and that on the coast salt spray and higher humidity corrode connectors and fasteners until the load path is lost.",
          "That fact belongs on your roofing pages. Explain which fasteners and connectors you use in coastal air, why hot-dip galvanized or stainless parts cost more, and what a homeowner should look for at the next inspection. A homeowner who has seen rust on a strap in the attic will read that page twice.",
          "Photograph it too. A close photo of a corroded strap from a real local roof does more than a paragraph of sales copy, and it is honest work you already do.",
        ],
      },
      {
        id: "wind-zone",
        h2: "The wind zone sets the spec, not the sales sheet",
        paras: [
          "Texas divides the coast into windstorm zones, and the required design wind speed changes with the address. The [Texas Department of Insurance map for Nueces County](https://www.tdi.texas.gov/wind/maps/nueces.html) puts Corpus Christi in the Inland I zone, where structures are subject to a 120 mph 3-second gust design wind speed. Communities in the seaward zone, such as Port Aransas, are listed at 130 mph.",
          "A roofing page that names the zone and the wind speed reads as local knowledge. It also starts the right conversation: the customer learns that a roof on the island and a roof off Saratoga are not the same job, and that a cheap bid may be quoting an inland spec for a coastal house.",
          "Do not quote a code edition unless you install to it. Say which zone you work in, which product you use, and how you fasten the deck. Then let the customer compare.",
        ],
      },
      {
        id: "certificate",
        h2: "The certificate is part of the sale",
        paras: [
          "TDI's [windstorm inspection guidance](https://tdi.texas.gov/tips/need-windstorm-inspection.html) states that most new construction, roof replacements and major repairs need an inspection and a certificate of compliance, and that a WPI-8 covers work in progress while a WPI-8-E covers completed work. Roof repairs under 100 square feet that do not involve the decking are listed as work that does not need an inspection.",
          "For a homeowner in a designated catastrophe area, that certificate is not paperwork. It is often what lets the house keep windstorm coverage. A roofing company that explains the process, takes the photos and schedules the inspection is selling certainty, and that is worth more than a small difference in price.",
          "Put the process on a page: who requests the inspection, when it happens, what the crew leaves exposed for it, and what the owner receives at the end. Answer the insurance question in plain words and say clearly that you do not give insurance advice.",
        ],
      },
      {
        id: "pages",
        h2: "The pages a Coastal Bend roofing company needs",
        paras: [
          "One \"roofing\" page cannot answer a salt-air question, a wind-zone question and an insurance question at once. Split the work.",
        ],
        bullets: [
          "Roof inspection, including what the attic and the fasteners are checked for.",
          "Roof repair and leak repair, with the words \"storm\" and \"hurricane\" in the copy.",
          "Roof replacement, with the wind rating of each product and the deck fastening method.",
          "Wind mitigation and insurance documentation, with the certificate process explained.",
          "Metal roofing, with the corrosion story for coastal air.",
          "Storm damage and emergency tarping, with your real response area and hours.",
        ],
      },
      {
        id: "season",
        h2: "Run the season on a calendar, not on the radar",
        paras: [
          "The National Weather Service and the City of Corpus Christi both put hurricane season between June 1 and November 30. Pages take weeks to settle in search, and storm searches arrive with the first named system, so the storm and inspection pages belong live by late May.",
          "Keep a temporary notice ready for the homepage. When a storm enters the Gulf, a short line that says you are booking inspections and how to reach you does more than a redesign. Your quote form and your phone line are the parts that must stay live.",
          "After the storm, the same pages carry the second wave: insurance inspections, tarping, and full replacements. That work lasts for months, and the company with the pages already indexed gets the calls. The [roofing company marketing](/roofing-company-marketing) page covers the full set.",
        ],
      },
      {
        id: "follow-up",
        h2: "Prove the job, then ask for the review",
        paras: [
          "Coastal roofing has a trust problem: after every storm, out-of-town crews knock on doors and disappear. The counter is proof. Real local photos, the zone and the wind speed, the certificate process, and the name of the person who answers the phone.",
          "Ask for a review by text after the job, with a direct link, and never offer anything in exchange. A review that names a street, a wind mitigation inspection or a re-roof helps the next homeowner far more than a star count.",
          "The [Corpus Christi city page](/seo-for-contractors-corpus-christi) has the wider picture. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a roof replacement in Corpus Christi need a windstorm inspection?",
        a: "Most roof replacements in the designated catastrophe area do. TDI lists roof repairs under 100 square feet that do not involve decking as work that does not need an inspection. Ask TDI or your appointed inspector before the job starts.",
      },
      {
        q: "What wind speed must a Corpus Christi roof meet?",
        a: "TDI's Nueces County map puts Corpus Christi in the Inland I zone, with a 120 mph 3-second gust design wind speed. Seaward communities such as Port Aransas are listed at 130 mph. Check the map for the exact address.",
      },
      {
        q: "How does salt air change a roofing job?",
        a: "It attacks the metal. FEMA reports that salt spray corrodes connectors and fasteners in coastal areas, which can break the load path in high wind. Corrosion-resistant fasteners and a close inspection of the attic connections are part of the answer.",
      },
      {
        q: "Do you have a Corpus Christi office?",
        a: "No. Renov Reach works remotely with contractors across the United States, including the Coastal Bend. We do not claim a local office, a local crew or local clients.",
      },
    ],
    sources: [
      {
        label: "Corrosion protection for metal connectors and fasteners in coastal areas, including salt spray and load path failures",
        publisher: "FEMA, Technical Bulletin 8",
        url: "https://www.fema.gov/sites/default/files/2020-07/tb8-corrosion_protection_metal_connectors_coastal_areas.pdf",
      },
      {
        label: "Nueces County windstorm zone map: Corpus Christi in Inland I at 120 mph, seaward zone at 130 mph",
        publisher: "Texas Department of Insurance",
        url: "https://www.tdi.texas.gov/wind/maps/nueces.html",
      },
      {
        label: "Windstorm inspections: when a roof replacement needs a certificate, and the WPI-8 and WPI-8-E forms",
        publisher: "Texas Department of Insurance",
        url: "https://tdi.texas.gov/tips/need-windstorm-inspection.html",
      },
      {
        label: "South Texas hurricane guide: season dates, storm hazards and preparation for the Coastal Bend",
        publisher: "National Weather Service, Corpus Christi",
        url: "https://www.weather.gov/crp/hurricaneguide",
      },
    ],
    relatedPages: [
      { label: "Roofing company marketing", href: "/roofing-company-marketing" },
      { label: "Corpus Christi contractor SEO", href: "/seo-for-contractors-corpus-christi" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
    ],
    related: ["corpus-christi-ac-humidity-and-hurricane-prep", "corpus-christi-plumbing-hard-water-and-sewer"],
  },
  {
    slug: "corpus-christi-ac-humidity-and-hurricane-prep",
    published: true,
    ...corpusChristi,
    trade: "HVAC",
    tradeHref: "/hvac-marketing",
    title: "AC Marketing in Corpus Christi: Humidity First",
    description:
      "Coastal humidity makes an oversized AC feel cold and clammy. Here are the AC, humidity and storm-prep pages that win Corpus Christi cooling calls.",
    h1: "AC marketing in Corpus Christi: humidity, sizing and storm season",
    dek: "On this coast an air conditioner has two jobs. A unit that is too large does one of them well and the other one badly.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "The Department of Energy states that an air conditioner in a hot, humid climate must lower both the temperature and the humidity.",
      "An oversized unit cools the air quickly and cycles off before it removes enough moisture, so the room feels damp.",
      "Department of Energy guidance puts comfortable indoor relative humidity below 60%.",
      "Hurricane season runs from June 1 to November 30, so the storm-prep page and the cooling pages must be live before then.",
    ],
    sections: [
      {
        id: "two-jobs",
        h2: "Two jobs: sensible heat and latent heat",
        paras: [
          "The Department of Energy's [guide to cooling in hot, humid climates](https://www.energy.gov/energysaver/efficient-cooling-hot-humid-climates) explains the problem in one line: to make a room comfortable here, an air conditioner must lower both the indoor humidity and the air temperature. If it does not dehumidify well, the air feels damp even when the thermostat says 72°F.",
          "A builder's guide from the same department puts the comfort target below 60% relative humidity, and a lower target again for dust mite control. That gives you a page a local homeowner can use: what indoor humidity should read, how to measure it, and when a service call is the right answer.",
          "Most HVAC websites in the market describe equipment. Very few explain the moisture. The one that does becomes the page people share in a neighborhood group in August.",
        ],
      },
      {
        id: "sizing",
        h2: "The oversized unit is the local problem",
        paras: [
          "The Department of Energy says it plainly: an oversized air conditioner will not adequately remove humidity, and an undersized one will not cool effectively on the hottest days. Both are common, and the oversized one is harder for a homeowner to notice, because the house does get cold.",
          "The same guidance points to variable-capacity equipment, which runs longer at lower speeds and controls both temperature and moisture better than a single-speed unit. That is a real upgrade you can explain without pressure: the customer gets a comfort result, not just a bigger box.",
          "Write a page on load calculation. Say that you measure the house instead of matching the old tonnage, and explain what changes the number: window area, attic insulation, duct location and shade. A homeowner who has had three quotes with three different sizes will read it.",
        ],
      },
      {
        id: "pages",
        h2: "The cooling pages this market needs",
        paras: [
          "Group the pages by the problem the caller has, then by the equipment.",
        ],
        bullets: [
          "AC repair: warm air, short cycling, ice on the line, water at the air handler.",
          "AC replacement: sizing, SEER2, variable capacity and financing if you offer it.",
          "AC maintenance: coil cleaning, filter size, drain line flush and the spring tune-up.",
          "Indoor humidity and dehumidifiers: target readings, whole-home units and duct sealing.",
          "Duct repair and duct sealing, because leaky ducts in a humid attic undo good equipment.",
          "Storm preparation: shutoff, covering the condenser, and what to do before power returns.",
        ],
      },
      {
        id: "storm",
        h2: "Storm season is a content season",
        paras: [
          "The National Weather Service hurricane guide for South Texas covers the season from June 1 to November 30, and the City of Corpus Christi publishes its own preparedness page with the same dates. Both are worth reading before you write, because the questions homeowners ask are in them.",
          "A storm-prep page is not a sales page. It lists what to do before the storm, what to photograph for a claim, and what not to touch after the water rises. Add one line about your own service: whether you take calls after the storm and how far you drive.",
          "When a system enters the Gulf, add a short notice to the homepage and keep it current. Remove it when the threat passes. A stale storm banner in October tells a customer that nobody is home.",
        ],
      },
      {
        id: "timing",
        h2: "Publish in spring, not in July",
        paras: [
          "Cooling searches peak when the house is hot, and a page published that week rarely ranks in time. Write and publish the repair, replacement, humidity and maintenance pages in March and April, and the storm page in May.",
          "The same calendar works for the shoulder season. When the first cool front arrives, the heating questions start, and a heat pump page that is already indexed catches them. [HVAC marketing](/hvac-marketing) covers both halves of the year.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer the call while the crew is in a hot attic",
        paras: [
          "In cooling season the phone rings while your technician is in an attic with gloves on. Missed-call text-back sends a short message and a booking link within seconds, so the caller does not move to the next company on the list.",
          "Then ask for the review by text, with a direct link, after the job. A review that names the problem, such as a humidity fix or a correct load calculation, helps the next caller decide. Never pay for a review or write one yourself.",
          "The [Corpus Christi city page](/seo-for-contractors-corpus-christi) has the wider plan. To talk about your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my AC feel cold but the house feels clammy?",
        a: "The unit may be too large. The Department of Energy explains that an oversized air conditioner cools the air fast and cycles off before it removes enough moisture, so the room stays damp. A load calculation and the right equipment fix it.",
      },
      {
        q: "What indoor humidity should a Coastal Bend home have?",
        a: "Department of Energy guidance uses 60% relative humidity as the comfort limit in a hot, humid climate, with a lower target for dust mite control. A gauge costs little and tells you whether the equipment is doing its job.",
      },
      {
        q: "When is hurricane season in Corpus Christi?",
        a: "June 1 to November 30. The National Weather Service and the City of Corpus Christi both use those dates, and the NWS South Texas hurricane guide is free to read online.",
      },
      {
        q: "Do you have a local office or local clients?",
        a: "No. Renov Reach works remotely and does not claim a Corpus Christi address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Efficient cooling for hot, humid climates: dehumidification, sizing and variable-capacity equipment",
        publisher: "U.S. Department of Energy, Energy Saver",
        url: "https://www.energy.gov/energysaver/efficient-cooling-hot-humid-climates",
      },
      {
        label: "Central air conditioning: how units dehumidify, and why sizing matters in humid climates",
        publisher: "U.S. Department of Energy, Energy Saver",
        url: "https://www.energy.gov/energysaver/central-air-conditioning",
      },
      {
        label: "Supplemental humidity control in warm-humid climates, including the 60% relative humidity comfort target",
        publisher: "U.S. Department of Energy, Building America",
        url: "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guideline_dehumidification_warmhumid.pdf",
      },
      {
        label: "South Texas hurricane guide: season dates and preparation for the Coastal Bend",
        publisher: "National Weather Service, Corpus Christi",
        url: "https://www.weather.gov/crp/hurricaneguide",
      },
      {
        label: "Hurricane preparedness and response for Corpus Christi residents",
        publisher: "City of Corpus Christi, Office of Emergency Management",
        url: "https://www.corpuschristitx.gov/department-directory/office-of-emergency-management-oem/prepare-for-disasters/hurricane-preparedness-response",
      },
    ],
    relatedPages: [
      { label: "HVAC marketing", href: "/hvac-marketing" },
      { label: "Corpus Christi contractor SEO", href: "/seo-for-contractors-corpus-christi" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
    ],
    related: ["corpus-christi-roofing-salt-air-wind", "corpus-christi-plumbing-hard-water-and-sewer", "corpus-christi-electrician-generator-installation"],
  },
  {
    slug: "corpus-christi-plumbing-hard-water-and-sewer",
    published: true,
    ...corpusChristi,
    trade: "Plumbing",
    tradeHref: "/plumber-marketing",
    title: "Plumber Marketing in Corpus Christi",
    description:
      "Corpus Christi water is very hard at 236 mg/L, and storm rain finds weak cleanouts. Here are the plumbing pages and proof that win Coastal Bend calls.",
    h1: "Plumbing marketing in Corpus Christi: hard water, sewers and storms",
    dek: "The city's water carries a lot of calcium, the cleanout cap fails in heavy rain, and the clay under the slab moves with the seasons.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "The 2025 Corpus Christi Water report lists hardness at 236 mg/L as calcium carbonate, about 13.8 grains per gallon.",
      "Scale shortens the life of a water heater, so sediment and flushing belong on your water heater page.",
      "The city says a backup in your private line is a licensed plumber's job, and a street main is the city's 311 line.",
      "Corpus Christi requires a plumbing permit to install a water heater.",
    ],
    sections: [
      {
        id: "hard-water",
        h2: "Very hard water is a page, not a footnote",
        paras: [
          "The [2025 Corpus Christi Water quality report](https://www.corpuschristitx.gov/media/gbwlvhok/corpus-christi-web-report.pdf) lists hardness at 236 mg/L as calcium carbonate, with calcium at 70 ppm and magnesium at 14.8 ppm. The same report describes the supply as surface water from Lake Corpus Christi and Choke Canyon on the Nueces side, and from the Colorado River and Lake Texana on the other.",
          "Hardness is not a health problem. It is an equipment problem. Scale collects in water heaters, on fixtures and inside old pipes, and it costs the homeowner money in gas, elements and replacements. A page that explains scale, flushing and the sound a kettling tank makes reads as expert to someone who has heard that sound.",
          "Say what you actually sell: a flush, a softener, a filter or nothing. A page that admits a softener is optional still earns trust, and trust is what turns a search into a call.",
        ],
      },
      {
        id: "water-heater",
        h2: "The water heater page is the local money page",
        paras: [
          "The city's [homeowner guide to permitting](https://www.corpuschristitx.gov/media/5d1d0enr/homeowners-guide-to-permitting.pdf) lists a plumbing permit as needed when a gas or electric water heater is installed, along with new water lines and new sewer connections. Put that on the page. A homeowner who learns that a permit and an inspection come with the job can see why the cheapest quote is not the same product.",
          "Then cover the choices: tank or tankless, gas or electric, what the old unit's age and condition say, and what the install includes. If you pull the permit and meet the inspector, say so in plain words.",
          "This is also the page where hard water pays off. Sediment shortens tank life, and a flush is cheap work that prevents an emergency call. Offer it as maintenance, not as a scare.",
        ],
      },
      {
        id: "sewer",
        h2: "Tell the customer who to call first",
        paras: [
          "The city's [grease and sewer page](https://www.corpuschristitx.gov/department-directory/corpus-christi-water/wastewater/fats-oils-and-grease-fog-disposal-prevention) draws the line clearly: a slow drain or an indoor backup in the private line is a job for a licensed plumber, and an overflowing manhole or a street main is a job for the city's 311 line at 361-826-2489.",
          "Put that split on your page, with both numbers. It costs you nothing, it helps the caller, and it shows that you know the difference. A homeowner who calls you for a city main problem and hears the right answer will call you again for the private one.",
          "The city also asks residents to cap the wastewater cleanout in the yard. An open cleanout lets rainwater into the sewer line, and that is one cause of backups during a heavy storm. Show a photo of a capped cleanout on your page and explain what the cap does.",
        ],
      },
      {
        id: "storm",
        h2: "The storm page is a public service page",
        paras: [
          "The city's [Save My Sewer](https://savemysewer.cctexas.com/how-to-save-your-sewer) guidance asks residents to avoid running the washing machine and the dishwasher at the same time when it rains, and to keep trees and large shrubs off the sewer line. Those are small habits that prevent large backups, and they belong on a plumbing site in a coastal city.",
          "Add the practical parts of a storm page: where the main shutoff is, how to turn off the water heater if the power goes, what to do with a flooded water heater, and when to call instead of waiting. Keep the advice general and tell the customer to follow city notices during an emergency.",
          "Publish it in May. Hurricane season runs from June 1 to November 30, and a storm page that appears in the middle of a storm is a day late. The [NWS South Texas hurricane guide](https://www.weather.gov/crp/hurricaneguide) is a good free source to read while you write.",
        ],
      },
      {
        id: "foundation",
        h2: "The clay under the slab is part of the story",
        paras: [
          "The Texas Department of Licensing and Regulation's [technical bulletin on foundations](https://www.tdlr.texas.gov/ihb/pdf/TB1001.pdf) calls expansive soils, which shrink and swell with moisture, a very common cause of foundation problems in the state. When the ground moves, the pipes buried in it move too.",
          "That gives a plumbing company a real local page: slab leak symptoms, how a leak is located, and what a repair involves. Water under a slab can also come from the outside, so a good page tells the homeowner what to check and what the meter test shows.",
          "Do not promise a cause you have not seen. Describe the process, the detection equipment and the repair options, and let the diagnosis be part of the visit.",
        ],
      },
      {
        id: "next",
        h2: "Put the phone first and watch the calls",
        paras: [
          "A person with water on the floor does not fill in a long form. Keep a tap-to-call button on screen, answer the phone, and let missed-call text-back reply in seconds when you cannot pick up.",
          "Then track which page each call came from and what the job was worth. The [plumber marketing](/plumber-marketing) page covers the full page set, and the [Corpus Christi city page](/seo-for-contractors-corpus-christi) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Corpus Christi water hard?",
        a: "Yes. The 2025 Corpus Christi Water quality report lists hardness at 236 mg/L as calcium carbonate, about 13.8 grains per gallon. That is very hard, and it is the reason scale builds in water heaters and on fixtures.",
      },
      {
        q: "Who fixes a sewer backup, the city or a plumber?",
        a: "The city says a backup in your private sewer line is a licensed plumber's job. An overflowing manhole or a blocked city main is the city's job, reported through 311 at 361-826-2489.",
      },
      {
        q: "Does a water heater replacement need a permit in Corpus Christi?",
        a: "Yes. The city's homeowner guide to permitting lists a plumbing permit for installing a gas or electric water heater, and for adding water lines or connecting to sewer lines.",
      },
      {
        q: "Do you claim local customers or a local office?",
        a: "No. Renov Reach works remotely and does not claim a Corpus Christi address, a local crew or local clients.",
      },
    ],
    sources: [
      {
        label: "2025 water quality report: hardness at 236 mg/L as calcium carbonate, calcium and magnesium levels, and source water",
        publisher: "City of Corpus Christi, Corpus Christi Water",
        url: "https://www.corpuschristitx.gov/media/gbwlvhok/corpus-christi-web-report.pdf",
      },
      {
        label: "Sewer backups and overflows: when to call a plumber and when to call the city at 311",
        publisher: "City of Corpus Christi, Corpus Christi Water",
        url: "https://www.corpuschristitx.gov/department-directory/corpus-christi-water/wastewater/fats-oils-and-grease-fog-disposal-prevention",
      },
      {
        label: "How to save your sewer: cap the cleanout, and avoid laundry and dishwasher use during rain",
        publisher: "City of Corpus Christi, Save My Sewer",
        url: "https://savemysewer.cctexas.com/how-to-save-your-sewer",
      },
      {
        label: "Homeowner guide to permitting: plumbing permits for water heater installation and new water or sewer lines",
        publisher: "City of Corpus Christi, Development Services",
        url: "https://www.corpuschristitx.gov/media/5d1d0enr/homeowners-guide-to-permitting.pdf",
      },
      {
        label: "Foundations on expansive soils: how shrink-swell clay causes foundation movement in Texas",
        publisher: "Texas Department of Licensing and Regulation",
        url: "https://www.tdlr.texas.gov/ihb/pdf/TB1001.pdf",
      },
      {
        label: "South Texas hurricane guide: season dates and storm preparation",
        publisher: "National Weather Service, Corpus Christi",
        url: "https://www.weather.gov/crp/hurricaneguide",
      },
    ],
    relatedPages: [
      { label: "Plumber marketing", href: "/plumber-marketing" },
      { label: "Corpus Christi contractor SEO", href: "/seo-for-contractors-corpus-christi" },
      { label: "Review request automation", href: "/services#google-review-automation" },
    ],
    related: ["corpus-christi-roofing-salt-air-wind", "corpus-christi-ac-humidity-and-hurricane-prep", "corpus-christi-remodeler-storm-resistant-upgrades"],
  },
  {
    slug: "enid-roofing-hail-wind-and-registration",
    published: true,
    ...enid,
    trade: "Roofing",
    tradeHref: "/roofing-company-marketing",
    title: "Roofing SEO in Enid, OK: Hail and Wind",
    description:
      "Enid averages five or more hail days a year, and roofers need a city permit and a state registration. Here are the pages and proof that win the work.",
    h1: "Roofing marketing in Enid: hail, wind and a new state rule",
    dek: "Northwest Oklahoma gets hail most springs, the city wants a roofing permit, and Oklahoma now asks roofers to show a registration before they sell a job.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "The Oklahoma Climatological Survey lists 5 or more days a year with hail over 1 inch in Garfield County, and 51 thunderstorm days.",
      "The City of Enid has its own roofing permit application, and roofs must follow the 2015 IRC or the 2015 IBC.",
      "Oklahoma requires a roofing contractor registration through the Construction Industries Board, with $500,000 general liability for residential work.",
      "From January 1, 2027 a roofing contractor may not subcontract with unregistered labor-only crews.",
    ],
    sections: [
      {
        id: "hail-record",
        h2: "Hail is the local demand signal",
        paras: [
          "The [Garfield County climate summary](https://content.prod.mesonet.org/documents/ocs/county_climate/Products/County_Climatologies/county_climate_garfield.pdf) from the Oklahoma Climatological Survey lists an average of 5 or more days a year with hail larger than 1 inch, 51 thunderstorm days, and an average wind speed of 11 mph. It also records a low of -23°F on February 10, 2011 and a high of 118°F on August 12, 1936.",
          "Those numbers tell a roofing company what to write about. A hail day is an inspection call. A wind day is a missing shingle. A hard freeze is a cracked flashing or a lifted ridge cap. Most Enid roofing sites mention none of the three.",
          "Put the county numbers on your inspection page, with the source named. A homeowner who reads that hail over an inch falls here on five or more days a year understands why you want to look at the roof instead of selling a full replacement over the phone.",
        ],
      },
      {
        id: "permit",
        h2: "The city permit is part of the pitch",
        paras: [
          "The City of Enid publishes a separate [roofing permit application](https://www.enid.org/home/showpublisheddocument/17499/637921174494730000) and states that residential roofs must comply with the 2015 International Residential Code, while commercial and industrial roofs follow the 2015 International Building Code. The [building permit page](https://www.enid.org/business/code-administration/permits-inspections) also lists roof permits among the work that can be approved the same day, though roofs can take two to three business days when the office is busy.",
          "That is a page, not a footnote. Explain who pulls the permit, what the application asks for, how many layers are on the roof now and whether they come off, and when the inspection happens. A homeowner who has had a crew knock on the door after a storm and ask for a check will notice the difference.",
          "Say plainly that the owner can pull a roofing permit for their own house. It is true, it costs you nothing, and it makes everything else on your site easier to believe.",
        ],
      },
      {
        id: "registration",
        h2: "State registration is a trust page in a small market",
        paras: [
          "Oklahoma's [roofing contractor requirements](https://oklahoma.gov/cib/your-industry/roofing/active-roofing-contractor-requirements.html) state that a roofing contractor must hold a current registration from the Construction Industries Board, must show general liability insurance of at least $500,000 for residential work, must show workers' compensation coverage or an exemption, and must renew every year. The same page states that failure to register is a misdemeanor punishable by a fine up to $500.",
          "The City of Enid adds its own step: a roofing contractor business license costs $10 a year, expires on June 30, and requires proof of the state license, according to the [Community Development page](https://www.enid.org/Business/Community-Development).",
          "In a market this size most homeowners cannot tell one crew from another. Your registration number, your insurance certificate and your city license are the proof. Put them on the site, on the estimate and on the truck. Then add the step that wins the call: tell the customer how to check the registration themselves on the board's public search.",
        ],
      },
      {
        id: "rule-2027",
        h2: "The residential endorsement arrives in 2027",
        paras: [
          "House Bill 1628 created a new Residential Roofing Endorsement, and the board's [notice on the change](https://oklahoma.gov/cib/news/new-residential-roofing-endorsement-required-by-house-bill-1628.html) states that Senate Bill 1873 moved the transition period to January 1, 2027 and set January 1, 2028 as the date the endorsement becomes required to offer residential roofing work. Contractors registered and in good standing by January 1, 2027 can be grandfathered in.",
          "The same notice lists two other dates. From January 1, 2027 it is unlawful for a roofing contractor to subcontract with an unregistered labor-only crew, and it is unlawful to refuse to identify yourself on a job site during a board investigation.",
          "Write about this now, while the deadline is ahead. A short page on the endorsement, who it applies to and what a homeowner should ask for in 2027 will be the only plain-language explanation in the county, and it will be indexed before the questions start.",
        ],
      },
      {
        id: "pages",
        h2: "The pages an Enid roofing company needs",
        paras: [
          "One \"roofing\" page cannot answer a hail question, an insurance question and a permit question at the same time. Split the work.",
        ],
        bullets: [
          "Hail damage and roof inspection, with what you look for on shingles, vents and flashing after a storm.",
          "Storm damage and emergency repair, including tarping and your real response area in Garfield County.",
          "Roof replacement, with the shingle class and the wind rating you install, and the permit step.",
          "Roof repair for wind-lifted shingles, ridge caps and flashing.",
          "Insurance claim documentation, with the photos you take and what you do not decide for the owner.",
          "Metal roofing and class 4 impact-rated products, for owners who are tired of hail claims.",
        ],
      },
      {
        id: "proof",
        h2: "Photos, reviews and a calendar",
        paras: [
          "Hail season runs through spring and early summer, and the county summary shows the first fall freeze around November 11 and the last spring freeze around April 6. That gives you two windows to write for: storm pages ready before April, and freeze and ice-dam pages ready before November.",
          "Post real local photos: a hail-bruised shingle, a lifted ridge cap after a straight-line wind, a deck that was re-nailed. Then ask for a review by text after each job, with a direct link, and never offer anything in exchange.",
          "Track which page each call came from, and keep a tap-to-call button on screen. The [roofing company marketing](/roofing-company-marketing) page covers the full set, and the [Enid city page](/seo-for-contractors-enid) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a roof replacement in Enid need a permit?",
        a: "Yes. The City of Enid publishes a roofing permit application and states that residential roofs must meet the 2015 IRC and commercial roofs the 2015 IBC. A homeowner can pull the permit for their own house. Ask the Code Department at 580-616-7213 for the current requirements.",
      },
      {
        q: "Do roofing contractors in Oklahoma need a state license?",
        a: "Oklahoma requires a roofing contractor registration from the Construction Industries Board, with annual renewal, liability insurance of at least $500,000 for residential work, and proof of workers' compensation coverage or an exemption. Working without it is a misdemeanor with a fine up to $500.",
      },
      {
        q: "How often does hail hit Enid?",
        a: "The Oklahoma Climatological Survey's Garfield County summary lists 5 or more days a year with hail over 1 inch, averaged over 1986 to 2015, and 51 thunderstorm days. Hail is a normal spring event here, not a rare one.",
      },
      {
        q: "Do you claim Enid clients or an Enid office?",
        a: "No. Renov Reach works remotely and does not claim an Enid address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Garfield County climate summary: 5 or more hail days over 1 inch a year, 51 thunderstorm days, freeze dates and records",
        publisher: "Oklahoma Climatological Survey, Oklahoma Mesonet",
        url: "https://content.prod.mesonet.org/documents/ocs/county_climate/Products/County_Climatologies/county_climate_garfield.pdf",
      },
      {
        label: "Building permits in Enid: roofing permit, code editions, and the Code Department contact number",
        publisher: "City of Enid, Code Administration",
        url: "https://www.enid.org/business/code-administration/permits-inspections",
      },
      {
        label: "City of Enid application for roofing, with the 2015 IRC and 2015 IBC references and the existing-layer question",
        publisher: "City of Enid, Code Administration",
        url: "https://www.enid.org/home/showpublisheddocument/17499/637921174494730000",
      },
      {
        label: "Roofing contractor registration: annual renewal, $500,000 residential liability insurance, and the penalty for working unregistered",
        publisher: "Oklahoma Construction Industries Board",
        url: "https://oklahoma.gov/cib/your-industry/roofing/active-roofing-contractor-requirements.html",
      },
      {
        label: "Residential Roofing Endorsement from House Bill 1628: the January 1, 2027 and January 1, 2028 dates, and the rule on unregistered labor-only crews",
        publisher: "Oklahoma Construction Industries Board",
        url: "https://oklahoma.gov/cib/news/new-residential-roofing-endorsement-required-by-house-bill-1628.html",
      },
      {
        label: "Business license fees in Enid, including the $10 annual roofing contractor license that expires on June 30 and requires a state license",
        publisher: "City of Enid, Community Development",
        url: "https://www.enid.org/Business/Community-Development",
      },
    ],
    relatedPages: [
      { label: "Roofing company marketing", href: "/roofing-company-marketing" },
      { label: "Enid contractor SEO", href: "/seo-for-contractors-enid" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
    ],
    related: ["enid-hvac-heat-freeze-and-permits", "enid-plumbing-groundwater-lead-and-freezes"],
  },
  {
    slug: "enid-hvac-heat-freeze-and-permits",
    published: true,
    ...enid,
    trade: "HVAC",
    tradeHref: "/hvac-marketing",
    title: "HVAC Marketing in Enid, OK: Heat and Freeze",
    description:
      "Enid sees 80 days above 90°F and 85 nights below freezing a year. Here are the HVAC pages, permit rules and licence proof that win those calls.",
    h1: "HVAC marketing in Enid: long summers, hard freezes and a permit step",
    dek: "Garfield County runs hot in July and cold enough in January to break a heat pump. The company with a page for each season gets both calls.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "The Oklahoma Climatological Survey lists 80 days a year above 90°F in Garfield County, 18 above 100°F and 85 days with a low below 32°F.",
      "Enid requires a permit for an HVAC change-out, and the work must be done by a licensed contractor.",
      "Oklahoma issues mechanical contractor licenses through the Construction Industries Board, and the city checks the licence when it issues the permit.",
      "The average first fall freeze is around November 11 and the last spring freeze around April 6, so the heating pages belong live by October.",
    ],
    sections: [
      {
        id: "two-seasons",
        h2: "One market, two demand curves",
        paras: [
          "The [Garfield County climate summary](https://content.prod.mesonet.org/documents/ocs/county_climate/Products/County_Climatologies/county_climate_garfield.pdf) puts the county at 80 days a year above 90°F, 18 days above 100°F, and 85 nights below 32°F. It lists 3,976 heating degree days against 2,022 cooling degree days, and records a low of -23°F in February 2011 and a high of 118°F in August 1936.",
          "That mix is easy to sell against and hard to write for. A cooling company writes one page about air conditioning. A heating company writes one page about furnaces. The contractor who writes both, with the local numbers, has two doors into the same house.",
          "Use the numbers honestly. Do not say the equipment fails at -23°F unless you have seen it. Say what the county records, then explain what your crew checks when the temperature drops that far: the defrost cycle, the reversing valve, the auxiliary heat, the condensate line and the outdoor disconnect.",
        ],
      },
      {
        id: "permit",
        h2: "The change-out needs a permit and a licence",
        paras: [
          "The City of Enid's [building permit page](https://www.enid.org/business/code-administration/permits-inspections) exempts only portable cooling units, window units and portable evaporative coolers from mechanical permits. Everything else, including a system change-out, goes through the Code Department. The city's [mechanical contractor ordinance](https://codelibrary.amlegal.com/codes/enidok/latest/enid_ok/0-0-0-1842) sets a $25 permit fee for a minor mechanical permit, a system change-out or a gas pressure test.",
          "The permit office checks the trade licence. Oklahoma's [mechanical contractor licence](https://oklahoma.gov/cib/your-industry/mechanical/mechanical-contractor.html) is the highest mechanical category in the state, and the holder must be an owner, partner, officer or permanent employee of the firm.",
          "Put this on your replacement page in plain words: the licence, the permit, the inspection and who pays for them. A homeowner comparing three quotes usually cannot tell why one is cheaper. The permit and the licence are the reason, and they are also the answer to the insurance question that follows a bad install.",
        ],
      },
      {
        id: "heat-pump",
        h2: "Heat pumps and the cold snap",
        paras: [
          "The Department of Energy's [heat pump guide](https://www.energy.gov/energysaver/heat-pump-systems) explains that a heat pump moves heat instead of generating it, and that air-source units used to be avoided in areas with long subfreezing periods until the technology improved. The same page states that cold-climate heat pumps are designed to perform down to 5°F, and that dual-fuel systems switch to a gas furnace when the outdoor temperature drops.",
          "With 85 nights below 32°F a year, that paragraph matters here. It gives you three honest pages: what a heat pump does at 20°F, what the auxiliary heat is for, and why a dual-fuel system suits a house that already has gas.",
          "Do not oversell the coldest night of the year. Say what the equipment is rated for, say what happens below that, and say what you recommend for the house in front of you. A customer who hears a limit trusts the rest of the pitch more.",
        ],
      },
      {
        id: "pages",
        h2: "The pages this market needs",
        paras: [
          "Build the page set around the season, then around the equipment.",
        ],
        bullets: [
          "AC repair, for warm air, a frozen line and water at the air handler in July.",
          "AC replacement, with sizing, SEER2 and the permit step.",
          "Furnace and heating repair, with the no-heat call and the igniter and flame sensor checks.",
          "Heat pump service and repair, with the defrost cycle and auxiliary heat explained.",
          "HVAC maintenance, with the spring cooling tune-up and the fall heating tune-up.",
          "Indoor air and ductwork, for a house that is dry in winter and dusty in summer.",
        ],
      },
      {
        id: "calendar",
        h2: "Publish on the calendar, not in the heat",
        paras: [
          "The county summary puts the average first fall freeze around November 11 and the last spring freeze around April 6, with an earliest recorded freeze on October 21. Cooling searches arrive in June and heating searches arrive with the first hard freeze, and a page published that week is too late to rank.",
          "Write the cooling pages in March and April. Write the heating, heat pump and frozen-line pages in September and October. Write the maintenance pages early, because a tune-up is a decision made before the season, not during it.",
          "The same calendar gives you a reason to contact past customers. A short text in October about a heating check is honest work, not a campaign, and it keeps the phone busy in the slow month. The [HVAC marketing](/hvac-marketing) page covers both halves of the year.",
        ],
      },
      {
        id: "follow-up",
        h2: "Catch the call you cannot answer",
        paras: [
          "In a one-crew shop the phone rings while the technician is in an attic. Missed-call text-back sends a short reply and a booking link within seconds, so the caller does not move to the next name on the list.",
          "Then ask for a review by text after the job, with a direct link. A review that names the repair, such as a defrost board or a failed capacitor, helps the next caller decide. Never pay for a review or write one yourself.",
          "The [Enid city page](/seo-for-contractors-enid) has the wider plan. To talk about your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does an HVAC replacement in Enid need a permit?",
        a: "Yes. The City of Enid exempts only portable and window units from mechanical permits, and a system change-out goes through the Code Department. The city code sets a $25 fee for a minor mechanical permit or a system change-out.",
      },
      {
        q: "Does Oklahoma license HVAC contractors?",
        a: "Yes. The Construction Industries Board issues mechanical contractor licences, which are the highest mechanical category in the state. The licence holder must be an owner, partner, officer or permanent employee of the firm.",
      },
      {
        q: "How cold does it get in Enid?",
        a: "The Oklahoma Climatological Survey lists an average of 85 days a year with a low below 32°F in Garfield County, and a record low of -23°F on February 10, 2011. The average last spring freeze is around April 6 and the average first fall freeze around November 11.",
      },
      {
        q: "Do you have an Enid office?",
        a: "No. Renov Reach is remote and does not claim an Enid address, a local crew or local clients.",
      },
    ],
    sources: [
      {
        label: "Garfield County climate summary: 80 days above 90°F, 85 nights below 32°F, heating and cooling degree days, freeze dates and records",
        publisher: "Oklahoma Climatological Survey, Oklahoma Mesonet",
        url: "https://content.prod.mesonet.org/documents/ocs/county_climate/Products/County_Climatologies/county_climate_garfield.pdf",
      },
      {
        label: "Building permits in Enid: which mechanical work is exempt, and how a permit is submitted and inspected",
        publisher: "City of Enid, Code Administration",
        url: "https://www.enid.org/business/code-administration/permits-inspections",
      },
      {
        label: "Enid city code on mechanical contractors: $25 permit for a minor mechanical permit, system change-out or gas pressure test",
        publisher: "City of Enid, Municipal Code",
        url: "https://codelibrary.amlegal.com/codes/enidok/latest/enid_ok/0-0-0-1842",
      },
      {
        label: "Mechanical contractor licence in Oklahoma: categories, experience requirements and the firm-employee rule",
        publisher: "Oklahoma Construction Industries Board",
        url: "https://oklahoma.gov/cib/your-industry/mechanical/mechanical-contractor.html",
      },
      {
        label: "Heat pump systems: how a heat pump moves heat, the 5°F cold-climate rating and dual-fuel systems",
        publisher: "U.S. Department of Energy, Energy Saver",
        url: "https://www.energy.gov/energysaver/heat-pump-systems",
      },
    ],
    relatedPages: [
      { label: "HVAC marketing", href: "/hvac-marketing" },
      { label: "Enid contractor SEO", href: "/seo-for-contractors-enid" },
      { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
    ],
    related: ["enid-roofing-hail-wind-and-registration", "enid-plumbing-groundwater-lead-and-freezes", "enid-electrician-small-business-website"],
  },
  {
    slug: "enid-plumbing-groundwater-lead-and-freezes",
    published: true,
    ...enid,
    trade: "Plumbing",
    tradeHref: "/plumber-marketing",
    title: "Plumber SEO in Enid, OK: Water and Freezes",
    description:
      "Enid water comes from 124 groundwater wells, and the county freezes on 85 nights a year. Here are the plumbing pages, permit rules and proof that win calls.",
    h1: "Plumbing marketing in Enid: well water, lead and hard freezes",
    dek: "The city runs on groundwater from more than a hundred wells, the annual report tracks lead at the tap, and the first freeze arrives in November.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "Enid's 2025 water quality report states that the water comes from 124 groundwater wells and lists lead at a 90th percentile of 5.1 ppb against an action level of 15 ppb.",
      "The same report advises residents to run the tap for 30 seconds to 2 minutes when water has sat in the pipes.",
      "Enid requires a permit when a defective concealed pipe is replaced, but not for clearing a stoppage or stopping a leak.",
      "Garfield County averages 85 nights below 32°F, with the first fall freeze around November 11, so the frozen pipe page belongs live by October.",
    ],
    sections: [
      {
        id: "groundwater",
        h2: "Groundwater from 124 wells is the local story",
        paras: [
          "Enid's [2025 Consumer Confidence Report](http://sdwis.deq.state.ok.us/DWW/CCReports/OK2002412.pdf) states that the city's water comes from 124 groundwater wells. The report lists sodium at 66 mg/L, arsenic at 5.5 ppb against a limit of 10, and combined radium at 4.91 pCi/L against a limit of 5.",
          "Read those lines the way a plumber reads them: this is well water with a mineral load, not a soft surface supply. The report does not list a hardness figure, so do not invent one. Say what the report does say, and offer a test if a customer wants a number for their own house.",
          "A page that quotes the city's own report and then explains what it means for a water heater, a fixture or a filter earns trust quickly. Few plumbing sites in the county link to the report at all.",
        ],
      },
      {
        id: "lead",
        h2: "Lead at the tap is a plumbing page, not a scare page",
        paras: [
          "The same report lists lead at a 90th percentile of 5.1 ppb, with two sample sites above the 15 ppb action level, and copper at 0.45 ppm against an action level of 1.3 ppm. It also states that lead in drinking water comes mostly from service lines and household plumbing, and advises running the tap for 30 seconds to 2 minutes after the water has sat for several hours.",
          "That is exactly the kind of fact a plumbing company can use well. Offer a repipe or a fixture replacement page that explains what a homeowner can check: the age of the house, the pipe at the meter, the solder on old copper, and a water test if they want certainty.",
          "Be careful with the language. Do not tell a customer their water is unsafe. Say what the city report measures, say that lead can come from the private side, and say that a test is the only way to know about one house. The city's water production line is 580-616-7341 for questions about the supply.",
        ],
      },
      {
        id: "permit",
        h2: "Know which jobs need a permit",
        paras: [
          "The City of Enid's [permit page](https://www.enid.org/business/code-administration/permits-inspections) draws a clear line for plumbing. Stopping a leak in a drain, water, soil, waste or vent pipe needs no permit, and neither does clearing a stoppage or removing and reinstalling a toilet, as long as no valve, pipe or fixture is replaced or moved. But if a concealed trap, drain or supply pipe is defective and must be replaced with new material, the city treats that as new work, and a permit and inspection are required.",
          "Put that split on your repair page. It answers a real question, it shows that you know the code office, and it explains why a concealed repair costs more than a patch. Then name the jobs that always need a permit: a new water or sewer line, a water heater, and a gas pressure test.",
          "Oklahoma also requires the trade licence behind the permit. The board's [plumbing contractor page](https://oklahoma.gov/cib/your-industry/plumbing/plumbing-contractor.html) states that a contractor licence requires the journeyman requirements plus another year of experience, and that a journeyman may not contract or furnish labor and materials on their own.",
        ],
      },
      {
        id: "freeze",
        h2: "The freeze page earns its keep every November",
        paras: [
          "The [Garfield County climate summary](https://content.prod.mesonet.org/documents/ocs/county_climate/Products/County_Climatologies/county_climate_garfield.pdf) lists 85 days a year with a low below 32°F, an average first fall freeze around November 11, an earliest recorded freeze on October 21, and a record low of -23°F on February 10, 2011.",
          "A frozen pipe page that names those dates reads like local knowledge. Cover the parts that matter: the outdoor spigot, the hose bib, the pipe in the garage wall, the crawlspace, and the shutoff. Then the burst pipe part: where the main shutoff is, what to do first, and when to call instead of waiting.",
          "Publish it in October, before the first freeze, and keep it up all winter. The page will be indexed when the calls start, and the same page works again in a cold snap in March. Few competitors plan that far ahead.",
        ],
      },
      {
        id: "pages",
        h2: "The pages an Enid plumbing company needs",
        paras: [
          "Keep the set small and specific. Six good pages beat twenty thin ones.",
        ],
        bullets: [
          "Frozen and burst pipes, with the shutoff and the thawing steps.",
          "Water heater repair and replacement, with the permit and the flush.",
          "Drain and sewer cleaning, with the difference between a private line and the city main.",
          "Slab and concealed leak repair, with how the leak is located.",
          "Repiping and fixture replacement, with the lead question answered honestly.",
          "Water treatment, with a test first and a filter or softener only if the test says so.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer first, then ask",
        paras: [
          "A person with water on the floor does not fill in a long form. Keep a tap-to-call button on screen, answer the phone, and let missed-call text-back reply within seconds when your hands are under a sink.",
          "After the job, ask for a review by text with a direct link, and never offer anything in exchange. A review that names the repair, such as a burst pipe or a water heater swap, helps the next caller far more than a star count.",
          "The [plumber marketing](/plumber-marketing) page covers the full page set, and the [Enid city page](/seo-for-contractors-enid) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where does Enid's water come from?",
        a: "Enid's 2025 water quality report states that the city's water comes from 124 groundwater wells. The report is published by the city and the state's drinking water program, and the water production office answers questions at 580-616-7341.",
      },
      {
        q: "Does Enid water have lead in it?",
        a: "The 2025 report lists lead at a 90th percentile of 5.1 ppb against a 15 ppb action level, with two sample sites above the action level. The report says lead comes mostly from service lines and household plumbing, and advises running the tap for 30 seconds to 2 minutes after water sits. A test is the only way to know about one house.",
      },
      {
        q: "Does a plumbing repair in Enid need a permit?",
        a: "It depends on the work. The city does not require a permit to clear a stoppage or stop a leak in a drain or supply pipe, or to remove and reinstall a toilet. Replacing a defective concealed pipe with new material is treated as new work and needs a permit and an inspection.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim an Enid address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "2025 water quality report: 124 groundwater wells, lead at 5.1 ppb with two sites over the action level, sodium, arsenic and radium results",
        publisher: "City of Enid, Oklahoma Department of Environmental Quality",
        url: "http://sdwis.deq.state.ok.us/DWW/CCReports/OK2002412.pdf",
      },
      {
        label: "Building permits in Enid: which plumbing work is exempt and when a concealed pipe replacement needs a permit and inspection",
        publisher: "City of Enid, Code Administration",
        url: "https://www.enid.org/business/code-administration/permits-inspections",
      },
      {
        label: "Plumbing contractor licence in Oklahoma: experience requirements and the rule that a journeyman may not contract on their own",
        publisher: "Oklahoma Construction Industries Board",
        url: "https://oklahoma.gov/cib/your-industry/plumbing/plumbing-contractor.html",
      },
      {
        label: "Garfield County climate summary: 85 nights below 32°F, average first and last freeze dates, and the record low",
        publisher: "Oklahoma Climatological Survey, Oklahoma Mesonet",
        url: "https://content.prod.mesonet.org/documents/ocs/county_climate/Products/County_Climatologies/county_climate_garfield.pdf",
      },
    ],
    relatedPages: [
      { label: "Plumber marketing", href: "/plumber-marketing" },
      { label: "Enid contractor SEO", href: "/seo-for-contractors-enid" },
      { label: "Review request automation", href: "/services#google-review-automation" },
    ],
    related: ["enid-roofing-hail-wind-and-registration", "enid-hvac-heat-freeze-and-permits", "enid-remodeler-referrals-online"],
  },
  {
    slug: "contractor-service-page-seo-checklist",
    published: true,
    market: "All markets",
    marketHref: "/contractor-seo",
    trade: "SEO",
    tradeHref: "/contractor-seo",
    title: "Contractor Service Page SEO Checklist",
    description:
      "Contractor service page SEO checklist: one job per page, the words customers type, real proof, a working form and crawlable links. Fix these before you buy ads.",
    h1: "The contractor SEO checklist: what one service page needs",
    dek: "Most contractor pages fail on the same five points. None of them needs a bigger budget to fix.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-31",
    readMinutes: 7,
    takeaways: [
      "Give each service its own page. A page called Services cannot match the phrase a homeowner typed at 9pm.",
      "Google's own guidance is to use the words people search with, in the page title and the main heading.",
      "Proof beats adjectives: real photos, the licence, the insurance and a plain explanation of what the visit includes.",
      "Keep the phone number and the form on screen, and make every internal link crawlable.",
    ],
    sections: [
      {
        id: "one-job",
        h2: "One page, one job, one city",
        paras: [
          "A homeowner does not search for a company. They search for a problem: a furnace that blows cold air, a roof that leaked in the night, a water heater that will not light. A page titled \"Services\" answers none of those, because it is about you, not about the problem.",
          "Give each service its own page, and give the page the words the customer uses. \"Furnace repair\" is a page. \"Heating\" is a heading inside it. If you work in more than one city, the city belongs in the heading too, but the page still has to be about the work.",
          "This is the first item on the checklist because it is the one most contractor sites get wrong, and the one that takes the longest to fix later. A contractor service page SEO checklist always starts here, before titles, links or markup.",
        ],
      },
      {
        id: "words",
        h2: "Use the words people search with",
        paras: [
          "Google's [Search Essentials](https://developers.google.com/search/docs/essentials) put this in one line: use words that people would use to look for your content, and place them in prominent places such as the page title and the main heading, and in descriptive places such as alt text and link text.",
          "That is permission to write plainly. Say \"water heater repair\" if that is what customers type, not \"thermal storage solutions\". Say the city name once in the heading and once in the first paragraph, not in every sentence.",
          "Then stop. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) list keyword stuffing as a tactic that can lower a page, and give the example of blocks of text that list cities and regions a page is trying to rank for. A paragraph of town names is not local SEO. It is the thing the policy names.",
        ],
      },
      {
        id: "proof",
        h2: "Proof on the page, not in a claim",
        paras: [
          "A service page needs four pieces of proof: photos of real work, the licence number, the insurance cover and a clear description of what happens on the visit. Each one answers a question the caller already has.",
          "If you have a shop or a yard that customers visit, publish the address and mark it up with [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business). Google lists the address and the business name as the required properties. If you work from a truck and have no public location, do not invent one. A wrong address on the page and in the markup is worse than no address at all.",
          "Reviews belong here too, but only the real ones. Show the review text and the first name the reviewer used, and link to the profile so a caller can check. Never write a review yourself, and never buy one.",
        ],
      },
      {
        id: "action",
        h2: "Make the call and the form easy",
        paras: [
          "Most contractor visits happen on a phone, often outdoors. Put a tap-to-call button in the first screen and keep it there as the visitor scrolls. Then put a form that asks for a name, a number and the problem, and nothing else.",
          "Test the form yourself once a week. A form that sends mail to an inbox nobody reads is the most common quiet failure on a contractor site, and it costs jobs without leaving a trace.",
          "Add the hours you actually answer, and say what happens after hours. If you use a text-back service, say so. A caller who knows a text is coming will wait.",
        ],
      },
      {
        id: "links",
        h2: "Link the pages together",
        paras: [
          "Each service page should link to two or three related pages: the city page, a repair page and the pricing or contact page. Use a sentence with a real reason to click, not \"click here\".",
          "Google's guidance is to make links crawlable so that Search can find other pages on your site through the links on the page. A button built from a script that only works on a click can hide the link. A plain link works every time.",
          "The same links help the reader. Someone reading about a burst pipe wants the frozen pipe page, the shutoff location and the phone number, in that order. Give them all three.",
        ],
      },
      {
        id: "run-the-checklist",
        h2: "Run this contractor service page SEO checklist on one page",
        paras: [
          "Pick the service page that gets the most calls and score it against this contractor service page SEO checklist. Do this on a phone, because that is where most callers will read it. Give the page one point for each line it passes.",
          "The page is about one service and one town, and the title says it in the words a customer types. The main heading names the same service. The first screen shows the phone number, the town and what the visit includes. Real photos of the work sit above the first form. The licence and insurance are easy to find. One short form asks for a name, a number and the problem. The page links to two related pages with real words, not \"click here\".",
          "Most pages score four or five out of eight on the first read. The missed points are usually the same: no town in the heading, stock photos instead of job photos, and a phone number that scrolls out of view.",
          "Fix the lowest two lines first, then wait two weeks before you change anything else. A page needs one clear version for Google to read. If the page is slow as well as thin, fix the speed first: the [contractor website speed](/blog/contractor-website-speed-core-web-vitals) guide covers the three numbers and how to check them.",
        ],
      },
      {
        id: "write-in-one-hour",
        h2: "Write the service page copy in one hour",
        paras: [
          "Open a blank page and answer six questions in order. What is the job? Which town? What does the price include? What happens on the visit? Who did this work and where are the photos? How do I book? Each answer is one short block of text.",
          "Do not copy the same text onto five service pages and swap the service name. Google's guidance asks for helpful, original content, and a caller can tell. A furnace repair page should talk about a furnace that blows cold air. A water heater page should talk about a tank that leaks or gives no hot water.",
          "Read the page out loud. Every sentence should sound like something you would say on the phone. Delete words like \"solutions\" and \"state-of-the-art\". They fill space and say nothing.",
          "Then add two links: one to [the design checklist](/blog/contractor-website-design-checklist) if the page needs a rebuild, and one to the next service a caller usually needs.",
        ],
      },
      {
        id: "mistakes",
        h2: "Service page SEO mistakes that lose calls",
        paras: [
          "A thin page loses to a fuller one. If a service page has one paragraph and a phone number, it gives Google little to match and the caller little to trust. Aim to answer the questions a caller asks on the phone, in the order they ask them.",
          "Hiding the phone number loses more calls than any ranking factor. If a visitor has to scroll to the footer or open a menu to find it, some of them leave. Put the number in the header and keep a tap-to-call button on the screen.",
          "The same goes for a form that only asks for an email address. Most homeowners will not wait for a reply when they can call the next company. Ask for a phone number and the problem.",
          "Finally, check the page on a phone after every change. If a new section pushed the form below three screens, shorten the text. The [contractor website leads guide](/blog/contractor-website-not-getting-leads) lists the other common leaks, and the [Google Business Profile guide](/blog/google-business-profile-for-contractors) covers the profile side.",
        ],
      },
      {
        id: "order",
        h2: "Fix these five things first",
        paras: [
          "If you only have a week, do this: one page per service, the customer's words in the title and H1, real photos and the licence, a phone button and a form that you have tested, and links between the pages. That is the checklist.",
          "Then measure before you add anything. Search Console shows which pages get impressions and which queries bring them. Two or three pages usually carry most of the traffic, and those pages deserve the next round of work.",
          "The [contractor SEO](/contractor-seo) page covers the full programme, and the [website design](/website-design-for-contractors) page covers the build. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should a contractor service page SEO checklist cover?",
        a: "One page per service, the words customers use in the title and heading, real photos and proof, a working form and links to related pages. Four to six service pages is a good start for most trades.",
      },
      {
        q: "Should the city name be in every heading?",
        a: "No. Put it in the page title, the main heading and the first paragraph, where it reads naturally. Repeating it everywhere is keyword stuffing, which Google's spam policies name as a tactic that can lower a page.",
      },
      {
        q: "Do I need structured data on a contractor site?",
        a: "It helps when the details are true. Google's LocalBusiness markup asks for the business name and address. If you have no public location, do not publish a false address just to fill the field.",
      },
      {
        q: "Does Renov Reach work in my state?",
        a: "Yes. Renov Reach works remotely with contractors across the United States. We do not claim a local office in your market.",
      },
      {
        q: "How long does a contractor service page SEO checklist take to work?",
        a: "Google needs days to weeks to crawl a changed page and test it again. Results move, and no one can promise a position. Watch the page in Search Console for impressions, and watch the call log for jobs from that service.",
      },
    ],
    sources: [
      {
        label: "Google Search Essentials: the technical requirements, spam policies and key best practices, including using the words people search with in titles and headings",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Spam policies: keyword stuffing, doorway abuse and scaled content abuse, with examples",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
      {
        label: "LocalBusiness structured data: required name and address properties, and the recommended fields",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
      },
    ],
    relatedPages: [
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "contractor-service-area-pages-without-doorway-pages",
      "google-business-profile-for-contractors",
      "contractor-website-speed-core-web-vitals",
      "contractor-website-design-checklist",
      "contractor-website-not-getting-leads",
    ],
  },
  {
    slug: "google-business-profile-for-contractors",
    published: true,
    market: "All markets",
    marketHref: "/local-seo-services",
    trade: "Local SEO",
    tradeHref: "/local-seo-services",
    title: "Google Business Profile for Contractors",
    description:
      "Verify the profile, complete the hours and services, answer reviews and expect edits to take up to 30 days. A plain guide for contractors and their teams.",
    h1: "Google Business Profile for contractors: the parts that move the needle",
    dek: "The profile is often the fastest thing a contractor can fix, and it is also the thing most often left half finished.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "Google states that businesses with complete and accurate information are more likely to show up in local results.",
      "Verification tells Google that you are authorised to represent the business, and it is needed before you can reply to reviews.",
      "Edits are usually reviewed in about 10 minutes, but Google says it can take up to 30 days.",
      "Reply to reviews from the profile. Replying needs a verified business.",
    ],
    sections: [
      {
        id: "verify",
        h2: "Start with verification and a complete profile",
        paras: [
          "Google's [tips to improve local ranking](https://support.google.com/business/answer/7091) put verification first: it tells Google that you are authorised to represent the business, so it is more likely to appear in search results. The same page says that businesses with complete and accurate information are more likely to show up in local search results, and that a profile with inaccurate info might not show up for relevant searches.",
          "That is the whole argument for spending an hour on the profile. It is not a trick and it does not need a tool. It needs the address or service area, the hours, the categories and the services to be right.",
          "If a manager handles the profile, write down who owns it. A profile tied to a former employee's email is a common and painful problem for a contractor.",
          "Add the owner or manager as a second user on the profile, and keep the recovery phone number current. When a phone is lost or a manager leaves, recovery is the difference between an afternoon and a month without a profile.",
        ],
      },
      {
        id: "details",
        h2: "Hours, services and the phone number",
        paras: [
          "The [edit guide](https://support.google.com/business/answer/3039617) covers the fields you can change: address, hours, contact info and photos. For a contractor the two that matter most are the hours, including holiday hours, and the phone number.",
          "Put the number that a human answers, not the number of a call centre. Then keep it the same on the website, the truck and the invoice. When those disagree, a caller hesitates.",
          "List the services in plain words, using the same terms as your site. If you install water heaters, say so. The categories and the service list are how the profile knows what to show for a query.",
        ],
      },
      {
        id: "edits",
        h2: "Expect a wait on edits",
        paras: [
          "Google's [page on profile edits](https://support.google.com/business/answer/3038311) states that edits are reviewed and usually take up to 10 minutes, but can sometimes take up to 30 days. It also explains that Google may update your info if it receives reports that it is not accurate, and that you get a notification when that happens.",
          "Plan around that. Do not change the hours the day before a holiday and assume they are live. Check the profile yourself, signed out, the way a customer sees it.",
          "If an edit is rejected, the same page links to the appeal process. Fix the cause: use the exact business name that is on the licence and the sign, and do not add a keyword to the name.",
        ],
      },
      {
        id: "reviews",
        h2: "Read the reviews and reply",
        paras: [
          "The [review guide](https://support.google.com/business/answer/3474050) explains how to read and reply to reviews, and states that your business must be verified before you can reply. It also points to the content policies and the way to flag a review that breaks them.",
          "Reply to every review, good or bad, in two or three sentences. Thank the customer, name the job, and say what you did or will do. Do not argue, and do not offer money in public to change a rating.",
          "Then ask for reviews the honest way: a text after the job, with a direct link, and nothing offered in exchange. A steady trickle of real reviews beats a burst that looks bought.",
        ],
      },
      {
        id: "photos",
        h2: "Photos that show the work",
        paras: [
          "Upload photos of finished jobs, the crew, the van and the yard if you have one. Take them in daylight, keep them sharp, and add a short caption with the town and the job.",
          "Do not use stock photos of a model in a hard hat. Customers in a small market recognise the houses, and a real photo of a real roof is the strongest local signal you can put on the profile.",
          "Replace the set a few times a year so the profile does not look abandoned, and add photos of seasonal work when the season turns.",
        ],
      },
      {
        id: "measure",
        h2: "Measure the profile like a channel",
        paras: [
          "Track three things each month: the calls from the profile, the direction requests, and the searches that showed the profile. Then compare them with the calls your team logs.",
          "A missed call is a lost job. Missed-call text-back covers the gap and puts the lead in the same inbox as the form, so you can see which channel paid.",
          "The [local SEO services](/local-seo-services) page covers the profile work in the plan. To go through your own profile and site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a Google Business Profile edit take?",
        a: "Google states that edits are usually reviewed in about 10 minutes, but can sometimes take up to 30 days. Check the profile signed out before you rely on a change.",
      },
      {
        q: "Do I need to verify the profile to reply to reviews?",
        a: "Yes. Google's review guide states that your business must be verified before you can reply to reviews on your profile.",
      },
      {
        q: "Can Renov Reach manage my Google Business Profile?",
        a: "Yes. The monthly plan includes profile work: categories, services, hours, photos and review requests. You keep ownership of the profile and the account.",
      },
      {
        q: "Do you guarantee a place in the map pack?",
        a: "No. Google controls its results and does not sell placement. We improve the profile and the pages, and we report what changed.",
      },
    ],
    sources: [
      {
        label: "Tips to improve local ranking: verification, complete and accurate business information, and why inaccurate info can keep a profile out of results",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
      },
      {
        label: "Edit your Business Profile: the fields you can change, including address, hours, contact info and photos",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3039617",
      },
      {
        label: "What happens to profile edits: review time of about 10 minutes and up to 30 days, plus Google-initiated updates",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038311",
      },
      {
        label: "Manage customer reviews: verification before replying, how to reply, and how to flag a review that breaks the content policies",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3474050",
      },
    ],
    relatedPages: [
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "Review request automation", href: "/services#google-review-automation" },
    ],
    related: ["contractor-review-requests-without-fake-reviews", "contractor-service-page-seo-checklist"],
  },
  {
    slug: "contractor-review-requests-without-fake-reviews",
    published: true,
    market: "All markets",
    marketHref: "/local-seo-services",
    trade: "Reviews",
    tradeHref: "/services#google-review-automation",
    title: "Google Review Requests for Contractors",
    description:
      "How contractors ask for Google reviews by text, reply to them and show proof without breaking the FTC rule on fake reviews.",
    h1: "Review requests for contractors: ask honestly, show the proof",
    dek: "Reviews are the cheapest trust signal a contractor has, and the easiest way to get into trouble with a regulator.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "The FTC's Consumer Reviews and Testimonials Rule took effect on October 21, 2024, and it bans selling or buying fake reviews and buying positive or negative reviews.",
      "Ask after the job, by text, with a direct link to your profile, and offer nothing in exchange.",
      "Reply to every review. Google requires a verified business before you can reply.",
      "Do not mark up your own reviews with rating data. Google recommends review and rating markup for sites that publish reviews about other businesses.",
    ],
    sections: [
      {
        id: "rule",
        h2: "Know the rule before you ask",
        paras: [
          "The Federal Trade Commission's [Consumer Reviews and Testimonials Rule](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) took effect on October 21, 2024. The [Federal Register notice](https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials) states that it prohibits selling or purchasing fake consumer reviews or testimonials, buying positive or negative reviews, certain insider reviews without disclosure, company-controlled review sites that pretend to be independent, certain review suppression practices, and selling fake social media influence.",
          "Translated for a contractor: do not buy reviews, do not write them for a customer, do not have your cousin post five of them, and do not bury the bad ones by swapping the product or the page.",
          "The rule does not stop you from asking. Asking a real customer for an honest review is normal, expected work. The line is payment, pressure and invention.",
        ],
      },
      {
        id: "ask",
        h2: "Ask at the right moment",
        paras: [
          "The right moment is while the job is still fresh and the customer is pleased: the same day for a repair, the day after for an install. A text with one link is the least intrusive way to ask.",
          "Write two lines. Say thank you, and ask for a short review about the work. If the customer is standing in front of you, say the same thing out loud and let them decide. Never take a phone and type the review yourself.",
          "Do not screen customers for their mood and only ask the happy ones. If you ask, ask everyone, and answer what comes back.",
          "Say what the review is for, and keep the ask short: \"If you have a minute, a short review about the repair helps other people in town find us.\" That is the whole message. A long message with three links gets ignored, and a message that promises a gift gets a review that is not worth having.",
        ],
      },
      {
        id: "reply",
        h2: "Reply to everything",
        paras: [
          "Google's [review guide](https://support.google.com/business/answer/3474050) explains how to read and reply to reviews and states that your business must be verified before you can reply. A reply is a public answer to the next customer, not just to the reviewer.",
          "For a five-star review, name the job and thank them. For a one-star review, say what you understand happened, what you will do, and how to reach you. Keep it short and keep it civil.",
          "If a review clearly breaks Google's content policies, use the flag process the same page links to. Do not report a review only because it is negative.",
        ],
      },
      {
        id: "show",
        h2: "Show reviews on the site, the simple way",
        paras: [
          "On your own pages, quote the review text, the first name and the job, and link to the profile so a reader can check it. That is honest and it needs no plugin.",
          "Be careful with rating markup. Google's [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) describes the review and aggregate rating properties as recommended for sites that capture reviews about other local businesses. Marking up your own reviews to win a star rating in search is not the use Google describes.",
          "A simple rule: quote and link. Do not decorate.",
        ],
      },
      {
        id: "bad",
        h2: "Handle a bad review without drama",
        paras: [
          "Answer once, in public, in plain words. Say what you did, what you will do, and how to reach you. Then take the conversation to the phone.",
          "Do not offer a refund in exchange for deleting a review. That is the kind of suppression practice the rule addresses, and it reads badly to every future customer who sees it.",
          "Then fix the cause. If two reviews mention the same late arrival, the schedule is the problem, not the reviews. A contractor who says so in the reply earns more trust than one who argues.",
        ],
      },
      {
        id: "system",
        h2: "Put the ask in the workflow",
        paras: [
          "A review request that depends on memory does not happen. Put it where the job closes: the invoice, the payment link or the job sheet. One text, one link, one reminder after three days, then stop.",
          "Track how many requests go out and how many reviews arrive, and read them each week. The words customers use in reviews are also good page copy for the next service page.",
          "The [local SEO services](/local-seo-services) page covers review requests in the plan. To set this up on your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I offer a discount for a review?",
        a: "Do not. The FTC rule bans buying reviews, and an offer in exchange for a review is exactly the practice it targets. Ask for an honest review and offer nothing.",
      },
      {
        q: "Can I write a review for a customer who is not online?",
        a: "No. A review must come from the customer. Writing one yourself, or having an employee or relative write it, is the kind of fake review the FTC rule prohibits.",
      },
      {
        q: "How many reviews should a contractor have?",
        a: "There is no target number. A steady flow of recent, real reviews from the work you actually did is worth more than a large number that arrived in one week.",
      },
      {
        q: "Does Renov Reach write reviews for clients?",
        a: "No. We set up the request by text and the link, and we never write, buy or trade a review. The customer writes what they think.",
      },
    ],
    sources: [
      {
        label: "The Consumer Reviews and Testimonials Rule: questions and answers on fake reviews, insider reviews and review suppression",
        publisher: "Federal Trade Commission",
        url: "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers",
      },
      {
        label: "Trade Regulation Rule on the Use of Consumer Reviews and Testimonials: what the rule prohibits, effective October 21, 2024",
        publisher: "Federal Register",
        url: "https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials",
      },
      {
        label: "Manage customer reviews: verification before replying, how to reply, and the process to flag a review",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3474050",
      },
      {
        label: "LocalBusiness structured data: review and aggregate rating properties, recommended for sites that publish reviews about other businesses",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
      },
    ],
    relatedPages: [
      { label: "Review request automation", href: "/services#google-review-automation" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "Google Business Profile guide", href: "/blog/google-business-profile-for-contractors" },
    ],
    related: ["google-business-profile-for-contractors", "contractor-service-page-seo-checklist"],
  },
  {
    slug: "contractor-website-speed-core-web-vitals",
    published: true,
    market: "All markets",
    marketHref: "/website-design-for-contractors",
    trade: "Website",
    tradeHref: "/website-design-for-contractors",
    title: "Contractor Website Speed: What to Fix",
    description:
      "LCP under 2.5 seconds, INP under 200 milliseconds, CLS under 0.1. What the speed numbers mean for a contractor website and what makes it slow.",
    h1: "Website speed for contractors: the three numbers that matter",
    dek: "A booking widget, a map, three fonts and a chat bubble can turn a fast page into a slow one. Fix the order, not the budget.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "Google's guidance is a largest contentful paint of 2.5 seconds or less, an interaction to next paint of 200 milliseconds or less, and a layout shift of 0.1 or less.",
      "The targets apply at the 75th percentile of page loads, split between mobile and desktop.",
      "Third-party embeds are the usual cause of slow contractor pages, not the text or the photos.",
      "Measure in the field with PageSpeed Insights and Search Console before you rebuild anything.",
    ],
    sections: [
      {
        id: "numbers",
        h2: "Three numbers, in plain words",
        paras: [
          "Google's [Core Web Vitals guide](https://web.dev/articles/vitals) sets three thresholds. Largest contentful paint, which is when the main part of the page appears, should happen within 2.5 seconds of the page starting to load. Interaction to next paint, which is how fast the page responds to a tap, should be 200 milliseconds or less. Cumulative layout shift, which is how much the page jumps while it loads, should be 0.1 or less.",
          "The same guide says to judge at the 75th percentile of page loads, split between mobile and desktop. That means the slowest quarter of your visitors matter. A page that loads in a second on a laptop in an office can still fail for a customer on a phone in a basement.",
          "You do not need to explain this to a customer. You need it to be true, because a slow page loses the tap before the visitor sees the phone number.",
        ],
      },
      {
        id: "embeds",
        h2: "The usual cause is an embed",
        paras: [
          "A contractor site usually loads a booking calendar, a map, a chat widget, a review widget and two web fonts before the main heading appears. Each one is a separate request, and some of them load a whole application.",
          "The fix is order, not deletion. Show the headline, the phone number and the form first, then load the calendar when the visitor reaches it or taps the booking button. That is exactly the change we made on this site for the booking calendar, and it keeps the feature without paying for it on the first screen.",
          "Check what each script does before you remove it. A chat widget that nobody answers is worth deleting. A calendar that closes jobs is worth keeping, loaded later.",
        ],
      },
      {
        id: "images",
        h2: "Photos are proof, so make them small",
        paras: [
          "Job photos are the best content on a contractor site and the easiest way to slow it down. A phone photo is often four to eight megabytes. Twenty of them on one page is a slow page on any connection.",
          "Resize the image to the size it is shown at, save it as WebP or JPEG, and set the width and height in the markup so the page does not jump while it loads. Name the file for the job and the town, and write real alt text, because Google's guidance names alt text as a place to use the words people search with.",
          "Then keep the file. The original is your record for the next estimate, and it does not belong on the page.",
        ],
      },
      {
        id: "fonts",
        h2: "Fonts, scripts and the rest",
        paras: [
          "Each font file is a download before text can paint. Two families with a few weights are enough for a contractor site. Load them from your own domain rather than a third party, and let the system font show first.",
          "Audit the scripts once a year. Tracking tags pile up as agencies change, and each one costs time. Keep the two you actually read and remove the rest.",
          "If your site runs on a page builder with forty plugins, the speed problem is structural. A static build with a fast host is usually cheaper to run over three years than a slow site that loses calls.",
        ],
      },
      {
        id: "measure",
        h2: "Measure in the field, not in the office",
        paras: [
          "Start with [PageSpeed Insights](https://pagespeed.web.dev/), which reports both lab and field data for a URL. Then open the Core Web Vitals report in Search Console, which groups your real URLs by status. Google documents that report, and it is the one that reflects your visitors.",
          "Fix the pages that get traffic first. A slow contact page on the path to every lead is worth more than a slow blog archive. Recheck after each change, and write down the before and after numbers.",
          "Do not chase a perfect score. A 100 in a lab tool on a developer machine says little about a customer on a phone. The field data and the call log are the truth.",
        ],
      },
      {
        id: "tradeoff",
        h2: "Never trade the phone for a score",
        paras: [
          "Speed is a means, not the goal. A page that loads in one second but hides the phone number has failed. A page that loads in three seconds with a tap-to-call button above it still gets the job.",
          "Keep the phone number visible, keep the form short, and keep the booking tool. Then make it fast. In that order. A fast page still needs the right words and real proof, and the [contractor service page SEO checklist](/blog/contractor-service-page-seo-checklist) shows what one service page needs.",
          "The [website design](/website-design-for-contractors) page covers the build and hosting that come with the plan. To look at your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are good Core Web Vitals scores?",
        a: "Google's guidance is a largest contentful paint of 2.5 seconds or less, an interaction to next paint of 200 milliseconds or less, and a cumulative layout shift of 0.1 or less, measured at the 75th percentile of page loads.",
      },
      {
        q: "Will a faster site rank higher?",
        a: "Nobody can promise a position, and speed is one signal among many. A faster site does keep more of the visitors you already get, which is a result you can see in the call log.",
      },
      {
        q: "How do I check my own site?",
        a: "Run the URL through PageSpeed Insights, then open the Core Web Vitals report in Search Console. The second one uses your real visitors' data, so it is the one to track.",
      },
      {
        q: "Do you rebuild the site or fix the current one?",
        a: "We look first. If the current site is fast and has clear service pages, we keep it and fix the pages. If it is slow at the foundation, we rebuild it inside the same monthly price.",
      },
    ],
    sources: [
      {
        label: "Core Web Vitals: the LCP 2.5 second, INP 200 millisecond and CLS 0.1 thresholds, and the 75th percentile rule",
        publisher: "web.dev, Chrome team",
        url: "https://web.dev/articles/vitals",
      },
      {
        label: "PageSpeed Insights: lab and field performance data for a single URL",
        publisher: "Google",
        url: "https://pagespeed.web.dev/",
      },
      {
        label: "Google Search Essentials: using the words people search with in alt text and link text",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: ["contractor-service-page-seo-checklist", "contractor-service-area-pages-without-doorway-pages"],
  },
  {
    slug: "contractor-service-area-pages-without-doorway-pages",
    published: true,
    market: "All markets",
    marketHref: "/local-seo-services",
    trade: "Local SEO",
    tradeHref: "/local-seo-services",
    title: "Service Area Pages for Contractors",
    description:
      "How to write service area pages for contractors that help the reader and avoid Google's doorway page rules. A plain guide with a page template.",
    h1: "Service area pages: how to cover towns without doorway pages",
    dek: "A page for every town you drive to can bring calls or can be the exact thing Google calls doorway abuse. The difference is what is on the page.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readMinutes: 7,
    takeaways: [
      "Google's spam policies define doorway abuse to include pages targeted at specific regions or cities that funnel users to one page.",
      "Substantially similar pages that are closer to search results than a clear hierarchy are also listed as doorway abuse.",
      "Keyword stuffing includes blocks of text that list cities and regions a page is trying to rank for.",
      "Write a page only for a town you really serve, and put the work, the travel, the permits and the local conditions on it.",
    ],
    sections: [
      {
        id: "line",
        h2: "Where the line is",
        paras: [
          "Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) define doorway abuse as pages created to rank for specific, similar search queries that lead users to intermediate pages that are not as useful as the final destination. The examples include multiple domain names or pages targeted at specific regions or cities that funnel users to one page, and substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy.",
          "Read that twice. The problem is not that a plumber has a page for a town. The problem is a page that exists only to catch a query and then pushes the reader to the real page, with nothing of its own to offer.",
          "The same policy lists keyword stuffing, with the example of blocks of text that list cities and regions a page is trying to rank for. A footer with forty town names is that block. It does not help the reader and it is named in the policy.",
        ],
      },
      {
        id: "work",
        h2: "Put the actual work on the page",
        paras: [
          "A good service area page answers four questions: what you do there, how far you drive and how fast you can arrive, what is different about the work in that place, and what proof you have.",
          "The third question is the one that makes the page useful. In a coastal town the answer is salt air and wind ratings. In a farm county it is rural water lines, well systems and long driveways. In an old river town it is clay soil, mature trees and sewer lines from another era.",
          "Use real facts with a source, the way we do on our city pages. A number from a city water report or a county climate summary is local knowledge. A sentence that swaps the town name into the same paragraph as the last town is not.",
        ],
      },
      {
        id: "offices",
        h2: "Do not invent an office",
        paras: [
          "The fastest way to look local is to claim a local address. Do not do it. A virtual office, a mailbox or a friend's shop is a false claim if a customer would read the page and expect a yard full of vans.",
          "The same rule applies to markup. Google's [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) asks for the business name and address. If you do not have a public location, leave the address out rather than fill it with a false one.",
          "Say what is true: we serve these towns from this base, and here is how far we drive. Customers respect a clear service area. They do not forgive a fake storefront.",
        ],
      },
      {
        id: "how-many",
        h2: "How many pages",
        paras: [
          "Count the towns you have actually worked in during the last year. Those get a page. The next ring of towns gets a mention on the service area page and nothing more, until you have a job, a photo and a story to tell.",
          "Ten good pages beat sixty copies. If a page cannot name a job, a street, a permit office or a local condition, it is not ready, and publishing it adds risk rather than reach.",
          "Write each page yourself or with someone who has been on the jobs. The details are the whole value, and they do not come from a template.",
        ],
      },
      {
        id: "links",
        h2: "Link them so a reader can find them",
        paras: [
          "Link each service area page from the main service area page, from the footer, and from the matching service page. Google's guidance is to make links crawlable so Search can find the pages through the links on your site.",
          "Use the town name as the link text. \"Plumbing in Perry\" tells the reader and the crawler what is on the other side. \"Learn more\" tells nobody anything.",
          "Then check the chain from the home page to each town page in two clicks. If it takes four, the page is buried and the reader will not find it either.",
        ],
      },
      {
        id: "measure",
        h2: "Measure and prune",
        paras: [
          "Watch each page in Search Console for three months. If a page gets no impressions for the service plus the town, it is either the wrong town or the wrong page. Fix it or merge it.",
          "Pruning is normal. A site with twenty strong pages and a clear structure is easier to maintain than one with eighty thin pages, and the reader gets a better answer.",
          "The [local SEO services](/local-seo-services) page covers the page structure in the plan, and the [contractor SEO](/contractor-seo) page covers the wider work. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a page for each city bad for SEO?",
        a: "Not by itself. Google's spam policies target pages made only to catch a query and funnel readers to another page, and near-identical pages. A page with real local work and detail is a normal, useful page.",
      },
      {
        q: "How many town names should go in the footer?",
        a: "Only the towns with a real page, or none at all. Google's keyword stuffing example names blocks of text that list cities and regions a page is trying to rank for.",
      },
      {
        q: "Can I use the same text and change the town name?",
        a: "No. That is the pattern the policy describes as substantially similar pages. Write each page from the work you have done there.",
      },
      {
        q: "Do you claim an office in each city?",
        a: "No. Renov Reach works remotely and does not claim a local address, a local crew or local clients in any market.",
      },
    ],
    sources: [
      {
        label: "Spam policies: doorway abuse examples, including pages targeted at regions or cities that funnel users to one page, and keyword stuffing with city lists",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
      {
        label: "Google Search Essentials: crawlable links, useful content and the key best practices",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "LocalBusiness structured data: required name and address properties",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
      },
    ],
    relatedPages: [
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: ["contractor-service-page-seo-checklist", "google-business-profile-for-contractors"],
  },
  {
    slug: "indianapolis-electrician-panel-upgrades",
    published: true,
    ...indianapolis,
    trade: "Electrical",
    tradeHref: "/electrician-marketing",
    title: "Panel Upgrade SEO in Indianapolis",
    description:
      "Indianapolis requires an electrical permit for work on a power distribution system. Here are the panel upgrade pages and answers that win those searches.",
    h1: "Electrical panel upgrades in Indianapolis: how electricians rank for the search",
    dek: "A home inspector flags an old panel, or a homeowner adds a heat pump or an EV charger. The next search is for a 200-amp upgrade.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "Indianapolis requires an electrical permit for construction activity related to an electrical power distribution system, with four narrow exceptions.",
      "The city states that all contractors must be licensed and secure the required permits, and it posts a list of licensed electrical contractors.",
      "Lawrence, Speedway, Beech Grove and Southport are excluded from the consolidated city and license their own contractors.",
      "A panel upgrade page should answer the permit question, name the inspection steps and show your licence number.",
    ],
    sections: [
      {
        id: "why-indianapolis",
        h2: "Why panel upgrades keep searching in Indianapolis",
        paras: [
          "The National Weather Service keeps the records for Central Indiana. At Indianapolis Airport the normal date of the first 32°F freeze is October 26, the normal first hard freeze at 28°F is November 5, and the normal January low is 20.9°F. These are averages, not a forecast, but they describe a winter where heating equipment runs hard for months.",
          "Add a heat pump, an EV charger, a hot tub or a workshop and an older panel runs out of space. A home inspector often flags the panel first. The homeowner then searches for a panel upgrade, a 200-amp service, a fuse box replacement or an electrician who can add a circuit. Those searches carry a real quote behind them.",
          "Most electrical companies write one page called Services and stop there. The company that owns the panel search puts a specific page in front of the homeowner at the moment the question is asked.",
        ],
      },
      {
        id: "permit",
        h2: "What Indianapolis requires before the work starts",
        paras: [
          "The city's [residential development permits page](https://www.indy.gov/activity/residential-development-permits) states that any construction activity related to an electrical power distribution system requires a permit, with four exceptions: replacing an attic fan, bathroom exhaust fan, range hood exhaust fan or whole house fan; adding a single-phase circuit of no more than 60 amperes at 120/240 volts for a heating system, cooling system, water heater or food waste disposer when a building permit has been issued; installing household appliances where no new electrical circuit is installed; and temporary electrical power for construction.",
          "Read that list as a sales fact. A panel upgrade, a service change, a new 240-volt circuit for a heat pump or a charger, and a subpanel for a shop all fall outside the exceptions. They go through the Department of Business and Neighborhood Services, and the work is inspected.",
          "Put the department's name on the page, along with its phone number, 317-327-8700, and the email address the city lists for permit questions, PermitQuestions@indy.gov. A homeowner who can see the process stops wondering whether you know it.",
        ],
      },
      {
        id: "licence",
        h2: "The licence the city checks, and where it stops",
        paras: [
          "The city's [licensed contractors page](https://www.indy.gov/activity/licensed-contractors) states that all contractors must be licensed and secure the required permits to perform any work. It links a list of currently licensed electrical contractors that is typically updated the first Monday of each month, and it points to the Citizen Access Portal for a contractor's permit and licence history.",
          "The same page names four excluded cities: Lawrence, Speedway, Beech Grove and Southport. If the job is in one of those, the licence comes from that municipality, not from the consolidated city. Say this plainly on your service area page, because a homeowner in Beech Grove will check.",
          "Add your licence number to the page and to your Google Business Profile. A homeowner can then compare your number with the city list in a minute. That small step separates you from the unlicensed quote down the street.",
        ],
      },
      {
        id: "pages",
        h2: "What the panel upgrade page must answer",
        paras: [
          "A homeowner searching for a panel upgrade has one worry: is this needed, and what does it involve? Answer both before you ask for a call.",
        ],
        bullets: [
          "The signs that point to an upgrade: breakers that trip, a fuse box, flickering lights, a panel with no spare spaces, or a report from a home inspector.",
          "What a 100-amp to 200-amp upgrade includes: the new panel, the service entrance, grounding and bonding, the permit and the inspection.",
          "How long the power is off on the day of the change, and what the homeowner should do first.",
          "How you size the service for a heat pump, an EV charger, a hot tub or shop equipment, using a load calculation rather than a guess.",
          "The panel brands you install and the warranty that comes with them.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer first, then ask",
        paras: [
          "A flagged panel usually has a deadline: a sale, an insurance request or an inspection date, so speed matters. Keep a tap-to-call button on screen, answer the phone, and let missed-call text-back reply within seconds when your hands are inside a breaker box.",
          "After the job, ask for a review by text with a direct link, and never offer anything in exchange. A review that names the work, such as a 200-amp upgrade or a new circuit for a heat pump, helps the next homeowner far more than a star count.",
          "The [electrician marketing](/electrician-marketing) page covers the full page set, and the [Indianapolis city page](/seo-for-contractors-indianapolis) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a panel upgrade need a permit in Indianapolis?",
        a: "Yes. The city requires an electrical permit for any construction activity related to an electrical power distribution system, with four narrow exceptions: fan replacement, a single-phase circuit of 60 amperes or less tied to a permitted heating, cooling, water heater or disposer job, household appliances installed without a new circuit, and temporary construction power. A panel upgrade is not on that list.",
      },
      {
        q: "How do I check that an electrician is licensed in Indianapolis?",
        a: "The city's Department of Business and Neighborhood Services posts a list of licensed electrical contractors that is typically updated the first Monday of each month, and its Citizen Access Portal shows permit and licence history. The city states that all contractors must be licensed and secure the required permits.",
      },
      {
        q: "Does the same licence apply in every part of Indianapolis?",
        a: "No. The consolidated city does not include Lawrence, Speedway, Beech Grove or Southport. Those cities license their own contractors, and the city's page lists a phone number for each.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim an Indianapolis address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Residential development permits: electrical permit requirement and its four exceptions, heating and cooling and plumbing permit rules, remodel example packet, DBNS contact details",
        publisher: "City of Indianapolis, Department of Business and Neighborhood Services",
        url: "https://www.indy.gov/activity/residential-development-permits",
      },
      {
        label: "Licensed contractors: licensing requirement, monthly list of licensed electrical contractors, licence and permit history, excluded cities",
        publisher: "City of Indianapolis, Department of Business and Neighborhood Services",
        url: "https://www.indy.gov/activity/licensed-contractors",
      },
      {
        label: "Frost and freeze dates for Indianapolis: normal first 32°F freeze on October 26 and normal first hard freeze at 28°F on November 5",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/frostfreezedate",
      },
      {
        label: "Indianapolis climate: normal January low of 20.9°F",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/localcli",
      },
    ],
    relatedPages: [
      { label: "Electrician marketing", href: "/electrician-marketing" },
      { label: "Indianapolis contractor SEO", href: "/seo-for-contractors-indianapolis" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: ["indianapolis-hvac-seo-before-furnace-season", "indianapolis-remodeler-basement-projects"],
  },
  {
    slug: "indianapolis-remodeler-basement-projects",
    published: true,
    ...indianapolis,
    trade: "Remodeling",
    tradeHref: "/home-service-business-marketing",
    title: "Basement Remodel SEO in Indianapolis",
    description:
      "Indianapolis basements sit below grade beside unheated space. Here are the pages, permit steps and photos that turn basement searches into signed quotes.",
    h1: "Basement projects in Indianapolis: turning searches into quotes",
    dek: "A homeowner comparing remodelers reads for weeks before calling. Your pages, the permit steps and real photos decide whether you make the short list.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "Indianapolis requires a structural permit for remodels, and the city publishes an example packet for them.",
      "An addition over 400 square feet needs a drainage inspection before the improvement location permit.",
      "Electrical, heating and cooling and plumbing work in a finished basement needs its own permit, with narrow exceptions.",
      "Show the permit steps and real photos on your pages so a homeowner can compare you with confidence.",
    ],
    sections: [
      {
        id: "why-indianapolis",
        h2: "Why a basement search is a careful buyer",
        paras: [
          "The American Red Cross names unheated basements and crawl spaces as places where water pipes freeze. In Indianapolis the normal first freeze is October 26 and the normal January low is 20.9°F, so a basement is the space homeowners worry about in January and want to use the rest of the year.",
          "Someone searching for basement finishing, a basement bathroom, an egress window or waterproofing is planning a project that costs real money. They will read three or four companies before they call one. That gives you room to win the job on the page, before the phone rings.",
        ],
      },
      {
        id: "permits",
        h2: "What the city asks for",
        paras: [
          "The city's [residential development permits page](https://www.indy.gov/activity/residential-development-permits) lists what a Class 2 structural permit application typically needs: a legal description of the property, a site plan drawn to scale, a foundation plan, a floor plan, a wall section, and drawings of all sides showing the existing and proposed work. It also links example packets for accessory structures, additions, remodels and site plans.",
          "Two details on that page belong on a basement page. An addition or a project with new structure over 400 square feet needs a drainage inspection before the improvement location permit is issued. And a separate drainage permit can be required before the structural permit is released.",
          "The trades have their own permits. Any electrical work on a power distribution system needs a permit, with narrow exceptions. Heating and cooling work needs a permit, except an identical water heater replacement and a duct extension. Plumbing work needs a permit, except replacement in kind of some piping and replacement of fixtures, valves and traps. Explain this on the page so a homeowner understands why the quote includes the permit step.",
          "The department is the Department of Business and Neighborhood Services, and its permit line is 317-327-8700. Put that on your page, because the first thing a careful buyer does is check that you know the office.",
        ],
      },
      {
        id: "pages",
        h2: "Pages for each basement job",
        paras: [
          "One basement page cannot answer four different searches. Split them by the job the homeowner is planning.",
        ],
        bullets: [
          "Basement finishing: layout, egress, ceiling height, moisture and the permit path.",
          "Basement bathroom: the drain and vent work, ventilation and the plumbing permit.",
          "Egress window: why it is needed for a bedroom and how the excavation and inspection work.",
          "Waterproofing and sump pumps: what the inspection finds and what the repair involves.",
          "Guest suite or home office: insulation, heating and cooling, and electrical.",
        ],
      },
      {
        id: "photos",
        h2: "Photos that turn a browser into a quote",
        paras: [
          "Use photos from your own jobs, with the client's permission. Shoot before and after from the same angle. Show the work that is normally hidden, such as the new drain, the egress window well or the panel that was replaced.",
          "Write a caption that names the job: a finished basement with a new bathroom in a 1950s home, or an egress window cut into a block foundation. Do not use stock photos of other people's houses, and do not post a client's address or family photos.",
          "Link the photos to the matching service pages. The [website design page](/website-design-for-contractors) covers fast, photo-heavy pages, and it explains why large raw images slow a site down.",
        ],
      },
      {
        id: "follow-up",
        h2: "Make the next step easy",
        paras: [
          "Give the homeowner a quote form that accepts photos and a plan, and keep a tap-to-call button on screen. Answer the phone, and let missed-call text-back reply within seconds when you are in a crawl space.",
          "After the job, ask for a review by text with a direct link, and never offer anything in exchange. A review that names the project, such as a basement finish with a new bathroom, helps the next careful buyer decide.",
          "The [home service marketing](/home-service-business-marketing) page covers the plan for remodelers, and the [Indianapolis city page](/seo-for-contractors-indianapolis) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a permit to finish a basement in Indianapolis?",
        a: "Yes for the building work and for most of the trades. The city lists a structural permit application with plans, and an example packet for remodels. Electrical, heating and cooling and plumbing work each need their own permit, with narrow exceptions such as replacing a water heater with an identical unit or extending ducts.",
      },
      {
        q: "When is a drainage inspection required?",
        a: "The city states that a drainage inspection is required before the improvement location permit if the subdivision has not been pre-approved for drainage, or if the addition is over 400 square feet. A drainage permit can also be required before the structural permit is released.",
      },
      {
        q: "Which permits does the city say a remodel needs?",
        a: "The city lists structural, electrical, heating and cooling and plumbing permits, plus separate drainage, sewer and flood permits where they apply. The Department of Business and Neighborhood Services answers permit questions at 317-327-8700 and PermitQuestions@indy.gov.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim an Indianapolis address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Residential development permits: structural permit requirements, example packet for remodels, drainage inspection over 400 square feet, trade permit rules, DBNS contact details",
        publisher: "City of Indianapolis, Department of Business and Neighborhood Services",
        url: "https://www.indy.gov/activity/residential-development-permits",
      },
      {
        label: "Frozen pipes: unheated basements and crawl spaces named among the places pipes freeze",
        publisher: "American Red Cross",
        url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm/frozen-pipes.html",
      },
      {
        label: "Frost and freeze dates for Indianapolis: normal first 32°F freeze on October 26",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/frostfreezedate",
      },
      {
        label: "Indianapolis climate: normal January low of 20.9°F",
        publisher: "National Weather Service, Indianapolis",
        url: "https://www.weather.gov/ind/localcli",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Indianapolis contractor SEO", href: "/seo-for-contractors-indianapolis" },
      { label: "Home service marketing", href: "/home-service-business-marketing" },
    ],
    related: ["indianapolis-plumber-frozen-burst-pipes", "indianapolis-electrician-panel-upgrades"],
  },
  {
    slug: "laredo-electrician-bilingual-service-pages",
    published: true,
    ...laredo,
    trade: "Electrical",
    tradeHref: "/electrician-marketing",
    title: "Bilingual Electrician Pages in Laredo, TX",
    description:
      "Laredo prints its electrical permit application in English and Spanish. Here is how an electrician builds service pages for a bilingual city.",
    h1: "Electrician marketing in Laredo: English and Spanish service pages",
    dek: "Most residents speak Spanish at home, and the city prints its electrical permit form in both languages. Your pages should match the customer in front of you.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "Census QuickFacts counts 86.8% of Laredo residents age 5 and over as speaking a language other than English at home.",
      "The City of Laredo publishes its electrical permit application with a Spanish version, and states that permits must be obtained by a licensed professional.",
      "Texas requires non-exempt electrical work to be performed through a licensed electrical contractor, and TDLR lets a homeowner check a licence.",
      "Build one service page per job in each language, written by a person, not a raw translation.",
    ],
    sections: [
      {
        id: "the-number",
        h2: "Start with the number, not with a hunch",
        paras: [
          "The Census Bureau's QuickFacts page for Laredo, using 2020-2024 estimates, reports 86.8% of residents age 5 and over speaking a language other than English at home. It also lists 95.1% of residents as Hispanic or Latino and puts the July 2025 population estimate at 269,515.",
          "Not every homeowner will ask for a Spanish page, of course. But when 86.8% of residents age 5 and over speak a language other than English at home, many of your callers search in Spanish or switch between the two languages in one conversation. An electrical company with an English-only website misses those searches.",
          "The good news is that the work is the same. What changes is the wording, the page structure and the words a customer uses to describe a problem.",
        ],
      },
      {
        id: "the-city",
        h2: "The city already prints the form in both languages",
        paras: [
          "The City of Laredo's [permit applications page](https://www.cityoflaredo.com/departments/building-development-services/permit-applications-requirements) lists the Electrical Permit Application and an Aplicación en español beside it. The same page states that electrical permits must be obtained by a licensed professional, and that on residential work electrical permits are acquired by a licensed contractor for that trade.",
          "The page also lists the registration an electrical contractor needs with the city: a state licence and general liability insurance. And it warns that a solar panel permit is required before the work starts, and that permits expire six months after they are issued.",
          "Put those facts on your page in both languages. A homeowner learns that you know the Laredo office, the Spanish form and the permit step, and that is a strong reason to call you instead of a competitor with a generic page.",
        ],
      },
      {
        id: "the-licence",
        h2: "The state licence belongs on both versions",
        paras: [
          "The Texas Department of Licensing and Regulation's [electricians page](https://www.tdlr.texas.gov/electricians) states that anyone who performs, or offers to perform, non-exempt electrical work in Texas must be licensed and must perform that work through a licensed electrical contractor. The same site lets a customer search a licence before they call.",
          "Show your licence number on the English page and on the Spanish page, in the footer and near the quote form. Texas consumers can verify it in a minute, and the TDLR consumer guide tells them to ask for the licence number on the bid.",
        ],
      },
      {
        id: "pages",
        h2: "One page per job, in both languages",
        paras: [
          "Write the Spanish page first if you have to, then the English one. Do not run the English text through a translation tool and publish it, because a machine translation misses the words a customer actually uses and produces stiff sentences a reader can spot.",
          "Match the pairs to the searches a customer makes. Use the Spanish words for the job in the page title and the headings.",
        ],
        bullets: [
          "Electrical repair and troubleshooting: reparación eléctrica, contactos, interruptores, apagones parciales.",
          "Panel upgrades and service changes: cambio de panel eléctrico, caja de fusibles, servicio de 200 amperios.",
          "Rewiring and new circuits: recableado, circuito nuevo.",
          "Air conditioning circuits and 240-volt outlets: circuito de 240 voltios, conexión para minisplit.",
          "EV chargers and solar preparation: cargador de auto eléctrico, preparación para paneles solares.",
        ],
      },
      {
        id: "profile",
        h2: "The profile and the follow-up in two languages",
        paras: [
          "Keep one Google Business Profile, not two. Then write the service list with the Spanish words customers use, reply to reviews in the language the customer wrote in, and send missed-call text-back messages that a Spanish-speaking caller understands. The [Google Business Profile guide](/blog/google-business-profile-for-contractors) covers the fields and the replies.",
          "After the job, ask for a review by text with a direct link, in the same language the customer speaks. Never offer anything in exchange, and never write a review yourself.",
          "The [electrician marketing](/electrician-marketing) page covers the full page set, and the [Laredo city page](/seo-for-contractors-laredo) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does electrical work in Laredo need a permit?",
        a: "Yes. The city publishes an Electrical Permit Application in English and in Spanish and states that permits must be obtained by a licensed professional. Electrical contractor registration with the city requires a state licence and general liability insurance.",
      },
      {
        q: "How do I check a Texas electrician's licence?",
        a: "The Texas Department of Licensing and Regulation states that non-exempt electrical work must be performed through a licensed electrical contractor. TDLR's website lets a customer search a licence by name or number.",
      },
      {
        q: "Do I need two websites, one in English and one in Spanish?",
        a: "No. One site with a Spanish page for each service is easier to keep current, and it keeps the work in one place. Two separate thin sites split your content and your effort.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim a Laredo address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Census QuickFacts for Laredo: 86.8% speak a language other than English at home, 95.1% Hispanic or Latino, population estimate 269,515",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/fact/table/laredocitytexas/PST045224",
      },
      {
        label: "Permit applications: Electrical Permit Application with a Spanish version, licence requirement, electrical contractor registration, solar panel permits and 6-month permit expiry",
        publisher: "City of Laredo Building Development Services",
        url: "https://www.cityoflaredo.com/departments/building-development-services/permit-applications-requirements",
      },
      {
        label: "Electricians: non-exempt electrical work must be licensed and performed through a licensed electrical contractor, licence search",
        publisher: "Texas Department of Licensing and Regulation",
        url: "https://www.tdlr.texas.gov/electricians",
      },
      {
        label: "How to read and reply to reviews on your Business Profile",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3474050",
      },
    ],
    relatedPages: [
      { label: "Electrician marketing", href: "/electrician-marketing" },
      { label: "Laredo contractor SEO", href: "/seo-for-contractors-laredo" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: ["laredo-bilingual-google-business-profile", "laredo-remodeler-project-photos-trust"],
  },
  {
    slug: "laredo-remodeler-project-photos-trust",
    published: true,
    ...laredo,
    trade: "Remodeling",
    tradeHref: "/home-service-business-marketing",
    title: "Project Photos That Win Trust in Laredo",
    description:
      "Laredo homeowners compare remodelers on proof. Here is how real project photos, bilingual captions and a clear permit story turn browsing into signed quotes.",
    h1: "Remodeling marketing in Laredo: using project photos to win trust",
    dek: "Nobody hires a remodeler from a paragraph. In a city where most households speak Spanish at home, the proof has to be seen and understood at a glance.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "95.1% of Laredo residents are Hispanic or Latino and 86.8% speak a language other than English at home, per Census QuickFacts.",
      "Real photos from your own jobs, taken with permission, beat stock images on a service page.",
      "The city's residential permit page lets a hired contractor or the homeowner pull the building permit, but trade permits such as electrical and plumbing go to licensed contractors.",
      "Captions in both languages help more neighbors understand what you did.",
    ],
    sections: [
      {
        id: "proof",
        h2: "The proof a homeowner looks for",
        paras: [
          "The Census Bureau's QuickFacts page for Laredo lists 95.1% of residents as Hispanic or Latino and 86.8% of residents age 5 and over as speaking a language other than English at home, in the 2020-2024 estimates.",
          "That describes a market where remodeling work is discussed at the kitchen table, often in Spanish, and where a neighbor's opinion carries weight. Your website has to act like that neighbor: show the work, say what changed and make the result easy to see.",
          "A paragraph that says quality workmanship tells a homeowner nothing. A photo of your own finished kitchen, with a caption that names the job, tells them everything they need for the first call.",
        ],
      },
      {
        id: "photos",
        h2: "What a useful project photo shows",
        paras: [
          "Shoot every job as it happens, not after it ends. The photo of a wall opened for a new drain or a bathroom before the tile goes down is the photo that proves the work.",
        ],
        bullets: [
          "Before and after from the same spot, so the change is obvious.",
          "The hidden work: framing, plumbing, electrical and waterproofing.",
          "One or two photos per job on the service page, not a gallery of thirty.",
          "Ask for written permission before you post, and keep the client's name, address and family out of the frame.",
        ],
      },
      {
        id: "captions",
        h2: "Write the caption twice",
        paras: [
          "Each photo needs a caption a person would say out loud, in English and in Spanish. Name the work and the material: a kitchen remodel with new cabinets and tile, or una remodelación de cocina con gabinetes nuevos y azulejo.",
          "Do not stop at a machine translation. Words like loseta, azulejo and madera are the words a Spanish-speaking homeowner uses when she searches. Write the caption in both languages, and check it with a native speaker on your crew.",
          "Keep the same caption text on the service page and in your Google Business Profile posts. Consistency in both languages helps a reader trust the business.",
        ],
      },
      {
        id: "permits",
        h2: "Show the permit step",
        paras: [
          "The City of Laredo's [permit applications page](https://www.cityoflaredo.com/departments/building-development-services/permit-applications-requirements) explains that the city follows the International Residential Code, and that a hired contractor typically pulls the building permit while a homeowner may pull one and be treated as the contractor. It adds that electrical, mechanical, plumbing, irrigation and mobile home permits are acquired by a licensed contractor for that trade.",
          "The same page lists the contractor registration the city asks for, including the general contractor application. It also notes that ordinance allows up to 21 days for a residential permit review.",
          "Explain on your page who pulls the permit, how long review can take and what the inspector checks. A homeowner who understands the process is less likely to pick the cheapest cash quote.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer, quote, follow up",
        paras: [
          "Give the homeowner a quote form that accepts photos of the space, and keep a tap-to-call button on every page. When you are on a ladder and miss a call, missed-call text-back replies within seconds in the language the caller uses.",
          "After the job, ask for a review by text with a direct link. Never buy a review, never write one yourself and never offer a discount for one. The Federal Trade Commission's [rule on consumer reviews](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) bans fake and purchased reviews, and Google's [review guide](https://support.google.com/business/answer/3474050) explains how to reply.",
          "The [home service marketing](/home-service-business-marketing) page covers the plan for remodelers, and the [Laredo city page](/seo-for-contractors-laredo) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a permit for a remodel in Laredo?",
        a: "The city's residential permit page states that it follows the International Residential Code and that ordinance allows up to 21 days for a residential permit review. Electrical, mechanical, plumbing, irrigation and mobile home permits are acquired by a licensed contractor for that trade.",
      },
      {
        q: "Can a homeowner pull the building permit in Laredo?",
        a: "Yes for the building permit. The city's page says a homeowner can pull a permit but will be considered the contractor for the project, while trade permits such as electrical and plumbing must be obtained by a licensed contractor.",
      },
      {
        q: "Can I post photos of my projects on my website?",
        a: "Yes, with the client's written permission. Show before and after from the same angle, include the hidden work, and write a caption in English and Spanish. Keep the client's name, address and family out of the photo.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim a Laredo address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Census QuickFacts for Laredo: 95.1% Hispanic or Latino, 86.8% speak a language other than English at home, population estimate 269,515",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/fact/table/laredocitytexas/PST045224",
      },
      {
        label: "Permit applications: residential permit process, who can pull permits, trade permits required from licensed contractors, International Residential Code, 21-day review, contractor registration",
        publisher: "City of Laredo Building Development Services",
        url: "https://www.cityoflaredo.com/departments/building-development-services/permit-applications-requirements",
      },
      {
        label: "Consumer Reviews and Testimonials Rule: questions and answers on fake and purchased reviews",
        publisher: "Federal Trade Commission",
        url: "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers",
      },
      {
        label: "How to read and reply to reviews on your Business Profile",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3474050",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Laredo contractor SEO", href: "/seo-for-contractors-laredo" },
      { label: "Home service marketing", href: "/home-service-business-marketing" },
    ],
    related: ["laredo-bilingual-google-business-profile", "laredo-electrician-bilingual-service-pages"],
  },
  {
    slug: "el-paso-electrician-ev-charger-installation",
    published: true,
    ...elPaso,
    trade: "Electrical",
    tradeHref: "/electrician-marketing",
    title: "EV Charger Installation SEO in El Paso",
    description:
      "El Paso Electric credits overnight charging. Here are the EV charger pages, permit steps and licence proof an El Paso electrician needs to win the job.",
    h1: "Electrician marketing in El Paso: ranking for EV charger installation",
    dek: "El Paso Electric pays homeowners to charge after midnight. The electrician who explains the rate, the panel and the permit gets the charger install.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "El Paso Electric's Whole-House EV rate plan pays bill credits of about 2.5 cents per kWh for power used from midnight to 8 a.m., averaging $8 a month, with no separate meter required.",
      "The EV Smart Rewards program pays a $125 enrollment incentive and $50 a year, and it is open to the first 880 eligible customers.",
      "El Paso issues trade permits only to contractors registered with the city, with an exception for irrigation.",
      "Texas requires non-exempt electrical work to be performed through a licensed electrical contractor.",
    ],
    sections: [
      {
        id: "the-utility",
        h2: "The utility made charging a local story",
        paras: [
          "El Paso Electric's [Texas residential EV page](https://www.epelectric.com/texas-ev/residential) describes a Whole-House EV rate plan: participating customers receive bill credits of about 2.5 cents per kWh for energy used from midnight to 8 a.m., averaging $8 a month. The utility states that the plan needs no dedicated meter and no special charging equipment. To qualify, the vehicle must be registered with the Texas Department of Motor Vehicles at the same address on file with the utility, with annual proof of registration.",
          "The same page describes the EV Smart Rewards program: a one-time $125 enrollment incentive, $50 a year for customers who stay for 12 consecutive months and charge during scheduled sessions with an opt-out rate under 20%, and up to $5 a month in extra rewards for low-carbon or demand response events. The page states the program is open to the first 880 eligible customers, that each household may enroll up to two vehicles, and that rewards are paid by PayPal or Venmo.",
          "That is a local reason to buy a charger, and a local reason to call you. A homeowner reading those numbers wants a 240-volt circuit in the garage or a wall charger installed correctly. Write the page that connects the utility plan to your work.",
        ],
      },
      {
        id: "who-buys",
        h2: "Who is buying an EV charger in El Paso",
        paras: [
          "Census QuickFacts for El Paso lists 245,346 households, a 60.8% owner-occupied housing rate and a median value of owner-occupied homes of $184,500 in the 2020-2024 estimates. The city has a population estimate of 683,012 for July 2025.",
          "Owners are the ones who can install a charger, and many of them live in houses with a garage or a driveway. A clear page on the charger, the panel and the permit puts your company in front of that owner while he or she is still planning the purchase.",
          "The searches you want are specific: EV charger installation El Paso, level 2 charger installer, 240-volt outlet for an electric car, Tesla wall charger installation, and NEMA 14-50 outlet installation. Each one deserves an answer on the page.",
        ],
      },
      {
        id: "permit",
        h2: "What El Paso requires before the work starts",
        paras: [
          "The city's [When Do I Need a Permit](https://www.elpasotexas.gov/assets/Documents/CoEP/Planning-and-Inspections/When-Do-I-Need-a-Permit.pdf) sheet states that a building permit is required to construct, enlarge, alter, repair, move, demolish or change the occupancy of a building or structure, and that a homeowner may be issued a permit for work on their own home upon proof of ownership. It adds that, with the exception of irrigation work, only a contractor registered with the city may be issued a trade permit.",
          "The city's [contractor registration requirements](https://www.elpasotexas.gov/assets/Documents/CoEP/Planning-and-Inspections/Business-Licensing/Contractor-Registration-Requirements.pdf) list what an electrical contractor files to register: an electrical contractor's licence, a master electrician state licence, a certificate of insurance and a blanket bond. Contractors register with the city's One Stop Shop, and the application must be filed annually to be eligible for permits.",
          "Texas adds the state licence on top. The Texas Department of Licensing and Regulation's [electricians page](https://www.tdlr.texas.gov/electricians) states that anyone who performs non-exempt electrical work in Texas must be licensed and must perform it through a licensed electrical contractor.",
          "None of this needs to be dull. A page that says, in order, what the homeowner buys, what the city checks and what the inspector looks at reads like competence. The same page answers the first question a careful homeowner asks: is this company allowed to pull the permit?",
        ],
      },
      {
        id: "pages",
        h2: "Pages an EV charger electrician needs",
        paras: [
          "Keep the set small and build each page around one search.",
        ],
        bullets: [
          "Level 2 home charger installation: the charger, the circuit, the permit and the inspection.",
          "240-volt outlet installation: a NEMA 14-50 or a hardwired setup, and what the homeowner should buy first.",
          "Panel load calculation and panel upgrades: whether the existing service can carry the charger and the house.",
          "Charger brands and models you install, and what you recommend for El Paso homes.",
          "Apartment and commercial charging: the questions a property owner asks.",
        ],
      },
      {
        id: "panel",
        h2: "Sell the panel check, not just the outlet",
        paras: [
          "Many EV charger jobs end with a panel question. The charger is one more large load on a house that already runs air conditioning for months of 100°F days. A load calculation tells the homeowner whether the existing service can carry the new circuit or whether the panel needs an upgrade first.",
          "Explain that in plain words on the charger page, and link to your panel upgrade page. The homeowner sees an electrician who planned ahead, and you get the chance to quote the larger job that the house actually needs.",
          "Also mention the utility plan. If the customer signs up for the Whole-House EV rate, the charger should be set to charge overnight. The utility's own page explains the hours, and a sentence on your page that refers to it shows you keep up with local programs.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer first, then ask",
        paras: [
          "Give the homeowner a quote form that asks for the charger model, the panel photo and the parking spot, and keep a tap-to-call button on screen. Answer the phone, and let missed-call text-back reply within seconds when you are in a garage.",
          "After the job, ask for a review by text with a direct link, and never offer anything in exchange. A review that names the work, such as a level 2 charger installed on a 60-amp circuit, tells the next electric car owner that you have done it.",
          "The [electrician marketing](/electrician-marketing) page covers the full page set, and the [El Paso city page](/seo-for-contractors-el-paso) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does El Paso Electric pay for home EV charging?",
        a: "El Paso Electric's Texas residential EV page describes a Whole-House EV rate plan that pays bill credits of about 2.5 cents per kWh for energy used from midnight to 8 a.m., averaging $8 a month, with no dedicated meter or special equipment required. It also describes EV Smart Rewards: a $125 enrollment incentive and $50 a year, open to the first 880 eligible customers, with up to two vehicles per household.",
      },
      {
        q: "Do I need a permit to install an EV charger in El Paso?",
        a: "The city states that a building permit is required to alter or repair a building and that, except for irrigation work, only a contractor registered with the City of El Paso may be issued a trade permit. Texas requires the electrical work to go through a licensed electrical contractor.",
      },
      {
        q: "What does an electrical contractor need to register with El Paso?",
        a: "The city's contractor registration requirements list an electrical contractor's licence, a master electrician state licence, a certificate of insurance and a blanket bond. The registration application must be filed annually to be eligible for permits.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim an El Paso address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Texas residential EV program: Whole-House EV rate plan credits of about 2.5 cents per kWh from midnight to 8 a.m., averaging $8 a month, eligibility, EV Smart Rewards rewards and the first 880 customers",
        publisher: "El Paso Electric",
        url: "https://www.epelectric.com/texas-ev/residential",
      },
      {
        label: "When do I need a permit: building permit triggers, homeowner permits on proof of ownership, trade permits only for registered contractors",
        publisher: "City of El Paso Planning and Inspections",
        url: "https://www.elpasotexas.gov/assets/Documents/CoEP/Planning-and-Inspections/When-Do-I-Need-a-Permit.pdf",
      },
      {
        label: "Contractor registration requirements: electrical contractor licence, master electrician state licence, insurance and blanket bond",
        publisher: "City of El Paso Planning and Inspections",
        url: "https://www.elpasotexas.gov/assets/Documents/CoEP/Planning-and-Inspections/Business-Licensing/Contractor-Registration-Requirements.pdf",
      },
      {
        label: "Electricians: non-exempt electrical work must be licensed and performed through a licensed electrical contractor",
        publisher: "Texas Department of Licensing and Regulation",
        url: "https://www.tdlr.texas.gov/electricians",
      },
      {
        label: "Census QuickFacts for El Paso: 683,012 population, 245,346 households, 60.8% owner-occupied, median home value $184,500",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/fact/table/elpasocitytexas/PST045224",
      },
    ],
    relatedPages: [
      { label: "Electrician marketing", href: "/electrician-marketing" },
      { label: "El Paso contractor SEO", href: "/seo-for-contractors-el-paso" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: ["el-paso-ac-and-swamp-cooler-pages", "el-paso-plumbing-slab-leaks", "el-paso-remodeler-service-area-pages"],
  },
  {
    slug: "el-paso-remodeler-service-area-pages",
    published: true,
    ...elPaso,
    trade: "Remodeling",
    tradeHref: "/home-service-business-marketing",
    title: "Service Area Pages for El Paso Remodelers",
    description:
      "El Paso covers 258 square miles. Here is how remodelers write service area pages for the parts of town they work in without creating doorway pages.",
    h1: "Remodeling marketing in El Paso: service area pages that are not duplicates",
    dek: "One page cannot speak to a 258-square-mile city. Five pages that say the same thing will not help either. Write the ones that match where you really work.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "El Paso covers 258.41 square miles, with 245,346 households and a population estimate of 683,012, per Census QuickFacts.",
      "A service area page needs its own local detail: housing, common projects and the permit path for that part of town.",
      "Google's spam policies call out pages targeted at regions or cities that funnel users to one page, and substantially similar pages.",
      "Publish pages only for the areas you really serve, and write each one from your own jobs there.",
    ],
    sections: [
      {
        id: "city-size",
        h2: "A big city with different houses",
        paras: [
          "Census QuickFacts lists El Paso's land area at 258.41 square miles in the 2020 count, with 245,346 households, a 60.8% owner-occupied rate and a median value of owner-occupied homes of $184,500 in the 2020-2024 estimates. The population estimate for July 2025 is 683,012.",
          "A city that size is not one market. A project on the Westside, in the Northeast, in the Lower Valley or on the Eastside can mean a different house, a different budget and a different set of problems. A homeowner searching for a kitchen remodel in the Lower Valley wants to see work in the Lower Valley, not a paragraph that swaps the name of the area into the same text.",
        ],
      },
      {
        id: "doorway",
        h2: "Where a service area page turns into a doorway",
        paras: [
          "Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) describe doorway abuse as pages created to rank for specific, similar queries that lead users to intermediate pages that are not as useful as the final destination. The examples include multiple pages targeted at specific regions or cities that funnel users to one page, and substantially similar pages that are closer to search results than a clearly defined hierarchy.",
          "In plain words: a page for every neighborhood, each with the same text and a new place name, is the pattern Google penalizes. The [Search Essentials](https://developers.google.com/search/docs/essentials) put useful content first for the same reason.",
          "The test is simple. If you cannot write three things about the area that are true only there, you do not have a page yet. You have a copy of one.",
        ],
      },
      {
        id: "what-to-write",
        h2: "What goes on a page for a part of town",
        paras: [
          "Write from the jobs you have actually done, with the client's permission to describe the work. Leave out invented history and invented statistics.",
        ],
        bullets: [
          "The kind of housing you work on in that area and the projects that come up there.",
          "Two or three real projects with photos and what the job involved.",
          "The permit path for an address in that area: the City of El Paso handles the permits, and the rules are the same across the city.",
          "How far you travel, and how quickly you can visit to quote.",
          "The languages your crew speaks, written plainly.",
        ],
      },
      {
        id: "permit",
        h2: "The permit fact belongs on every area page",
        paras: [
          "The City of El Paso's [When Do I Need a Permit](https://www.elpasotexas.gov/assets/Documents/CoEP/Planning-and-Inspections/When-Do-I-Need-a-Permit.pdf) sheet states that a building permit is required to construct, enlarge, alter, repair, move, demolish or change the occupancy of a building or structure. A homeowner may be issued a permit for work on their own home on proof of ownership, and with the exception of irrigation work, only a contractor registered with the city may be issued a trade permit.",
          "That gives every area page a useful local paragraph: who pulls the permit, what the city checks, and where the homeowner can confirm the contractor registration. Link to the sheet. It shows the reader that you work with the office that governs their address.",
        ],
      },
      {
        id: "links",
        h2: "Link the pages together",
        paras: [
          "Each area page should link to the city page, to the service pages that match the work you do there, and to one or two related area pages. The [El Paso city page](/seo-for-contractors-el-paso) then acts as the hub, and the reader can move in either direction.",
          "Do not create a page for a place you do not serve. A page that cannot name a finished job there is a liability, not an asset.",
          "After the job, ask every customer for a review by text with a direct link, and never offer anything in exchange. The [home service marketing](/home-service-business-marketing) page covers the plan for remodelers. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many service area pages should an El Paso remodeler have?",
        a: "Only as many as you can fill with real detail from work you have done. Three good pages for the areas you serve beat ten that repeat the same text with a different place name.",
      },
      {
        q: "Can I copy the same text and change the neighborhood name?",
        a: "No. Google's spam policies describe doorway abuse, and the examples include pages targeted at specific regions or cities and substantially similar pages. Write each page from the work you have done there.",
      },
      {
        q: "Who can pull a trade permit in El Paso?",
        a: "The city states that, with the exception of irrigation work, only a contractor registered with the City of El Paso may be issued a trade permit. A homeowner may be issued a building permit for work on their own home on proof of ownership.",
      },
      {
        q: "Do you claim an office in each part of El Paso?",
        a: "No. Renov Reach works remotely and does not claim an El Paso address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Census QuickFacts for El Paso: land area 258.41 square miles, 683,012 population, 245,346 households, 60.8% owner-occupied, median home value $184,500",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/fact/table/elpasocitytexas/PST045224",
      },
      {
        label: "Spam policies: doorway abuse examples, including pages targeted at regions or cities that funnel users to one page, and substantially similar pages",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
      {
        label: "Google Search Essentials: useful content and the key best practices",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "When do I need a permit: building permit triggers, homeowner permits on proof of ownership, trade permits only for registered contractors",
        publisher: "City of El Paso Planning and Inspections",
        url: "https://www.elpasotexas.gov/assets/Documents/CoEP/Planning-and-Inspections/When-Do-I-Need-a-Permit.pdf",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "El Paso contractor SEO", href: "/seo-for-contractors-el-paso" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: ["el-paso-roofing-sun-and-monsoon", "el-paso-electrician-ev-charger-installation"],
  },
  {
    slug: "corpus-christi-electrician-generator-installation",
    published: true,
    ...corpusChristi,
    trade: "Electrical",
    tradeHref: "/electrician-marketing",
    title: "Generator Installation SEO in Corpus Christi",
    description:
      "Hurricane season runs June to November. Here are the standby generator pages, transfer switch facts, permit steps and licence proof that win those searches.",
    h1: "Electrician marketing in Corpus Christi: ranking for generator installation",
    dek: "After a storm, the power question is the first one. The electrician with a generator page live in May answers it before the first outage.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "Atlantic hurricane season runs from June 1 to November 30, per the National Weather Service hurricane guide for South Texas.",
      "Nueces County design wind speeds are 120 mph in the Inland I zone and 130 mph in the seaward zone, per the Texas Department of Insurance.",
      "A standby generator connects through a transfer switch, and electrical work in Texas must go through a licensed electrical contractor.",
      "Ready.gov tells homeowners to keep portable generators at least 20 feet from windows, doors and attached garages.",
    ],
    sections: [
      {
        id: "season",
        h2: "The page has to be ready before the season starts",
        paras: [
          "The National Weather Service's [South Texas hurricane guide](https://www.weather.gov/crp/hurricaneguide) covers a season that runs from June 1 to November 30. A generator page published in July is late. A generator page published in May is indexed when the first named storm appears on the news.",
          "The same logic covers the second wave of demand. Homeowners call after an outage that lasted three days, and they call again in the quiet months when they finally decide to buy. A page that stays up and answers the technical questions catches both.",
        ],
      },
      {
        id: "wind",
        h2: "What wind zone the county sits in",
        paras: [
          "On the Texas Department of Insurance's [windstorm map for Nueces County](https://www.tdi.texas.gov/wind/maps/nueces.html), Corpus Christi falls in the Inland I zone. Structures there are designed for a 120 mph gust measured over three seconds, and the map lists 130 mph for seaward communities like Port Aransas.",
          "That is a local detail worth putting on the page. It is also a question to ask before you quote: where is the house, and what has to hold the equipment down when the next storm arrives? The answer changes the pad, the mounting and the price.",
        ],
      },
      {
        id: "safety",
        h2: "Portable and standby are two different searches",
        paras: [
          "A homeowner who wants the lights to stay on during an outage has two options, and they search for both.",
          "For portable generators, [Ready.gov](https://www.ready.gov/power-outages) states that generators and fuel should always be used outdoors and at least 20 feet away from windows, doors and attached garages. It recommends working carbon monoxide detectors on every level of the home, keeping the generator dry, connecting appliances with heavy-duty extension cords, and letting the generator cool before refueling.",
          "For a standby system, the wiring is the product. The Texas Department of Licensing and Regulation's [electricians page](https://www.tdlr.texas.gov/electricians) states that anyone who performs non-exempt electrical work in Texas must be licensed and must perform it through a licensed electrical contractor. A standby unit wired into the house goes through a transfer switch, so that connection is electrical work and it belongs to a licensed contractor.",
          "Write two pages, not one. The portable page answers a safety question, and the standby page answers a buying question. Both end with the same phone number.",
        ],
      },
      {
        id: "pages",
        h2: "Pages a generator electrician needs",
        paras: [
          "Keep the set small and make each page answer one question completely.",
        ],
        bullets: [
          "Whole-home standby generators: sizing, fuel, the pad and the transfer switch.",
          "Transfer switch installation: why it is needed and how the power returns safely.",
          "Portable generator safety: extension cords, carbon monoxide and the 20-foot rule from Ready.gov.",
          "Generator maintenance and service: the oil, battery and test schedule.",
          "Panel load checks: whether the existing service can carry the generator and the house.",
        ],
      },
      {
        id: "permit",
        h2: "Tell the homeowner who checks the work",
        paras: [
          "The City of Corpus Christi's [homeowner guide to permitting](https://www.corpuschristitx.gov/media/5d1d0enr/homeowners-guide-to-permitting.pdf) lists the permits a home project can need. Use it as the starting point on the page, and tell the homeowner exactly who pulls which permit and what the inspector looks at. If gas is involved, say that the gas work has its own permission and its own installer.",
          "Put your TDLR licence number in the footer and near the quote form. A homeowner can check it on TDLR's licence search before the first visit, and the state says the contractor is the one who holds the licence for the work.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer when the phones are busy",
        paras: [
          "During an outage the phone rings faster than any crew can answer it. Missed-call text-back sends a short message to every caller who is not picked up, so the lead stays with you instead of dialing the next company.",
          "After the job, ask for a review by text with a direct link, and never offer anything in exchange. A review that names the work, such as a standby generator and transfer switch installed before hurricane season, helps the next homeowner decide.",
          "The [electrician marketing](/electrician-marketing) page covers the full page set, and the [Corpus Christi city page](/seo-for-contractors-corpus-christi) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "When is hurricane season in Corpus Christi?",
        a: "The National Weather Service hurricane guide for South Texas gives the season as June 1 to November 30. A generator page should be live and indexed before June.",
      },
      {
        q: "Do I need a permit or licence for a standby generator in Corpus Christi?",
        a: "Electrical work in Texas must be performed through a licensed electrical contractor, per the Texas Department of Licensing and Regulation, and a standby unit is wired through a transfer switch. The city's homeowner guide to permitting lists the permits a home project can need; ask your electrician which permit covers the generator, the switch and any gas work.",
      },
      {
        q: "What does Ready.gov say about portable generators?",
        a: "Ready.gov states that generators and fuel should always be used outdoors, at least 20 feet away from windows, doors and attached garages. It recommends working carbon monoxide detectors on every level, keeping the generator dry, using heavy-duty extension cords and letting the generator cool before refueling.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim a Corpus Christi address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "South Texas hurricane guide: season runs from June 1 to November 30",
        publisher: "National Weather Service, Corpus Christi",
        url: "https://www.weather.gov/crp/hurricaneguide",
      },
      {
        label: "Nueces County windstorm map: Corpus Christi in the Inland I zone at 120 mph, seaward communities such as Port Aransas at 130 mph",
        publisher: "Texas Department of Insurance",
        url: "https://www.tdi.texas.gov/wind/maps/nueces.html",
      },
      {
        label: "Power outages and generator safety: outdoors at least 20 feet from windows, doors and attached garages, carbon monoxide detectors, heavy-duty cords, cool before refueling",
        publisher: "Ready.gov, Federal Emergency Management Agency",
        url: "https://www.ready.gov/power-outages",
      },
      {
        label: "Electricians: non-exempt electrical work must be licensed and performed through a licensed electrical contractor",
        publisher: "Texas Department of Licensing and Regulation",
        url: "https://www.tdlr.texas.gov/electricians",
      },
      {
        label: "Homeowner guide to permitting: permits a home project can need",
        publisher: "City of Corpus Christi",
        url: "https://www.corpuschristitx.gov/media/5d1d0enr/homeowners-guide-to-permitting.pdf",
      },
      {
        label: "Census QuickFacts for Corpus Christi: 317,247 population, 118,741 households, 57.9% owner-occupied",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/fact/table/corpuschristicitytexas/PST045224",
      },
    ],
    relatedPages: [
      { label: "Electrician marketing", href: "/electrician-marketing" },
      { label: "Corpus Christi contractor SEO", href: "/seo-for-contractors-corpus-christi" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: ["corpus-christi-ac-humidity-and-hurricane-prep", "corpus-christi-roofing-salt-air-wind"],
  },
  {
    slug: "corpus-christi-remodeler-storm-resistant-upgrades",
    published: true,
    ...corpusChristi,
    trade: "Remodeling",
    tradeHref: "/home-service-business-marketing",
    title: "Storm-Resistant Remodel SEO in Corpus Christi",
    description:
      "Wind zones, connectors and inspection certificates are local facts a remodeler can use. Here is how storm-resistant pages win searches in Corpus Christi.",
    h1: "Remodeling marketing in Corpus Christi: marketing storm-resistant upgrades",
    dek: "Homeowners here ask two questions about every exterior project: what will the wind do, and what will the salt air do? Answer both on the page.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "Corpus Christi sits in the Inland I wind zone at a 120 mph design wind speed; seaward communities such as Port Aransas are listed at 130 mph, per the Texas Department of Insurance.",
      "FEMA's corrosion bulletin reports that storm failures often happen at connectors and fasteners, not the framing, in salt-exposed coastal areas.",
      "The Texas Department of Insurance states that most new construction, roof replacements and major repairs need a windstorm inspection and a certificate of compliance.",
      "57.9% of occupied homes in Corpus Christi are lived in by their owners, per Census QuickFacts.",
    ],
    sections: [
      {
        id: "wind",
        h2: "The local facts to quote",
        paras: [
          "The Texas Department of Insurance maps Corpus Christi to Inland I on its [windstorm map for Nueces County](https://www.tdi.texas.gov/wind/maps/nueces.html), the zone with a 120 mph design wind speed for a 3-second gust. Seaward communities on the coast, Port Aransas among them, sit in a zone rated at 130 mph.",
          "According to TDI's [windstorm inspection guidance](https://tdi.texas.gov/tips/need-windstorm-inspection.html), most new construction, roof replacements and major repairs call for an inspection and a certificate of compliance. The page also notes that a WPI-8 applies to work in progress and a WPI-8-E to finished work, and that a roof repair stays exempt when it covers less than 100 square feet and leaves the decking untouched.",
          "Put those facts on a page a homeowner can check. They are published by the state, they apply to the house down the street, and they give a remodeler a reason to talk about wind-rated work without making a single invented claim.",
        ],
      },
      {
        id: "corrosion",
        h2: "Salt air is a remodeling material fact",
        paras: [
          "FEMA's [technical bulletin on corrosion protection](https://www.fema.gov/sites/default/files/2020-07/tb8-corrosion_protection_metal_connectors_coastal_areas.pdf) reports that post-disaster assessments of wood-framed buildings often find failures at the connections rather than in the framing itself. On the coast, salt spray and higher humidity corrode connectors and fasteners until the load path is lost.",
          "That is the argument for the hidden upgrade. The homeowner sees the deck boards, the porch posts or the new siding. The hardware underneath is what holds them on. Explain the difference between the connectors you use and the ones a low bid leaves out, and show a photo of what you install.",
          "The same logic covers flashing and the edges where water enters. A remodeler who can explain corrosion in one paragraph sounds like the local expert, because the paragraph is about the street, not about the catalog.",
        ],
      },
      {
        id: "searches",
        h2: "The upgrades homeowners search for",
        paras: [
          "One page called Storm Proofing will not match how people search. Split the work by the project a homeowner is already planning.",
        ],
        bullets: [
          "Decks, porches and carports: connections, anchoring and corrosion-resistant fasteners.",
          "Window and door replacement: impact-rated products and what the label means.",
          "Siding and trim: wind-rated attachment and the flashing details around openings.",
          "Storm damage repair: what the inspector looks for and how the repair is documented.",
          "Outdoor structures and fencing: posts, gates and hardware that survive a blow.",
        ],
      },
      {
        id: "certificate",
        h2: "The certificate is the sales proof",
        paras: [
          "For work that TDI covers, the certificate of compliance is the document the homeowner keeps. Explain on your page what a WPI-8 and a WPI-8-E are, when the inspection happens and why the certificate matters after the job is done.",
          "Link to the city's [homeowner guide to permitting](https://www.corpuschristitx.gov/media/5d1d0enr/homeowners-guide-to-permitting.pdf) for the city permits a project can need, and tell the homeowner which permit you pull. Two links to official pages on one service page are worth more than another badge.",
        ],
      },
      {
        id: "photos",
        h2: "Show the hidden work",
        paras: [
          "Photograph the connectors, the flashing and the anchoring before the finish covers them. With the client's permission, post before and after photos from the same angle.",
          "The [website design page](/website-design-for-contractors) explains how to keep photo-heavy pages fast, and the [core web vitals guide](/blog/contractor-website-speed-core-web-vitals) covers the three speed numbers to design to.",
          "After the job, ask for a review by text with a direct link, and never offer anything in exchange. The [home service marketing](/home-service-business-marketing) page covers the plan for remodelers, and the [Corpus Christi city page](/seo-for-contractors-corpus-christi) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a roofing or exterior repair need a windstorm inspection?",
        a: "TDI states that most new construction, roof replacements and major repairs need an inspection and a certificate of compliance. A roof repair can skip the inspection only when it is under 100 square feet and the decking is not part of the job.",
      },
      {
        q: "What wind speed applies in Corpus Christi?",
        a: "TDI's windstorm map for Nueces County puts Corpus Christi in the Inland I zone at a 120 mph 3-second gust design wind speed, and seaward-zone communities such as Port Aransas at 130 mph.",
      },
      {
        q: "Why do connectors matter on the coast?",
        a: "FEMA's corrosion protection bulletin reports that post-disaster assessments often find failures at the connections rather than the framing, and that salt spray and humidity corrode connectors and fasteners in coastal areas.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim a Corpus Christi address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Nueces County windstorm map: Corpus Christi in the Inland I zone at 120 mph, seaward communities such as Port Aransas at 130 mph",
        publisher: "Texas Department of Insurance",
        url: "https://www.tdi.texas.gov/wind/maps/nueces.html",
      },
      {
        label: "Windstorm inspections: WPI-8 and WPI-8-E certificates of compliance, and the exception for roof repairs under 100 square feet",
        publisher: "Texas Department of Insurance",
        url: "https://tdi.texas.gov/tips/need-windstorm-inspection.html",
      },
      {
        label: "Corrosion protection for metal connectors in coastal areas: failures at connections, salt spray and humidity",
        publisher: "Federal Emergency Management Agency",
        url: "https://www.fema.gov/sites/default/files/2020-07/tb8-corrosion_protection_metal_connectors_coastal_areas.pdf",
      },
      {
        label: "Homeowner guide to permitting: permits a home project can need",
        publisher: "City of Corpus Christi",
        url: "https://www.corpuschristitx.gov/media/5d1d0enr/homeowners-guide-to-permitting.pdf",
      },
      {
        label: "Census QuickFacts for Corpus Christi: 57.9% owner-occupied housing, 118,741 households, median home value $210,400",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/fact/table/corpuschristicitytexas/PST045224",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Corpus Christi contractor SEO", href: "/seo-for-contractors-corpus-christi" },
      { label: "Home service marketing", href: "/home-service-business-marketing" },
    ],
    related: ["corpus-christi-roofing-salt-air-wind", "corpus-christi-plumbing-hard-water-and-sewer"],
  },
  {
    slug: "enid-electrician-small-business-website",
    published: true,
    ...enid,
    trade: "Electrical",
    tradeHref: "/electrician-marketing",
    title: "Electrician Website Tips for Enid, OK",
    description:
      "Oklahoma requires electricians to show a licence number in advertising. Here is what an Enid electrician's small website needs to win calls.",
    h1: "Electrician marketing in Enid: what a small business website needs",
    dek: "A small market rewards a complete site, not a big one. Four pages, the licence number in the right places and quick answers about local jobs.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "Oklahoma requires an active electrical contractor to carry a $5,000 surety bond and at least $50,000 in general liability insurance, per the Construction Industries Board.",
      "The board states that contractors must display their licence number on all advertising, contracts and bids.",
      "Enid has 19,745 households and a 61.3% owner-occupied rate, per Census QuickFacts.",
      "The website a small electrical shop needs: one page per main service, licence and insurance proof, real photos and fast mobile load.",
    ],
    sections: [
      {
        id: "market",
        h2: "The size of the market is an advantage",
        paras: [
          "Census QuickFacts for Enid lists a population estimate of 50,297 for July 2025, 19,745 households, a 61.3% owner-occupied rate and a median value of owner-occupied homes of $154,900 in the 2020-2024 estimates. The city covered 73.94 square miles in the 2020 count, and 82.7% of residents age 1 and over lived in the same house a year earlier.",
          "A market that size does not need a fifty-page website. It needs the four or five pages a homeowner actually reads, written by someone who answers the phone. Fewer searches also means less competition for the searches that exist.",
          "The advantage is speed. A small site built well can be the most complete electrical site in the county within a month, and every job becomes a review, a photo and a referral that feeds the next one.",
        ],
      },
      {
        id: "licence",
        h2: "The licence number belongs in your header",
        paras: [
          "Oklahoma's [Construction Industries Board page for electrical contractors](https://oklahoma.gov/cib/your-industry/electrical/electrical-contractor.html) sets out the licence categories. An Unlimited Electrical Contractor can perform any electrical contracting and needs 12,000 verifiable hours. A Residential Electrical Contractor is limited to wiring one- and two-family dwellings and needs 8,000 verifiable hours and four years of journeyman experience.",
          "The board's [active contractor requirements](https://oklahoma.gov/cib/your-industry/active-contractor-requirements.html) add the bond and insurance: a $5,000 corporate surety bond and at least $50,000 in commercial general liability insurance, and a licence stays inactive until the board has proof of both. The same page states that contractors must display their licence number on all advertising, contracts and bids, and that every vehicle must show the firm name and the OK licence number in letters and numerals at least two inches high on both sides.",
          "That makes the website part of the rule, not just a sales tool. Put your licence number in the header or footer, on the quote page and in the bid you send. Say that you are bonded and insured, and say exactly what the board lists, because a homeowner can check it.",
        ],
      },
      {
        id: "pages",
        h2: "Four pages that do the work",
        paras: [
          "Build one page for each job a homeowner searches for. Each page answers the question, shows a photo from your own work and ends with a way to call.",
        ],
        bullets: [
          "Electrical repair: outlets, switches, breakers and lights that do not work.",
          "Panel upgrades and service changes: what an older panel means and how the change works.",
          "New circuits and 240-volt outlets: hot tubs, shop equipment, ranges and EV chargers.",
          "Troubleshooting and inspections: what a home inspector flagged and what the fix involves.",
          "About the electrician: your licence, your insurance, your years in the trade and a photo.",
        ],
      },
      {
        id: "speed",
        h2: "The site has to load on a phone",
        paras: [
          "A homeowner standing in a dark garage searches on a phone. Google's [Core Web Vitals guide](https://web.dev/articles/vitals) sets three thresholds: largest contentful paint within 2.5 seconds, interaction to next paint at 200 milliseconds or less, and cumulative layout shift at 0.1 or less.",
          "One compressed photo of your own panel work loads faster than a stock slider and looks more like a local business. Keep the page light, and test it on a phone before you launch.",
        ],
      },
      {
        id: "follow-up",
        h2: "Proof a small-town homeowner checks",
        paras: [
          "Keep a tap-to-call button on screen and answer the phone. When you are on a ladder, missed-call text-back sends a short message to the caller within seconds, so the job stays with you.",
          "After the job, ask for a review by text with a direct link, and never offer anything in exchange. The [Google Business Profile guide](/blog/google-business-profile-for-contractors) covers the profile fields and how to reply to reviews.",
          "The [electrician marketing](/electrician-marketing) page covers the full page set, and the [Enid city page](/seo-for-contractors-enid) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "What bond and insurance does an Oklahoma electrical contractor need?",
        a: "The Construction Industries Board's active contractor requirements list a $5,000 corporate surety bond and a minimum of $50,000 in commercial general liability insurance. A licence stays inactive until the board receives proof of both.",
      },
      {
        q: "Where must an Oklahoma electrician display the licence number?",
        a: "The board states that contractors must display their licence number on all advertising, contracts and bids, and that each vehicle must show the firm name and the OK licence number in letters and numerals at least two inches high on both sides.",
      },
      {
        q: "How big is Enid's market?",
        a: "Census QuickFacts lists a population estimate of 50,297 for July 2025, 19,745 households, a 61.3% owner-occupied rate and a median home value of $154,900. The city covers 73.94 square miles.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim an Enid address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Electrical contractor licence categories and experience requirements in Oklahoma",
        publisher: "Oklahoma Construction Industries Board",
        url: "https://oklahoma.gov/cib/your-industry/electrical/electrical-contractor.html",
      },
      {
        label: "Active contractor requirements: $5,000 surety bond, $50,000 minimum general liability insurance, licence number on advertising, contracts, bids and vehicles",
        publisher: "Oklahoma Construction Industries Board",
        url: "https://oklahoma.gov/cib/your-industry/active-contractor-requirements.html",
      },
      {
        label: "Census QuickFacts for Enid: 50,297 population, 19,745 households, 61.3% owner-occupied, median home value $154,900, 82.7% in the same house one year earlier, 73.94 square miles",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/enidcityoklahoma",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Electrician marketing", href: "/electrician-marketing" },
      { label: "Enid contractor SEO", href: "/seo-for-contractors-enid" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: ["enid-hvac-heat-freeze-and-permits", "enid-roofing-hail-wind-and-registration"],
  },
  {
    slug: "enid-remodeler-referrals-online",
    published: true,
    ...enid,
    trade: "Remodeling",
    tradeHref: "/home-service-business-marketing",
    title: "Turning Referrals Into Leads in Enid, OK",
    description:
      "In a city where most people stay for years, referrals are the engine. Here is how an Enid remodeler makes a word-of-mouth recommendation easy to find and trust.",
    h1: "Remodeling marketing in Enid: getting referrals to find you online",
    dek: "Your next customer already heard your name from a neighbor. The question is what they find when they type it into their phone.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 7,
    takeaways: [
      "82.7% of Enid residents age 1 and over lived in the same house a year earlier, and 61.3% of households own their home, per Census QuickFacts.",
      "A referral still ends in a search. Make sure the company name, phone and licence match everywhere a homeowner looks.",
      "Ask for reviews after the job by text with a direct link, and never offer anything in exchange; the FTC rule bans buying or faking reviews.",
      "Enid covers 73.94 square miles with 19,745 households, so a simple set of service pages covers the market.",
    ],
    sections: [
      {
        id: "referral",
        h2: "A referral ends with a search",
        paras: [
          "Census QuickFacts for Enid reports that 82.7% of residents age 1 and over lived in the same house a year earlier, 61.3% of occupied homes are lived in by their owners, and the city has 19,745 households, with a population estimate of 50,297 for July 2025.",
          "People stay, so most remodelers here get work from neighbors, friends and past customers. But the referral does not end at the handshake. The friend says your name, and the homeowner types it into a phone. What appears next decides whether the referral turns into a call.",
          "If the name on your Google Business Profile differs from the name on your sign, or the phone number is last year's, the search looks like two different companies. The referral cools while the homeowner tries to work out which one is you.",
        ],
      },
      {
        id: "same-name",
        h2: "Be the same business everywhere",
        paras: [
          "Write down the exact business name as it appears on your sign, your truck, your invoices and your registration, and use it in the same way on your website, your Google Business Profile, your Facebook page and your truck. Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) require the name to match the real-world name, and it helps the neighbor who is searching.",
          "Keep one phone number on every page. If you do not publish a street address, leave the address off your structured data rather than filling it with a guess, as Google's [LocalBusiness structured data guide](https://developers.google.com/search/docs/appearance/structured-data/local-business) explains.",
          "Add your Oklahoma licence number, and link to the city's [permit and inspection page](https://www.enid.org/business/code-administration/permits-inspections) so a homeowner can see how the permit step works before the first call.",
        ],
      },
      {
        id: "reviews",
        h2: "Ask past customers, the honest way",
        paras: [
          "A review is the online version of a neighbor's recommendation. The Federal Trade Commission's [Consumer Reviews and Testimonials Rule](https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials) bans buying positive or negative reviews, writing fake reviews, and certain other practices. The FTC's [questions and answers](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-and-answers) explain the rule in plain language.",
          "So ask without strings attached. After the job, send one text with a direct link to your Google review form, and never offer a discount, a gift or a trade for it. Do not write a review for a customer, and do not ask a relative to post as if they were a customer.",
          "Reply to every review. Google's [review guide](https://support.google.com/business/answer/3474050) explains how replies work and notes that your business must be verified before you can reply. Thank the neighbor, answer the question and leave the rest alone.",
        ],
      },
      {
        id: "pages",
        h2: "What to put on the site",
        paras: [
          "When a referral types your name and finds the site, the page he or she needs is the one that matches the project in mind. Keep the set simple.",
        ],
        bullets: [
          "Kitchens and bathrooms, each with photos from your own jobs.",
          "Additions and whole-room remodels, with the permit path and a realistic timeline.",
          "Decks, porches and garages, with what the city permit page requires.",
          "A short about page with a photo of you and your crew, and the towns you serve.",
          "A quote form that takes a phone number and a photo of the space.",
        ],
      },
      {
        id: "follow-up",
        h2: "Answer the call, then follow up",
        paras: [
          "A referral calls once. Keep a tap-to-call button on screen, and let missed-call text-back reply within seconds when you are on a ladder. Send a quote the same day, and follow up once if you do not hear back.",
          "The [home service marketing](/home-service-business-marketing) page covers the plan for remodelers, and the [Enid city page](/seo-for-contractors-enid) covers the market. To go through your own site, [book a 15-minute call](/contact). $297 a month, $0 setup fee, month to month.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I turn more referrals into calls in Enid?",
        a: "Use the same business name and phone number everywhere, ask past customers for a review by text, post real photos of finished jobs and make sure the page for the project they are planning answers their first questions.",
      },
      {
        q: "Can I offer a discount for a review?",
        a: "No. The Federal Trade Commission's Consumer Reviews and Testimonials Rule bans buying and faking reviews. Ask for a review without anything in exchange and never write one yourself.",
      },
      {
        q: "How many households are in Enid?",
        a: "Census QuickFacts lists 19,745 households, a population estimate of 50,297 for July 2025, a 61.3% owner-occupied rate and 73.94 square miles of land area.",
      },
      {
        q: "Do you claim local clients or a local office?",
        a: "No. Renov Reach works remotely and does not claim an Enid address, a local crew or local customers.",
      },
    ],
    sources: [
      {
        label: "Census QuickFacts for Enid: 50,297 population, 19,745 households, 61.3% owner-occupied, 82.7% in the same house one year earlier, 73.94 square miles",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/quickfacts/enidcityoklahoma",
      },
      {
        label: "Trade Regulation Rule on the Use of Consumer Reviews and Testimonials",
        publisher: "Federal Register",
        url: "https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials",
      },
      {
        label: "Consumer Reviews and Testimonials Rule: questions and answers",
        publisher: "Federal Trade Commission",
        url: "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-and-answers",
      },
      {
        label: "How to read and reply to reviews on your Business Profile",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3474050",
      },
      {
        label: "Guidelines for representing your business on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Building permits in Enid: permit and inspection information",
        publisher: "City of Enid, Code Administration",
        url: "https://www.enid.org/business/code-administration/permits-inspections",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Enid contractor SEO", href: "/seo-for-contractors-enid" },
      { label: "Home service marketing", href: "/home-service-business-marketing" },
    ],
    related: ["enid-hvac-heat-freeze-and-permits", "enid-plumbing-groundwater-lead-and-freezes"],
  },
  {
    slug: "missed-call-text-back-for-plumbers",
    published: true,
    market: "All markets",
    marketHref: "/services#missed-call-text-back",
    trade: "Plumbing",
    tradeHref: "/plumber-marketing",
    title: "Missed Call Text Back for Plumbers",
    description:
      "How a missed call text back works for plumbers: the message to send, quiet hours, consent rules, setup steps and the four numbers to track.",
    h1: "Missed call text back for plumbers: keep the caller when you cannot pick up",
    dek: "A missed call text back sends one short text to the person who called you. It is the cheapest way to stop a caller from dialing the next plumber.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 6,
    takeaways: [
      "A missed call text back sends one short text to the caller within seconds of the ring-out.",
      "Name your business, ask one question and promise a callback you can keep.",
      "FCC rules require consent before an autodialed or prerecorded text to a wireless number, and commercial texts need written consent.",
      "Track four numbers each month: missed calls, texts sent, replies and jobs booked.",
    ],
    sections: [
      {
        id: "lost-job",
        h2: "Why a missed call costs you the job",
        paras: [
          "You cannot answer when you are under a sink, on a ladder or driving between jobs. That is normal, and no plumber answers every call.",
          "The problem comes after the call. A homeowner with water on the floor calls more than one plumber, and the first person who replies gets the visit. A voicemail does not fix that, because most callers do not leave a message. They hang up and try the next name on the list.",
          "A text back changes that result. It reaches the caller in seconds and says you saw the call. Many people will wait for a plumber who answers by text. Almost nobody waits for a callback that never comes.",
          "Timing still matters after the text. Most people call when they get home from work, so the calls pile up at the end of the day and the callback waits until the next morning. By then the job is often gone. Promise a window you can keep and keep it, even if the answer is that you cannot come today.",
        ],
      },
      {
        id: "message",
        h2: "Write one short message",
        paras: [
          "Use your own words, not a script that sounds like a bank. A message like this works for most plumbing calls:",
          "\"Hi, this is Ray at Ray's Plumbing. Sorry I missed your call. Is this an emergency, or can it wait for a scheduled visit? Reply with your address and I will call you back shortly.\"",
          "Four things make it work, and each one has a job:",
        ],
        bullets: [
          "Your name and business name, so the caller knows the number is real.",
          "One question: urgent or routine. The answer tells you how fast to call back.",
          "A small ask, such as the address or a photo of the leak.",
          "A callback window you can keep. If you say an hour, call within the hour.",
        ],
      },
      {
        id: "reply",
        h2: "When the caller replies",
        paras: [
          "The reply is the part most plumbers forget to plan. A text back only buys you a few minutes, and those minutes decide whether the job books.",
          "Read the reply before you call. If the caller sent an address and a photo, you already know the job. If the answer is \"it's flooding\", call now, not after lunch.",
          "Then do one of three things: book a time, ask one more question, or say plainly that you cannot take the work and name someone who can. All three end the conversation cleanly. What kills trust is a reply that sits unread until the next day.",
          "Keep the thread together with the lead. That way the address, the photo and the callback note are in one place when you send the quote, and nobody has to search a personal phone for them.",
        ],
      },
      {
        id: "rules",
        h2: "Quiet hours, consent and the rules",
        paras: [
          "Send the text when the call comes in, but send the human reply during hours you can work. If you do not run a 24-hour emergency service, tell callers when you will call back instead of texting them at 2am.",
          "The [FCC's guide to robocalls and texts](https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts) says a caller must get oral or written consent before an autodialed or prerecorded call or text to a wireless number. The same page says commercial texts need written consent, while informational texts may rely on oral consent. It also says a person can opt out of any robotext at any time.",
          "So keep to these habits: text only people who called you, honor a STOP reply at once and for good, and do not add callers to a marketing list without permission. Keep a record of the calls and the messages, because a complaint is easier to answer when the thread is in one place.",
          "This is not legal advice. Ask a lawyer in your state about your setup before you grow it.",
        ],
      },
      {
        id: "setup",
        h2: "Set it up on your own number",
        paras: [
          "Most plumbers can do this in one afternoon. Start with the number homeowners already call, so nobody has to learn a new one.",
        ],
        bullets: [
          "Write two messages: one for an emergency and one for routine work.",
          "Set quiet hours and a callback promise that fits your week.",
          "Call your own number from a cell phone and let it ring out. Read the text as a customer would.",
          "Reply to the text. Check that the reply reaches a phone a person actually reads.",
          "Tell your crew what the text promised, so the callback matches it.",
        ],
      },
      {
        id: "measure",
        h2: "Track four numbers",
        paras: [
          "Write these down each month: calls you missed, texts sent, callers who replied and jobs booked from those replies.",
          "The four numbers tell you what to fix. If texts go out and nobody replies, the message is wrong. If people reply and nobody calls back fast, the problem is your follow-up. Both are fixable, and neither needs new software.",
          "Then look at the jobs themselves. Ask each new customer how they found you, and write the answer next to the job. After a month or two you will know whether the text back brings in emergency calls, scheduled work, or nothing you want. That answer decides whether you keep it.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach sets this up for plumbing companies. We write the text-back message, put it on your main number, send a follow-up when the caller replies, and keep the whole thread in one inbox with the lead saved.",
          "The plan is $297 a month with no setup fee and no long contract. You keep your phone number, your website and your data. We do not sell ad spend, so the price you see is the price you pay.",
          "If you already have a phone tool that sends one fixed text, we can keep it and add the follow-up and the inbox. The [plumber marketing](/plumber-marketing) page covers the rest of the plan.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "Will customers think a text back is spam?",
        a: "Not if it names your business, sounds like a person and arrives within a minute. A generic message about how your call matters does read as spam.",
      },
      {
        q: "Can I send it from my cell phone?",
        a: "Some business phone apps support an automatic reply. A separate business number is better because it keeps work texts away from your personal messages and gives you a record of the conversation.",
      },
      {
        q: "What if the caller replies with a photo?",
        a: "That is a good sign. A photo of a leaking valve or a rusty water heater saves a trip. Make sure your setup accepts picture messages.",
      },
      {
        q: "Is it cheaper than hiring an office person?",
        a: "In most cases, yes. A part-time office person costs far more each month. A text also cannot answer a question out loud, so many plumbers text first and call second.",
      },
      {
        q: "Do I still need voicemail?",
        a: "Keep it for people who prefer to talk. Do not depend on it. The text is what keeps the rest of the callers.",
      },
      {
        q: "Will this help me rank on Google?",
        a: "No. A text back helps you convert calls you already get. Ranking comes from your Google Business Profile, your pages and your reviews, which is separate work.",
      },
    ],
    sources: [
      {
        label: "Stop unwanted robocalls and texts: consent before autodialed or prerecorded calls and texts to wireless numbers, written consent for commercial texts, oral consent for informational texts, and the right to opt out",
        publisher: "Federal Communications Commission",
        url: "https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts",
      },
    ],
    relatedPages: [
      { label: "Plumber marketing", href: "/plumber-marketing" },
      { label: "Missed-call text automation", href: "/services#missed-call-text-back" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: ["what-a-missed-call-text-back-costs", "missed-call-text-back-for-roofers"],
  },
  {
    slug: "missed-call-text-back-for-hvac",
    published: true,
    market: "All markets",
    marketHref: "/services#missed-call-text-back",
    trade: "HVAC",
    tradeHref: "/hvac-marketing",
    title: "Missed Call Text Back for HVAC",
    description:
      "What to text when an HVAC call goes unanswered: message examples for no-heat and no-cool calls, quiet hours, consent rules and setup steps.",
    h1: "Missed call text back for HVAC: catch the no-heat call you missed",
    dek: "An HVAC call is often a house with no heat or no cooling. A text in the first minute keeps that caller with you until you can pick up.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 6,
    takeaways: [
      "Write two messages: one for no heat and one for no cooling.",
      "Ask what the system is doing before you ask for money or a time.",
      "Keep the reply inside hours you can work, unless you truly run emergency service.",
      "FCC rules require consent before an autodialed or prerecorded text to a wireless number.",
    ],
    sections: [
      {
        id: "why",
        h2: "Why an HVAC missed call is different",
        paras: [
          "A plumbing leak can wait an hour for a callback. A house at 50 degrees with a baby in it often cannot. When a furnace quits on a Friday night, the homeowner calls down a list until someone answers, and the first reply usually wins the job.",
          "You cannot answer while you are in an attic or under a house. That is normal. What loses the call is silence afterward. Most callers will not leave a voicemail, and they will not try you a third time.",
          "A text back is a short message that goes out when the call is not answered. It tells the caller you saw the call and asks what the system is doing. That single reply keeps a scared homeowner from dialing the next company.",
        ],
      },
      {
        id: "messages",
        h2: "Two messages, one for each season",
        paras: [
          "Keep a winter message and a summer message ready. Each one names your company, says sorry, and asks one question that sorts the call.",
          "Winter, no heat:",
          "\"Hi, this is Dana at Northside Heating. Sorry we missed your call. Is your furnace running at all, or is it completely dead? Reply with your address and we will call you back shortly.\"",
          "Summer, no cooling:",
          "\"Hi, this is Dana at Northside Heating and Air. Sorry we missed you. Is the system blowing warm air, or not running at all? Reply with your address and we will get back to you today.\"",
          "Both messages do the same four jobs: they name you, they apologise, they ask one easy question, and they promise a callback. Nothing else belongs in the first text.",
        ],
      },
      {
        id: "triage",
        h2: "Use the reply to save a trip",
        paras: [
          "The answer tells you what to bring. \"Completely dead\" points to power, a breaker, a switch or a thermostat. \"Blowing warm air\" points to a different set of parts. One question already narrows the visit.",
          "Ask for the address and one photo of the unit or the thermostat. A photo of a model plate saves the office a call and tells the tech whether the part is on the truck.",
          "Then say what happens next. If you cannot come today, say so in the text and give the first window you have. A caller who is told the truth early will often wait. A caller who is left guessing will not.",
        ],
      },
      {
        id: "rules",
        h2: "Quiet hours and consent",
        paras: [
          "Send the text when the call comes in. Send the human reply inside hours you can work. If you do not run a 24-hour service, say when you will call back instead of texting a promise at 2am.",
          "The [FCC's guide to robocalls and texts](https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts) says a caller must get oral or written consent before an autodialed or prerecorded call or text to a wireless number. The same page says commercial texts need written consent, while informational texts may rely on oral consent, and that a person can opt out at any time.",
          "Text only people who called you, honor a STOP reply at once, and do not add callers to a marketing list without permission. This is not legal advice. Ask a lawyer in your state before you grow the setup.",
        ],
      },
      {
        id: "setup",
        h2: "Set it up and check it",
        paras: [
          "Use the number on your truck and your Google Business Profile, so nobody has to learn a second number.",
        ],
        bullets: [
          "Write the winter and summer messages and read them out loud. If they sound like a bank, rewrite them.",
          "Set quiet hours and a callback window your crew can keep in peak season.",
          "Call your own number from a cell phone, let it ring out, and read the text as a customer.",
          "Reply to the text and check that the reply lands somewhere a person reads.",
          "Each month, count missed calls, texts sent, replies and booked jobs.",
        ],
      },
      {
        id: "cannot-come",
        h2: "When you cannot come today",
        paras: [
          "The hardest text to send is the honest one. A homeowner with no heat does not want to hear that you are booked until Thursday, but they would rather hear it now than wait for a callback that never comes.",
          "Say the first window you have, and say what to do until then: close off rooms, use space heaters away from curtains, and call back if anyone in the house feels unwell. That advice costs nothing and shows you know the trade.",
          "Then give the choice: wait for your window, or take the name of a company that can come tonight. Sending one job away often keeps that customer for the next one, and it keeps your name out of a bad review.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach sets up the text back for HVAC companies. We write both seasonal messages, put them on your main number, send a follow-up when the caller replies, and keep the thread in one inbox with the lead saved.",
          "The plan is $297 a month with no setup fee and no long contract. You keep your number, your website and your data, and we do not sell ad spend.",
          "The [HVAC marketing](/hvac-marketing) page covers the rest of the work, including the pages for no-heat and no-cool searches.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "Should the text mention a price?",
        a: "No. A text cannot see the system. Say you will confirm after a visit or a short call.",
      },
      {
        q: "What if the caller says it is an emergency?",
        a: "Call back first, and call now. Keep them on the line, not in a text thread. The text back only exists to buy those first few minutes.",
      },
      {
        q: "Can I use one message all year?",
        a: "You can, but two messages work better. No heat and no cooling are different fears, and a message that names the one the caller has reads more like a person.",
      },
      {
        q: "Does a text back replace an answering service?",
        a: "No. A text back replies. It does not answer a question out loud. Many HVAC companies use a text first and a call second, which is enough for most calls.",
      },
      {
        q: "Will this help me rank on Google?",
        a: "No. A text back helps you convert calls you already get. Ranking comes from your profile, your pages and your reviews, which is separate work.",
      },
    ],
    sources: [
      {
        label: "Stop unwanted robocalls and texts: consent before autodialed or prerecorded calls and texts to wireless numbers, written consent for commercial texts, oral consent for informational texts, and the right to opt out",
        publisher: "Federal Communications Commission",
        url: "https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts",
      },
    ],
    relatedPages: [
      { label: "HVAC marketing", href: "/hvac-marketing" },
      { label: "Missed-call text automation", href: "/services#missed-call-text-back" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: ["missed-call-text-back-for-plumbers", "missed-call-text-back-for-roofers", "hvac-marketing-ideas"],
  },
  {
    slug: "missed-call-text-back-for-roofers",
    published: true,
    market: "All markets",
    marketHref: "/services#missed-call-text-back",
    trade: "Roofing",
    tradeHref: "/roofing-company-marketing",
    title: "Missed Call Text Back for Roofers",
    description:
      "A storm fills the phone and you are on a roof. Here is the text-back message for roofers, what to ask, and how to sort a real leak from a price shopper.",
    h1: "Missed call text back for roofers: hold the storm callers until you call back",
    dek: "After a storm, the phone rings faster than anyone can answer. A short text keeps the caller from hiring the next crew on the list.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 6,
    takeaways: [
      "Storm weeks bring more calls than any crew can answer, so a reply in the first minute matters most.",
      "Ask one sorting question: active leak, estimate, or insurance paperwork.",
      "Ask for two photos and the address, and you can price the visit before you drive.",
      "FCC rules require consent before an autodialed or prerecorded text to a wireless number.",
    ],
    sections: [
      {
        id: "storm",
        h2: "Storm weeks are a race you can lose politely",
        paras: [
          "A hail storm can triple your calls in an afternoon. Your crews are on roofs, the office phone is ringing, and every caller has the same three questions: can you come, when, and will insurance cover it.",
          "Most roofers handle this by calling back in the evening. By then many homeowners have booked an inspection with someone who replied first. Nothing in that story is unusual, and nothing in it is a marketing problem. It is a phone problem.",
          "A missed call text back replies the moment a call rings out. It does not inspect a roof or quote a job. It keeps the lead in your phone until a person can answer.",
        ],
      },
      {
        id: "message",
        h2: "The message that fits a roofing call",
        paras: [
          "Roofing calls arrive in three kinds: water is coming in now, the roof is old and needs a price, or an insurance claim is already open. One question sorts them.",
          "\"Hi, this is Mia at Summit Roofing. Sorry we missed your call. Is water coming in right now, or are you looking for an estimate? Reply with your address and a photo if you can, and we will call you back today.\"",
          "If you work insurance claims, add one line: \"If you have a claim number, send it and we will pull it up before we call.\" That tells the homeowner you know the process, and it saves ten minutes on the phone.",
        ],
      },
      {
        id: "sort",
        h2: "Sort the caller before you drive",
        paras: [
          "Two photos and an address change the visit. A photo of the ceiling stain tells you whether this is a repair or a replacement conversation. A photo of the roof from the ground tells you the pitch and the material.",
          "Ask one more question in the same text if you need it: how old is the roof. A homeowner who says twenty-five years is ready for a replacement talk. One who says three years is a repair or a warranty call.",
          "Then set the next step in the text. \"I can be there between 2 and 4 today\" beats \"we will be in touch\". The first one holds the job.",
        ],
      },
      {
        id: "rules",
        h2: "Quiet hours and consent",
        paras: [
          "Storm season runs late. Send the reply inside the hours you can actually work, and say when you will call. If you do run storm hours, put them on your profile and your site so the promise matches.",
          "The [FCC's guide to robocalls and texts](https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts) says a caller must get oral or written consent before an autodialed or prerecorded call or text to a wireless number. It also says commercial texts need written consent, informational texts may rely on oral consent, and a person can opt out at any time.",
          "Text only people who called you, honor a STOP reply at once, and keep the thread with the lead. This is not legal advice. Ask a lawyer in your state before storm season.",
        ],
      },
      {
        id: "setup",
        h2: "Set it up before the next storm",
        paras: [
          "Do this on a quiet week, not the morning after hail.",
        ],
        bullets: [
          "Use the number that is on your truck, your yard sign and your Google Business Profile.",
          "Write the storm message and a calmer off-season message.",
          "Set quiet hours and the first callback window your office can keep.",
          "Ring your own number from a cell phone and read the text as a homeowner.",
          "Count missed calls, texts, replies and booked inspections each month.",
        ],
      },
      {
        id: "after",
        h2: "Where the text goes after the storm",
        paras: [
          "Storm calls pile up in a text thread, and a thread is not a pipeline. Copy every lead into one list the day you get it: name, address, what the message said and the next step.",
          "Then work the list in order of water. An active leak goes first. An estimate on an old roof goes second. An insurance question with a claim number goes third, because those take the longest on the phone.",
          "Ask everyone for photos at the same time. When the photos come back, you can group the inspections by street and save a day of driving.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach sets this up for roofing companies. We write the storm message and the off-season message, put them on your main number, follow up when the caller replies, and keep the address, the photos and the notes in one inbox.",
          "The plan is $297 a month with no setup fee and no long contract. You keep your number, your website and your data. We do not sell ad spend or storm leads.",
          "The [roofing marketing](/roofing-company-marketing) page covers the pages and profile work that bring the calls in the first place.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "Should a roofer text back after every missed call?",
        a: "Reply to people who called your business. Skip known sales callers and wrong numbers. A short, personal text to a real homeowner costs little and can save the job.",
      },
      {
        q: "What if the caller sends photos of a leak?",
        a: "Keep them with the lead. Photos tell you whether to send a repair crew or an estimator, and they are useful later if the job goes to an insurance claim.",
      },
      {
        q: "Can the text mention insurance?",
        a: "Yes, in plain words. Say you work with insurance claims and ask for the claim number. Do not promise that the insurer will pay.",
      },
      {
        q: "Is a text back enough during a storm?",
        a: "No. It holds the caller for a short time. You still need someone to call back and book the inspection. The text only buys that window.",
      },
    ],
    sources: [
      {
        label: "Stop unwanted robocalls and texts: consent before autodialed or prerecorded calls and texts to wireless numbers, written consent for commercial texts, oral consent for informational texts, and the right to opt out",
        publisher: "Federal Communications Commission",
        url: "https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts",
      },
    ],
    relatedPages: [
      { label: "Roofing company marketing", href: "/roofing-company-marketing" },
      { label: "Missed-call text automation", href: "/services#missed-call-text-back" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: ["missed-call-text-back-for-hvac", "missed-call-text-back-for-plumbers"],
  },
  {
    slug: "what-a-missed-call-text-back-costs",
    published: true,
    market: "All markets",
    marketHref: "/services",
    trade: "Lead follow-up",
    tradeHref: "/services#missed-call-text-back",
    title: "What a Missed Call Text Back Costs",
    description:
      "Three ways to buy a missed call text back, what each one includes, and how to work out the real monthly cost for a small contracting business.",
    h1: "What a missed call text back costs, and what you get for the fee",
    dek: "The price depends less on the text than on who writes it, who watches the replies and what happens after the caller answers.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 6,
    takeaways: [
      "There are three ways to buy it: a phone app add-on, a standalone tool, or a service that runs it for you.",
      "The cost changes with included texts, extra numbers, follow-up and who writes the messages.",
      "Compare the monthly fee with the profit on one average job, not with the cost of a coffee.",
      "Ask who owns the number before you sign anything.",
    ],
    sections: [
      {
        id: "three-ways",
        h2: "The three ways to buy it",
        paras: [
          "Most contractors end up with one of three setups. They are not the same product, so the prices are not comparable.",
          "**A phone app add-on.** Your existing business phone service adds an automatic reply to missed calls. It is the cheapest option, often a few dollars per user each month. You get one fixed message and a log of the texts. Nobody writes it for you and nobody follows up.",
          "**A standalone tool.** A separate service sends the text, adds a booking link and stores the replies. Plans usually include a set number of texts and charge for extra. You still write the message and answer the replies.",
          "**A service that runs it.** Someone writes the messages, connects your number, watches the replies and reports what came in. This is the most expensive of the three and the least work for you. It is what we do at Renov Reach.",
        ],
      },
      {
        id: "price-drivers",
        h2: "What changes the price",
        paras: [
          "Two contractors can pay very different amounts for what sounds like the same thing. These are the parts that move the number:",
        ],
        bullets: [
          "How many texts are included, and what an extra text costs.",
          "How many numbers or users you connect. A second location usually costs more.",
          "Whether picture messages are included, since roofing and remodeling calls often arrive with photos.",
          "Whether follow-up is included, or only the first reply.",
          "Whether someone writes and tests the messages, or you do it yourself.",
          "One-time setup fees and carrier checks for a new texting number.",
        ],
      },
      {
        id: "ask",
        h2: "Five questions before you pay",
        paras: [
          "Ask these on the demo call, and write the answers down. A seller who cannot answer them is selling a demo, not a working system.",
        ],
        bullets: [
          "Can the caller reply, and where does that reply land?",
          "Does it follow a quiet-hours schedule, and can I change it myself?",
          "Who owns the number if I leave, and how do I take the history with me?",
          "What happens when the included texts run out?",
          "Is there a contract, and how much notice do I give to stop?",
        ],
      },
      {
        id: "value",
        h2: "Judge the fee against one job",
        paras: [
          "Do the math with your own numbers. Write down the profit on your average job, not the price you charge. Then ask how many extra jobs a month the text back would need to bring in to cover the fee.",
          "For most trades the answer is less than one. That is the honest test. If a plan costs about the profit on a small repair, one saved call a month pays for it. If it costs the profit on a full kitchen, look at a cheaper setup first.",
          "Then check the number a month later. If the texts go out and nobody replies, the message is wrong. If people reply and nobody calls them back, the service is not doing the follow-up you paid for.",
        ],
      },
      {
        id: "no-budget",
        h2: "What to do with no budget",
        paras: [
          "You can test the idea before you pay anything. Turn on the auto-reply in your phone app, write one message and use it for a month.",
          "Count how many callers reply. If the replies come in and you answer them, the habit works and a paid setup adds the follow-up. If nobody replies, the message is the problem, and a new tool will not fix it.",
          "The test also tells you what to ask a seller. You will know how many texts you send, what callers ask and where the replies get lost, so a demo call stops being a sales pitch and starts being a comparison.",
        ],
      },
      {
        id: "renov-reach",
        h2: "What Renov Reach charges",
        paras: [
          "Our price is $297 a month with no setup fee and no long contract. That covers the messages, the setup on your number, the follow-up when a caller replies, and one inbox with the lead saved.",
          "You keep your phone number, your website and your data. We do not sell ad spend or paid leads, so there is no second invoice. If you already pay for a phone app that sends one fixed text, we can keep it and add the parts it is missing.",
          "The [services page](/services#missed-call-text-back) shows what is included, and the [pricing page](/pricing) has the full plan.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a free way to do this?",
        a: "Sometimes. Some business phone plans include an auto-reply at no extra cost. It sends one fixed message and does not follow up. That is enough for a very small shop.",
      },
      {
        q: "Do I pay per text?",
        a: "It depends on the seller. Some plans include a set number of texts, and some charge per message. Ask before you compare two prices, or you may compare a full plan with a partial one.",
      },
      {
        q: "Is there usually a setup fee?",
        a: "Some services charge one for writing the messages or registering a new number. Ask what the setup covers. We do not charge one.",
      },
      {
        q: "Will a text back cost me more than it brings in?",
        a: "Not if you track it. Compare the monthly fee with the profit on one average job, then count replies and booked jobs for a month. If the count stays at zero, cancel and fix your phone process instead.",
      },
    ],
    sources: [
      {
        label: "Stop unwanted robocalls and texts: consent rules for texts to wireless numbers and the right to opt out",
        publisher: "Federal Communications Commission",
        url: "https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts",
      },
    ],
    relatedPages: [
      { label: "Missed-call text automation", href: "/services#missed-call-text-back" },
      { label: "The $297 plan", href: "/pricing" },
      { label: "Contractor SEO", href: "/contractor-seo" },
    ],
    related: ["missed-call-text-back-for-plumbers", "contractor-website-not-getting-leads"],
  },
  {
    slug: "how-to-get-kitchen-remodel-leads",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Remodeling",
    tradeHref: "/home-service-business-marketing",
    title: "How to Get Kitchen Remodel Leads",
    description:
      "Where kitchen remodel leads come from, the page that earns the call, and how to sort real projects from price shoppers. A plain guide for remodelers.",
    h1: "How to get kitchen remodel leads without buying shared leads",
    dek: "Most kitchen jobs start with a neighbor, a search or a page you already own. The work is making each one easy to act on.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 6,
    takeaways: [
      "Referrals, your Google Business Profile and a kitchen page on your own site are the three sources you control.",
      "A kitchen page needs your own photos, a real price range and a plain description of your process.",
      "Ask four questions before you drive: scope, budget range, timeline and who decides.",
      "Reply fast, follow up once, and write down where each lead came from.",
    ],
    sections: [
      {
        id: "sources",
        h2: "Where kitchen leads really come from",
        paras: [
          "A shared lead service sells the same homeowner to several contractors. You pay for the name whether or not you win the job, and the homeowner is usually collecting three quotes. That is not a lead problem you can win by bidding faster. It is a different game.",
          "The leads you control come from three places. Past customers and neighbors who already trust you. Your Google Business Profile, where a homeowner searches \"kitchen remodeler near me\" and picks from the map. And your own website, where the kitchen page answers the questions a homeowner has before calling.",
          "All three reward the same habit: being easy to find, easy to check and easy to contact.",
        ],
      },
      {
        id: "page",
        h2: "Build the one page that earns the call",
        paras: [
          "A page called \"Services\" with a bullet list cannot match a search for a kitchen remodel. Google's [Search Essentials](https://developers.google.com/search/docs/essentials) says to use the words people search with in the title and the main heading. That means a page about kitchens, with kitchens in the heading.",
          "Put these on it, in this order: photos of kitchens you finished, what a typical project includes, the range you usually work in and what changes it, how long it takes, and what the first two weeks look like. Then a form that asks for a phone number and lets the homeowner add a photo of the space.",
          "Do not use stock photos. A homeowner comparing three remodelers can tell the difference in one second, and your own slightly imperfect job photo is the proof.",
        ],
      },
      {
        id: "qualify",
        h2: "Ask four questions before you drive",
        paras: [
          "A kitchen lead is not qualified until you know four things. The scope, the budget range, the timeline and who makes the decision. Ask them on the phone, in that order, and you will stop spending evenings on quotes that were never going to happen.",
          "Ask about budget in ranges, not one number. \"Most of our kitchens land between these two figures, and here is what moves it up or down\" gives the homeowner a way to answer honestly.",
          "If the answer is \"we are thinking about it next year\", say so kindly and diarise a call in three months. That is a real lead, just not this month's.",
        ],
      },
      {
        id: "speed",
        h2: "Reply fast and follow up once",
        paras: [
          "A homeowner who fills in a form on Saturday morning is talking to three remodelers by Monday. The first useful reply usually sets the shortlist.",
          "Answer the form the same day. If you are on a job, a missed call text back keeps the caller with you until you can ring. Then follow up once, on a date you named, and leave it if there is no answer.",
          "Keep the lead in one place: name, address, scope, budget range, next step and date. A notebook works. A lost note does not.",
        ],
      },
      {
        id: "pages",
        h2: "The pages a remodeler needs",
        paras: [
          "One kitchen page is a start, not a site. A homeowner planning a bathroom does not read the kitchen page, and a homeowner planning an addition does not either.",
          "Build four pages: kitchen, bathroom, whole-home and additions. Each one gets its own photos, its own range and its own timeline. Link them to each other with a sentence that makes sense, not a menu.",
          "Then add one page about your process. It answers the question every serious homeowner asks before a deposit: who will be in my house, how long will it take, and what am I signing.",
        ],
      },
      {
        id: "measure",
        h2: "Measure which source paid",
        paras: [
          "Ask every new customer how they found you, and write the answer next to the job. After three months you will know whether the kitchen page, the profile or the neighbor brings the work.",
          "Then spend your time on the source that pays. If the page brings visits but no forms, the page is the problem, not the market. If the profile brings calls you miss, the phone is the problem.",
          "The [home service marketing](/home-service-business-marketing) page covers the full plan for remodelers.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "Are paid lead services worth it for kitchen remodels?",
        a: "Usually not for full kitchens. Shared leads go to several contractors at once, and homeowners use them to collect quotes. A referral or a search visitor is further along before they contact you.",
      },
      {
        q: "How much should a kitchen page say about price?",
        a: "Give a range and explain what moves it: size, cabinets, layout changes, permits and finishes. A range filters out mismatched leads without turning your page into a quote.",
      },
      {
        q: "Do I need a separate bathroom page?",
        a: "Yes, if you sell bathroom remodels. One page per project type matches how people search, and it lets each page answer its own questions.",
      },
      {
        q: "How many photos do I need?",
        a: "Six to twelve finished kitchens is enough to start, each with one line about the job: the town, the size and what changed. Add new ones as you finish work.",
      },
    ],
    sources: [
      {
        label: "Google Search Essentials: use the words people search with in the page title and main heading",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Tips to improve local ranking: complete and accurate business information helps a profile show in local results",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
      },
    ],
    relatedPages: [
      { label: "Home service marketing", href: "/home-service-business-marketing" },
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: ["contractor-service-area-pages-without-doorway-pages", "contractor-website-not-getting-leads"],
  },
  {
    slug: "contractor-website-not-getting-leads",
    published: true,
    market: "All markets",
    marketHref: "/contractor-seo",
    trade: "Website",
    tradeHref: "/website-design-for-contractors",
    title: "Contractor Website Not Getting Leads",
    description:
      "Traffic but no calls usually means the page is unclear, slow or hard to act on. Check these five things before you pay for more visitors.",
    h1: "Contractor website not getting leads: five things to check first",
    dek: "More traffic will not fix a page that never asks for the call. Fix the page before you spend a dollar on ads.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    readMinutes: 6,
    takeaways: [
      "Test the contact form yourself every week. A form that sends mail nowhere is the most common quiet failure.",
      "The first screen must say what you do, where you work, and how to call.",
      "Google's Core Web Vitals thresholds are 2.5 seconds, 200 milliseconds and 0.1.",
      "Ask every caller how they found you, because most leads never fill in a form.",
    ],
    sections: [
      {
        id: "form",
        h2: "Start with the form",
        paras: [
          "Before you blame the market, send a test enquiry through your own form. Then check the inbox it goes to, including the spam folder, and call the number on the page.",
          "A form that sends mail to an address nobody reads is the most common quiet failure on a contractor site. The page looks fine, the visitor is happy, and the job never reaches you. Test it every Monday. It takes two minutes.",
          "Then count the fields. A name, a phone number and a short description of the job are enough. Every extra field loses a few people, and none of them help you quote.",
        ],
      },
      {
        id: "first-screen",
        h2: "The first screen has one job",
        paras: [
          "A visitor should know three things before scrolling: what you do, where you do it and how to reach you. Put a tap-to-call button in the top corner and keep it there.",
          "Write the heading in the words a customer uses. \"Kitchen and bath remodeling in Round Rock\" tells a homeowner they are in the right place. \"Crafting spaces, building dreams\" does not.",
          "Then show proof above the fold: a photo of your own work, your licence and insurance line, and a review count you can link to. Proof does more work than any headline.",
        ],
      },
      {
        id: "speed",
        h2: "The page has to load on a phone",
        paras: [
          "Google's [Core Web Vitals guide](https://web.dev/articles/vitals) sets three thresholds: largest contentful paint within 2.5 seconds, interaction to next paint at 200 milliseconds or less, and cumulative layout shift at 0.1 or less. A homeowner on a phone in a driveway will not wait for a hero video.",
          "Compress your photos before you upload them. One sharp photo of a finished job loads faster than a slider of five, and it looks more like a local business.",
          "Test the site on a phone using mobile data, not office wifi. That is the connection your customer has.",
        ],
      },
      {
        id: "trust",
        h2: "Proof a stranger can check",
        paras: [
          "A homeowner who has never heard of you checks four things: your licence, your insurance, your photos and your reviews. Put all four where they can be found in one scroll.",
          "Link the review section to your Google profile so the visitor can read the real thing. Do not write testimonials yourself, and do not use a stock photo of a model in a hard hat.",
          "Say where you work. A short line about the towns you cover answers the question every visitor has and helps your local search at the same time.",
        ],
      },
      {
        id: "track",
        h2: "Know what happens after the visit",
        paras: [
          "Most contractor leads never fill in a form. They call, or they mean to call and get distracted. Without a way to count calls, you cannot tell whether the page is broken or simply quiet.",
          "Use one number for the site and ask every caller how they found you. Write the answer next to the job. That simple habit tells you more than any dashboard.",
          "If the page gets visitors and the phone stays quiet, the page is asking for too little. Add one clear next step to every section, not just the top and the bottom.",
        ],
      },
      {
        id: "hour",
        h2: "If you have one hour",
        paras: [
          "Fix the form, then the phone. Send a test enquiry and check that it lands. Ring the number on the page from a phone that is not yours and see how long it takes to answer.",
          "Then read your first screen out loud. If it does not say what you do and where you work, rewrite the heading in the words a customer uses.",
          "Last, add one line of proof above the fold: your licence, your insurance or a photo of a finished job. That is an hour of work, and it usually does more for leads than a full redesign.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and maintains contractor websites that ask for the call. One page per service, your own photos, a tested form, a phone button that works and a page that loads on a phone.",
          "The plan is $297 a month with no setup fee and no long contract. It includes the site, hosting, edits and the text back when you cannot answer. You keep the domain and the content.",
          "The [website design](/website-design-for-contractors) page shows what is included, and the [contractor SEO](/contractor-seo) page covers the search work.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I buy ads if my site gets no leads?",
        a: "No. Ads send more people to the same page. Fix the form, the first screen and the phone button first, then spend. Otherwise you pay for visitors who leave.",
      },
      {
        q: "How many pages does a contractor site need?",
        a: "Start with a home page, one page per main service, a short about page, a contact page and a page for each town you really work in. Six to twelve pages covers most small contractors.",
      },
      {
        q: "Do I need a blog on my site?",
        a: "Not at first. A service page that answers real questions does more for leads. Add posts when you have questions worth answering in detail, like a storm, a permit change or a new service.",
      },
      {
        q: "Why does my site look fine but get no calls?",
        a: "Usually one of three things: the form is broken, the page never asks for the call, or the visitor cannot tell what you do in the first screen. Test all three before you change the design.",
      },
    ],
    sources: [
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
      {
        label: "Google Search Essentials: the technical requirements and key best practices",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: ["contractor-website-speed-core-web-vitals", "how-to-get-kitchen-remodel-leads", "electrician-marketing-ideas"],
  },
  {
    slug: "contractor-website-design-checklist",
    published: true,
    market: "All markets",
    marketHref: "/contractor-seo",
    trade: "Website",
    tradeHref: "/website-design-for-contractors",
    title: "Contractor Website Design Checklist",
    description:
      "A contractor website design checklist: the ten things that turn a visitor into a call, the order to fix them in, and the parts you can skip.",
    h1: "Contractor website design checklist: the ten things that win the call",
    dek: "A homeowner decides in a few seconds. These ten pieces do the work, and a good design stays out of the way.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 8,
    takeaways: [
      "A tap-to-call number in the header of every page beats any design choice.",
      "Write each service page the way you explain the job in a driveway: what it includes, how long it takes, what changes the price.",
      "Photos of your own finished jobs do more than a slider of stock images.",
      "Test the quote form every week. A form that sends mail nowhere is the most common quiet failure.",
    ],
    sections: [
      {
        id: "start",
        h2: "Start with the phone, not the colours",
        paras: [
          "A contractor site has one job: turn a search into a call or a quote request. Everything else is decoration. So before you look at templates, look at where a visitor can act. There should be three places on every page: the header, the end of each service section and the bottom of the page. This contractor website design checklist starts there, with the call button, before it touches colour or layout.",
          "Most contractor sites we look at have one. The phone number sits in the footer, inside a picture, or on a contact page two clicks away. The site may look good, but it asks a homeowner who is standing in a leaking kitchen to go looking for the number.",
          "Fix that placement first. It costs nothing and it changes more than a redesign.",
        ],
      },
      {
        id: "ten-point",
        h2: "The ten-point checklist",
        paras: [
          "Here is the short version of the contractor website design checklist. Check your own site against each line and count the misses.",
        ],
        bullets: [
          "A tap-to-call number in the header of every page, on desktop and on mobile.",
          "A first screen that names your trade and the towns you cover in plain words.",
          "A page for each main service, with what the job includes and what it costs to start.",
          "Photos of your own finished work, one per job, with the town named.",
          "Your licence, insurance and warranty stated in one line near the top.",
          "Two or three real Google reviews next to the call button, linked to your profile.",
          "A quote form with four fields or fewer that reaches an inbox you check daily.",
          "A page that loads in about three seconds on a phone using mobile data.",
          "The same business name, phone number and service area as your Google Business Profile.",
          "One clear next step at the end of every page.",
        ],
      },
      {
        id: "first-screen",
        h2: "The first screen names the trade and the towns",
        paras: [
          "A visitor works out two things in the first second: do you do my job, and do you work where I live. Write the heading in the words they use. \"Kitchen and bath remodeling in Round Rock and Georgetown\" answers both questions. \"Building dreams, one home at a time\" answers neither.",
          "Keep the first screen simple: heading, one line of detail, a phone button and one photo. No video, no slideshow that moves, no cookie banner over the number.",
          "Put the form below the first screen, not on top of it. People who want to call should never have to close something first.",
        ],
      },
      {
        id: "services",
        h2: "One page per service, written like a job",
        paras: [
          "Each main service needs its own page. On it, answer the questions you already answer on every estimate:",
        ],
        bullets: [
          "What the job includes, step by step.",
          "How long it usually takes from first visit to finished work.",
          "What changes the price, such as size, materials or access.",
          "What you do not do, so the wrong caller filters themselves out.",
          "Two or three photos from real jobs of that type.",
        ],
      },
      {
        id: "photos",
        h2: "Photos of your own work",
        paras: [
          "A homeowner cannot inspect your last job, so your photos stand in for it. Clear, well-lit phone photos of finished work beat a stock image of a model in a hard hat every time. Before-and-after pairs work even better, because they show the work you did rather than the result alone.",
          "Name the town on each photo and keep the set current. Ten recent jobs say more than forty photos from 2019.",
          "Compress the images before you upload them. One sharp photo that loads fast beats five that load slowly.",
        ],
      },
      {
        id: "proof",
        h2: "Proof next to the button",
        paras: [
          "Trust does not live on a testimonials page nobody visits. Put three real Google reviews where people decide: near the call button, near the form and on the main service page.",
          "Link the review section to your Google profile. A visitor can then read every review, including the ones that are not perfect, and that honesty helps you. Never write a review yourself and never offer a discount for one.",
          "Add the credentials a homeowner checks anyway: licence number, insurance, warranty and years in business. One line, near the top, in small type is enough.",
        ],
      },
      {
        id: "form",
        h2: "A quote form that reaches you",
        paras: [
          "Not everyone wants to call. Some people browse at night and would rather send a short message. Keep the form to four fields: name, phone, the service and a short note about the job.",
          "Then test it. Send a test enquiry once a week and check the inbox it lands in, including spam. A form that quietly stopped working is the most common failure we find on contractor sites, and nobody notices until a slow month.",
          "Send leads to an address you read on your phone, and show a clear thank-you message so the visitor knows it worked.",
        ],
      },
      {
        id: "speed",
        h2: "It loads on a phone signal",
        paras: [
          "Your customer is often on a phone in a driveway with one bar of signal. Google's [Core Web Vitals guide](https://web.dev/articles/vitals) sets the test: the largest image should draw within 2.5 seconds, the page should respond within 200 milliseconds and the layout should not jump while it loads.",
          "The usual causes are simple: photos uploaded straight from a camera, a hero video, five plugins that each load a script, or cheap hosting. Compress the photos and remove the video and you fix most of it.",
          "Test with mobile data, not office wifi. Your customer does not have office wifi.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "Some features look useful and quietly cost you calls:",
        ],
        bullets: [
          "A slider on the first screen. It hides the phone number and most visitors never see the second slide.",
          "Stock photos of models in hard hats. They tell a homeowner nothing about your work.",
          "A chat bubble nobody answers. It is worse than no chat at all.",
          "Forty city pages with the same text and a new town name. Google's [Search Essentials](https://developers.google.com/search/docs/essentials) asks for pages made to help people, and these are not.",
          "A blog with three posts from 2022. Either keep it current or take it down.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "If you have an hour, fix the phone button and the form. Ring the number on the page from a phone that is not yours, then send a test enquiry and confirm it reached you.",
          "If you have a day, rewrite the first screen and the main service page in the words a customer uses. Add three real reviews and four photos of your own work.",
          "If you have a month, compress the photos, drop the slider, add a page for each service and bring your Google Business Profile in line with the site. That order puts the cheapest fixes first.",
        ],
      },
      {
        id: "before-ads",
        h2: "Run this contractor website design checklist before you pay for ads",
        paras: [
          "A new site does not fix a quiet phone on its own. Run this contractor website design checklist on the pages you already have, then decide what to rebuild. Most owners find that two or three fixes carry most of the gain: a tap-to-call button at the top, a form that really delivers, and photos of their own jobs.",
          "Start with one service page, not the home page. Open it on a phone, time how long it takes to show your phone number, and send a test enquiry from the form. If the number is hard to find or the form does not arrive, no amount of new design will help yet. The [contractor service page SEO checklist](/blog/contractor-service-page-seo-checklist) goes deeper on that page.",
          "Then check the speed. A page that looks clean on office wifi can still fail on one bar of signal. The [contractor website speed guide](/blog/contractor-website-speed-core-web-vitals) shows what to remove first. Compress photos, drop the hero video and take out any plugin you do not use.",
          "Last, line the site up with your Google Business Profile. Same business name, same phone number, same towns. If a homeowner calls the number on the map and reaches a different site, they hesitate. That match is part of the checklist too, and it costs nothing to fix.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds contractor sites around this checklist: one page per service, your own photos, a tested form, a tap-to-call button on every page and a page that loads on a phone.",
          "The plan is $297 a month with no setup fee and no long contract. It includes the site, hosting, edits, the text back when you cannot answer the phone, review requests and one inbox for every lead. You keep the domain and the content.",
          "The [website design for contractors](/website-design-for-contractors) page shows what is included. If the site is fine and the phone is still quiet, start with [contractor website not getting leads](/blog/contractor-website-not-getting-leads).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How many pages does a contractor website need?",
        a: "Most small contractors do well with six to twelve pages: a home page, one page per main service, a project gallery, a short about page, a contact page and a page for each town you really work in. Each page needs a clear job and real content, not a set number.",
      },
      {
        q: "How much does a contractor website cost?",
        a: "A custom site from a design agency is usually a four-figure project plus hosting and edits after that. Renov Reach charges $297 a month with no setup fee and no long contract, and that covers the site, hosting and edits. Wix or Squarespace is cheaper at the start if you build it yourself.",
      },
      {
        q: "Should I put prices on the site?",
        a: "Exact prices rarely work for contractors, because most jobs depend on size, materials and access. Instead, explain what changes the price and describe how your quote works. Someone who understands the range is less likely to waste your time.",
      },
      {
        q: "Is a phone number in the header enough?",
        a: "Not on its own. Add a quote form for people who do not want to call, and repeat the phone number at the end of long sections. Also make sure the number is text, not part of an image, so a phone can tap it and Google can read it.",
      },
      {
        q: "Do I need a blog for my site to rank?",
        a: "No. Service pages, a complete Google Business Profile and real reviews do more for a contractor. Add posts when you have questions worth answering in detail, such as a storm, a permit change or a new service.",
      },
    ],
    sources: [
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
      {
        label: "Google Search Essentials: the technical requirements and key best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Forms tutorial: labelling controls so people can complete a form",
        publisher: "W3C Web Accessibility Initiative",
        url: "https://www.w3.org/WAI/tutorials/forms/labels/",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "contractor-website-not-getting-leads",
      "contractor-website-speed-core-web-vitals",
      "how-to-get-kitchen-remodel-leads",
      "contractor-service-page-seo-checklist",
      "google-business-profile-for-contractors",
    ],
  },
  {
    slug: "how-to-get-more-pest-control-customers",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Pest Control",
    tradeHref: "/home-service-business-marketing",
    title: "How to Get More Pest Control Customers",
    description:
      "A pest control owner's plan for more booked jobs: the map profile, the pest pages, the plan sale and the follow-up that turns one treatment into a year.",
    h1: "How to get more pest control customers without buying shared leads",
    dek: "Most pest calls start with a pest, not with your company name. These eight fixes put you in front of that search.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 8,
    takeaways: [
      "A homeowner searches the pest, not the trade. Write one page per pest, in the words they use.",
      "The map profile brings more pest calls than the website. Fill every field, add services and post photos of real jobs.",
      "One treatment is a one-time sale. Sell the plan, and say in plain words where the plan stops.",
      "A missed call is a lost route. Text back in under a minute and you keep the job your competitor answers second.",
    ],
    sections: [
      {
        id: "pest-first",
        h2: "The search starts with a pest, not with your company",
        paras: [
          "Nobody wakes up wanting pest control. They wake up to droppings under the sink, wings on a windowsill or a wasp nest over the door. So the first search is about the pest: what it is, whether it is serious and what it costs to stop it.",
          "If your only page says \"pest control services,\" you are waiting for a search that happens later, after the homeowner has already picked a name. You want to be the name they find while they are still working out what they have.",
          "That changes what you write and where you point your time. Not more posts about your company. Pages that answer the pest question, in the words a worried homeowner types.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Here is the short version. Score your own setup against each line.",
        ],
        bullets: [
          "Your Google Business Profile uses the pest control category, lists every treatment you offer and shows real hours.",
          "One page per pest: termites, bed bugs, cockroaches, rodents, ants, wasps, mosquitoes, fleas.",
          "Each pest page says what the signs are, what the treatment includes, how long it takes and what changes the price.",
          "Each of those pages links to the town pages and to the plan page.",
          "A page that sells your recurring plan, separate from the one-off treatment page.",
          "A review request after every visit, sent from the truck, not from the office a week later.",
          "A text back within a minute when a call goes unanswered, with a booking link.",
          "Photos of your own trucks, techs and treatments on the profile, added every week.",
        ],
      },
      {
        id: "map",
        h2: "Win the map before you touch the website",
        paras: [
          "Pest searches are urgent and close to home, so Google answers most of them with the map pack first. The map is built from your Business Profile, not from your site, and it is free to fix.",
          "Start with the category. Set pest control as the main category and add the extras that match your work. Then open the services list and put in every treatment you sell, with a short price note or a range where you can. Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) are strict about names and addresses: use the name on your licence, not a keyword, and do not use a virtual office you do not staff.",
          "Then add photos that prove you are a real company in that town: trucks with your name, a tech at a door, a treated crawlspace with the job named. Ten new photos a month does more than one big upload in January.",
          "Check the hours. If you do not answer at 2am, do not claim 24 hours. A homeowner who calls a false 24-hour line and gets voicemail calls the next company and never comes back.",
        ],
      },
      {
        id: "pest-pages",
        h2: "One page per pest, written for the symptom",
        paras: [
          "A pest page has one job: let a scared homeowner decide you know what you are doing. Write it in this order.",
        ],
        bullets: [
          "The sign they are looking at, in the first line.",
          "What it usually means, and how urgent it is. Say plainly when it is not urgent.",
          "What your treatment includes: the product type, the number of visits, the follow-up window.",
          "How long a normal job takes, from call to finished treatment.",
          "What changes the price: square footage, number of structures, access, the pest.",
          "What the homeowner should do before you arrive, and what to do after.",
          "Three photos from real jobs of that pest.",
        ],
      },
      {
        id: "season",
        h2: "Publish on the pest calendar",
        paras: [
          "Pest demand is seasonal and predictable. Write and publish ahead of the season, not during it, because a page needs weeks before it ranks.",
        ],
        bullets: [
          "Late winter: termite swarm season, before the first swarm.",
          "Early spring: ants, and mosquito plan sign-ups before the first warm weekend.",
          "Late spring to summer: wasps and mosquitoes at their peak.",
          "Early autumn: rodents moving in, and the first mice-in-the-house searches.",
          "Any time: bed bugs, which follow travel and do not keep a season.",
        ],
      },
      {
        id: "plan",
        h2: "Sell the plan, not the one-off",
        paras: [
          "A one-off treatment pays for the truck. A plan pays for the year, and it keeps the customer off the phone with your competitor next spring. So build a page that sells the plan on its own, separate from the page that sells a single treatment.",
          "On that page, say exactly what the plan covers: how many visits, the inside and outside work, the callback window between visits, what happens if the pest comes back. Then say where the plan stops. A plan that sounds unlimited invites the argument you cannot win in month four.",
          "Show the price or the starting price. Pest control is a recurring charge, and a homeowner comparing two companies will pick the one that told them the number without a phone call.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews from plan customers, all year",
        paras: [
          "Reviews are the second thing a homeowner checks after the map, and plan customers are the best source, because you see them four times a year. Ask after the first visit, when the problem clearly stopped, and ask again after a renewal.",
          "Send the request by text before the tech leaves the driveway. A link that opens the review box directly gets far more responses than an email that arrives on Tuesday.",
          "Reply to every review, including the bad ones, in two lines: what happened and what you did. Never buy reviews, never write one yourself and never offer a discount for one. Google removes fake reviews and the penalty lands on the profile you need.",
        ],
      },
      {
        id: "missed-call",
        h2: "The missed call is where the route leaks",
        paras: [
          "Pest calls are short and urgent. The homeowner with a wasp nest over the front door calls three companies in ten minutes and books the first one that answers. If your techs are under a house, those calls go unanswered at exactly the busiest hour.",
          "An automatic text back fixes most of this. The caller gets a message in under a minute with your name, a short line about the pest and a link to book a visit. Because they texted first, you also get a number you can call back the moment the job ends.",
          "Set the text to go out in under 60 seconds, and keep it short. Long messages read like marketing and get ignored.",
        ],
      },
      {
        id: "neighbours",
        h2: "Work the street you just treated",
        paras: [
          "Pests do not stop at a fence. The house next door to a rodent or cockroach job has the same problem, on the same weekend, at the same level of worry. That makes the street you just left your cheapest market.",
          "Leave a door hanger with your name, the pest you treated and a booking code, and put the same street in your Google Business Profile post that week. When someone on that street searches the pest, your name already looks familiar.",
          "The same idea works one level up: property managers, realtors and restaurants. A single restaurant account can be worth more than a month of one-off house calls, and it renews without a new ad.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "Some of the loudest advice costs money and brings the wrong caller:",
        ],
        bullets: [
          "Shared leads from a marketplace. You pay for the same phone number as three competitors, and the homeowner picks on price.",
          "Paying for a listing on a directory that also sells the lead back to you.",
          "Forty town pages with the same words and a new town name. Google's [Search Essentials](https://developers.google.com/search/docs/essentials) ask for pages made to help people.",
          "Scare copy that promises a pest-free home forever. It is the fastest way to a complaint, and in some states a licensing problem.",
          "Coupons that teach customers to wait for the next discount instead of booking now.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "If you have an hour, fix the profile: category, services, hours, ten photos. Then call your own number from a phone that is not yours and see what a customer hears.",
          "If you have a week, write the three pest pages you get asked about most, and add a plan page with a real price. Link each pest page to the town pages you already have.",
          "If you have a month, add the seasonal pages before the season, set the text back live and start asking for a review at every visit. That order puts the free wins first and the writing last, because the writing takes the longest to pay off.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds the site and the follow-up that pest companies need: one page per pest, town pages with real content, a plan page, the text back when you cannot answer, review requests after every visit and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. You keep the domain and the content. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service business marketing](/home-service-business-marketing) page shows what is included. If your site gets visits and no calls, read [contractor website not getting leads](/blog/contractor-website-not-getting-leads) first.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get more pest control customers?",
        a: "Fix the map profile first, because most pest searches are answered with the map. Then write one page per pest in the words homeowners use, sell a recurring plan with a clear price, ask for a review after every visit and text back every missed call within a minute.",
      },
      {
        q: "How long does pest control SEO take?",
        a: "The map profile can move in a few weeks, mostly from reviews, photos and a correct category. A new pest page usually takes two to four months before it earns steady visits, and competitive pest terms in a big metro take longer. Anyone who promises page one in a month is guessing.",
      },
      {
        q: "Is a pest control blog worth the time?",
        a: "Only if each post answers a pest question someone actually searches, with a link to the treatment page for that pest. Ten posts like that beat fifty posts about company news. If you would rather spend the hours on the profile and the plan page, do that first.",
      },
      {
        q: "Should I buy leads from Angi, Thumbtack or HomeAdvisor?",
        a: "They can fill a slow week, but you are paying for a phone number that several companies also get, so the homeowner picks on price. Use them as a stopgap, not a plan, and never let a bought lead replace your own map and page work.",
      },
      {
        q: "How many Google reviews does a pest control company need?",
        a: "There is no number that wins. What matters is that reviews keep arriving and that recent ones are visible, so a homeowner sees activity this month rather than two years ago. Ten new reviews a month beats a hundred from 2023.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address and hours rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the technical requirements and key best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "pest-control-seo-checklist",
      "garage-door-repair-marketing-ideas",
      "contractor-website-not-getting-leads",
    ],
  },
  {
    slug: "pest-control-seo-checklist",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Pest Control",
    tradeHref: "/contractor-seo",
    title: "Pest Control SEO Checklist",
    description:
      "A pest control SEO checklist: the map profile, the pest pages, the seasonal posts and the technical fixes, in the order that moves rankings.",
    h1: "Pest control SEO checklist: what moves the map and the calls",
    dek: "Pest control SEO is not a list of tricks. It is a profile, a set of pest pages and a review habit, done in the right order.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-30",
    readMinutes: 8,
    takeaways: [
      "Most pest searches are answered with the map pack. The profile is the first thing to fix and the cheapest.",
      "One page per pest and one page per town you really work in. Not forty pages with the same words.",
      "Reviews that keep arriving this month matter more than a big total count.",
      "Speed, headings and a working contact form come before any paid tool.",
    ],
    sections: [
      {
        id: "two-places",
        h2: "You rank in two places, and the map comes first",
        paras: [
          "On a pest search, Google shows the map pack above the ordinary results. The map is not built from your website. It is built from your Business Profile: category, services, hours, photos, reviews and how close you are to the person searching.",
          "So pest control SEO is two jobs. Fix the profile so you show up on the map. Then build pages so you also show up in the results under it, for the homeowner who scrolls past the map.",
          "Companies lose months on the second job while the first one is still broken. Start with the map.",
        ],
      },
      {
        id: "ten-point",
        h2: "The ten-point checklist",
        paras: [
          "Check your own setup against each line and count the misses.",
        ],
        bullets: [
          "Main category set to pest control, with the right extras for your work.",
          "Every treatment you sell listed under Services, with a price note where you can.",
          "Real hours, and a phone number that a person answers in business hours.",
          "Ten new photos a month of trucks, techs and treated spaces.",
          "A review request after every visit, and a reply to every review.",
          "One page per pest, each linked to the plan page and to the town pages.",
          "One page per town you actually work in, with local detail, not a copy of the last one.",
          "The same name, address and phone on the site, the profile and the main directories.",
          "A page that loads in about three seconds on a phone using mobile data.",
          "One clear next step on every page: call, book or request a quote.",
        ],
      },
      {
        id: "category",
        h2: "Get the category and the services right",
        paras: [
          "The category is the strongest lever you control. Pest control as the main category tells Google what you are; the extra categories tell it what else you do. Pick the extras that match work you would accept this week, not every category in the list.",
          "Then fill the services list properly. Each service gets its own line with a short description, and a price or a starting price where you can give one. This list is what Google reads when someone searches a treatment rather than a company.",
          "Read Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) once. Most suspensions come from a keyword in the business name, an address you do not staff or hours you do not keep.",
        ],
      },
      {
        id: "pest-pages",
        h2: "One page per pest, one page per town",
        paras: [
          "These are two different pages and they must not be mixed. A pest page answers the pest question for anyone, in any town. A town page answers what is different about your town: the housing stock, the pests that show up there, the season, the areas you cover.",
          "A pest page needs: the sign, what it means, what the treatment includes, how long it takes, what changes the price and three photos from real jobs. A town page needs: the neighbourhoods you serve, the pests you get called for there and one or two local details a competitor from three states away could not write.",
          "Do not launch forty town pages with the same text and a new town name. Google's [Search Essentials](https://developers.google.com/search/docs/essentials) ask for pages made to help people, and thin copies of one page get filtered out.",
        ],
      },
      {
        id: "seasonal",
        h2: "Publish on a pest calendar",
        paras: [
          "Pest searches follow the season, and the season is the same every year. That makes the content plan easy: write each page a few weeks before its season, then leave it alone and refresh the date once a year.",
        ],
        bullets: [
          "January to February: termite swarm season, before the first swarm.",
          "March to April: ants, and mosquito plans before the first warm weekend.",
          "May to July: wasps and mosquitoes at peak.",
          "September to October: rodents moving indoors.",
          "All year: bed bugs, cockroaches and fleas, which follow travel, food and pets rather than weather.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews, on a schedule",
        paras: [
          "Reviews do two things at once: they move the map and they answer the homeowner's real question, which is whether you turn up and whether the pest stayed gone. Ask by text before the tech leaves, and send the link straight to the Google review box.",
          "Reply to all of them. A two-line reply to a one-star review, saying what went wrong and what you changed, reads better to a homeowner than twenty perfect reviews with no replies.",
          "Never buy reviews, never write one for a customer and never pay for one. Google removes them, and a profile with a penalty loses the map positions you paid for with years of work.",
        ],
      },
      {
        id: "technical",
        h2: "The technical part, kept short",
        paras: [
          "Most technical work on a pest site comes down to four things. Compress the photos, because a gallery of straight-from-the-phone images is the usual cause of a slow page. Keep one heading structure, one H1 per page. Make the phone number text that a thumb can tap, not part of an image. And test the quote form every week.",
          "Google's [Core Web Vitals guide](https://web.dev/articles/vitals) gives the numbers to aim at: the main image drawn within 2.5 seconds, the page responding within 200 milliseconds, and no jump in the layout while it loads.",
          "Test on mobile data, not office wifi. Your customer is standing in a garage with one bar of signal.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These look like SEO and are not:",
        ],
        bullets: [
          "Buying a list of links from a seller who emails you.",
          "Spin articles: the same post rewritten ten times with a new town in the title.",
          "Keyword stuffing in the business name or the footer.",
          "A blog with three posts from 2022. Keep it current or take the link out of the menu.",
          "Promising a pest-free home, which is a claim you cannot keep and, in some states, one you cannot legally make.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Hour one: category, services, hours, ten photos. Hour two: call your own number and send a test enquiry through the site form.",
          "Week one: the review request process, and the text back for missed calls.",
          "Month one: the three pest pages you get asked for most, plus the plan page with a real price.",
          "Month two and after: the rest of the pest pages, then the town pages, each written from scratch, then the seasonal pages ahead of their season.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach does this work for home service companies: the site with one page per service and one per town, the profile fixes, a weekly post, the text back for missed calls, review requests, and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [contractor SEO](/contractor-seo) page covers the on-page side. For the demand side, read [how to get more pest control customers](/blog/how-to-get-more-pest-control-customers).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I use this pest control SEO checklist?",
        a: "Score the ten lines and fix the misses in order: the profile first, then the pest pages, then the town pages. Do one item a week so each change is live before you start the next.",
      },
      {
        q: "How long does pest control SEO take to work?",
        a: "Profile fixes, especially reviews and photos, can move the map in a few weeks. A new pest page usually takes two to four months to earn steady visits. Big metro terms take longer, and no honest company can name a date.",
      },
      {
        q: "Do I need a separate page for every pest?",
        a: "Yes, for the pests you actually treat and get asked about. One page per pest lets you answer the search in the homeowner's words and link to the right treatment. Skip pests you do not treat, because the page will bring calls you cannot serve.",
      },
      {
        q: "Is a Google Business Profile enough on its own?",
        a: "It wins most of the urgent calls, but it is a rented asset: a suspension or a competitor edit can take it away. The site pages are yours. Run both, and make sure the name, phone and service area match on each.",
      },
      {
        q: "How many town pages should a pest control site have?",
        a: "Only as many as you can write with real local detail, usually three to ten to start. Each page needs something a competitor could not copy: the housing, the pests you get called for there, the areas you cover. More thin pages do not help.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address and hours rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the technical requirements and key best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "how-to-get-more-pest-control-customers",
      "garage-door-repair-marketing-ideas",
      "pest-control-google-business-profile",
    ],
  },
  {
    slug: "garage-door-repair-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Garage Doors",
    tradeHref: "/home-service-business-marketing",
    title: "Garage Door Repair Marketing Ideas",
    description:
      "Marketing ideas for a garage door business: symptom pages, the map profile, spring and opener searches, reviews and the follow-up that sells replacements.",
    h1: "Garage door repair marketing ideas: where the calls really come from",
    dek: "A broken spring is an emergency with a two-hour window. Most garage door companies lose that call before the phone rings.",
    takeaways: [
      "Homeowners search the symptom: a broken spring, a door that will not close, an opener that hums.",
      "Write one page per symptom, with a tap-to-call button at the top and an honest note on what drives price.",
      "Urgent repair calls are won on the map and on answer speed, not on a big ad budget.",
      "The replacement and opener work is the second sale. Ask for it on the repair visit.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 8,
    sections: [
      {
        id: "urgent",
        h2: "The job is urgent and the search is specific",
        paras: [
          "A garage door fails in one of a few ways, and the homeowner can see exactly which. The door will not close, a spring snapped, the opener hums but nothing moves, a cable came off, the door came off the track, or the car is trapped inside.",
          "So the search is not \"garage door company.\" It is the symptom, typed in a hurry, often with a phone in one hand. That is good news for a small company: the searches are specific, they happen close to home, and the homeowner picks speed over branding.",
          "Everything below follows from that one fact.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score your own setup against each line.",
        ],
        bullets: [
          "A map profile with garage door as the main category and both repair and installation listed.",
          "One page per symptom: spring, opener, off track, cable, panel, door will not close.",
          "A tap-to-call button at the top of every page, not just the footer.",
          "A plain explanation of what changes the price, with a real range where you can give one.",
          "Photos of your own finished jobs, with the town named in the caption.",
          "Reviews asked for at the end of every job, before the van leaves.",
          "A text back within a minute for calls you cannot answer.",
          "A short follow-up on every repair that offers the replacement or opener quote.",
        ],
      },
      {
        id: "symptom-pages",
        h2: "One page per symptom",
        paras: [
          "Search the symptom, not the trade. A homeowner with a snapped torsion spring wants to know one thing: can this be fixed today and what will it cost. A page titled \"Garage door services\" does not answer that in the first line.",
          "Each symptom page should open with the symptom, then say what usually causes it, how urgent it is, what the repair involves and how long the visit takes. Add the two or three things that change the price: single or double door, torsion or extension spring, door weight and material, and access to the springs.",
          "Do not invent a flat rate. A flat rate that you cannot hold costs you the job at the door and the review after it. Give a range, say what moves it, and promise an exact number on site.",
        ],
      },
      {
        id: "map",
        h2: "The map decides most repair calls",
        paras: [
          "A driver with a car trapped in the garage searches on a phone and calls the first company that looks open and nearby. That is the map pack, and the map is built from your Business Profile.",
          "Set garage door as the main category and list both repair and installation under Services. Use the name on your licence, not a keyword, and use an address you actually staff: Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) treat virtual addresses and keyword names as grounds for suspension.",
          "Then add proof. A photo of a torsion spring replacement with the town in the caption, a photo of a new door on a finished install, a photo of the van. Ten a month, every month. And check the hours: if nobody answers at 7pm, do not claim to be open at 7pm.",
        ],
      },
      {
        id: "answer",
        h2: "Answer speed beats ad spend",
        paras: [
          "On an emergency search, the company that answers wins, even if it is third on the map. A homeowner with a door hanging off the track does not compare three quotes. They book the first human being.",
          "So look at the leak before you look at ads. When a tech is up a ladder, calls go to voicemail, and voicemail at 4pm on a Friday is a lost job. An automatic text back in under a minute keeps the caller: your name, a line about the door and a link to book a time.",
          "If you do run Google Ads, send emergency searches to a page with the phone number at the top and a short form, not to the home page. And tighten the radius. Paying to reach a repair forty minutes away usually loses money once you count the drive.",
        ],
      },
      {
        id: "proof",
        h2: "Photos and reviews at the point of decision",
        paras: [
          "A garage door is a visible purchase. Homeowners look at the neighbours' doors and at the photos on your page. Real photos of springs, cables, tracks and finished doors, taken on a phone in good light, beat stock images of a smiling technician.",
          "Reviews matter more here than in most trades, because an emergency caller is letting a stranger into the garage while they are at home. Ask by text before you leave the driveway, and reply to every review. Never buy one and never write one yourself.",
          "Put two or three reviews next to the call button on every symptom page, not on a testimonials page nobody opens.",
        ],
      },
      {
        id: "second-sale",
        h2: "The second sale is the replacement",
        paras: [
          "A repair pays for the visit. A replacement door or a new opener pays for the month. The moment to sell it is the repair visit, because you are standing in front of a door you can see is at the end of its life.",
          "Build a page for replacements and a page for openers. On each, explain the choices in plain words: insulated against uninsulated, steel against wood, belt drive against chain, and what a safety sensor check means. Use photos of doors you installed on houses like theirs.",
          "Then follow up once, a week after the repair, with a short message: the door is working, here is what a replacement would cost when you are ready. One message, no sequence of ten.",
        ],
      },
      {
        id: "partners",
        h2: "The referrals a garage door company already has",
        paras: [
          "Three groups send garage door work without any ad spend: realtors who need a door fixed before a closing, property managers with a row of rentals, and builders who need doors on new houses. None of them find you on Google.",
          "Make one page for each group, with what you do for them and a single way to reach you. Then ask at the end of every job whether the customer knows a realtor or a landlord. That one question brings repeat work that does not depend on a ranking.",
          "Ask for a review from these commercial customers too. A line about a closing saved in two days is worth more than five reviews about a spring.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong caller:",
        ],
        bullets: [
          "Shared leads from a marketplace that sells the same number to several companies.",
          "A slider of stock photos on the home page, which hides the phone number.",
          "Forty town pages with the same words and a new town in the title. Google's [Search Essentials](https://developers.google.com/search/docs/essentials) ask for pages made to help people.",
          "Coupons for a \"free service call\" that you then have to price back into the repair.",
          "A chat bubble nobody watches. A homeowner with a broken door will not wait for a reply.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Hour one: category, services, hours and ten photos on the profile. Then call your own number and check what a customer hears.",
          "Week one: the three symptom pages for the jobs you get most, each with the phone number at the top, a price note and three photos.",
          "Month one: the text back, the review request at every job, and a replacement page with real installed doors.",
          "Month two and after: the remaining symptom pages, one page for realtors and property managers, and a short seasonal push before winter, when doors start to fail.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds this for garage door and other home service companies: one page per symptom, a page for replacements and openers, the map profile fixes, a weekly post, the text back when you are on a ladder, review requests and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service business marketing](/home-service-business-marketing) page shows what is included. For the map profile in detail, read [Google Business Profile for contractors](/blog/google-business-profile-for-contractors).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do garage door companies get more calls?",
        a: "Answer faster than the next company and be easy to find for the symptom the homeowner has. That means a complete map profile, one page per symptom, a tap-to-call button at the top of each page, reviews arriving every week and a text back for missed calls.",
      },
      {
        q: "Should I put prices on a garage door repair site?",
        a: "Put a range and say what moves it: door size, spring type, door weight and access. A flat rate you cannot hold costs you the job and the review. Promise an exact price on site instead.",
      },
      {
        q: "Do garage door companies need a blog?",
        a: "Not as much as they need symptom pages, a complete profile and reviews. A blog helps for questions with real search demand, like why a door reverses or how long a spring lasts. Six useful posts beat forty news posts.",
      },
      {
        q: "How much should a garage door company spend on marketing?",
        a: "Fix the free things first: profile, symptom pages, reviews, answer speed. If you then test ads, start small, keep the radius tight and judge cost per booked job, not cost per click. A repair forty minutes away rarely pays for the drive.",
      },
      {
        q: "How do I get more replacement and opener jobs?",
        a: "Ask on the repair visit, while you are looking at the door. Then follow up once, a week later, with a price for the replacement. Add a page for replacements and one for openers with real installed photos, so a homeowner who is not in a hurry can find you too.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address and hours rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the technical requirements and key best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "how-to-get-more-pest-control-customers",
      "pest-control-seo-checklist",
      "contractor-website-design-checklist",
    ],
  },
  {
    slug: "pest-control-google-business-profile",
    published: true,
    market: "All markets",
    marketHref: "/contractor-seo",
    trade: "Pest Control",
    tradeHref: "/contractor-seo",
    title: "Pest Control Google Business Profile",
    description:
      "How a pest control company sets up its Google Business Profile: the right category, real services, photos, reviews and the calls the map brings.",
    h1: "Pest control Google Business Profile: the map calls come first",
    dek: "A homeowner with ants in the kitchen calls the first pest company that looks real and nearby. That first look is your profile, not your website.",
    takeaways: [
      "Set pest control as the main category, then list only the jobs you really do under Services.",
      "Use the address you actually work from. A rented address or a keyword name can get the profile suspended.",
      "Ten photos a month of real jobs, with the town in the caption, do more than a slogan in the description.",
      "Ask for a review after each first treatment, because recurring customers are the ones who leave them.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 7,
    sections: [
      {
        id: "map",
        h2: "The map decides the urgent call",
        paras: [
          "A pest problem is urgent in the owner's mind even when it is not dangerous. Wasps under the deck, a mouse in the pantry, ants on the counter before a family party. The person searches on a phone, sees three businesses on a map and calls one.",
          "That map is built from profiles, not from websites. So for a pest control company the profile earns the first call, and the website earns the second: the homeowner who wants a price or a service list before booking.",
          "This post is about the profile: what to fill, in what order, and what to leave alone.",
        ],
      },
      {
        id: "checklist",
        h2: "The eight-point profile checklist",
        paras: [
          "Score your own profile against each line. Most pest companies miss four or five.",
        ],
        bullets: [
          "Pest control as the main category, with the two or three extra categories you truly serve.",
          "Every service you offer listed under Services, with a short line on each.",
          "The business name exactly as it appears on your licence and invoices.",
          "A real address or a verified service area, with the towns you cover named.",
          "Hours that match the phone. If nobody answers on Sunday, do not claim Sunday.",
          "Ten or more real photos, refreshed every month.",
          "A review request after every first treatment, and a reply to every review.",
          "A message button someone actually watches, plus a text back for missed calls.",
        ],
      },
      {
        id: "category",
        h2: "Category, services and the name on the sign",
        paras: [
          "The main category does more for the map than any other field. For a general pest company that is pest control. If most of your work is termite, wildlife removal or lawn treatment, say so with a second category, but keep the main one plain.",
          "Then fill Services. Google shows those as a list inside the profile, and a homeowner looking for rodent control sees the word before they see your website. Write each service in the words a customer uses: ant control, roach treatment, rodent removal, termite inspection, bed bug treatment.",
          "Use your real name. Adding a town or the word pest to a name you do not trade under breaks Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177), and a suspended profile loses the map entirely.",
        ],
      },
      {
        id: "area",
        h2: "Service area instead of a fake office",
        paras: [
          "If your technicians start from a unit or a home, use that address, hide it if you serve customers at their homes, and set a service area. A service area is a list of towns or postcodes you drive to, and Google uses it to decide which local searches show you.",
          "Do not open a second profile for a second town unless you have a staffed location there. Duplicate profiles split reviews, and the weaker one usually gets filtered out.",
          "If you want a page for a town, build it on your website from real work: photos from that town, the pests that are common there and the drive time from your base. A page with a new town name and the same words is the kind of page Google's [Search Essentials](https://developers.google.com/search/docs/essentials) warn against.",
        ],
      },
      {
        id: "photos",
        h2: "Photos of the work nobody else shows",
        paras: [
          "Pest control is unusual: the proof is unpleasant and most competitors will not photograph it. That is your advantage. A tray of rodent bait stations, a termite trench, a wasp nest removed from a soffit, a crawlspace before and after.",
          "Ten photos a month is enough. Take them on a phone, name the town in the caption, and keep faces and house numbers out. Add a photo of the van and one of the technician in uniform so a homeowner recognises who is coming.",
          "Google shows recent photos near the map buttons, and a profile with fresh photos reads as a business that is still working.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews from the recurring customer, not the one-off",
        paras: [
          "The best moment to ask is after the first treatment, when the problem is gone and the technician is still in the driveway. Send the request by text before he leaves. The second best is after the follow-up visit.",
          "Recurring customers are worth more than reviews: they also keep the profile active with questions and photos. So ask the same customer once a season, and reply to every review that arrives, good or bad, in a sentence or two.",
          "Do not buy reviews and do not write them for a customer. Google removes them, and a profile that loses reviews loses the map position with them.",
        ],
      },
      {
        id: "posts",
        h2: "Weekly posts in plain words",
        paras: [
          "Profile posts are small, but they keep the listing active and they answer seasonal questions before the search happens. A post in March about termite swarms and a post in October about mice moving inside are read by people who have not searched yet.",
          "One post a week is enough. Write two or three sentences, add a photo from a real job and link to the service page it belongs to. Skip the offers that need a coupon code, because a pest customer wants a straight price.",
        ],
      },
      {
        id: "calls",
        h2: "The profile only pays if someone answers",
        paras: [
          "A map call that rings out is a wasted map position. When a technician is under a house, the office phone goes unanswered, and the homeowner dials the next business on the list.",
          "Set a text back so every missed call gets a reply in under a minute, with your name and a link to book a visit. Then check the profile's call history once a month and note which towns call and which never do. That list tells you where the next service page belongs.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These waste time or put the profile at risk:",
        ],
        bullets: [
          "A keyword in the business name, like a town plus pest control.",
          "A virtual office address in a city you do not drive to.",
          "Ten profiles for ten towns with the same phone number.",
          "Stock photos of bugs from a picture site. They are the same photos your competitors use.",
          "Incentives for reviews, such as a discount for a five-star rating. That breaks Google's rules.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Hour one: category, services, hours, service area and the name. Then call your own number and listen to what a customer hears.",
          "Week one: ten real photos, the text back, and a review request sent by text after every first treatment.",
          "Month one: one profile post a week, a reply to every review, and one town page built on real jobs.",
          "Month two and after: a seasonal post before each pest season, and a short look at the call log to see which towns never call.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach sets up and runs this for pest control and other home service companies: the profile, the service list, photos, review requests, a weekly post and the text back for calls you miss. Then it keeps the website behind the profile current with a weekly post and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "For the wider plan, read [how to get more pest control customers](/blog/how-to-get-more-pest-control-customers) and the [pest control SEO checklist](/blog/pest-control-seo-checklist).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a pest control company need a Google Business Profile?",
        a: "Yes. Most urgent pest searches are answered from the map, and the map is built from profiles. Without one you are limited to paid ads, word of mouth and whatever your website ranks for on its own.",
      },
      {
        q: "What is the best main category for pest control?",
        a: "Pest control is the plain answer for a general company. Add a second category only if a large share of your work is in it, such as termite or wildlife removal. The main category carries the most weight in the map.",
      },
      {
        q: "Can I rank in a town where I have no office?",
        a: "You can appear in a service area you set, but a second profile for a town you do not staff breaks the rules and risks suspension. Build a town page on your website from real local work instead.",
      },
      {
        q: "How many reviews does a pest control profile need?",
        a: "There is no number that wins the map, but a steady flow matters more than a burst. Ask after every first treatment and reply to each review. A profile gaining a few reviews a month looks alive to both homeowners and Google.",
      },
      {
        q: "Do Google posts help a pest control business?",
        a: "They keep the profile active and they answer seasonal questions, like termite swarms in spring or mice moving inside in autumn. One short post a week with a real photo is enough. Do not expect posts alone to move the map.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address and category rules, and the reasons a profile is suspended",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "how-to-get-more-pest-control-customers",
      "pest-control-seo-checklist",
      "google-business-profile-for-contractors",
    ],
  },
  {
    slug: "lawn-care-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Lawn Care",
    tradeHref: "/home-service-business-marketing",
    title: "Lawn Care Marketing Ideas",
    description:
      "Lawn care marketing ideas for a small company: route density, one page per service, the map, reviews and the reminders that keep customers for years.",
    h1: "Lawn care marketing ideas that fill routes, not just one season",
    dek: "A lawn customer is worth years of small visits, so the work is keeping them. Here is the order that keeps a route full.",
    takeaways: [
      "Sell the season, not the single cut. A weekly mowing customer is the cheapest customer you will ever win.",
      "Route density beats a bigger service area. Two more lawns on a street you already visit are almost pure profit.",
      "One page for each service you sell, starting with mowing and fertilisation, then aeration and leaf removal.",
      "The profile and the reviews win the first call. Reminders, not ads, keep the second and third year.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 7,
    sections: [
      {
        id: "real-job",
        h2: "The real job is a full route, not a sale",
        paras: [
          "A lawn care owner does not lose sleep over the cost of one ad. He loses sleep over a street where four customers cancelled in April and the truck now drives twenty minutes between jobs.",
          "So marketing for lawn care is two problems: win customers near the ones you already have, and keep them through the season. A big service area with thin coverage costs more fuel and more hours than a small one with dense coverage.",
          "Every idea below serves one of those two problems.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score your setup against each line.",
        ],
        bullets: [
          "A profile with lawn care as the main category, your towns named and your hours right.",
          "One page per service: mowing, fertilisation and weed control, aeration, leaf removal, cleanups.",
          "Photos of real lawns from the same street, with the town in the caption.",
          "Reviews asked for in the first month, while the new customer is happiest.",
          "A price that is easy to understand, so a homeowner can decide without calling twice.",
          "A text back for calls that arrive while you are on a mower.",
          "A reminder at the end of every season that offers next year at the same rate.",
          "One page for commercial work: property managers, small offices, churches.",
        ],
      },
      {
        id: "season",
        h2: "Sell the season, not the cut",
        paras: [
          "A single cut is a one-off job with a long drive. A season is thirty visits from the same address, and the homeowner stops comparing prices once the schedule is set.",
          "So price and describe the season. Say how many visits it includes, what happens in the wet weeks and what happens if a visit is skipped for weather. Remove the two questions that stop a homeowner: what will this cost me each month, and can I stop in July.",
          "Do not promise a flat rate you cannot hold. Give a clear monthly figure, say what changes it (lot size, slope, gates, grass type) and stick to it for the season.",
        ],
      },
      {
        id: "route",
        h2: "Build pages and offers around one street at a time",
        paras: [
          "Route density is the profit lever nobody markets. If you already cut six lawns on one road, the cheapest new customer in the world is the seventh house on that road.",
          "Take a photo of a finished lawn, name the street in the caption, and give the neighbour a reason to call: a first-visit price for that street, a door hanger on the two houses next door, or a simple line on your site that you already work there.",
          "This is also why service area pages only work with real content. A page for a town you mow every week can carry photos, streets and grass notes. A page for a town forty minutes away carries nothing a customer can use, and Google's [Search Essentials](https://developers.google.com/search/docs/essentials) ask for pages made to help people.",
        ],
      },
      {
        id: "pages",
        h2: "One page per service, in the customer's words",
        paras: [
          "Homeowners search for what they see: lawn mowing, weed control, aerating, overseeding, fall cleanup, gutter cleaning. Each one deserves a page that opens with the job and answers the three questions a homeowner has: what happens, how often, what it costs to start.",
          "Start with the two services that pay the bills. For most companies that is mowing and fertilisation with weed control. Add aeration and leaf removal before the season that needs them, not after.",
          "Keep one page for commercial work. A property manager who needs eight small offices cut on a schedule will read a page written for them and skip one written for homeowners.",
        ],
      },
      {
        id: "map",
        h2: "The map, the reviews and the phone",
        paras: [
          "Lawn searches are close to home and mostly not urgent, so the map still decides the first call. Set lawn care as the main category, list every service, name your towns and keep the hours honest.",
          "Ask for a review in the first month, not at the end of the season. A customer is most willing right after the first cut when the yard looks new. Reply to every review, and never buy one.",
          "Then watch the phone. A mower is loud and the phone is in the truck. A text back in under a minute keeps the customer who called at 10am on a Tuesday, and that customer is a season, not a job.",
        ],
      },
      {
        id: "keep",
        h2: "The reminders that keep a customer for years",
        paras: [
          "Most lawn companies lose customers in the gap between seasons, not during them. A homeowner in November does not think about grass, and in March he calls whoever sends the first message.",
          "Send two messages a year: one in late autumn that offers to hold the same schedule and rate, and one in early spring with the first visit date. Add a third only for a real event, like a drought or a grub outbreak in your area.",
          "Then keep the customer list in one place. A booking app, a spreadsheet and a notebook in the truck are three different businesses, and the customer who calls twice gets billed twice.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and rarely fill a route:",
        ],
        bullets: [
          "Shared leads from a marketplace that sells the same name to four companies.",
          "A big ad budget in a town where you have two customers.",
          "Printing ten thousand flyers before you test two hundred on one street.",
          "Coupons for a cheap first cut that bring price shoppers who leave in June.",
          "A blog about grass varieties that no customer will read. Write the service pages first.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, services, towns and hours on the profile, then ten photos from real lawns.",
          "Week two: the mowing page and the fertilisation page, each with a phone number at the top and a clear monthly figure.",
          "Month one: the text back, a review request in the first month of every new customer, and the end-of-season reminder drafted.",
          "Month two: aeration and leaf removal pages, one commercial page, and a simple plan to add the next-door houses on your busiest street.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for lawn care and other home service companies: the service pages, the profile work, photos, review requests, the weekly post, the text back and one inbox for every lead, so no enquiry sits in a text thread.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service business marketing](/home-service-business-marketing) page shows what is included, and [local SEO services](/local-seo-services) covers the map work.",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get more lawn care customers?",
        a: "Win the ones next door first. Fill the profile, build a page for each service, ask for a review in the first month and give the houses on your busiest street a reason to call. Then keep them with a reminder at the end of the season.",
      },
      {
        q: "Should a lawn care company charge per visit or per season?",
        a: "A season price is easier for the homeowner and better for you, because it removes the monthly question and the July cancellation. Give a clear monthly figure, say what changes it, and keep the figure for the season.",
      },
      {
        q: "Is a website worth it for a small lawn care business?",
        a: "One page per service and a profile are worth it. They answer the price and schedule questions so the phone call is short. A large site is not needed. Four useful pages beat twenty thin ones.",
      },
      {
        q: "How do I stop losing customers between seasons?",
        a: "Send two messages a year: hold your schedule in late autumn, and your first visit date in early spring. Keep every customer in one list so nobody is billed twice or forgotten.",
      },
      {
        q: "Do lawn care companies need Google Ads?",
        a: "Fix the profile, the service pages and the reminders first. Then test a small budget in one town where you want more density, and judge it on booked seasons, not clicks. A lead in a town you barely visit rarely pays.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "pest-control-google-business-profile",
      "contractor-review-requests-without-fake-reviews",
      "pressure-washing-marketing-ideas",
    ],
  },
  {
    slug: "pressure-washing-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Pressure Washing",
    tradeHref: "/home-service-business-marketing",
    title: "Pressure Washing Marketing Ideas",
    description:
      "Pressure washing marketing ideas that fit a small crew: before and after photos, one page per surface, repeat reminders and the reviews that win the street.",
    h1: "Pressure washing marketing ideas: sell the photo, then the repeat",
    dek: "Your work is the most visible in the trades. The marketing job is to show it and to come back next year.",
    takeaways: [
      "Before and after photos are the strongest marketing a washing company has. Take them on every job, in the same light.",
      "Write one page per surface: driveway, siding, deck, roof, fence, commercial.",
      "One happy customer on a street is worth a hundred flyers on the next one.",
      "Most work repeats yearly. A reminder twelve months later is the cheapest lead you will get.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 6,
    sections: [
      {
        id: "visible",
        h2: "The work sells itself, if anyone sees it",
        paras: [
          "A washing job has a clean before and after, and no other trade can prove a result in one photo so easily. Yet most washing sites show a stock photo of a spray wand.",
          "A homeowner looking for a driveway clean wants to see a driveway, in her town, that came out even. That is the whole page. Everything else supports that photo.",
          "So the first marketing task is not a channel. It is a habit: photograph the surface before you start and after you finish, from the same place, on every job.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score your own setup against each line.",
        ],
        bullets: [
          "A profile with pressure washing as the main category and your towns named.",
          "Before and after photos on every page, not only in a gallery.",
          "One page per surface: driveway, siding, deck, fence, roof, commercial.",
          "A price range per surface, with the things that move it.",
          "Reviews asked for on the day, with a photo attached when the customer agrees.",
          "A text back for calls that arrive while the machine is running.",
          "A reminder twelve months after the job, which is when the surface needs it again.",
          "One page and one short pitch for commercial work: storefronts, plazas, fleets.",
        ],
      },
      {
        id: "pages",
        h2: "One page per surface",
        paras: [
          "Homeowners search by surface, not by method: driveway cleaning, house washing, deck cleaning, roof soft washing, gutter brightening. Each search has a different worry, so each deserves its own page.",
          "A driveway page talks about oil stains, rust, age of concrete and why some marks stay faint. A siding page talks about soft washing, plants, windows and pressure. A roof page talks about shingle type and why high pressure ruins a roof.",
          "Give a range for each. Say what moves it: square footage, access, how long since the last wash, and how bad the growth is. A range with a reason converts better than a hidden price and a phone call.",
        ],
      },
      {
        id: "street",
        h2: "Win one street at a time",
        paras: [
          "Driveway cleaning is a visible job in a neighbourhood. When you finish, the two neighbours have already seen the difference. That is a lead you paid nothing for, if you make it easy to act.",
          "Leave a card with a short line: we washed this driveway today, here is a number for the house next door. Then ask the customer to mention it in a review, or to send the link to a neighbour. One job on a street often brings two more.",
          "This is also the reason to keep the map profile complete. People who saw the work search for the company name or for driveway cleaning near me, and the map shows who is close.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews with the photo attached",
        paras: [
          "Ask on the day, while the concrete is still drying. A text with the review link takes twenty seconds and arrives when the customer is looking at the result.",
          "When a customer writes a review and sends you a photo, ask if you can use it on the site. Their photo of their own driveway does more than your best photo, because it is not your claim.",
          "Reply to every review. A reply to a fair complaint about a mark that did not come out is worth more than ten five-star lines, because it shows what happens after a problem.",
        ],
      },
      {
        id: "repeat",
        h2: "The repeat visit is the business",
        paras: [
          "A driveway needs washing again in a year or two. A house needs it again in two or three. So the customer list is an asset, and most small washing companies never touch it.",
          "Twelve months after a job, send one message: the surface is due again, here is the price and two open dates. That is the cheapest lead in the trade, and it needs nothing but a list and a date.",
          "Keep the list in one place with the date, the address and the surfaces washed. A note on a phone works until the phone is lost.",
        ],
      },
      {
        id: "commercial",
        h2: "Commercial work is steadier than houses",
        paras: [
          "Storefronts, plazas, restaurant patios, small fleets and dumpster pads need cleaning on a schedule, not when the owner notices. That is repeat work with a bigger ticket.",
          "Build one page for it, with the jobs you do, how often, what you need on site (water, power, parking) and who to call. Then ask two local businesses you already serve for a short line you can quote.",
          "Do not chase national contracts. One plaza and three storefronts on a monthly schedule can carry a slow winter.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong call:",
        ],
        bullets: [
          "Shared leads from a marketplace that sells the same homeowner to four crews.",
          "A coupon for a ninety-nine dollar whole house wash. The job takes longer than the coupon pays.",
          "Stock photos of pressure washing. They are the same photos every competitor uses.",
          "A Facebook page with no photos of local work and a phone number in the bio only.",
          "Buying reviews, or offering a discount for a five-star rating.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, services, towns and hours on the profile. Then start the before and after habit on every job.",
          "Week two: the driveway page and the house washing page, each with three real photos and a price range.",
          "Month one: the text back, a review request on the day and a note of every job in one list with its date.",
          "Month two: the deck, roof and commercial pages, and the first twelve-month reminder sent to last year's customers.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds this for washing and other home service companies: one page per surface with your own photos, the profile work, review requests, the twelve-month reminder, the text back and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service business marketing](/home-service-business-marketing) page shows what is included. For the photo and page structure, read the [contractor website design checklist](/blog/contractor-website-design-checklist).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do pressure washing companies get more customers?",
        a: "Show the work and make it easy to act. Photograph every job before and after, put one page per surface on the site with a price range, complete the map profile, and give the neighbours on that street a simple way to call.",
      },
      {
        q: "Should I post before and after photos?",
        a: "Yes, on every page and in your profile. Take them from the same spot, in the same light, before you start and after you finish. Real local photos beat stock images and build trust faster than any headline.",
      },
      {
        q: "How much should a pressure washing company spend on ads?",
        a: "Fix the profile, the surface pages, the photos and the reminders first. Then test a small budget in one town where you want more work and judge it on booked jobs, not clicks or leads.",
      },
      {
        q: "Do I need a website if I have a Facebook page?",
        a: "A page helps, but a homeowner searching for driveway cleaning uses Google, and a Facebook page gives you less control over what shows. One simple site with a page per surface and a phone number at the top does more work.",
      },
      {
        q: "How do I get repeat pressure washing work?",
        a: "Keep one list of every job with the date, the address and the surfaces. Twelve months later, send one message with a price and two open dates. That reminder brings more work than most ads.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "lawn-care-marketing-ideas",
      "garage-door-repair-marketing-ideas",
      "contractor-website-design-checklist",
      "fence-company-marketing-ideas",
    ],
  },
  {
    slug: "hvac-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/hvac-marketing",
    trade: "HVAC",
    tradeHref: "/hvac-marketing",
    title: "HVAC Marketing Ideas",
    description:
      "HVAC marketing ideas for a small company: two seasons, tune-up reminders, one page per system, reviews and the answer speed that wins the heat wave.",
    h1: "HVAC marketing ideas: work the two seasons before they start",
    dek: "Heating and cooling do not ask for the same plan. Both reward being ready a month early.",
    takeaways: [
      "HVAC has two seasons, and each needs its own page, its own reminder and its own offer.",
      "A tune-up reminder list is the most profitable marketing a small HVAC company owns.",
      "Write one page per system and per symptom: furnace not heating, AC not cooling, heat pump, ductless.",
      "In a heat wave the first company that answers wins, so fix answer speed before ad spend.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 7,
    sections: [
      {
        id: "two-seasons",
        h2: "Two seasons, two different jobs",
        paras: [
          "A heating company in February and a cooling company in July are almost two businesses. The searches differ, the urgency differs and the customer decides differently.",
          "In a heat wave the homeowner wants cold air today and calls the first company that answers. In autumn the same homeowner is calmer and will compare a tune-up, a maintenance plan and a replacement quote.",
          "A plan that treats both seasons the same misses one of them every year. So each season needs its own page, its own message and its own start date, about a month before the weather.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score the setup against each line.",
        ],
        bullets: [
          "A profile with HVAC contractor as the main category and both repair and install listed.",
          "One page per system and per symptom, written in the words a homeowner uses.",
          "A tune-up page with a price, a checklist and an easy booking form.",
          "Photos of real installs: furnace, air handler, condenser, ductless head.",
          "Reviews asked for at the end of every visit, before the van leaves.",
          "A text back for calls while you are in a crawlspace.",
          "A maintenance plan offer on every repair invoice.",
          "A reminder a month before each season, to the whole customer list.",
        ],
      },
      {
        id: "reminders",
        h2: "The tune-up list is the asset",
        paras: [
          "A tune-up is small money. A list of eight hundred customers who bought a tune-up last year is a business: they already trust you, they have a system you installed or serviced, and they will need the same visit again.",
          "So collect the list properly: name, address, system type, install year, last service date. Then send two rounds of reminders a season, one a month before the weather turns and one when it turns. The first round fills the calm weeks, which are the weeks you want filled.",
          "Offer the maintenance plan on the repair invoice, not on the website. A homeowner holding a bill for a failed capacitor is ready to hear about a plan that prevents the next one.",
        ],
      },
      {
        id: "pages",
        h2: "One page per system and per symptom",
        paras: [
          "Homeowners search the symptom: furnace not heating, AC not cooling, unit freezing up, thermostat blank, strange smell from vents. They also search the system: heat pump, mini split, ductless, central air.",
          "Each page should say what usually causes it, how urgent it is, what a visit includes and what changes the price. A page that opens with a symptom and a phone number beats a page that opens with a paragraph about comfort.",
          "Add a replacement page and a financing note if you offer one. A homeowner facing a fifteen-year-old unit wants to know the choices and the monthly cost before he calls.",
        ],
      },
      {
        id: "map",
        h2: "The heat wave is a map problem",
        paras: [
          "On the first hot week of the year the map, not the website, decides who gets the calls. A homeowner with a house at ninety degrees does not read a service page. She taps the nearest name with reviews and calls.",
          "So in the two weeks before the season, do the profile work: categories, services, hours that match your after-hours answer, photos of real installs and a reply to every review. Then check the phone. A missed call in a heat wave is a job for the next company.",
          "If you run ads at all, run them on the symptom pages with the phone number at the top, and keep the radius tight. A no-cooling call forty minutes away rarely pays once you count the drive and the callback.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews where the decision happens",
        paras: [
          "An HVAC visit is an intrusion: a stranger in the house, a bill that can reach four figures. Reviews carry more weight here than in most trades, and the best time to ask is before the technician leaves the driveway.",
          "Ask by text, with a direct link. Then put three real reviews next to the call button on the symptom pages and on the replacement page, where the money decision is made.",
          "Reply to every review. A calm answer to a complaint about a price or a return visit tells the next homeowner more than a wall of perfect ratings.",
        ],
      },
      {
        id: "repeat",
        h2: "The second sale is the system, the third is the neighbour",
        paras: [
          "A repair keeps the lights on. A replacement pays for the quarter. The moment to talk about it is the repair visit, when the technician is standing in front of a unit he can see is finished.",
          "Train the technician to leave one line: the unit is working, here is what a replacement would cost when you are ready. Then follow up once, a week later, with a written range.",
          "And ask every happy customer for the neighbour. In a subdivision the systems were installed in the same year, so they fail in the same year. One install on a street often brings two more.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong call:",
        ],
        bullets: [
          "Shared leads from a marketplace that sells the same homeowner to four companies.",
          "A spring ad campaign that starts in June, after the first hot week.",
          "A site full of stock photos and brand logos instead of photos of your own installs.",
          "Forty town pages with the same text and a new town name.",
          "Discounting a tune-up below cost to win a replacement quote you may never give.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, services, hours and photos on the profile, then call your own number after 6pm.",
          "Week two: the two pages that match the next season, each with a phone number at the top and a price note. Start the tune-up list.",
          "Month one: the text back, a review request on every visit, and the maintenance plan offer on the invoice.",
          "Month two: the remaining symptom pages, the replacement page, and the seasonal reminder sent a month before the weather turns.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for HVAC and other home service companies: one page per system and symptom, the profile work, the tune-up reminder, review requests, the weekly post, the text back and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [HVAC marketing page](/hvac-marketing) shows what is included. For the calls you miss in a heat wave, read [missed call text back for HVAC](/blog/missed-call-text-back-for-hvac).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do HVAC companies get more leads?",
        a: "Be ready a month before each season. That means a page for each system and symptom, a complete map profile, a tune-up list you remind twice a season, reviews arriving every week and a text back for calls you miss.",
      },
      {
        q: "Is a maintenance plan worth selling?",
        a: "Yes, for the list it builds. A plan customer is a scheduled visit, a system you know and a replacement conversation years ahead. Offer it on the repair invoice, where the homeowner has just seen what a breakdown costs.",
      },
      {
        q: "When should HVAC ads start?",
        a: "Before the weather turns, not after. Heating in early autumn, cooling in late spring. If you wait for the first hot week, the map and the biggest advertisers already have the calls.",
      },
      {
        q: "Should I put prices on HVAC pages?",
        a: "Put a price for the small, fixed jobs: a tune-up, a diagnostic visit. For repairs and replacements, give a range and say what moves it, then promise an exact number on site.",
      },
      {
        q: "Do HVAC companies need a blog?",
        a: "Less than they need symptom pages, a complete profile and a tune-up list. A weekly post helps for seasonal questions, like why a unit freezes or how long a system lasts. Six useful posts beat forty news posts.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "HVAC marketing", href: "/hvac-marketing" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "missed-call-text-back-for-hvac",
      "lawn-care-marketing-ideas",
      "contractor-review-requests-without-fake-reviews",
    ],
  },
  {
    slug: "electrician-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/electrician-marketing",
    trade: "Electrical",
    tradeHref: "/electrician-marketing",
    title: "Electrician Marketing Ideas",
    description:
      "Electrician marketing ideas for a small shop: one page per job, panel and EV work, licence proof, reviews and a fast answer for emergency calls.",
    h1: "Electrician marketing ideas: sell the planned work, not only the emergencies",
    dek: "Emergency calls keep the lights on. Planned work pays the bills.",
    takeaways: [
      "Most electricians market one job, the emergency, and leave the planned work to whoever gets found first.",
      "Write one page per job you want: panel upgrade, EV charger, generator, outlet and lighting installs.",
      "Show the licence number, the insurance and your face. Electrical work is a trust purchase.",
      "Ask for the review on the day of the visit, and answer the phone after 5pm.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 7,
    sections: [
      {
        id: "real-job",
        h2: "The real job is the work you do not get called for",
        paras: [
          "An electrician's phone rings in two ways. One is a dead circuit, a burning smell or a breaker that will not stay on, and the caller wants someone today. The other is a panel that is full, a garage that needs a charger, a house that needs a generator, or a kitchen that needs six new outlets.",
          "The first call is a race and it pays for the week. The second call is a quote, and it pays for the month: it is planned, it is priced, and the homeowner is comparing three companies over a few days.",
          "Almost every small electrical shop markets only the first one. The website talks about emergencies and safety, and the planned jobs go to whoever shows up in the search with a page about that exact job.",
        ],
      },
      {
        id: "nine-point",
        h2: "The nine-point list",
        paras: [
          "Score your setup against each line and count what you cannot tick.",
        ],
        bullets: [
          "A profile with electrician as the main category and your licence number where it belongs.",
          "One page per planned job: panel upgrade, EV charger, generator, outlet install, lighting, ceiling fan, whole-home rewire.",
          "Photos of your own work: a finished panel with a clean label, a charger on a garage wall, a trench before it is backfilled.",
          "The licence number, insurance and service area stated in plain words on the site.",
          "A phone number at the top of every page, not only in the footer.",
          "A text back for calls that come while you are in a crawlspace or on a ladder.",
          "A review request by text on the day of the visit.",
          "A note on every invoice that names the next planned job you do.",
          "A short reply to every review, good or bad.",
        ],
      },
      {
        id: "pages",
        h2: "One page per planned job",
        paras: [
          "Homeowners search the job and the object: electrical panel upgrade cost, EV charger installation, whole house generator install, add an outlet, recessed lighting cost, 220 outlet for a dryer.",
          "Each page should say what the job includes, what usually makes it more expensive, what the permit step looks like, roughly how long it takes and what the homeowner should have ready. Then a short quote form and a phone number.",
          "The panel page is the most valuable one you can write. It is searched all year, the ticket is large, and it often turns into more work once the panel is open. Put a real photo of a finished panel on it, not a stock image.",
        ],
      },
      {
        id: "trust",
        h2: "Electrical work is a trust purchase",
        paras: [
          "Nobody lets a stranger open the panel without a reason to believe him. The reasons are simple and cheap to show: a licence number, insurance, a real photo of the person who will arrive, and a plain answer about what the visit costs.",
          "Put the licence and insurance in the footer of every page and in the profile description. Add one paragraph about who does the work: you, your apprentice, a crew. Homeowners ask this and most sites never answer it.",
          "Then be specific about price. Say the diagnostic fee, say whether it comes off the repair, and give ranges on the planned pages. The company that names a number first usually gets the call, because the other two look like they are hiding something.",
        ],
      },
      {
        id: "emergency",
        h2: "Win the emergency without buying shared leads",
        paras: [
          "For the today call, the map decides, not the website. A homeowner with a burning smell taps the nearest name with reviews and calls. So the profile needs the right category, correct hours, your service area and photos of real work.",
          "Then check what happens when nobody answers. Call your own number at 7pm and at noon on Saturday. If it rings out, the job went to the next name on the map, and no ad budget fixes that.",
          "A text back answers the missed call in under a minute, says when you will call, and keeps the lead in one inbox. That is cheaper than a marketplace lead that is sold to three other electricians at the same time.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews: when to ask and what to ask for",
        paras: [
          "Ask on the day of the visit, by text, before the next job pulls you away. A day later the ask feels like a favour; an hour later it feels like part of the service.",
          "Do not write the review for the customer, and do not offer anything for it. Ask for one sentence about the job and the town, because those two details help the next person decide and help the profile match local searches.",
          "Put three real reviews next to the quote form on the panel and charger pages. That is where the money decision happens, and that is where a review does the most work.",
        ],
      },
      {
        id: "repeat",
        h2: "The second customer is already on your list",
        paras: [
          "Every customer you have served owns a house full of electrical work you have not done yet. A panel from 1978, a garage with no outlet, a bathroom with no fan, a kitchen that needs more circuits.",
          "So keep a simple list: name, address, what you did, what you saw and the year of the panel. Then use it twice a year with one useful message, not a discount blast. In autumn, a generator and heating check. In spring, outdoor lighting, fans and EV chargers.",
          "The same list works with realtors and property managers, who need a licensed electrician on short notice and refer the same name again once they trust it.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong call:",
        ],
        bullets: [
          "Leads sold to several electricians at once, where you pay to quote against three others.",
          "A site that leads with a wall of safety warnings and no page about the job the homeowner wants.",
          "Forty town pages with the same text and a new town name.",
          "Ads for emergency work with no one to answer the phone at night.",
          "Discounting a panel upgrade to win the job, then finding the extra work that makes it lose money.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, hours, service area, licence line and photos on the profile. Call your own number at 7pm.",
          "Week two: the panel page and one more planned page, each with a price range, a photo of your work and a quote form.",
          "Month one: the text back, a review request on every visit, and three reviews beside the quote form.",
          "Month two: the remaining job pages, the customer list and the first seasonal message to it.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for electricians and other home service companies: one page per planned job, the profile work, review requests, the weekly post, the text back and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [electrician marketing page](/electrician-marketing) shows what is included. If your site gets visits but no calls, read [why your contractor website is not getting leads](/blog/contractor-website-not-getting-leads).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do electricians get more calls?",
        a: "Show the jobs you want on their own pages, keep the map profile complete, put your licence and a price range where people can see them, ask for a review on the day of the visit, and make sure the phone is answered after 5pm or gets a text back.",
      },
      {
        q: "Which page should an electrician write first?",
        a: "The panel upgrade page. It is searched all year, the ticket is large, and a finished panel photo proves skill better than any paragraph. Add the EV charger page next if your area has many garages.",
      },
      {
        q: "Should I show my licence number on my website?",
        a: "Yes. Electrical work is a trust purchase and the number costs you nothing to show. Put it in the footer and in the profile description, and say whether you or a crew does the work.",
      },
      {
        q: "Are paid lead services worth it for electricians?",
        a: "Usually not for a small shop. A shared lead is sold to several companies, so you pay to quote against competitors you cannot see. A complete profile, job pages and a fast answer bring calls you own.",
      },
      {
        q: "Do electricians need a blog?",
        a: "Less than they need job pages, a complete profile and a review habit. A short weekly post helps for common questions, like what a panel upgrade involves or why a breaker keeps tripping. Six useful posts beat forty news posts.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Electrician marketing", href: "/electrician-marketing" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "contractor-website-not-getting-leads",
      "contractor-review-requests-without-fake-reviews",
      "indianapolis-electrician-panel-upgrades",
    ],
  },
  {
    slug: "handyman-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Handyman",
    tradeHref: "/home-service-business-marketing",
    title: "Handyman Marketing Ideas",
    description:
      "Handyman marketing ideas for a small business: a list of the five jobs you want, one page each, real photos, reviews and repeat work from the same house.",
    h1: "Handyman marketing ideas: pick five jobs and own them",
    dek: "A handyman can do fifty things, and that is the problem. Pick five and rank for them.",
    takeaways: [
      "A handyman who says yes to everything looks like a stranger who can do anything. Pick five jobs and name them.",
      "One page per job, written in the words a homeowner uses, beats one page called Services.",
      "Photos of your own work are the cheapest trust you can buy.",
      "The same house has more work in it. Ask for it on the invoice, not in a newsletter.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 7,
    sections: [
      {
        id: "the-real-job",
        h2: "The real job is choosing",
        paras: [
          "A handyman is asked to hang a TV, fix a gate, patch a ceiling, replace a faucet and assemble a shed, often in the same week. That range is a strength on the job and a weakness in the search.",
          "Google and the homeowner both need a reason to pick you over a general contractor or a specialist. That reason is a named job. A company known for drywall repair and door work gets those calls. A company called Services gets none.",
          "So list the five jobs you want most: the ones you do well, the ones that pay, the ones you want three of next month. Then build the marketing around those five.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score your setup against each line.",
        ],
        bullets: [
          "A profile with handyman as the main category and your top jobs listed as services.",
          "One page per job you want, in the homeowner's words: drywall repair, door repair, fence repair, TV mounting, furniture assembly.",
          "Photos of your own finished work, before and after, with the town in the caption.",
          "A price note on every page: hourly rate, trip fee or a range for the common job.",
          "A text back for calls you miss while you are on a ladder.",
          "A review request the same day, by text.",
          "A booking form that asks for the job, the address and two photos.",
          "A note on the invoice that names the next job you do.",
        ],
      },
      {
        id: "pages",
        h2: "One page per job, in the homeowner's words",
        paras: [
          "Homeowners do not search handyman services near me only. They search what is broken: drywall hole repair, screen door replacement, gate sagging, ceiling water stain, cabinet door hinge.",
          "Each page should say what the job includes, what usually makes it bigger, how long it takes and what it costs. Then three photos of your work and one way to book.",
          "Start with the three pages you can write in an afternoon. A page with six real photos and an honest price beats a page with a paragraph about quality workmanship.",
        ],
      },
      {
        id: "photos",
        h2: "Photos do the selling",
        paras: [
          "Handyman work is small and visual. A patched ceiling, a straight gate and a tidy caulk line say more than any promise about craftsmanship.",
          "Take three photos on every job: one before, one after, one detail. Ask before you post and never show a customer's face, a family photo or a house number.",
          "Put the best ones on the job page and on the profile. A profile with forty real photos looks like a working business. A profile with three stock images looks like a side project.",
        ],
      },
      {
        id: "price",
        h2: "Say what the visit costs",
        paras: [
          "The most common question a handyman gets is what do you charge. Most sites refuse to answer it, so the homeowner calls the one that does.",
          "Give an hourly rate or a trip fee and one line about a minimum. For common jobs, give a range and say what changes it: size, height, materials, whether the wall needs paint.",
          "You do not have to publish every price. You have to remove the fear that a small job will bring a large bill. One line about the minimum visit does that.",
        ],
      },
      {
        id: "repeat",
        h2: "The same house has five more jobs",
        paras: [
          "A homeowner who called you for a door also has a loose railing, a dripping faucet and a shelf to hang. Nobody asks, so the work goes to whoever is called next.",
          "Walk the house before you leave. Say what you saw and what it would cost. Then put two lines on the invoice and follow up once, the next month.",
          "Keep a simple list of every customer and what you did. Twice a year, send one useful message to that list. A handyman with two hundred past customers has a business that does not depend on ads.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews that name the job and the town",
        paras: [
          "A review that says \"fixed the drywall in our hallway in two hours\" does two jobs. It tells the next homeowner what you do, and it puts the job name and the town into the words Google reads on your profile.",
          "Ask by text before you leave the driveway, with a link straight to the review form. Say one sentence about what you would like mentioned: the job and the town. Do not write the review for them and do not offer a discount for it. Google removes reviews that are bought or written by the owner.",
          "Reply to every review, the short ones as well. A two-line reply that thanks the customer and names the job adds another mention of the work in plain words. A calm reply to a one-star review does more for the next reader than twenty perfect ratings with no answer.",
        ],
      },
      {
        id: "season",
        h2: "Sell the season before it starts",
        paras: [
          "Handyman work follows the house, and the house follows the calendar. Late autumn is the best time for gutters, door adjustments, weather stripping and storm windows. Early spring is gates, decks, screens and exterior prep. June is the time everyone asks for a shelf, a fence board and a screen door.",
          "Write one short list on your site two or three weeks before each of those periods: what you do, what it costs and how to book. Then send the same list to your past customers. A homeowner who just felt the first cold morning is ready to book the jobs she put off in summer.",
          "Keep the list to five jobs. A short list reads like a plan. A long list reads like a brochure.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong call:",
        ],
        bullets: [
          "Shared leads sold to several handymen at once, especially for small jobs.",
          "A site that lists forty services and prices none of them.",
          "Stock photos of men in hard hats who are not you.",
          "Forty town pages with the same text and a new town name.",
          "Discount coupons for the job you already do at a fair price.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, services, hours, service area and ten real photos on the profile. Call your own number after 6pm.",
          "Week two: three job pages with photos and a price note, plus a booking form that asks for two photos.",
          "Month one: the text back and a review request on every visit.",
          "Month two: the last two job pages, the customer list, and one follow-up message to it.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for handymen and other home service companies: one page per job, the profile work, review requests, the weekly post, the text back and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. If your site gets visits but no calls, read [why your contractor website is not getting leads](/blog/contractor-website-not-getting-leads).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best handyman marketing ideas for a small town?",
        a: "Own five jobs with one page each, put real photos of local work on the profile, ask for a review on the day of the visit and message past customers twice a year. In a small town, referrals and repeat work do more than ads.",
      },
      {
        q: "How do handymen get more customers?",
        a: "Name the jobs you want, give each one a page with real photos and a price note, keep the map profile complete, ask for a review the same day and follow up with the customers you already served.",
      },
      {
        q: "Is it better to be general or to specialize?",
        a: "Be general on the job and specific in the search. You can still fix anything. Name five jobs on the site so the search and the homeowner have a reason to pick you.",
      },
      {
        q: "Do I need a website if I get work by word of mouth?",
        a: "Yes, for the referral. When a neighbour gives your name, the next step is a search. A simple site with photos, a price note and a booking form turns that search into a call.",
      },
      {
        q: "How do handymen get more reviews?",
        a: "Ask by text before you leave the driveway, with a direct link. Say what you want in one sentence: the job and the town. Never write the review or pay for it.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "handyman-google-business-profile",
      "handyman-website-checklist",
      "contractor-website-not-getting-leads",
      "fence-company-marketing-ideas",
      "handyman-referrals-and-repeat-work",
    ],
  },
  {
    slug: "handyman-google-business-profile",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Handyman",
    tradeHref: "/home-service-business-marketing",
    title: "Handyman Google Business Profile Guide",
    description:
      "Set up a handyman Google Business Profile the right way: category, services, service area, hours, photos and reviews, and the mistakes that hide the listing.",
    h1: "Handyman Google Business Profile: the setup that brings calls",
    dek: "Most handymen have a profile. Few have one that shows up for the jobs they want.",
    takeaways: [
      "The main category decides which searches your profile can appear in. Handyman is not the same as contractor.",
      "A service-area business hides the address. That is allowed and it is the right choice for a van.",
      "Each service you add is one more chance to match a search.",
      "Photos and reviews are the two parts most handymen leave empty.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 7,
    sections: [
      {
        id: "category",
        h2: "Start with the category",
        paras: [
          "The category is the single biggest setting on the profile. It decides which searches can show the listing at all, so a wrong category hides you from the calls you want.",
          "Most handymen should take Handyman as the main category. Add secondary categories only for work you really do, like Contractor, Deck builder or Painter. A category you cannot serve brings the wrong call and hurts the profile.",
          "Check it once a year. Google adds and removes categories, and a category that was right two years ago may no longer be the best one for you.",
        ],
      },
      {
        id: "area",
        h2: "Service area, not a home address",
        paras: [
          "If you work from a van and do not want customers at your house, set the profile as a service-area business. Google then hides the street address and shows the areas you cover.",
          "Choose the towns and ZIP codes you will really drive to. A wide radius looks good and brings calls you decline, which teaches both the customer and Google the wrong thing.",
          "If you do have a shop or a yard that customers visit, show the address and keep the hours exact. A homeowner who drives to a closed gate leaves one review, and it stays.",
        ],
      },
      {
        id: "services",
        h2: "Fill in the services list",
        paras: [
          "The services section is free space to name the jobs you want. Each service you add is another phrase the profile can match: drywall repair, door installation, fence repair, furniture assembly, TV mounting.",
          "Write them the way a homeowner would say them, not the way a supplier would. Add a short description to the five that matter most and point each one at the matching page on your site.",
          "Keep the list honest. A service you list and cannot do brings a call you must refuse, and that refusal costs more than the listing gained.",
        ],
      },
      {
        id: "hours",
        h2: "Hours that match your phone",
        paras: [
          "The hours on the profile are a promise. If they say open until six and the phone rings out at five, the customer assumes you are closed for good.",
          "Set hours you can keep, and mark holidays in advance. If you answer texts in the evening but not calls, say so in the description and use a text back so a missed call still gets a reply.",
          "Then test it. Call your own number at 6pm and on Saturday morning. Most handymen find one gap in that test, and that gap is where the calls go to someone else.",
        ],
      },
      {
        id: "photos",
        h2: "Photos and posts",
        paras: [
          "Add photos every week. Before and after shots of small jobs work best: a patched wall, a new gate latch, a rebuilt step. Shoot them level, in daylight, without a mess in the frame.",
          "Do not use stock images. They are easy to spot and they tell the customer nothing about your work. Google also asks for real photos of the business.",
          "A short post once a week keeps the profile active. One photo, two sentences about the job and the town, and a link to the matching page on your site is enough.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews, asked for the right way",
        paras: [
          "Ask on the day of the visit, by text, with a link straight to the review form. A handyman who asks on the driveway gets three times the reviews of one who asks by email a week later.",
          "Never write the review, never offer a discount for one, and never ask a friend to post one. Fake reviews break Google's rules and can remove the whole profile.",
          "Reply to every review, and reply to the bad ones calmly. A two-line answer that says what you did to fix it convinces the next reader more than ten perfect ratings.",
        ],
      },
      {
        id: "mistakes",
        h2: "The mistakes that hide a listing",
        paras: [
          "These are common and they cost calls:",
        ],
        bullets: [
          "A business name stuffed with keywords, like Joe's Handyman Drywall Fence Repair. Google can suspend the profile for it.",
          "A home address shown when customers never come there.",
          "The same phone number or address used on several profiles.",
          "No services and no photos, so the profile has nothing to match.",
          "Hours that nobody keeps.",
        ],
      },
      {
        id: "contact",
        h2: "Messages, calls and the booking link",
        paras: [
          "Most handyman calls start on a phone, and many come while you are holding a drill. Turn on messages in the profile so a homeowner can text you without leaving the search page. Then answer in the same place, not from a new number the customer does not know.",
          "Add the link to your booking form as the website link, and as the appointment link if you have one. A profile that says call for a quote and nothing else loses the homeowner who prefers to type.",
          "Put your real service towns in the description in one sentence. A visitor reads the first two lines before deciding to tap, so name the jobs and the area there, not your life story.",
        ],
      },
      {
        id: "posts",
        h2: "Posts and the weekly photo",
        paras: [
          "A post once a week keeps the profile active and gives Google fresh words to match. Use one photo of the week's job, two sentences about the work and the town, and a link to the matching job page.",
          "Posts work best when they show the job, not an ad. A patched ceiling and a line saying what it took beats a graphic that says we are the best. Save the offers for the start of a season, when the homeowner is already thinking about the work.",
          "Do not post the same photo five times. A short set of real jobs through the year shows a working business and gives the next customer a reason to call.",
        ],
      },
      {
        id: "order",
        h2: "Do it in this order",
        paras: [
          "Day one: category, service area, hours, phone and a description that names your five jobs.",
          "Week one: the services list, ten real photos, and the link to your site on each main service.",
          "Week two: a review request by text after every visit, and a reply to every old review.",
          "Month one: one post a week and one new photo set a week.",
        ],
      },
      {
        id: "check",
        h2: "Check your handyman Google Business Profile once a month",
        paras: [
          "A profile drifts. Hours change, a service is dropped, a photo goes stale, and the listing still says what you did last year. Ten minutes a month keeps it accurate.",
          "Open the profile on your phone and check four things: the phone number rings you, the hours match this month, the top three services are the jobs you want, and the newest photo is from the past thirty days.",
          "Then read the reviews and answer every new one in a sentence. A reply that names the job, such as gutter cleaning or door repair, tells the next reader what you do without sounding like an ad.",
          "If the profile is new, ask five past customers for a review in the first month. The first reviews carry the most weight.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach sets up and maintains this for handymen and other home service companies: the profile work, the service list, the photos, the review requests, the weekly post and the pages each service points to.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [handyman marketing ideas](/blog/handyman-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best category for a handyman on Google?",
        a: "Handyman as the main category, for most small businesses. Add a secondary category only for work you really do, like contractor, painter or deck builder. A category you cannot serve brings calls you must refuse.",
      },
      {
        q: "Can a handyman hide his home address?",
        a: "Yes. Set the profile as a service-area business and Google hides the street address and shows the areas you cover. Choose towns you will really drive to.",
      },
      {
        q: "Should the business name include my main service?",
        a: "No. The name must be the name you use in the real world. A name stuffed with keywords like Drywall and Fence Repair can get the profile suspended.",
      },
      {
        q: "How many photos should a handyman profile have?",
        a: "More than you think, and they must be real. Add a few every week: before, after and one detail. Forty real photos look like a working business. Three stock images do not.",
      },
      {
        q: "What should a handyman Google Business Profile include?",
        a: "Start with your real business name and handyman as the main category. Add the service area you really cover, real hours, a phone number that answers and a short description of the jobs you do. Then list your services, add real photos and ask for a review after every visit. Verification can take a few days, and trust builds over weeks.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "handyman-marketing-ideas",
      "google-business-profile-for-contractors",
      "handyman-website-checklist",
      "handyman-referrals-and-repeat-work",
    ],
  },
  {
    slug: "handyman-website-checklist",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Handyman",
    tradeHref: "/home-service-business-marketing",
    title: "What Should a Handyman Website Include?",
    description:
      "What should a handyman website include? The pages, photos, price note, booking form and phone number that turn a visit into a call, and what to leave out.",
    h1: "What a handyman website must have to get calls",
    dek: "Ten parts, in the order they earn their place. Leave one out and the visitor leaves too.",
    takeaways: [
      "The phone number and the service area belong above the fold, not in the footer.",
      "Five job pages beat one Services page, because homeowners search the broken thing.",
      "A booking form that asks for two photos saves a visit and wins the small job.",
      "Leave out sliders, stock photos, badges you did not earn and long paragraphs about you.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "top",
        h2: "What goes at the top of every page",
        paras: [
          "The first screen has one job: say what you do, where you do it and how to reach you. A homeowner on a phone should see the phone number and the hometown without scrolling.",
          "So the header needs the business name, a tap-to-call number and nothing else. The first block needs one sentence: handyman repairs in these towns, and the five jobs you want.",
          "Then a booking button. Not a contact page link, a button that opens a short form with four fields: name, phone, the job and two photos.",
        ],
      },
      {
        id: "pages",
        h2: "The pages you need",
        paras: [
          "A small site with the right pages beats a large site with the wrong ones. Start with these:",
        ],
        bullets: [
          "Home, with the five jobs and the towns.",
          "One page per job you want, at least three to start.",
          "A pricing page or price notes on each job page.",
          "A reviews page with real quotes and the town.",
          "An about page with your face and your name.",
          "A contact and booking page with the form and the phone.",
        ],
      },
      {
        id: "proof",
        h2: "Proof, not claims",
        paras: [
          "Every handyman site says quality work and fair prices. None of it moves a homeowner, because every competitor says the same thing.",
          "Proof moves them: photos of your work, a review that names the job, a price you will state, a length of time in business you can show and a face with a name.",
          "Put one piece of proof next to every call to action. A photo of a finished patch beside the booking button does more than a paragraph about craftsmanship above it.",
        ],
      },
      {
        id: "form",
        h2: "The form that saves a visit",
        paras: [
          "Ask for four things: name, phone, what is broken and two photos. Each extra field loses people, and each photo saves you a trip to quote a small job.",
          "Send the form to an inbox you check and to a phone. A form that lands in a mailbox nobody opens is the same as a form that failed.",
          "Reply within the hour if you can. A handyman who answers an online form in twenty minutes usually gets the job before the others even read theirs.",
        ],
      },
      {
        id: "speed",
        h2: "Speed on a phone",
        paras: [
          "Most of your visitors are on a phone, often on mobile data in a driveway. A site that takes five seconds to show a photo loses half of them.",
          "Compress the photos before you upload them. Keep one clear photo per job above the text instead of a gallery of ten. Remove the video background and the slider nobody watches.",
          "Check it on your own phone, on mobile data, with the sound off. If the number is hard to tap or the page jumps while it loads, fix that first.",
        ],
      },
      {
        id: "local",
        h2: "Say where you work",
        paras: [
          "Name the towns and neighbourhoods you serve, and say where you will not go. A visitor who is outside your area should find out on the first screen, not after a phone call.",
          "Do not build forty town pages with the same text and a new name. Write one service area page that lists your towns and links to the job pages, and add a real page only where you have done several jobs.",
          "Link the site to your Google profile and put the same phone number on both. The same number everywhere is how Google connects the two.",
        ],
      },
      {
        id: "photos",
        h2: "Photos and captions that win the job",
        paras: [
          "A handyman site lives or dies on its photos. Shoot three on every job: the problem, the finished work and one close-up that shows the detail. Take the after photo from the same spot as the before photo so the change is easy to see.",
          "Write a caption under each photo with the job and the town: \"Drywall patch on a garage ceiling, two hours, two towns over from here.\" The caption tells a visitor that you have done this before, and it tells Google what the page is about in words a person actually writes.",
          "Ask before you post. Keep faces, family photos and house numbers out of the frame. Clean the tools and the drop cloth out of the shot. A tidy photo of a small job sells better than a wide photo of a messy room.",
        ],
      },
      {
        id: "words",
        h2: "The words on the page",
        paras: [
          "Write headings the way a homeowner speaks: \"Door will not close straight\", not \"Carpentry services\". Under each heading, answer three things in a few lines: what the job includes, how long it takes and what it costs.",
          "Keep paragraphs short. Most visitors read on a phone with one thumb, so two or three sentences per paragraph is enough. Put the price or the minimum visit in bold so it is the first thing a scanner sees.",
          "Name your towns in the first screen. A homeowner who reads \"serving these five towns and the roads between them\" knows in two seconds whether to keep reading.",
        ],
      },
      {
        id: "skip",
        h2: "What to leave out",
        paras: [
          "These cost trust or money:",
        ],
        bullets: [
          "A slider that moves before anyone reads it.",
          "Stock photos of a stranger in a hard hat.",
          "Badges for awards and associations you do not have.",
          "Fake or copied reviews, which break Google's rules.",
          "A chat widget nobody answers.",
          "A popup that asks for an email before the visitor reads anything.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: the phone number and the first sentence on every page, and the four-field booking form that reaches your phone.",
          "Week two: three job pages with your own photos.",
          "Month one: price notes, a reviews page, an about page with your face.",
          "Month two: compress the images, test on mobile data, and add the next two job pages.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for handymen and other home service companies: the site, one page per job, the booking form, the profile work, review requests, the weekly post and the text back.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [website design page](/website-design-for-contractors) shows what is included. To start with the profile instead, read [handyman Google Business Profile](/blog/handyman-google-business-profile).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What should a handyman website include to show up on Google?",
        a: "One page per job you want, each with a clear heading, real photos, a price note and the towns you serve. Add a complete Google Business Profile with the same phone number. Nobody can promise a position, but these are the parts Google needs to match the page to a search.",
      },
      {
        q: "How many pages does a handyman website need?",
        a: "Six to start: home, three job pages, reviews and a contact page. Add one page per new job you want. A small site with the right pages beats a large site with one Services page.",
      },
      {
        q: "Should a handyman website show prices?",
        a: "Show the hourly rate or the minimum visit, and give a range for common jobs. Most people skip a handyman because they fear a small job brings a large bill. A price note removes that fear.",
      },
      {
        q: "What should the contact form ask for?",
        a: "Four things: name, phone, the job and two photos. Send it to your phone as well as your inbox, and reply the same day.",
      },
      {
        q: "Do I need a separate page for each town?",
        a: "No. One service area page that lists your towns is enough. Add a page for a town only when you have done several real jobs there and can write something specific.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "handyman-marketing-for-one-person-business",
      "handyman-marketing-ideas",
      "handyman-google-business-profile",
      "handyman-referrals-and-repeat-work",
    ],
  },
  {
    slug: "handyman-marketing-for-one-person-business",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Handyman",
    tradeHref: "/home-service-business-marketing",
    title: "Handyman Marketing Plan for One Person",
    description:
      "A handyman marketing plan for one person: two hours a week, in the order that pays, without ads or shared leads. Price, profile, pages and repeat work.",
    h1: "Handyman marketing for a one-person business",
    dek: "You have no office, no staff and two hours a week. Spend them where the calls are.",
    takeaways: [
      "A one-person business cannot answer every call, so the answer system matters more than the ad budget.",
      "Two hours a week is enough if you spend them in the right order.",
      "Small repeat jobs from past customers are the cheapest work you can get.",
      "Do not buy leads until the free parts are done.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "constraint",
        h2: "The real constraint is your hands",
        paras: [
          "A one-person handyman has one van, one pair of hands and about forty billable hours in a good week. More leads are useless if the calendar is full or if the phone rings while you are on a ladder.",
          "So the plan is not more traffic. It is better calls, fewer wasted trips and a full week in the weeks you want, which for most handymen means steady small jobs, not one big project.",
          "That changes the work. You want the two-hour jobs close to home that turn into five more, not the three-day job forty minutes away that blocks the calendar.",
        ],
      },
      {
        id: "hours",
        h2: "Where two hours a week goes",
        paras: [
          "Split it like this and repeat it every week:",
        ],
        bullets: [
          "Fifteen minutes: three photos from the week's jobs, uploaded to the profile and one job page.",
          "Twenty minutes: five review requests by text to this week's customers, and a reply to any new review.",
          "Twenty minutes: one follow-up message to past customers who have an open job you saw.",
          "Thirty minutes: one short post or one job page improved, not a new one every week.",
          "Thirty-five minutes: answer the messages the site and the profile brought in.",
        ],
      },
      {
        id: "answer",
        h2: "Answer, even with your hands full",
        paras: [
          "A solo handyman misses calls all day. That is normal, and it is also where most of the lost work hides: the caller does not leave a message, she calls the next name.",
          "A text back fixes this without hiring anyone. The missed call gets an automatic text that says when you will call, and the lead waits in one inbox instead of vanishing.",
          "Then keep one promise: call back the same evening. The whole system fails if the text promises a call and the call never comes.",
        ],
      },
      {
        id: "past",
        h2: "The list you already have",
        paras: [
          "Write down every customer from the last two years: name, phone, what you did, what you noticed. That list is worth more than any ad, because those people already paid you and already trust you.",
          "Use it twice a year with one useful message. In spring: outdoor repairs, gates, decks, gutters. In autumn: weather stripping, door adjustments, heat-season fixes.",
          "Keep it simple: a spreadsheet and your phone. Do not buy software for a list of two hundred names.",
        ],
      },
      {
        id: "jobs",
        h2: "Take the jobs that repeat",
        paras: [
          "Some jobs pay once and some jobs come back. TV mounting pays once per house. Door and drywall repair, rental turnovers and small commercial maintenance come back every year.",
          "If you want a steadier week, aim at the repeat work: small landlords, property managers, realtors and one or two shops near you. Five good accounts can fill the quiet weeks.",
          "Say yes to the one-off job when the week is empty, but put the repeat work on the site. That is what the year is built on.",
        ],
      },
      {
        id: "pricing",
        h2: "Price so you do not work for free",
        paras: [
          "A one-person business loses money in small ways: the half-hour drive for a twenty-minute job, the second trip for a part, the quote given on the phone that turns into an hour of free advice. A simple price list stops most of that.",
          "Set an hourly rate, a minimum visit and a trip fee outside your main towns. Then give a flat range for the five jobs you want most. Write it down once and put it on the site and in your phone notes, so every caller hears the same number.",
          "Raise the rate when the calendar is full two weeks out. A solo handyman who is booked solid and still charging last year's rate is leaving money on the table and working harder for it.",
        ],
      },
      {
        id: "one-page",
        h2: "The one-page plan",
        paras: [
          "Write the plan on one page and tape it inside the van door. Top of the page: the five jobs you want and the towns you serve. Below that: the weekly two-hour routine, the review request and the text back you use for missed calls.",
          "Then add one line for the month: the job page you will add, the property manager you will call, or the past-customer message you will send. One line a month is twelve improvements a year, which is more than most companies with a marketing budget make.",
          "Review the page on the first Monday of each month. Cross out what you did, keep what worked and change one thing. A plan that fits on one page gets used. A plan in a binder does not.",
        ],
      },
      {
        id: "skip",
        h2: "What not to spend on yet",
        paras: [
          "These are the usual ways a solo handyman loses money:",
        ],
        bullets: [
          "Shared leads for jobs under two hundred dollars.",
          "A monthly ad budget with nobody to answer the phone.",
          "A custom logo, a van wrap and a new site before the profile is complete.",
          "Software with a monthly fee for a list you keep in a spreadsheet.",
          "A newsletter nobody asked for.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: profile complete, phone tested after 6pm, text back on.",
          "Week two: three job pages, each with photos and a price note.",
          "Month one: review request after every visit, and the customer list built.",
          "Month two: the first message to the list, and one repeat-work account in reach.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach runs the parts a solo handyman has no time for: the profile work, the job pages, the review requests, the weekly post, the text back and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the full idea list, read [handyman marketing ideas](/blog/handyman-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What should a handyman marketing plan for one person include?",
        a: "A complete Google Business Profile, three to five job pages with photos and prices, a review request after every visit, a text back for missed calls, and two messages a year to past customers. Run it in two hours a week before you spend money on ads.",
      },
      {
        q: "How much should a one-person handyman spend on marketing?",
        a: "Start near zero. A complete profile, five job pages, a review habit and a text back cost time, not money. Add a monthly service only when those parts are done and the phone is answered.",
      },
      {
        q: "How do I get work when the calendar is empty?",
        a: "Message the customers you already served, with one specific job you saw at their house. Then post two photos of recent work and ask the last ten customers for a review. Past customers answer first.",
      },
      {
        q: "Should I hire someone before I spend on ads?",
        a: "Answer the phone first. A text back costs less than a helper and stops the leaks you already have. Hire when the calendar is full for a month, not when it is empty.",
      },
      {
        q: "How do I compete with bigger handyman companies?",
        a: "With speed and proof. Answer faster, state a price, show your own photos and name the towns you cover. A big company cannot answer a Tuesday evening text faster than you.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Missed call text back", href: "/missed-call-text-back" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "handyman-marketing-ideas",
      "handyman-website-checklist",
      "handyman-referrals-and-repeat-work",
      "handyman-google-business-profile",
    ],
  },
  {
    slug: "handyman-referrals-and-repeat-work",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Handyman",
    tradeHref: "/home-service-business-marketing",
    title: "Handyman Referrals and Repeat Work",
    description:
      "Handyman referrals and repeat work: how one visit turns into three jobs through the walk-through, the invoice line, the follow-up and the referral ask.",
    h1: "Handyman referrals: turn one visit into three jobs",
    dek: "The cheapest customer is the one who already paid you.",
    takeaways: [
      "Walk the house before you leave and write down what you saw.",
      "Put two lines on the invoice: what you did and what comes next.",
      "Follow up once, a month later, with a specific job and a price range.",
      "Realtors and small landlords refer the same name again if you answer fast.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "walk",
        h2: "Walk the house before you leave",
        paras: [
          "You are already inside the house with your tools. Ten minutes of walking and noting turns one job into a list.",
          "Look at doors, hinges, caulk, railings, steps, gutters, outlets, cabinet doors and the ceiling under the bathroom. Say what you see out loud, without a sales tone: the gate will sag again in a year, that caulk line is ready to fail.",
          "Write it on your phone before you drive away. Memory is not a list, and a list is what gets the next job.",
        ],
      },
      {
        id: "invoice",
        h2: "Two lines on the invoice",
        paras: [
          "The invoice is the most read document you send. Add two lines under the total: the next job you recommend, with a price range, and how to book it.",
          "Keep it short. Fixed: gate latch and hinge. Suggested next: front step repair, about two hours, materials included. Text this number to book.",
          "Do not add a discount or an expiry date. A real price on a real problem is enough, and urgency tricks cost trust with the neighbours you want.",
        ],
      },
      {
        id: "followup",
        h2: "Follow up once, then stop",
        paras: [
          "A month later, send one message to the customers who were happy. Name the job you saw and ask if they want it done this season.",
          "One message. If there is no answer, note it and move on. Two or three follow-ups turn a helpful message into noise, and the customer remembers the noise.",
          "Track the answers in the same list as your customers. Over a year, that list tells you which jobs are worth chasing and which ones nobody buys.",
        ],
      },
      {
        id: "realtors",
        h2: "Realtors and small landlords",
        paras: [
          "Two kinds of customer send repeat work: realtors with a closing date and landlords with a turnover. Both need someone who answers, shows up and sends a photo when the job is done.",
          "Reach them with one short introduction and one example: here is what I fixed last week, here is what I charge, here is my number. Do not send a brochure. Send proof and a price.",
          "Then be the one who answers on a Friday afternoon. Most handymen do not, and that is the whole opportunity.",
        ],
      },
      {
        id: "reviews",
        h2: "Ask for the review and the neighbour",
        paras: [
          "Ask for a review by text the same day, and ask for one specific thing: the job and the town. That is what the next reader needs.",
          "Then ask one more question, in person: is there a neighbour with the same problem? A handyman who works three houses on one street saves drive time and gets three reviews from people who talk to each other.",
          "Never offer money for a review or write one for a customer. Both break Google's rules and both are easy to spot.",
        ],
      },
      {
        id: "repeat-types",
        h2: "Three kinds of repeat work",
        paras: [
          "Not every repeat job is the same, and each one needs its own reminder:",
        ],
        bullets: [
          "The seasonal list: gutters in autumn, weather stripping before winter, screens and gates in spring. Send one message when the season turns.",
          "The landlord turnover: a new tenant every year or two, with the same list of small repairs. Ask for a standing day each month.",
          "The yearly touch-up: the shelf you hung, the deck you stained, the caulk line you fixed. A short note a year later, naming the job, brings the next one.",
        ],
      },
      {
        id: "list",
        h2: "Keep a simple customer list",
        paras: [
          "You do not need software for this. A spreadsheet with five columns is enough: name, phone, address, what you did and the date. Add the next job you noticed in a notes column while the visit is fresh.",
          "Once a month, open the list and pick five customers you have not spoken to since the job. Send one short text that names the work you did and asks about the next job you saw. Five messages take ten minutes and often bring one booking.",
          "Ask before you add someone to the list, and never share it. A short message from the same number that fixed their door is welcome. A monthly newsletter is not.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These cost more than they bring:",
        ],
        bullets: [
          "A referral fee paid in cash with no record.",
          "A monthly newsletter to a list of twenty people.",
          "A discount for a review.",
          "Chasing a customer who said no three times.",
          "Taking a job you cannot finish on time to keep the relationship.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: start the walk-through and write the notes on your phone.",
          "Week two: add the two invoice lines and one follow-up message a month later.",
          "Month one: five realtor or landlord introductions with one photo and one price.",
          "Month two: review requests on every visit, and the neighbour question at the end of each job.",
        ],
      },
      {
        id: "card",
        h2: "A card that makes handyman referrals easy to pass on",
        paras: [
          "A happy customer cannot refer you if she has lost your number. Leave something behind on every job: a fridge card with your name, the phone and one line on what you fix.",
          "Write the line in the words a customer uses: drywall, doors, trim and small repairs. She will read it to a friend on the phone.",
          "Add a small note on the card: thank you for the referral. Then hand over two cards, one for her and one for a neighbor. Most handyman referrals start at a kitchen table or a mailbox, not online.",
          "Keep the card simple. No QR code, no long list of services, no price. The card has one job: get your number onto her fridge.",
          "The rest of the routine is in [handyman marketing ideas](/blog/handyman-marketing-ideas).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach runs the follow-up for handymen and other home service companies: the review requests, the reminder to past customers, the weekly post, the text back and one inbox so the next job does not get lost.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the full idea list, read [handyman marketing ideas](/blog/handyman-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get more referrals as a handyman?",
        a: "Finish the job well, walk the house before you leave and tell the customer what else you saw. Then ask one question: is there a neighbour with the same problem. Add realtors and small landlords, who refer the same name again.",
      },
      {
        q: "Should I pay for referrals?",
        a: "A small thank-you is normal in some markets, but keep it simple and legal in your state, and never tie it to a review. Most referrals come from good work and a fast answer, not from a fee.",
      },
      {
        q: "How often should I contact past customers?",
        a: "Twice a year with a useful seasonal message, plus one follow-up a month after a visit with a specific job. More than that feels like noise.",
      },
      {
        q: "How do I get work from realtors?",
        a: "Answer fast, send a photo when the job is done and give a price in writing. A realtor needs someone reliable before a closing, not the cheapest quote.",
      },
      {
        q: "How do I turn one handyman job into three?",
        a: "Walk the house before you leave and point out two more jobs you saw. Put the next job on the invoice, follow up a month later, and ask in person if a neighbor has the same problem. One good visit can bring a referral and two repeat jobs.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Google review automation", href: "/google-review-automation" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "handyman-marketing-ideas",
      "contractor-review-requests-without-fake-reviews",
      "handyman-marketing-for-one-person-business",
    ],
  },
  {
    slug: "painting-contractor-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Painting",
    tradeHref: "/home-service-business-marketing",
    title: "Painting Contractor Marketing Ideas",
    description:
      "Painting contractor marketing ideas that win whole-house jobs: price ranges that stop the tyre kickers, before and after photos, reviews and estimate follow-up.",
    h1: "Painting contractor marketing ideas: sell the whole house, not one room",
    dek: "One hallway pays the day. One exterior pays the month.",
    takeaways: [
      "The winning job is the whole house or the whole exterior, so market the outcome, not the room.",
      "Give a price range per square foot or per room, or the cheapest painter gets every call.",
      "Before and after photos in the same light are the strongest proof you can post.",
      "Most painting estimates die from silence, not price. Follow up on a set schedule.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 7,
    sections: [
      {
        id: "real-job",
        h2: "The real job is the estimate you did not lose",
        paras: [
          "Painting has a long gap between the call and the money. A homeowner gets three estimates, waits for the weather, asks a partner and then books in spring. Most painters lose the job in that gap, not to a better price.",
          "So marketing starts before the search and ends after the estimate. Before: the photos and reviews that make the shortlist. After: three calm follow-ups and a written scope that makes the choice easy.",
          "A painter who answers the phone, sends a written scope the same evening and follows up once a week wins more than one who only lowers the price.",
        ],
      },
      {
        id: "nine-point",
        h2: "The nine-point list",
        paras: [
          "Score your setup against each line.",
          "These painting contractor marketing ideas work for a crew of one to six. Pick the two lines with the lowest score and fix those first.",
        ],
        bullets: [
          "A profile with painter as the main category and the jobs you want in the services list.",
          "One page per job type: interior painting, exterior painting, cabinet refinishing, deck staining, commercial.",
          "Before and after photos in the same light, with the town in the caption.",
          "A price range per room or per square foot, plus what changes it.",
          "Reviews that name the job and the town, gathered on the day of the last coat.",
          "A text back for calls that come while you are on a ladder.",
          "A written estimate you can send the same evening.",
          "A follow-up sequence: day two, day seven, day twenty-one.",
          "A winter offer that keeps the crew working.",
        ],
      },
      {
        id: "photos",
        h2: "Photos win this trade",
        paras: [
          "Painting is the one trade where a good photo answers the sales question. A cut line, a straight edge and a smooth wall show skill better than any sentence.",
          "Shoot before and after from the same spot, at the same time of day, with the lights on. The comparison does the work. Add one close-up of the trim edge on the job page.",
          "Do not use a filter. Do not photograph a job that is not yours. Ask before posting and keep the house number out of the frame.",
        ],
      },
      {
        id: "price",
        h2: "Price ranges that filter the calls",
        paras: [
          "The worst call a painter gets is the one for a single room, lowest price, this weekend. A price range on the site filters those and brings the whole-house caller instead.",
          "Publish a range per room or per square foot and name what moves it: ceilings, repairs, trim, paint quality, height. Then say the estimate is free but the range is real.",
          "A homeowner who sees a number before calling has already accepted roughly what the job costs. That is the caller you want.",
        ],
      },
      {
        id: "followup",
        h2: "Follow up on a schedule",
        paras: [
          "Two days after the estimate, one message: do you have questions. Seven days later, one line: the schedule for that month is filling. Twenty-one days later, one last note, then stop.",
          "Each message should add something, not just ask. A photo of a similar house, a note about the paint you recommend, a real date on the calendar.",
          "Keep the follow-ups out of your head. Put them on the calendar with the customer's name, or they will not happen in a busy week.",
        ],
      },
      {
        id: "season",
        h2: "Winter is where the money hides",
        paras: [
          "Exterior work stops. Interior work does not, and neither does commercial work: rentals, offices, stairwells and turnover painting are all winter jobs.",
          "So sell interior in November and January: one room before the holidays, the basement in February, the trim and doors that nobody wants to do in summer.",
          "And keep the crew busy with one or two property managers who need turnover work every month. That is the account that pays the winter.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews that name the room and the town",
        paras: [
          "Painting reviews all sound the same: great job, very professional, would recommend. A review that says \"repainted our kitchen cabinets and the trim in two days\" tells the next homeowner what you can do, and it puts the job words into your profile.",
          "Ask on the last day, before the crew packs up, with a text link to the review form. You can suggest what to mention: the rooms, the colour change and the town. Never write the words for them and never pay for a review.",
          "Reply to every review with the job named: thank you for trusting us with the exterior of that ranch house in your town. Short, calm and specific replies read like a company that pays attention.",
        ],
      },
      {
        id: "whole-house",
        h2: "Find the whole-house callers",
        paras: [
          "The homeowner who calls for one accent wall rarely becomes a whole-house job. The whole-house caller usually comes from three places: a realtor, a property manager or a neighbour who just had the exterior painted.",
          "Realtors and property managers need a painter who shows up on the date and sends photos when the unit is done. Send five of them one short email with two before and after photos and a price range, and ask for one small job to prove the speed.",
          "For neighbours, leave one simple door hanger on the four houses beside every exterior job you finish. The hanger should show the before and after photo, the street name and your number. One exterior job can become two more on the same street that season.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong call:",
        ],
        bullets: [
          "Cheap shared leads for single-room jobs.",
          "A 20 percent off coupon that teaches every caller to wait for the next one.",
          "Stock photos of paint cans and rollers.",
          "A gallery with no before photo, because nobody can judge the work.",
          "Forty town pages with the same text and a new town name.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, services, photos and hours on the profile. Test your own phone at 6pm.",
          "Week two: the interior and exterior pages with price ranges and before and after photos.",
          "Month one: a written estimate template and the three follow-up messages on the calendar.",
          "Month two: cabinet and deck pages, and one commercial or turnover account in reach.",
        ],
      },
      {
        id: "first-month",
        h2: "Painting contractor marketing ideas for the first 30 days",
        paras: [
          "The best painting contractor marketing ideas are the ones you can start this week without a new tool. Use this 30-day plan to turn a quiet calendar into booked estimates.",
          "Days 1 to 7: fix the Google profile. Set Painter as the main category, list the jobs you want, add ten before and after photos with the town in the caption, and ask five past customers for a review.",
          "Days 8 to 14: write two pages, interior and exterior. Each page needs a price range, four photos and one clear call to action. Link both pages from the home page footer.",
          "Days 15 to 21: make the written estimate and the three follow-up messages. Send the next estimate the same evening, and put the day two, day seven and day twenty-one notes on the calendar.",
          "Days 22 to 30: call five realtors, two property managers and five past customers. Offer one real date for a winter interior job. Then read [painting estimate follow-up](/blog/painting-estimate-follow-up) and copy the message that fits.",
        ],
      },

      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for painting contractors and other trades: one page per job type, the profile work, review requests, the estimate follow-up, the weekly post and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the follow-up itself, read [painting estimate follow-up](/blog/painting-estimate-follow-up).",
          "[Book a Free 15-Minute Call](/contact).",
          "The same plan works for other trades. Read [HVAC marketing ideas](/blog/hvac-marketing-ideas) and [electrician marketing ideas](/blog/electrician-marketing-ideas) for the version for those crews.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best painting contractor marketing ideas for a small crew?",
        a: "Before and after photos in the same light, a real price range per room, reviews that name the job and the town, and a three-step follow-up on every estimate. Then ask the neighbours and property managers around each finished job.",
      },
      {
        q: "How do painting contractors get more jobs?",
        a: "Show before and after photos of your own work, publish a real price range, gather reviews on the day the last coat goes on, and follow up on every estimate three times. Most jobs are lost to silence, not price.",
      },
      {
        q: "Should I publish painting prices?",
        a: "Publish a range per room or per square foot and say what moves it. The range filters the cheapest callers and brings the whole-house caller who has already accepted the rough cost.",
      },
      {
        q: "How many photos should a painting page have?",
        a: "One strong before and after pair above the text, plus three close-ups of edges and trim. Same light, same spot, no filters.",
      },
      {
        q: "How do I get work in winter?",
        a: "Sell interior work: one room before the holidays, basements in February, trim and doors. Add one or two property managers who need turnover painting every month.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "painting-google-business-profile",
      "painting-estimate-follow-up",
      "how-to-get-more-painting-customers",
      "contractor-review-requests-without-fake-reviews",
      "google-business-profile-for-contractors",
    ],
  },
  {
    slug: "painting-google-business-profile",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Painting",
    tradeHref: "/home-service-business-marketing",
    title: "Painting Business Google Business Profile",
    description:
      "Painting business Google Business Profile setup: category, services, service area, photos, reviews and the settings that decide who sees the listing.",
    h1: "Google Business Profile for painting contractors",
    dek: "The map decides most painting calls. The profile decides the map.",
    takeaways: [
      "Set Painter as the main category and add only the painting services you really sell.",
      "Service area, not a home address, if customers never come to you.",
      "Photos of your own walls and trim are the proof that wins here.",
      "Reviews that name the job and the town carry more weight than a number.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "category",
        h2: "The category comes first",
        paras: [
          "Painter is the category most painting contractors need. It covers interior and exterior work. Add a second category only if you sell something different, like cabinet refinishing or wallpaper, and only if you want those calls.",
          "Do not add general contractor or handyman to reach more searches. Each extra category brings calls outside your trade, and a declined call teaches the profile the wrong thing.",
          "Check the category once a year, because Google changes the list.",
        ],
      },
      {
        id: "area",
        h2: "Service area and hours",
        paras: [
          "If you work from a van or a yard that customers never visit, set the profile as a service-area business. Google hides the street address and shows the towns you cover.",
          "List the towns you will really paint in. Painting jobs take days, so a wide radius costs more in drive time than most painters plan for.",
          "Set hours that match your phone, including Saturday if you answer it. Then call your own number on a Saturday and see what a customer gets.",
        ],
      },
      {
        id: "services",
        h2: "Services and photos",
        paras: [
          "List the jobs you want: interior painting, exterior painting, cabinet painting, deck staining, drywall repair, commercial painting. Add a short description to the main ones.",
          "Photos are the reason painting profiles win. Upload a few each week: a finished room, an exterior wall, a close-up of a cut line, a before and after pair. Same spot, same light.",
          "Never use stock photos. Painting buyers look closely, and a stock room tells them nothing about the hand that will do their walls.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews that name the job",
        paras: [
          "Ask for the review on the last day, before the crew packs up. Send a link by text and ask for the job and the town in one sentence.",
          "A review that says they painted our 1920s house and fixed the trim is worth ten that say great job. It matches searches and it answers the real fear: damage and mess.",
          "Reply to every review. Answer the ones about paint smell, dust and delays calmly and factually. The next reader is deciding whether you will respect the house.",
        ],
      },
      {
        id: "mistakes",
        h2: "Mistakes that cost calls",
        paras: [
          "These are common in this trade:",
        ],
        bullets: [
          "A name stuffed with keywords, like Citywide Interior Exterior Painting. Google can suspend the profile.",
          "No photos, so the profile looks new or inactive.",
          "Hours that nobody keeps in the busy season.",
          "The same phone number on two profiles.",
          "Reviews bought or written by the owner.",
        ],
      },
      {
        id: "description",
        h2: "The description, the attributes and the booking link",
        paras: [
          "The description is your one short pitch: what you paint, the towns you cover and how to reach you. Write it in plain sentences, not a list of keywords. The first two lines show under the name in the search result.",
          "Fill the attributes Google asks for: free estimates, on-site services, appointment required, and any payment or licence details you can prove. These lines answer questions before the call.",
          "Add the link to your quote form or booking page. A homeowner who is ready to book will often do it at 10pm. Give her a way to do it without waiting for the phone.",
        ],
      },
      {
        id: "unfair",
        h2: "When a review is unfair",
        paras: [
          "You will get a review that is wrong, or one from someone who was never a customer. Do not answer in anger, and do not buy a set of good reviews to bury it.",
          "Reply once, in two or three calm sentences: say what you understood the problem to be and what you offered to fix. The reply is for the next reader, not for the writer.",
          "If the review breaks Google's rules, report it through the profile and wait. Most reviews stay up, and a calm reply beside one bad review usually does more good than ten vague five-star ones.",
        ],
      },
      {
        id: "order",
        h2: "Do it in this order",
        paras: [
          "Day one: category, area, hours, phone and a description with your three main jobs.",
          "Week one: services, ten photos, and a link to your site on each main service.",
          "Week two: a review request on the last day of every job.",
          "Month one: one photo set and one post a week, and a reply to every old review.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach maintains this for painting contractors: the profile, the photos, the review requests, the job pages the services point to, the weekly post and the text back.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [painting contractor marketing ideas](/blog/painting-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What Google Business Profile category should a painting business use?",
        a: "Painter as the main category for most contractors. Add a second category only for work you really sell, like cabinet refinishing. Extra categories bring calls you must refuse.",
      },
      {
        q: "Can a painting contractor hide the home address?",
        a: "Yes. Use a service-area business profile. Google then hides the address and shows the towns you cover. List only the towns you will really drive to.",
      },
      {
        q: "How many photos does a painting profile need?",
        a: "Keep adding every week. Before and after pairs, finished rooms, exteriors and close-ups of trim work. Real photos only, never stock.",
      },
      {
        q: "Do painting reviews help rankings?",
        a: "Reviews help the customer decide and give the profile something to match. Reviews that name the job and the town help more than a high count with no detail. Nobody can promise a position.",
      },
      {
        q: "What should I write in my painting business Google Business Profile description?",
        a: "Two or three plain sentences: what you paint, the towns you cover and how to book. Name your main jobs, like interior and exterior painting or cabinet refinishing. Skip the long list of city names. The first two lines show under your name in the search result.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Google Business Profile for contractors", href: "/local-seo-services" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "painting-contractor-marketing-ideas",
      "google-business-profile-for-contractors",
      "painting-estimate-follow-up",
      "how-to-get-more-painting-customers",
    ],
  },
  {
    slug: "how-to-get-more-painting-customers",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Painting",
    tradeHref: "/home-service-business-marketing",
    title: "How to Get More Painting Customers",
    description:
      "How to get more painting customers without shared leads: the profile, the photos, the price range, the estimate and the follow-up that win the job.",
    h1: "How to get more painting customers",
    dek: "There are four doors, and most painters knock on only one.",
    takeaways: [
      "The four doors are the map, the search, the referral and the past customer. Work them in that order.",
      "Photos are the deciding factor in this trade, more than price.",
      "A price range filters the callers who will never book.",
      "A follow-up on the estimate is free and most painters skip it.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "doors",
        h2: "The four doors",
        paras: [
          "New painting customers come from four places: the map, the search result, a referral from someone they trust, and a customer you already painted for.",
          "The map brings the fastest calls, because the homeowner is nearby and in a hurry. The search brings the planned job. The referral brings the best margin. The past customer brings the cheapest work of all.",
          "Most painters only work the referral door and wait. Work all four in order and the quiet weeks fill.",
        ],
      },
      {
        id: "map",
        h2: "Door one: the map",
        paras: [
          "Set the profile category to Painter, add your service towns and hours, list your services and upload photos every week.",
          "Then ask every customer for a review on the last day, and ask for the job and town in one sentence.",
          "Test your phone. A painting call in May often comes at 7pm or on Saturday, and a missed call is a job for the next painter.",
        ],
      },
      {
        id: "search",
        h2: "Door two: the search",
        paras: [
          "Write one page per job type, in the words the homeowner uses: interior painting, exterior painting, cabinet painting, deck staining, ceiling and trim.",
          "On each page: what the job includes, what changes the price, a before and after pair, three reviews and a way to book.",
          "Add the towns you work in on a service area page. Do not build forty near-identical town pages.",
        ],
      },
      {
        id: "referral",
        h2: "Door three: the referral",
        paras: [
          "Realtors, property managers and interior designers all need a painter they can trust with someone else's house. One introduction with a photo and a price is enough.",
          "Ask at the end of every good job: is there a neighbour or a friend who needs the same work. Three houses on one street saves drive time and brings three reviews from people who talk.",
          "Thank the person who referred, in writing. A short note is remembered longer than a discount.",
        ],
      },
      {
        id: "past",
        h2: "Door four: the past customer",
        paras: [
          "A house you painted three years ago needs the next room, the deck and the trim. Nobody calls unless you do.",
          "Keep a list: name, address, what you painted, when, and the colours you used. Twice a year, send one useful message. In spring, exteriors and decks. In autumn, interiors before the holidays.",
          "A list of three hundred past customers is a spring campaign you own, with no cost per lead.",
        ],
      },
      {
        id: "estimate",
        h2: "The follow-up that decides the job",
        paras: [
          "The call is only half the work. A painting estimate sits with the homeowner for days while she compares prices and waits for a partner to agree. Painters who stay in touch in that gap win more of the jobs they quoted.",
          "Send the written estimate the same evening, with the rooms, the prep, the paint, the coats, the price and a range of start dates. Then send three short follow-ups: day two, day seven and day twenty-one.",
          "Ask a question that is easy to answer, like whether the colour is picked or the date is the problem. A specific question gets a reply, and a reply tells you what to offer next. The full sequence is in [painting estimate follow-up](/blog/painting-estimate-follow-up).",
        ],
      },
      {
        id: "reviews",
        h2: "The review habit that brings the next call",
        paras: [
          "Ask for a review on the last day, before the crew packs up. Send a link by text and ask the customer to name the job and the town in one sentence.",
          "Then show the reviews where they count: on the job pages, in the profile and beside the next estimate. A quote with three real reviews beside it wins against a cheaper quote with none.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These cost money and do not bring the call you want:",
        ],
        bullets: [
          "Shared leads for single rooms.",
          "A permanent discount that teaches customers to wait.",
          "Stock photos and a gallery with no before shots.",
          "Ads that run while nobody answers the phone.",
          "A wall of text about quality instead of a photo of your own work.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: profile complete and the phone tested after 6pm.",
          "Week two: the interior and exterior pages with photos and a price range.",
          "Month one: a review request on every job and the estimate follow-up on the calendar.",
          "Month two: five realtor or property manager introductions, and the first past-customer message.",
        ],
      },
      {
        id: "neighbor",
        h2: "How to get more painting customers from each finished job",
        paras: [
          "The cheapest painting lead is the neighbor who watched the crew work for three days. She already knows how you start, how clean you leave the site and how you treat the house.",
          "So finish the job on purpose. Clean the site, walk the owner through the work, and leave a short note in the mailbox for the next door neighbor with your number and one photo of the room.",
          "Ask for the next room before you leave the driveway. A hall, a trim job or the garage takes less selling than a new customer, and it fills a slow week.",
          "Then ask for a review while the job is fresh. A review with the town and the room, such as interior painting in a two-story house, brings painting customers who search the same job in the same area.",
          "For the full list, see [painting contractor marketing ideas](/blog/painting-contractor-marketing-ideas).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach runs all four doors for painting contractors: the profile, the job pages, the review requests, the estimate follow-up, the past-customer messages and one inbox for every lead.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the full idea list, read [painting contractor marketing ideas](/blog/painting-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do painters get more customers fast?",
        a: "Message the customers you already painted for and post two photos of your latest job. Then ask the last ten customers for a review. Past customers and the map bring calls before any ad does.",
      },
      {
        q: "Is Facebook good for painting leads?",
        a: "It can work for exterior and neighbourhood work, but only with photos of your own jobs and a local radius. A page with stock photos and no reviews brings nothing.",
      },
      {
        q: "Should painters offer free estimates?",
        a: "Most do, because the market expects it. Make it worth the trip: send a written scope the same evening and follow up three times. A free estimate with no follow-up is wasted fuel.",
      },
      {
        q: "How do I win a painting job against a cheaper bid?",
        a: "Do not fight on the last dollar. Show your own photos, a written scope that names the paint and the number of coats, and a start date you will keep. Cheap bids often exclude prep, and prep is the job.",
      },
      {
        q: "How do I get more painting customers in the slow months?",
        a: "Promote indoor work: one room before the holidays, basements and trim in February. Update your site, your profile and your messages to match. Text past customers with a real date, and ask property managers about turnover painting.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "painting-contractor-marketing-ideas",
      "painting-estimate-follow-up",
      "painting-google-business-profile",
    ],
  },
  {
    slug: "painting-estimate-follow-up",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Painting",
    tradeHref: "/home-service-business-marketing",
    title: "Painting Estimate Follow-Up",
    description:
      "Painting estimate follow-up: what to send, when to send it and what to say, so a good quote does not die in silence.",
    h1: "Painting estimate follow-up: what to send and when",
    dek: "You gave a fair price. Then you waited, and the job went to the painter who did not.",
    takeaways: [
      "Send the written estimate the same evening, while your visit is still the last thing they saw.",
      "Follow up at day two, day seven and day twenty-one, with something useful each time.",
      "Ask one closing question: is there a date that works for you, or a question I did not answer.",
      "Stop after three. A fourth message costs you the referral.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-30",
    readMinutes: 6,
    sections: [
      {
        id: "same-day",
        h2: "The same-evening estimate",
        paras: [
          "The estimate should arrive before the homeowner forgets what the walls looked like. Send it the same evening, one page, in plain words.",
          "On the page: the rooms or the exterior, the prep you will do, the paint you will use, how many coats, how long it takes, the price and what is not included.",
          "The last line is the one that wins jobs: the range of start dates you can offer. A start date turns a price into a plan.",
        ],
      },
      {
        id: "sequence",
        h2: "The four messages",
        paras: [
          "Send these from your own phone, in your own words:",
        ],
        bullets: [
          "Day zero: here is the estimate, and here is the date range. One question: does this look like what you had in mind.",
          "Day two: one useful addition. A photo of a similar room, or a note on the paint you recommend and why.",
          "Day seven: a calm note that the schedule for that month is filling, with two real dates.",
          "Day twenty-one: the last one. Say you will close the file, and that they are welcome to call when they are ready.",
        ],
      },
      {
        id: "words",
        h2: "Words that do not beg",
        paras: [
          "Do not ask if they are still interested. That question is easy to ignore and it puts the decision in their hands with no reason to answer.",
          "Ask a question that is easy to answer: is the colour picked, is the date the problem, is the price the problem. A specific question gets a reply, and the reply tells you what to fix.",
          "If the answer is the price, do not drop it by ten percent. Offer a smaller scope: one room first, the trim next spring, the repaired wall excluded.",
        ],
      },
      {
        id: "track",
        h2: "Put it on the calendar",
        paras: [
          "Follow-up fails in busy weeks, and busy weeks come right after you give the most estimates. Put three dates in the calendar at the time you send the quote.",
          "Name each one: quote follow-up, Mrs Alvarez, day seven. A reminder with a name gets done. One that says follow up does not.",
          "At the end of the month, count how many estimates you sent and how many you won. Most painters who start counting find two or three easy jobs a month that were lost to silence.",
        ],
      },
      {
        id: "quiet",
        h2: "When the customer goes quiet",
        paras: [
          "Silence after an estimate usually means one of four things: they are waiting on a partner, they are comparing three prices, the price is higher than they expected, or life got busy. Your follow-up is how you find out which one.",
          "Do not guess. Ask a question that is easy to answer by text: is the colour picked, is the date the problem, or is the price the problem? Most people answer one of the three, and the answer tells you exactly what to offer next.",
          "If the date is the problem, give two options and hold one for a week. If the colour is the problem, offer to bring a sample board on a second visit. If the price is the problem, offer a smaller scope, not a discount.",
        ],
      },
      {
        id: "scope",
        h2: "The written scope that wins the job",
        paras: [
          "A one-line quote invites a one-line comparison. A written scope shows the homeowner what they are paying for and why the cheaper bid is not the same job.",
          "Use the same five sections on every estimate: the rooms or walls, the prep and repairs, the paint and number of coats, the start date and the price with what is not included. One page, plain words, sent the same evening.",
          "The prep line is your best sales line. Washing, sanding, caulking, patching and masking are the difference between a paint job that lasts and one that peels in two years. Write them down so the homeowner can compare them with the next bid.",
        ],
      },
      {
        id: "sample",
        h2: "Three follow-up messages you can copy",
        paras: [
          "Keep the messages short and write them the way you talk. Change the job details and send them from your own phone:",
        ],
        bullets: [
          "Day two: \"Hi, it is the painter from yesterday. I attached a photo of a similar room we finished last month so you can see the trim edge. Is the colour picked yet, or would a sample board help?\"",
          "Day seven: \"Hello again. I am setting the schedule for the first two weeks of next month and have a Tuesday and a Thursday open. Would either work for your exterior, or is another week better?\"",
          "Day twenty-one: \"I will close your file for now so I am not a nuisance. If you decide to go ahead this season, reply to this message and I will hold a date for you. Thanks for having me out.\"",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These turn a warm lead cold:",
        ],
        bullets: [
          "Calling every day. This reads as desperate and it gets blocked.",
          "A discount in the first follow-up. It tells them the first price was not real.",
          "A long email that repeats the whole estimate.",
          "Automatic messages that sound like a machine.",
          "More than three follow-ups.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach puts the estimate follow-up on a schedule for painting contractors and other trades, and keeps every reply in one inbox with the customer's history.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [painting contractor marketing ideas](/blog/painting-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should painting estimate follow-up take?",
        a: "Send the estimate the same evening, then follow up on day two, day seven and day twenty-one. Each message should add something useful and ask one easy question. Stop after the third message.",
      },
      {
        q: "How soon should I send a painting estimate?",
        a: "The same evening. The visit is still fresh, and a fast written scope makes you look organised. Include the prep, the paint, the coats, the price and a range of start dates.",
      },
      {
        q: "How many times should I follow up on an estimate?",
        a: "Three times: day two, day seven and day twenty-one. Then stop and note the file as closed. A fourth message costs you the referral.",
      },
      {
        q: "What should I say in a follow-up?",
        a: "Add something useful, then ask one specific question: is the colour picked, or is the date the problem. Do not ask if they are still interested.",
      },
      {
        q: "Should I lower my price if they say it is too high?",
        a: "Not by a flat discount. Offer a smaller scope instead: one room now, trim later. A discount tells the customer your first number was not real.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "All-in-one inbox", href: "/all-in-one-inbox" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "painting-contractor-marketing-ideas",
      "how-to-get-more-painting-customers",
      "painting-slow-season-marketing",
    ],
  },
  {
    slug: "painting-slow-season-marketing",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Painting",
    tradeHref: "/home-service-business-marketing",
    title: "Painting Marketing in the Slow Season",
    description:
      "How painting contractors keep the crew working in the slow season: interior work, turnover and commercial accounts, past-customer messages and gift-card offers.",
    h1: "Painting marketing in the slow season",
    dek: "Winter does not stop the work. It stops the exterior work.",
    takeaways: [
      "Switch the message from exterior to interior as soon as the weather turns.",
      "Reach out to property managers and landlords for turnover work every month.",
      "One message to past customers, offering a real date, fills quiet weeks.",
      "Do not discount. Sell the jobs that only happen indoors.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "switch",
        h2: "Change the page, not the price",
        paras: [
          "In November the exterior page stops selling, and the same site keeps showing it. The first slow-season move is to change what the site leads with.",
          "Put the interior page first. Rename the offer: one room before the holidays, the basement in February, trim, doors and cabinets during the cold months.",
          "Then update the profile: the weekly post, the main photo and the description. A profile that still shows a deck in January looks like a business that is closed for the season.",
        ],
      },
      {
        id: "accounts",
        h2: "The accounts that work all winter",
        paras: [
          "Property managers, small landlords and realtors need painting every month: turnovers, rentals, a unit before a showing. That work does not wait for spring.",
          "Reach them with one short introduction and one example: here is what I painted last week, here is the price and here is my number. Ask for one small job first.",
          "One good property manager can fill a quiet January. Keep the promise you make on speed and on photos when the unit is done.",
        ],
      },
      {
        id: "past",
        h2: "One message to past customers",
        paras: [
          "You painted a hallway for someone two years ago. The bedrooms, the trim, the cabinets and the basement are still there.",
          "Send one short message: we have space in January, here is what an interior room costs this winter, would you like a date. One message, one offer, one real date.",
          "Do this in early November and again in January. Two messages a year to the right list bring more work than any ad in the slow months.",
        ],
      },
      {
        id: "offer",
        h2: "An offer that is not a discount",
        paras: [
          "A discount trains the customer to wait for the slow season next year. Offer something else: a bundled date, a free colour consult, or a set price for a room booked in December.",
          "A gift card for a room repaint is a real product in December, when people look for a present for a parent or a new homeowner. Sell it at a fixed price for a fixed scope.",
          "Keep the offer simple and dated. One offer, one month, one price.",
        ],
      },
      {
        id: "calendar",
        h2: "The winter offer calendar",
        paras: [
          "Map the indoor work to the calendar so the site and the posts always show the right job:",
        ],
        bullets: [
          "October: exterior work wraps up, so collect before and after photos of the summer's best jobs and ask for reviews while the work is fresh.",
          "November: one room before the holidays, plus gift cards at a fixed price for a room repaint.",
          "January: interior painting for the new year, and property managers with January turnovers.",
          "February: basements, garages, trim, doors and cabinet painting, which all happen indoors.",
          "March: exterior quotes for spring, collected now so the calendar fills before April.",
        ],
      },
      {
        id: "spring",
        h2: "Book spring exterior work in February",
        paras: [
          "The best exterior job is the one booked before the first warm Saturday. In February, reach out to the homeowners whose exteriors you painted three or four years ago, and to the ones who asked for a quote last spring and did not book.",
          "Offer an early booking date and a firm start week. Do not offer a discount. The promise of the first slot is worth more to a homeowner who wants the deck painted before a family party than ten percent off in May.",
          "Collect the exterior quotes in February and March, and the crew starts the season with a full calendar instead of waiting for the phone to ring in April.",
        ],
      },
      {
        id: "posts",
        h2: "What to post in the quiet months",
        paras: [
          "A profile with no new photos since September looks closed. Post one indoor job a week from December to March: a finished bedroom, a cabinet before and after, a stair rail with fresh paint on the trim. One photo and two sentences about the job and the town is enough.",
          "On the site, publish one short page or post a week that answers a winter question: how long interior paint needs to dry in cold weather, which finish works in a bathroom, how to paint cabinets without emptying the kitchen for a week. These are the questions homeowners type before they call a painter.",
          "Link each post to the interior page and to the estimate follow-up. A reader who arrives in January and reads two useful pages is far more likely to ask for a quote than one who sees a discount banner.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These lose money in a slow month:",
        ],
        bullets: [
          "A 30 percent off coupon that sets the price for next year too.",
          "Exterior ads in January.",
          "Cutting the crew before trying the interior and turnover work.",
          "A sale post every week, which makes the page look desperate.",
          "Taking a job at cost just to keep busy.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach runs the slow-season plan for painting contractors: the seasonal page change, the past-customer message, the posts, the review requests and one inbox for the replies.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the full idea list, read [painting contractor marketing ideas](/blog/painting-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best painting marketing in the slow season?",
        a: "Switch the site, profile and messages to indoor work. Contact property managers for turnover painting, send past customers one message with a real date, and book exterior work for spring in February.",
      },
      {
        q: "How do painters get work in the winter?",
        a: "Sell interior work, reach property managers for turnover painting, and send one message to past customers with a real January date. Keep the profile and the site showing the indoor offer.",
      },
      {
        q: "Should I discount in the slow season?",
        a: "Usually not. A discount sets the price for next year too. Offer a bundled date, a colour consult or a fixed-price room instead.",
      },
      {
        q: "Where do I find property managers to paint for?",
        a: "Start with the ones near you, the small offices and the landlords with a few units. Send one short message with a photo, a price and your number, and ask for one small turnover job.",
      },
      {
        q: "How early should I plan for the slow season?",
        a: "In early autumn. Change the site and the profile in October, contact property managers in October, and send the first past-customer message in early November.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: [
      "painting-contractor-marketing-ideas",
      "painting-estimate-follow-up",
      "how-to-get-more-painting-customers",
      "landscaping-slow-season-marketing",
      "painting-google-business-profile",
    ],
  },
  {
    slug: "cleaning-business-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Cleaning",
    tradeHref: "/home-service-business-marketing",
    title: "Cleaning Business Marketing Ideas",
    description:
      "Cleaning business marketing ideas that fill a weekly route: recurring plans, a clear price, one neighbourhood at a time, reviews and a team photo.",
    h1: "Cleaning business marketing ideas: sell the weekly plan, not the one-off",
    dek: "One deep clean pays a day. One recurring plan pays a year.",
    takeaways: [
      "Recurring plans are the business. Market the plan, not the one-time deep clean.",
      "Pick a neighbourhood and saturate it. Drive time is the biggest cost in cleaning.",
      "A price you can state, with what is included, removes the main reason people hesitate.",
      "Trust is the sale: a team photo, a named owner and a clear check-in process.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 7,
    sections: [
      {
        id: "real-job",
        h2: "The real job is the second visit",
        paras: [
          "A cleaning business is not built on the first clean. It is built on the second, the fifth and the fortieth. A one-time deep clean is a busy week. A recurring plan is a route you can plan and staff.",
          "That changes what you market. Instead of the cheapest one-off clean, sell the weekly or every-two-weeks plan, with a price, a checklist and a fixed day.",
          "It also changes who you target. A homeowner who books a plan is usually busy, has a steady income and lives close to your other customers. That is the lead worth paying attention to.",
        ],
      },
      {
        id: "nine-point",
        h2: "The nine-point list",
        paras: [
          "Score your setup against each line.",
        ],
        bullets: [
          "A profile with house cleaning as the main category and your towns listed.",
          "A pricing section with real numbers and what is included in each plan.",
          "A page for the kinds of cleaning you sell: recurring, deep, move-out, office.",
          "A team photo and the owner's name, because a stranger enters the house.",
          "A checklist the customer can read before the first visit.",
          "A booking form that asks for the size of the home and the frequency.",
          "A text back for calls that come while you are cleaning.",
          "A review request after the second clean, not the first.",
          "A reminder to book the next visit before the crew leaves.",
        ],
      },
      {
        id: "neighbourhood",
        h2: "One neighbourhood at a time",
        paras: [
          "Cleaning has a tight margin and a high travel cost. Three homes on one street are far better than three spread across a county.",
          "So pick the area where you already clean, and make it known: one post, one page, one offer for that area. Ask each customer for the neighbour, and give a small thank-you when the referral books.",
          "In a subdivision, one clean van on the street brings a call within a month. That is the cheapest growth a cleaning business has.",
        ],
      },
      {
        id: "price",
        h2: "Say the price and the plan",
        paras: [
          "The most common question is how much for my house. Most cleaning sites answer with a form, and the visitor leaves for a site that gives a number.",
          "Publish a starting range: hourly or per visit, by number of bedrooms and bathrooms, with what is included. Say what changes it: pets, deep clean, inside the fridge, laundry.",
          "Then explain the plan: weekly, every two weeks or monthly, and what happens if a visit is skipped. A plan customer wants the rules before she wants the discount.",
        ],
      },
      {
        id: "trust",
        h2: "Trust is the whole sale",
        paras: [
          "You are asking to be alone in someone's home. The customer is deciding whether the crew is insured, vetted and the same people each visit.",
          "Answer it on the site: who comes, whether it is the same team, how you hire, whether you are insured, and what happens if something breaks. A short paragraph and a team photo do most of the work.",
          "Reviews do the rest, especially ones that name the plan and the town: they clean our house every two weeks and the same two people come.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews that name the plan and the town",
        paras: [
          "A review that says they clean our house every two weeks and the same two people come answers the two biggest worries at once: is this a real business, and who will be in my house.",
          "Ask after the second visit, not the first. By then the plan is real and the customer knows the crew. Send a text with a link to the review form and ask for the plan and the town in one sentence.",
          "Reply to every review, the short ones as well. Never write a review for a customer or offer a discount for one. Google removes them, and a profile with removed reviews loses trust it took years to build.",
        ],
      },
      {
        id: "season",
        h2: "The seasonal list that fills the quiet weeks",
        paras: [
          "House cleaning has two slow seasons and they come every year: late summer, when families are away, and the weeks after New Year, when the holiday spend catches up. Plan for both.",
          "Write one short message for each slow month with a real job and a fixed price: a deep clean before a guest visit, a move-out clean, a fridge and oven inside clean before the holidays. Send it to the customers you already have and to one neighbourhood at a time.",
          "Then ask the plan customers if they know a neighbour. A cleaning plan that stays in one subdivision fills a day with three houses on two streets.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong customer:",
        ],
        bullets: [
          "Shared leads sold to several cleaning companies at once.",
          "A deep discount for a one-time clean that never renews.",
          "Stock photos of a spotless kitchen nobody has lived in.",
          "A price list with no detail about what is included.",
          "Taking every job in a wide radius and losing the day in the car.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, towns, hours and photos on the profile. Test your phone while the crew is out.",
          "Week two: the pricing page with real numbers, the plan options and a checklist.",
          "Month one: the team photo, the trust paragraph, and a review request after the second clean.",
          "Month two: one neighbourhood offer, and the referral question at every visit.",
        ],
      },
      {
        id: "phone",
        h2: "The cleaning business marketing ideas that work on the phone",
        paras: [
          "A homeowner with a dirty house does not read a website. She calls the first cleaner whose phone a person answers. That single habit wins more jobs than any flyer.",
          "Answer the phone with the business name and your name, then ask three questions: how many rooms, how often and when. Give a price range before she asks, and offer the first visit date.",
          "If you miss the call, send a text back within a minute: this is the name, sorry we missed you, we can clean on these days. A quick text turns a missed call into a booked visit more often than a voicemail.",
          "Track where each new client came from in a notebook. After two months you will know which idea brings the weekly plans and which one only brings one-off cleans.",
          "The website side is in [cleaning business website checklist](/blog/cleaning-business-website-checklist).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for cleaning companies and other home service businesses: the pricing and plan pages, the profile work, review requests, the weekly post, the text back and one inbox for every booking request.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the first-customer plan, read [how to get cleaning clients](/blog/how-to-get-cleaning-clients).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do cleaning businesses get more customers?",
        a: "Sell the recurring plan with a real price, saturate one neighbourhood, keep the profile complete, ask for reviews after the second clean and ask every happy customer for the neighbour.",
      },
      {
        q: "Should I post cleaning prices on my website?",
        a: "Yes, at least a starting range by bedrooms and bathrooms, with what is included. A visitor who sees no price often leaves for a site that shows one.",
      },
      {
        q: "How do I get recurring clients instead of one-off cleans?",
        a: "Offer the plan on the first visit, at a small discount, and book the next date before the crew leaves. Repeat customers are worth far more than a one-time deep clean.",
      },
      {
        q: "Are paid cleaning leads worth it?",
        a: "Rarely. A shared lead is sold to several companies and the price is high for a single visit. The map, reviews and one neighbourhood bring cheaper recurring work.",
      },
      {
        q: "What cleaning business marketing ideas work best for a small team?",
        a: "Start with recurring plans, not one-off cleans. Pick one neighborhood, show a real price range, and add a team photo and a checklist of what you clean. Ask for a review after the second visit, then text past customers before each slow month.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Google review automation", href: "/google-review-automation" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "how-to-get-cleaning-clients",
      "house-cleaning-google-business-profile",
      "cleaning-business-website-checklist",
    ],
  },
  {
    slug: "how-to-get-cleaning-clients",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Cleaning",
    tradeHref: "/home-service-business-marketing",
    title: "How to Get Cleaning Clients",
    description:
      "How to get cleaning clients with no ad budget: the first ten customers, the profile, one neighbourhood, the referral ask and the plan that keeps them.",
    h1: "How to get cleaning clients: the first ten, then the route",
    dek: "Ten clients in one area is a route. A hundred spread out is a driving job.",
    takeaways: [
      "Start with ten clients in one area, not fifty across a county.",
      "A neighbour referral beats any ad for a cleaning business.",
      "The profile and reviews do the trust work before the first call.",
      "Keep clients by booking the next visit before you leave.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "first-ten",
        h2: "The first ten clients",
        paras: [
          "The first ten clients come from people who already know you: family, neighbours, the parents at school, the people at your last job. That is not a small start, it is a route.",
          "Ask each of them for one thing: a plan, not a favour. A weekly or every-two-weeks clean at a fair price. Then ask each one for one neighbour.",
          "Ten clients in one area is a day's work with little driving. Ten spread across a county is the same work with two hours in the car.",
        ],
      },
      {
        id: "profile",
        h2: "The profile does the trust work",
        paras: [
          "A homeowner will not let a stranger into the house because of a Facebook post. She checks the profile: photos, reviews, hours, the area and whether the business looks real.",
          "Set house cleaning as the main category, add your towns and hours, and upload photos of real work. Add a short description that says who comes and whether it is the same team.",
          "Then ask the first ten clients for a review after the second clean, with a link by text. A review that names the plan and the town is worth more than a discount.",
        ],
      },
      {
        id: "area",
        h2: "Own one area",
        paras: [
          "Pick the area you already serve and say it everywhere: on the site, in the profile, in every post. A cleaning business that says the whole city wins nothing, because it looks like everyone else.",
          "Add one page for that area with the streets or the subdivision, a price range and two reviews from local clients. Then repeat it in a weekly post with a photo.",
          "When you have ten clients there, pick the next area the same way. Routes grow in blocks, not rings.",
        ],
      },
      {
        id: "keep",
        h2: "Keep the clients you win",
        paras: [
          "Winning a client costs more than keeping one. Book the next visit before the crew leaves, on a fixed day, and send a reminder the day before.",
          "If a visit is skipped, call once and offer the next date. A plan client who misses two visits in a row usually cancels, and a short call often saves the account.",
          "Ask every three months whether anything should change. One question keeps the plan alive and gives you a review at the right moment.",
        ],
      },
      {
        id: "pricing",
        h2: "The price that keeps a client",
        paras: [
          "Cleaning prices are easy to get wrong in the first month. Quote too low and the plan is not worth the drive. Quote too high with no trust, and the caller goes to the next name.",
          "Price by the visit, not by the hour, for recurring work. Time the first clean of a home, then set a flat price from what an average visit takes. Hourly pricing punishes the fast crew and rewards the slow one.",
          "Give a range on the site by bedrooms and bathrooms, and say what changes it: pets, inside the fridge or oven, laundry, and the first deep clean. Then keep that price for a year and raise it once, with notice, for the following year.",
        ],
      },
      {
        id: "where",
        h2: "Where to find clients without ads",
        paras: [
          "The next ten clients after the first ten come from the same streets, plus a few places where trusted people talk:",
        ],
        bullets: [
          "Realtors and property managers: one message with a price and a start date. They need move-out and turnover cleans every month.",
          "Neighbourhood and parents groups: answer when someone asks for a cleaner, and say your area and price in one line.",
          "Local businesses with a small office or a salon: one short visit with your insurance and a price.",
          "The houses beside every job you finish: one card with the plan price and your number.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These waste money at the start:",
        ],
        bullets: [
          "Buying shared leads before you have ten clients.",
          "A flyer drop across a whole city instead of one subdivision.",
          "A discount that makes the plan unprofitable at the price you wanted.",
          "A site with no price and no area.",
          "Taking a client forty minutes away because the day is empty.",
        ],
      },
      {
        id: "referral",
        h2: "One referral usually brings two more cleaning clients",
        paras: [
          "Ask for the referral at the right moment: right after you finish a deep clean, when the house looks the way the client wanted. Say one sentence: if a neighbor asks who cleans your home, will you give them my number?",
          "Leave two cards on the counter with the quote. People do not remember a number on a text, but they hand a card to a neighbor at the mailbox.",
          "Then make the referral easy to keep: the same day, the same time and the same cleaner every visit. Most new clients in the first year come from one street, and one happy client on that street is worth more than any ad.",
          "The profile work that makes the name easy to find is in [house cleaning Google Business Profile](/blog/house-cleaning-google-business-profile).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for cleaning companies: the area pages, the pricing page, the profile work, review requests, the weekly post, the text back and one inbox for every booking request.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [cleaning business marketing ideas](/blog/cleaning-business-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get my first cleaning clients?",
        a: "Start with people who know you, ask for a plan rather than a favour, and ask each client for one neighbour. Ten clients in one area is a working route.",
      },
      {
        q: "How do I get cleaning clients from my first ten jobs?",
        a: "Do a great job, book the next visit before the crew leaves, and ask for one review and one neighbor's name. Then contact realtors, small offices and landlords in the same area. Ten happy clients on three streets bring the next ten.",
      },
      {
        q: "Is Facebook good for finding cleaning clients?",
        a: "Local groups can bring first clients, but only with photos, a price and a real area. Do not rely on them alone: the profile and reviews carry the trust.",
      },
      {
        q: "How do I keep cleaning clients from leaving?",
        a: "Book the next visit before you leave, keep the same team when you can, send a reminder the day before and ask once a quarter if anything should change.",
      },
      {
        q: "Should a cleaning business charge by the hour or by the visit?",
        a: "By the visit for a recurring plan, priced from the size of the home. It is easier for the client to compare and easier for you to plan the day.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "cleaning-business-marketing-ideas",
      "house-cleaning-google-business-profile",
      "how-to-get-commercial-cleaning-contracts",
    ],
  },
  {
    slug: "house-cleaning-google-business-profile",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Cleaning",
    tradeHref: "/home-service-business-marketing",
    title: "House Cleaning Google Business Profile",
    description:
      "Set up a house cleaning Google Business Profile: category, service area, hours, photos, reviews and the settings that decide who finds the listing.",
    h1: "Google Business Profile for a house cleaning business",
    dek: "The map is where a homeowner finds a cleaner she has never met.",
    takeaways: [
      "House cleaning is the main category. Add only categories you really sell.",
      "Use a service area if the crew never works from a shop.",
      "Photos of real homes and a team photo build the trust the visit needs.",
      "Ask for the review after the second clean, when the plan is real.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "category",
        h2: "Category and service area",
        paras: [
          "House cleaning is the main category for most home cleaning businesses. Add office cleaning or carpet cleaning only if you really sell them, because each category brings calls you must answer.",
          "If customers never come to your address, set the profile as a service-area business. Google then hides the street address and shows the towns you cover.",
          "List towns where you already have clients. A wide area brings calls you decline, and each declined call weakens the match between the profile and the searches that matter.",
        ],
      },
      {
        id: "hours",
        h2: "Hours and answering",
        paras: [
          "A crew is in a house from eight to four, so the office phone often rings unanswered. Say the truth on the profile: phone hours are short, and messages get a reply the same day.",
          "Then keep that promise with a text back. A missed call gets an automatic text with a time you will reply, and the booking ask stays in one inbox.",
          "Do not post hours you cannot keep. A homeowner who calls twice and hears nothing books with the next cleaner.",
        ],
      },
      {
        id: "photos",
        h2: "Photos and services",
        paras: [
          "Add real photos: a finished kitchen, a made bed, a clean bathroom, the team, the van. Ask the client before you post and keep addresses and family photos out of the frame.",
          "List the services you sell with short descriptions: recurring cleaning, deep clean, move-out clean, office cleaning. Say what is included rather than using words like sparkle.",
          "A post once a week keeps the profile active. One photo, two sentences and a link to your pricing page is enough.",
        ],
      },
      {
        id: "reviews",
        h2: "When to ask for the review",
        paras: [
          "Ask after the second clean, not the first. By then the client knows the crew, the plan is settled and the review is about a real relationship.",
          "Send a link by text and ask for the plan and the town in one sentence. That detail is what the next reader wants and what the profile can match.",
          "Reply to every review. Answer complaints about a missed corner or a changed day calmly, and say what you changed.",
        ],
      },
      {
        id: "services",
        h2: "Services, the price note and the area you cover",
        paras: [
          "List the cleaning you sell in the words a homeowner uses: house cleaning, recurring house cleaning, deep clean, move-out cleaning, office cleaning. Add a short description to the ones you want most.",
          "You do not have to publish full prices. A starting price or a range in the description, such as recurring cleans from about this much by home size, answers the first question and filters callers who want a one-off at a very low price.",
          "Set the service area to the towns and ZIP codes you really drive to. A wide area brings calls you decline, and declined calls teach Google the wrong thing about who you serve.",
        ],
      },
      {
        id: "posts",
        h2: "Posts and photos that fill the booking calendar",
        paras: [
          "Post one photo a week of the work: a finished kitchen, a clean bathroom, the team on the way to a job. Two sentences about the plan and the town are enough, with a link to the pricing page.",
          "Use the calendar. Add spring deep cleans in March, move-out cleans around the ends of school years and leases, and holiday prep in November. A post that matches what people are already thinking about gets read.",
          "Add photos of the team and the van to the profile. A stranger is coming to the house, and a face lowers that worry more than any sentence about quality.",
        ],
      },
      {
        id: "skip",
        h2: "Mistakes to avoid",
        paras: [
          "These are common and they cost bookings:",
        ],
        bullets: [
          "A name stuffed with keywords, like Sparkle House Cleaning Deep Clean Move Out. It can be suspended.",
          "No photos and no services, so the profile has nothing to match.",
          "An address shown when nobody works there.",
          "Buying reviews, or asking staff and family to post them.",
          "The same phone number on several profiles.",
        ],
      },
      {
        id: "questions",
        h2: "How to check your house cleaning Google Business Profile from a phone",
        paras: [
          "Most homeowners see your profile on a phone, so check it there. Open Google Maps in a private window, search your business name, and look at what shows first: the category, the photo, the phone number and the first review.",
          "Read the profile as a stranger would. If the first photo is a blurry kitchen from a year ago, replace it. If the service list still leaves out move-out cleans, add it. If the hours say open when you do not answer, change them.",
          "Do this once a month and after any new service. Ask a friend in the same town to search from her phone too, because the profile looks different from a street or two away.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach maintains the profile for cleaning companies: the categories, the service area, the photos, the weekly post, the review requests and the pages each service points to.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [local SEO page](/local-seo-services) shows what is included. For the wider plan, read [cleaning business marketing ideas](/blog/cleaning-business-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best Google Business Profile category for house cleaning?",
        a: "House cleaning for most home cleaning companies. Add office cleaning or carpet cleaning only if you really sell that work, because each category brings calls you must answer.",
      },
      {
        q: "Should a cleaner hide the home address?",
        a: "Yes, if customers never come there. Use a service-area business profile so Google shows the towns you cover instead of your street address.",
      },
      {
        q: "What should my house cleaning Google Business Profile include?",
        a: "Start with house cleaning as the main category and the service area you really cover. Add real hours, a phone number that answers or texts back, and the services you sell. Then add real photos of finished rooms and your team, and ask for reviews that name the plan and the town.",
      },
      {
        q: "How many reviews does a cleaning business need?",
        a: "There is no number that guarantees anything. Steady reviews that name the plan and the town help more than a burst of short ones. Ask after the second clean.",
      },
      {
        q: "How often should I post on the profile?",
        a: "Once a week. One photo of a real job, two sentences about the area and a link to your pricing page.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "cleaning-business-marketing-ideas",
      "google-business-profile-for-contractors",
      "how-to-get-cleaning-clients",
      "how-to-get-commercial-cleaning-contracts",
    ],
  },
  {
    slug: "cleaning-business-website-checklist",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Cleaning",
    tradeHref: "/home-service-business-marketing",
    title: "Cleaning Business Website Checklist",
    description:
      "A cleaning business website checklist: pricing, plan options, area, trust proof, booking form and speed, in the order that wins the booking.",
    h1: "Cleaning business website: the checklist that wins bookings",
    dek: "A visitor is deciding whether to let your crew into her home. The site answers that in ten seconds.",
    takeaways: [
      "The price range, the area and the phone number belong on the first screen.",
      "Show the plan options, not only a deep clean.",
      "Trust proof is the product: who comes, insurance, same team, what breaks.",
      "One short booking form with the size of the home and the frequency.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "first-screen",
        h2: "The first screen",
        paras: [
          "A homeowner on a phone wants three things: do you clean my area, what does it cost roughly, and how do I book. Put all three above the fold.",
          "One line for the area, one line for the starting price, one button for the booking form and a tap-to-call number.",
          "Do not open with a stock photo of a spotless living room and the word Sparkle. Open with the answer.",
        ],
      },
      {
        id: "pages",
        h2: "The pages you need",
        paras: [
          "Six pages are enough to start:",
        ],
        bullets: [
          "Home, with the area, price range and booking button.",
          "Pricing, with the plans and what is included.",
          "Recurring cleaning, the plan you want to sell.",
          "Deep clean and move-out clean, for the one-time work.",
          "Office cleaning, if you sell it.",
          "About and contact, with the team, the insurance and the form.",
        ],
      },
      {
        id: "trust",
        h2: "Trust proof",
        paras: [
          "Write one paragraph that answers the real fear: who is coming into my house.",
          "Say whether it is the same team each visit, how you hire, whether you are insured, and what happens if something is damaged. Add a team photo and the owner's name.",
          "Then put three reviews next to the booking form, not on a separate page nobody opens.",
        ],
      },
      {
        id: "form",
        h2: "The booking form",
        paras: [
          "Ask for five things: name, phone, area, size of the home and how often. That is enough to quote and to plan a route.",
          "Send it to your phone and reply the same day. A cleaning lead that waits two days has already booked someone else.",
          "If you can, offer a time to talk instead of promising a quote. A two-minute call books more cleaning plans than an email thread.",
        ],
      },
      {
        id: "speed",
        h2: "Speed and photos",
        paras: [
          "Compress your photos before you upload. One clear photo of each kind of room beats a gallery of twenty.",
          "Test the site on your phone, on mobile data. If the price range is below three screens or the phone number is hard to tap, fix that before anything else.",
          "Keep one video at most, and only if it loads fast. A slow hero video loses more bookings than it wins.",
        ],
      },
      {
        id: "plan-page",
        h2: "The plan page that sells the recurring clean",
        paras: [
          "The most valuable page on a cleaning site is the plan page. It turns a one-time visitor into a fixed day on your route.",
          "Give three plans and a price for each: weekly, every two weeks and monthly. Say what is included, what costs extra and what happens if a visit is skipped or moved. A plan customer wants the rules before she wants the discount.",
          "End the page with one button: book this plan. When the visitor has to choose between five buttons, she chooses none.",
        ],
      },
      {
        id: "leave-out",
        h2: "What to leave off the site",
        paras: [
          "These slow the site or lower trust:",
        ],
        bullets: [
          "A long slideshow of stock kitchens and empty living rooms.",
          "A popup asking for an email address before the visitor has read anything.",
          "A chat widget that nobody answers.",
          "Fake or copied reviews. They break Google's rules.",
          "A long page about how many years you have cleaned. Two lines and a team photo do more.",
        ],
      },
      {
        id: "launch",
        h2: "A checklist before you launch",
        paras: [
          "Read the site on a phone, on mobile data, with the sound off. Check these before you share the link:",
        ],
        bullets: [
          "The area and the starting price are readable without scrolling sideways.",
          "The phone number is a button, not an image.",
          "The plan page shows a price and one booking button.",
          "The form reaches your phone and your inbox, and you answered a test message within an hour.",
          "Every photo is your own work, compressed, and under two seconds to load.",
          "The same business name, phone and area appear on the site and the Google profile.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs cleaning websites: the pricing page, the plan pages, the trust section, the booking form, the profile work and the weekly post.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [website design page](/website-design-for-contractors) shows what is included. For the wider plan, read [cleaning business marketing ideas](/blog/cleaning-business-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What should a cleaning business website checklist include?",
        a: "The area, a starting price, the plan options, a short trust paragraph about who comes, a team photo, three reviews and a five-field booking form.",
      },
      {
        q: "Should I show cleaning prices on my site?",
        a: "Show a starting range by bedrooms and bathrooms. It filters the callers who will never book and answers the first question every client has.",
      },
      {
        q: "How do I make my cleaning site look trustworthy?",
        a: "Use real photos, name the owner, say whether it is the same team, state that you are insured and explain what happens if something is damaged. Stock photos do the opposite.",
      },
      {
        q: "Do I need online booking?",
        a: "Not at the start. A short form that reaches your phone and gets a same-day reply is enough. Add online booking when the volume makes the phone the bottleneck.",
      },
      {
        q: "How fast should the site load?",
        a: "Aim for the main content in about 2.5 seconds, which is Google's guidance. Most slow cleaning sites are slow because of large photos.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "cleaning-business-marketing-ideas",
      "house-cleaning-google-business-profile",
      "contractor-website-design-checklist",
      "how-to-get-cleaning-clients",
    ],
  },
  {
    slug: "how-to-get-commercial-cleaning-contracts",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Cleaning",
    tradeHref: "/home-service-business-marketing",
    title: "How to Get Commercial Cleaning Contracts",
    description:
      "How to get commercial cleaning contracts: who to call, the walk-through, the bid that wins and the routine that keeps an account for years.",
    h1: "How to get commercial cleaning contracts",
    dek: "One office account is a month of steady work. Getting it is a process, not a flyer.",
    takeaways: [
      "Target small offices and clinics near your current route, not the big contracts first.",
      "Ask for a walk-through, then bid on the scope you actually saw.",
      "A written scope and a fixed schedule win more than the lowest price.",
      "Keep the account with a named contact and a monthly check.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "who",
        h2: "Who to call first",
        paras: [
          "The best first commercial client is a small office, clinic or studio within ten minutes of your houses. It fits the route, it does not need a night crew and one decision maker signs.",
          "Look for the places you already pass: dental offices, insurance agencies, small law firms, gyms, churches and property managers with a few buildings.",
          "Skip the large facilities with a bid portal for now. They ask for insurance levels, references and a year of experience that a young company does not have yet.",
        ],
      },
      {
        id: "approach",
        h2: "The approach that gets a walk-through",
        paras: [
          "Send one short message or walk in with one page: what you clean, your area, your insurance, one reference and your number. Ask for fifteen minutes and a walk-through.",
          "Do not send a price on that first contact. You have not seen the space, and a number without a scope is a number they will use to beat someone else.",
          "Follow up once in a week, then once more in a month. Office managers get busy, and the second contact is often the one that books.",
        ],
      },
      {
        id: "walkthrough",
        h2: "The walk-through",
        paras: [
          "Walk the space and write down the rooms, the floors, the bathrooms, the trash, the kitchen, the hours and the access. Take photos.",
          "Ask three questions: what does the current cleaner miss, who signs off, and what time can we start. The answers tell you what to promise and what not to.",
          "Then quote the scope you saw, with the frequency, the tasks and the exclusions. Put the mop bucket and the supply cost in the number, not in a footnote.",
        ],
      },
      {
        id: "keep",
        h2: "Keeping the account",
        paras: [
          "One lost night can lose an account, so make it easy to raise a problem: one named contact, one number and one monthly check.",
          "Send a short monthly note with what was done and anything you noticed: a broken lock, a stain that needs a different product. That note is what a client remembers at renewal.",
          "Train the crew to the written scope. Most complaints come from a task that was never written down, not from laziness.",
        ],
      },
      {
        id: "price",
        h2: "Price the bid so you keep the margin",
        paras: [
          "Most small cleaning companies lose money on their first commercial contract because they bid the visible work and forget the rest. Build the price from the hours, not from the other company's number.",
          "List the real costs: labour hours per visit, supplies, equipment wear, drive time, insurance, a share for the supervisor and a margin. Then check the hours against a timed walk-through. If the office wants three visits a week, the hours multiply.",
          "Put a line in the bid for what is not included: deep carpet cleaning, windows above reach, restroom supplies, snow or after-hours calls. Surprises cost more on a contract than on a house.",
        ],
      },
      {
        id: "bid",
        h2: "A sample bid that wins the job",
        paras: [
          "Keep the bid to one or two pages:",
        ],
        bullets: [
          "The scope, room by room: offices, restrooms, kitchen, trash, floors and dusting.",
          "The schedule: days, start time, and who signs the work off.",
          "The price per visit and per month, with the first payment date.",
          "Your insurance, one reference and one named contact who answers the phone.",
          "The start date, and the one thing you need from them before day one.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These lose contracts or money:",
        ],
        bullets: [
          "Bidding low to win, then cutting the tasks to save the margin.",
          "Taking a night contract when you have no supervisor for it.",
          "Promising a start date before you have the crew.",
          "Ignoring insurance limits in the request.",
          "Chasing every large contract while your route is empty.",
        ],
      },
      {
        id: "proof",
        h2: "Proof that wins commercial cleaning contracts from bigger firms",
        paras: [
          "A property manager who already uses a national cleaner will not switch for a lower price. She switches when the current crew is late, misses a bathroom or sends a new face each week. That is the gap a small company fills.",
          "Build a folder for the meeting: a reference letter from your best account, a sample schedule, the name of the person who answers at night, and a short list of what your crew does in each room. Show the folder at the walk-through, not after.",
          "Ask for the building, not the whole portfolio. One office or one clinic is a fair test for both sides, and it turns into three sites when the first one runs clean.",
          "The first steps for finding those buildings sit in [how to get cleaning clients](/blog/how-to-get-cleaning-clients).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds the pages and the follow-up that commercial buyers look for: a commercial cleaning page with your insurance and scope, the profile work, the proposal follow-up and one inbox for every enquiry.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [cleaning business marketing ideas](/blog/cleaning-business-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get commercial cleaning contracts as a small company?",
        a: "Start with small offices near your route. Send one page with your services, insurance and one reference, and ask for a walk-through. Then bid the scope you saw, not a guess.",
      },
      {
        q: "What should a commercial cleaning bid include?",
        a: "The frequency, the rooms, the tasks, the hours, the exclusions and the supplies. Add insurance and one reference. A written scope is what separates you from a low bid.",
      },
      {
        q: "How do I price commercial cleaning?",
        a: "Price the work you saw: hours times a rate you can pay, plus supplies and a margin for the supervisor time. Do not price to match a competitor's number.",
      },
      {
        q: "Is night cleaning worth it?",
        a: "Only with a supervisor. A night contract without one loses accounts fast, because nobody checks the work and the client complains to you first.",
      },
      {
        q: "How long do commercial accounts last?",
        a: "Years, when the scope is clear and the contact is named. Keep a monthly note and fix small problems early. Most losses come from silence, not from price.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "cleaning-business-marketing-ideas",
      "how-to-get-cleaning-clients",
      "cleaning-business-website-checklist",
      "house-cleaning-google-business-profile",
    ],
  },
  {
    slug: "landscaping-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Landscaping",
    tradeHref: "/home-service-business-marketing",
    title: "Landscaping Marketing Ideas",
    description:
      "Landscaping marketing ideas for a small crew: one page per job, design photos, a maintenance plan, one neighbourhood at a time and reviews that name the town.",
    h1: "Landscaping marketing ideas: sell the maintenance plan",
    dek: "One install is a month. One maintenance plan is every month.",
    takeaways: [
      "The install pays once. The maintenance plan pays all year, so sell the plan.",
      "Photos of finished yards beat every sentence on your site.",
      "Work one neighbourhood at a time. Travel time kills a landscaping margin.",
      "Offer the plan on the install invoice, when the yard is fresh and the money is spent.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 7,
    sections: [
      {
        id: "real-job",
        h2: "The real job is next spring",
        paras: [
          "A landscaping company sells two different things. An install, mulch and stone project is a large one-time payment with a big crew and a tight window. A maintenance plan is a small monthly payment with the same crew and no selling cost.",
          "The install is what the homeowner searches for. The plan is what pays the winter. So the site should win the install search and turn it into the plan on the invoice.",
          "Most small crews do neither: they take the install, skip the plan and start each spring from zero, buying leads again.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score the setup against each line.",
        ],
        bullets: [
          "A profile with landscaper as the main category and the jobs you want listed.",
          "One page per job: landscape design, sod, mulch and bed clean-up, hardscape, irrigation, lawn maintenance.",
          "Photos of your own finished yards, before and after, with the town.",
          "A maintenance plan page with a price and what is included each month.",
          "A review request at the end of the first mow, not the install.",
          "A text back for calls that come while the crew is on a machine.",
          "A route map: the neighbourhoods you serve, mixed with places you want.",
          "A spring reminder to every plan customer a month before the season.",
        ],
      },
      {
        id: "photos",
        h2: "Yards sell yards",
        paras: [
          "Landscaping is bought with the eyes. A finished bed with fresh edge and mulch does more than any paragraph about craftsmanship.",
          "Shoot before and after from the same spot. Add one close-up of an edge, a stone wall or a clean line. Get the light right and shoot in the morning or late afternoon.",
          "Ask before you post, keep the house number out of the frame and never use a stock yard. A homeowner can tell, and it costs you the call.",
        ],
      },
      {
        id: "plan",
        h2: "The plan is the product",
        paras: [
          "Offer three plans, not one: mow and edge, mow plus beds, and a full plan with trimming, blowing and a seasonal clean-up. Price them per visit or per month and say what happens in winter.",
          "Offer the plan on the install invoice. A homeowner who has just spent five thousand dollars on a yard will listen to a monthly number that protects it.",
          "Then be reliable. In this trade, a crew that comes on the same day every week keeps the account for years, and one that comes whenever it can loses it by July.",
        ],
      },
      {
        id: "route",
        h2: "One neighbourhood at a time",
        paras: [
          "Travel is the biggest silent cost in landscaping. Three yards on one street are worth more than five across town, even at the same price.",
          "Pick the neighbourhood where you already work and get known there: a post, a page, a sign in the yard while you work and one neighbour offer.",
          "Ask for the neighbour at the end of every visit. In a subdivision with one builder, the yards are the same size and the same age, and one good job brings two calls.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews that name the yard and the town",
        paras: [
          "A landscaping review that says they cut and edged our lawn every Thursday tells the next homeowner what the plan includes. One that says they rebuilt our beds and planted sod in two days sells an install.",
          "Ask after the first cut or the day the install finishes, by text, with a link. Suggest what to mention: the job and the town. Do not write it for them and do not pay for it.",
          "Read the plan reviews out loud at the start of each season. They show the next customer what a plan looks like in real life.",
        ],
      },
      {
        id: "spring",
        h2: "The spring message that books the season",
        paras: [
          "Landscaping money is decided in spring. The first warm week, homeowners search for mowing and clean-ups, and the crews already booked get the work.",
          "Send the plan customers a message in late February, before the first cut: the start date, the price and one reply to keep the day. One message fills the route and saves you from calling every customer in April.",
          "Then send an install offer to the homeowners who asked for a design or a clean-up last year and did not book. One photo of a finished yard, one price range and one date. February is the cheapest month to win a spring job.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong job:",
        ],
        bullets: [
          "Shared leads for small mowing jobs.",
          "A site with one Services page and no photos.",
          "Forty town pages with the same text and a new town name.",
          "Discounting a spring clean-up to win a install quote.",
          "Stock photos of a yard you never built.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, service area, hours and ten real photos on the profile.",
          "Week two: the maintenance plan page with prices, and one install page with before and after photos.",
          "Month one: a review request after the first visit, and the text back.",
          "Month two: the route page for one neighbourhood, and the plan offer on every invoice.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for landscaping companies: the plan and job pages, the profile work, the review requests, the spring reminder, the weekly post and one inbox for every enquiry.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the profile setup, read [landscaping Google Business Profile](/blog/landscaping-google-business-profile).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do landscaping companies get more customers?",
        a: "Show real photos of finished yards, sell a maintenance plan with a price, work one neighbourhood at a time, ask for a review after the first visit and offer the plan on every install invoice.",
      },
      {
        q: "Should I sell maintenance plans?",
        a: "Yes. They smooth the income, fill the crew in quiet weeks and keep the customer away from the next company. Price three levels and say what each one includes.",
      },
      {
        q: "Are shared landscaping leads worth it?",
        a: "Rarely for mowing. The lead is sold to several companies and the price is high for a small job. Own your route and your reviews instead.",
      },
      {
        q: "How do I win bigger install jobs?",
        a: "Show before and after photos of similar yards, give a written scope with the plant list and the timeline, and follow up three times. Design buyers compare carefully and most companies go quiet.",
      },
      {
        q: "Which landscaping marketing ideas work best for a small crew?",
        a: "Sell a maintenance plan, pick one neighborhood, and post before and after photos of your own work. Ask for a review that names the town. Then text past customers in late February, and offer an install quote to anyone who asked last year.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "landscaping-google-business-profile",
      "how-to-get-landscaping-clients",
      "commercial-landscaping-and-hoa-contracts",
      "fence-company-marketing-ideas",
      "landscaping-slow-season-marketing",
    ],
  },
  {
    slug: "landscaping-google-business-profile",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Landscaping",
    tradeHref: "/home-service-business-marketing",
    title: "Landscaping Google Business Profile",
    description:
      "A landscaping Google Business Profile setup: category, service area, photos of real yards, reviews and the hours that match a crew in the field.",
    h1: "Landscaping Google Business Profile: the local setup",
    dek: "A homeowner with a dead lawn calls from the map. Your photos decide if she taps your name.",
    takeaways: [
      "Landscaper is the main category, with mowing, sod and design listed as services.",
      "Use a service area and name the towns you really cover.",
      "Yard photos, not logos, are the proof here. Add them weekly.",
      "Ask for the review after the first visit, when the change is visible.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "category",
        h2: "Category, area and hours",
        paras: [
          "Landscaper is the main category for most crews. Add lawn care service, sod supplier or irrigation contractor only if you really sell that work.",
          "Set a service area if the crew does not work from a shop with customers at the gate. Name the towns you will really cover, and keep the radius tight enough for a profitable route.",
          "Set hours that match the phone. A crew starts at seven, so the phone is often silent until the afternoon. Say so in the description and use a text back.",
        ],
      },
      {
        id: "services",
        h2: "Services and photos",
        paras: [
          "List the jobs you want in the words a homeowner uses: lawn mowing, mulching, sod installation, landscape design, bed clean-up, irrigation repair, hardscape.",
          "Photos are the whole decision here. Add a few each week: a finished yard, a fresh bed edge, a before and after pair, a crew photo in front of the job.",
          "Skip the logo and the stock garden. A profile with forty of your own yards looks like the busiest company in town.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews and the plan",
        paras: [
          "Ask after the first visit. That is when the change is visible: the lawn is cut, the beds are cleaned, the yard looks different.",
          "Ask by text, with a link, and ask for the job and the town. A review that says they cut our lawn in Riverside every week matches what the next person searches.",
          "Reply to every review, especially the bad ones. A calm answer about a missed week does more than ten perfect ratings.",
        ],
      },
      {
        id: "posts",
        h2: "Posts and seasons",
        paras: [
          "One post a week is enough. Show a photo of a job with two sentences about the town and the work.",
          "Use the seasons. Late winter: clean-up and mulch. Spring: sod and design. Summer: irrigation and mowing plans. Autumn: leaves and aeration. A post that matches the week is useful; a post that matches nothing is noise.",
          "Link every post to the matching page on your site, so the profile sends people to a page that sells that job.",
        ],
      },
      {
        id: "hours",
        h2: "Hours, the phone and the spring rush",
        paras: [
          "Landscaping phones ring hardest in the first warm week of spring, and the crew is in a truck. If the profile says open from eight and nobody answers, the homeowner tries the next name.",
          "Set hours you can keep, and use the text back so a missed call still gets an answer the same day. If the phone is answered by a partner or an office, put the number that actually gets picked up.",
          "Add your service area to the description and name the towns you cover. A homeowner who reads two town names she knows will call. A profile that says the whole metro tells her nothing.",
        ],
      },
      {
        id: "qa",
        h2: "Answer the questions in the Q and A and the posts",
        paras: [
          "The questions section on the profile lets anyone ask, and anyone answer. Ask your own common questions and answer them: do you offer a spring clean-up, do you take one-time jobs, what does a plan cost, are you taking new customers this month.",
          "Then use one post a week through the season: clean-up and mulch in late winter, sod and design in spring, mowing plans in early summer, leaf removal and aeration in autumn. One photo, two sentences and a link to the matching page.",
          "Review the answers every month. A good Q and A saves a phone call, and the profile keeps working while the crew is busy.",
        ],
      },
      {
        id: "skip",
        h2: "Mistakes to avoid",
        paras: [
          "These cost calls in this trade:",
        ],
        bullets: [
          "A name stuffed with keywords, like Green Lawn Mowing Mulch Sod Design.",
          "A service area that covers a whole metro and nothing well.",
          "Stock garden photos and no real jobs.",
          "No services listed, so the profile matches nothing.",
          "Reviews from friends who were never customers.",
        ],
      },
      {
        id: "local",
        h2: "Show a landscaping Google Business Profile to the right towns",
        paras: [
          "A landscaper who serves six towns is not in one place, and the profile should say so. List each town in the service area, with the ZIP codes if the towns are small. Do not list a town you would not drive to for a full day of work.",
          "For each town where you have done several jobs, keep one real photo of the finished yard and the town in its caption. A profile with photos from the same street in every town looks local. A profile with photos from five towns looks like a company from the next county.",
          "Add the landscape services one at a time and match them to your site. A service you do not list on the profile does not show in the map result for it.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach maintains the profile for landscaping companies: categories, service area, services, weekly photos, review requests and the pages each service points to.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [local SEO page](/local-seo-services) shows what is included. For the wider plan, read [landscaping marketing ideas](/blog/landscaping-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What category should a landscaping business use on Google?",
        a: "Landscaper for most crews. Add lawn care service or irrigation contractor only if you really sell that work, because each category brings calls you must answer.",
      },
      {
        q: "How do I show a service area with no shop?",
        a: "Set the profile as a service-area business. Google hides the street address and shows the towns you cover. Keep the list tight enough for a profitable route.",
      },
      {
        q: "How do I set up a landscaping Google Business Profile when work is seasonal?",
        a: "Start with landscaper as the main category and the towns you really cover. Set real hours, add a phone number that answers or texts back, and list the services you sell with photos. Post once a week that matches the season, and ask for a review after the first visit or when an install finishes.",
      },
      {
        q: "When should I ask for a review?",
        a: "After the first visit, when the yard already looks different. Send a link by text and ask for the job and the town in one sentence.",
      },
      {
        q: "Do profile posts bring landscaping calls?",
        a: "They help when they match the season and link to a page that sells that job. A post about mulch in March does more than a post about spring in general.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "landscaping-marketing-ideas",
      "landscaping-slow-season-marketing",
      "how-to-get-landscaping-clients",
      "commercial-landscaping-and-hoa-contracts",
    ],
  },
  {
    slug: "how-to-get-landscaping-clients",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Landscaping",
    tradeHref: "/home-service-business-marketing",
    title: "How to Get Landscaping Clients",
    description:
      "How to get landscaping clients without shared leads: one neighbourhood, real yard photos, the maintenance plan and the review that brings the neighbour.",
    h1: "How to get landscaping clients close to your route",
    dek: "A client forty minutes away is not a client. It is a drive.",
    takeaways: [
      "Pick the neighbourhood and get known there before you widen the map.",
      "Yard photos and reviews bring the call; a flyer does not.",
      "Sell the plan at the first visit, not by email a month later.",
      "Ask for the neighbour at the end of every job.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-30",
    readMinutes: 6,
    sections: [
      {
        id: "route-first",
        h2: "Route first, marketing second",
        paras: [
          "A landscaping company with a scattered client list spends the day driving. That cost is invisible in the quote and brutal by August.",
          "So decide where you want to work, then market only there. One subdivision with eight clients is better work than twelve clients spread across a metro.",
          "Write the list of streets and subdivisions on the site and in the profile, and say no to work outside it, politely. Your route is the product.",
        ],
      },
      {
        id: "proof",
        h2: "Proof in this trade",
        paras: [
          "Landscaping is bought with the eyes. Before and after photos are the strongest asset you have, and most crews never post them.",
          "Shoot from the same spot, same light, and keep the house number out of the frame. Add one close-up of an edge or a stone wall.",
          "Reviews that name the street or the subdivision matter more here than in any other trade, because the neighbours read them.",
        ],
      },
      {
        id: "neighbours",
        h2: "The neighbour is the lead",
        paras: [
          "In a subdivision, the yards are the same size and the same age. One good job on a street brings two calls from that street.",
          "So ask, in person, at the end of the first visit: is there a neighbour who needs the same work. Leave a card with a photo of the finished yard.",
          "A small sign in the yard while you work is allowed in most places and costs nothing. Check the local rules and the client's preference first.",
        ],
      },
      {
        id: "plan",
        h2: "Sell the plan on the first visit",
        paras: [
          "A one-time clean-up pays for the day and ends the relationship. A monthly plan keeps the crew working and the client away from the next company.",
          "Offer it on site, with a price and a fixed day. A homeowner who has just seen the yard change will say yes to a plan far more often than to an email a month later.",
          "Say what happens in winter: a reduced rate, a pause, or a leaf and aeration visit. That answer decides whether the plan lasts a year.",
        ],
      },
      {
        id: "first-ten",
        h2: "The first ten clients on one route",
        paras: [
          "The first clients decide the shape of the summer. Ten yards spread across the county cost more in fuel and hours than twenty on four streets. So start where you live or where you already work.",
          "Ask the people nearest you first: family, neighbours, the parents at school, the store that already knows your work. Ask for a plan, not a one-off clean-up.",
          "Then pick one subdivision and stay in it. One good job, one sign in the yard and one ask to the neighbour does more than a hundred flyers across town.",
        ],
      },
      {
        id: "script",
        h2: "What to say at the door and on the phone",
        paras: [
          "Keep the first conversation short and useful:",
        ],
        bullets: [
          "At the door: we look after four yards on this street. May I leave a price for a mow and edge, and a card for your neighbour?",
          "On the phone: ask the yard size, the last cut and what the caller dislikes about the last company. Then give a price range and two days.",
          "After the work: is there a neighbour who needs the same? That is the best question in this trade.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These waste money and time:",
        ],
        bullets: [
          "Buying shared leads for mowing.",
          "A flyer drop across the whole city.",
          "One page called Services with no photos.",
          "Taking a client far outside the route because the week is empty.",
          "A discount that makes the first mow unprofitable.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds the pages and the follow-up for landscaping companies: the plan page, the job pages with your photos, the profile work, review requests and one inbox for every enquiry.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [landscaping marketing ideas](/blog/landscaping-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get landscaping clients fast?",
        a: "Work the neighbourhood where you already are. Post before and after photos, ask every client for one neighbour and offer the maintenance plan on the first visit.",
      },
      {
        q: "Are landscaping lead services worth it?",
        a: "Rarely for mowing work. The same lead is sold to several crews and the price is high for a small job. A tight route and reviews bring cheaper work.",
      },
      {
        q: "How do I compete with big landscaping companies?",
        a: "With a small area, real photos and a fast reply. A homeowner who wants the same crew every week often prefers a local company that answers the phone.",
      },
      {
        q: "How do I get landscaping clients in a new neighborhood?",
        a: "Pick one street or subdivision and get known there. Do a good job, put a sign in the yard, ask the neighbor in person and ask for a review that names the town. Four clients on one street keep your drive time short.",
      },
      {
        q: "How do I price a maintenance plan?",
        a: "Price per visit from the lot size and the tasks, then show a monthly figure. Include what happens in winter so the client is not surprised in December.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "landscaping-marketing-ideas",
      "landscaping-google-business-profile",
      "commercial-landscaping-and-hoa-contracts",
    ],
  },
  {
    slug: "commercial-landscaping-and-hoa-contracts",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Landscaping",
    tradeHref: "/home-service-business-marketing",
    title: "HOA and Commercial Landscaping Contracts",
    description:
      "How to win HOA and commercial landscaping contracts: who to call, the walk-through, the bid and the routine that keeps a contract for years.",
    h1: "How to win HOA and commercial landscaping contracts",
    dek: "One HOA contract is a crew for a year. The bid is the easy part.",
    takeaways: [
      "Target small HOAs and property managers before large commercial portfolios.",
      "Ask for a walk-through and a copy of the current scope.",
      "Bid the scope you saw, with a written schedule and exclusions.",
      "Keep the contract with one named contact and one monthly report.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "who",
        h2: "Who to call first",
        paras: [
          "Start with small HOAs, churches, small office parks and property managers with a few buildings. They need the same weekly service as a house and they sign a seasonal contract.",
          "Skip the big portfolios for now. They ask for references, insurance levels and a crew you do not have yet.",
          "Find them by walking your own route. A self-managed HOA usually has a board contact on a sign at the entrance.",
        ],
      },
      {
        id: "approach",
        h2: "The first contact",
        paras: [
          "Send one page: what you do, your area, your insurance, one reference and your number. Ask for fifteen minutes and a walk-through.",
          "Ask one question that opens the door: what does the current crew miss. That answer is your whole proposal.",
          "Follow up once a week later, then once a month. Boards meet on a schedule, so timing matters more than pressure.",
        ],
      },
      {
        id: "bid",
        h2: "The bid that wins",
        paras: [
          "Write the scope in plain sections: mowing and edging, beds, trees, irrigation checks, seasonal colour, leaf removal and snow if you offer it. Add the frequency and the day.",
          "Add the exclusions: storm clean-up, new plantings, irrigation repairs over a set amount. A clear exclusion prevents an argument in July.",
          "Price the work you saw, with the equipment and crew hours in it. A low bid that cuts the beds to save margin is lost at renewal.",
        ],
      },
      {
        id: "keep",
        h2: "Keeping the contract",
        paras: [
          "Boards change, managers change and one bad month can end a contract. Make the work visible: a monthly photo report with the schedule and anything you noticed.",
          "Name one contact on your side who answers the phone. A board member who cannot reach anyone complains at the next meeting.",
          "Fix small things before you are asked. A replaced plant or a repaired head costs little and buys another year.",
        ],
      },
      {
        id: "find",
        h2: "Where to find the HOA boards and property managers",
        paras: [
          "Small boards and property managers are easier to reach than the big management companies. Start with the ones within your route:",
        ],
        bullets: [
          "Small HOAs with a volunteer board: the treasurer or the president handles the contract.",
          "Churches, clinics and small office parks with their own maintenance person.",
          "Property managers with a few buildings: they want one number that answers and a report every month.",
          "The current crew's customers: if the mowing looks late or the beds are bare, the board is already unhappy.",
        ],
      },
      {
        id: "walk",
        h2: "The walk-through that wins the bid",
        paras: [
          "Walk the property with the decision maker and take notes out loud. Ask what the current crew misses, how the board decides and when the contract starts. Those three answers shape the bid.",
          "Photograph every bed, tree and problem spot. Write the scope in plain sections: mowing and edging, beds, trees, irrigation checks, seasonal colour and leaf removal. Add the frequency and the day.",
          "Give the price per month for the season and say what is not included: storm clean-up, new plantings, extra watering. A bid that names the exclusions protects the margin when June is dry.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These lose contracts:",
        ],
        bullets: [
          "Bidding a scope you did not read.",
          "Promising a crew you have not hired.",
          "Ignoring the insurance requirement.",
          "Skipping the monthly report because the work is going well.",
          "Taking a contract outside your route.",
        ],
      },
      {
        id: "ninety",
        h2: "The first ninety days on a new contract",
        paras: [
          "The first month decides whether the board keeps you. Over-service a little and document everything. Arrive on the first day on time, walk the property with the contact and send the photo report at the end of week one.",
          "Fix the small things before the board asks: a crooked edge, a missed corner, a broken sprinkler head. Each one is a reason to complain at the next meeting if you leave it.",
          "At the thirty and sixty day marks, send a short note with what was done, what you noticed and what you recommend for next season. A board that sees a plan renews the contract before the bid season starts.",
        ],
      },
      {
        id: "proof",
        h2: "Show the board proof behind your HOA and commercial landscaping bid",
        paras: [
          "Boards and property managers vote on paper, not on the walk-through. Give them one page they can read without you in the room: the schedule by month, the crew size, the name of the foreman, the phone number for a complaint, and two photos of work you did on a similar site.",
          "Price the first year in clear lines: mowing and edging, beds, mulch, pruning, irrigation checks and snow or leaf work. A board can cut one line and keep the rest, which makes your bid easier to accept than one round number.",
          "Bring the page to the next board meeting and leave a copy. A board that lost your bid this year will call the company that left one behind.",
          "If the board asks for grounds work outside the bid, price it the same way. A clear extra is easier to sell than a bigger base price.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds the commercial page, the proposal follow-up and the month-by-month contact that HOAs and property managers expect, plus the profile work and the weekly post.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [landscaping marketing ideas](/blog/landscaping-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get an HOA landscaping contract?",
        a: "Start with small, self-managed HOAs on your route. Ask for a walk-through, ask what the current crew misses, then bid a written scope with a schedule and clear exclusions.",
      },
      {
        q: "What should a commercial landscaping bid include?",
        a: "The tasks, the frequency, the day, the equipment, the exclusions, the insurance and one reference. A clear scope prevents disputes and wins renewals.",
      },
      {
        q: "How long do HOA contracts last?",
        a: "Often a season, sometimes a year, and they renew when the work is visible. Send a monthly photo report and fix small problems before the board asks.",
      },
      {
        q: "Do I need special insurance for commercial work?",
        a: "Usually a higher general liability limit than residential work, and some boards ask for a certificate naming them. Check the requirement before you bid.",
      },
      {
        q: "Should I take a contract outside my route?",
        a: "Only if it fills a gap and pays for the drive. One distant contract can swallow a day of crew time that two nearby clients would use better.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "landscaping-marketing-ideas",
      "how-to-get-landscaping-clients",
      "how-to-get-commercial-cleaning-contracts",
    ],
  },
  {
    slug: "landscaping-slow-season-marketing",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Landscaping",
    tradeHref: "/home-service-business-marketing",
    title: "Landscaping Off-Season Marketing",
    description:
      "Landscaping off-season marketing: sell leaf and aeration work, snow, next year's design builds and one message to the plan customers.",
    h1: "Landscaping marketing in the off-season",
    dek: "The work stops for the mower. It does not stop for the company.",
    takeaways: [
      "Sell the autumn work first: leaves, aeration, overseeding, bed clean-up.",
      "Book next spring's design and install jobs in the winter, when nobody else calls.",
      "Snow and holiday lighting keep a crew paid in some markets.",
      "One message to plan customers in late winter fills the first weeks.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "autumn",
        h2: "Autumn is a selling season",
        paras: [
          "Leaf removal, aeration, overseeding and bed clean-up are real services with real demand, and most crews stop selling in September when the mowing slows.",
          "Put those four on the site as pages with prices and photos. Then offer them to every plan customer by text, with a date.",
          "Aeration and overseeding in particular sell well to the homeowner who wants a better lawn next year. Sell the result, not the machine.",
        ],
      },
      {
        id: "design",
        h2: "Sell spring design in January",
        paras: [
          "In January nobody is calling about a patio. That is exactly why it is the cheapest month to sell one.",
          "Reach the homeowners who asked about design last year and did not book. Send one photo of a finished yard and one line: we are booking spring installs now.",
          "Offer a winter design visit with a written scope and a start date in April. A homeowner who books in January does not shop in March.",
        ],
      },
      {
        id: "winter",
        h2: "Winter work that fits",
        paras: [
          "Snow removal, holiday lighting, gutter cleaning and indoor plant care keep a crew working in some markets. Each is a different business with different equipment.",
          "Pick one and do it well. A snow contract needs a plan for a two-inch night and a number the client can call at four in the morning.",
          "If you do not want winter work, plan the cash for it: a slower month is cheaper than a contract you cannot service.",
        ],
      },
      {
        id: "list",
        h2: "The late-winter message",
        paras: [
          "In late February, send one message to every plan customer: the season starts on this date, here is the price, reply to keep your day.",
          "That message does two jobs. It locks the route before competitors call, and it tells you which clients have gone, so you can fill the gaps in March.",
          "Keep the message short and dated. One date, one price, one question.",
        ],
      },
      {
        id: "calendar",
        h2: "The slow-season calendar",
        paras: [
          "Off-season marketing works best when the offer matches the month:",
        ],
        bullets: [
          "September: leaf removal and final cuts, with prices on the site.",
          "October: aeration, overseeding and bed clean-up, booked before the leaves fall.",
          "November: gutters, holiday lighting and the last clean-up.",
          "December to January: design and hardscape quotes for spring, when nobody is calling about patios.",
          "February: the plan-customer message and the first exterior quotes for the season.",
        ],
      },
      {
        id: "profile",
        h2: "Keep the profile and the site alive in winter",
        paras: [
          "A profile with no new photos since August looks closed. Post autumn clean-up and design photos through the quiet months, and answer questions in the profile the same way. A homeowner planning a spring project in January will find the crew that looks active.",
          "Update the home page when the season changes: the banner and the first offer should match the month. Link the winter services to the plan page so one visit can sell the spring plan too.",
          "Use the quiet weeks to ask every plan customer for a review and to fix the slow pages. The work you do in January is what fills the calendar in March.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These cost money in the quiet months:",
        ],
        bullets: [
          "Running mowing ads in December.",
          "Discounting next year's plan to fill this month.",
          "Dropping the profile and the site until March.",
          "Buying leads in a month when nobody searches.",
          "Taking a winter contract outside your equipment.",
        ],
      },
      {
        id: "measure",
        h2: "Use the quiet weeks to read the numbers",
        paras: [
          "The slow season is the best time to look at what worked. Open your Google profile insights and count calls and direction requests by month. Compare spring with summer and see which jobs brought the calls.",
          "Check which pages got visits in Search Console and which queries brought people in. If a page gets visits and no calls, the page needs a clearer price or a better button, not more text.",
          "Then pick one thing to fix before spring: the slowest page, the missing price range or the profile hour that nobody keeps. One fix in January is worth more than ten changes in the busy week of April.",
        ],
      },
      {
        id: "cash",
        h2: "Use the off-season to get landscaping marketing ready for spring",
        paras: [
          "The quiet weeks are the only time you can do the work that the spring rush always pushes back. Fix the site now, while the phone is silent: price notes on each service page, ten new photos from the past season, and your five best reviews written on the home page.",
          "Then look at the calls from last summer. Write down the jobs you turned down and the weeks you had nothing to do. That list tells you what to sell in the off-season.",
          "Line up spring booking with one message to past customers in late January. Give a real date for an estimate, and offer the first ten mows before the grass starts.",
          "The general ideas are in [landscaping marketing ideas](/blog/landscaping-marketing-ideas).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach runs the off-season plan for landscaping companies: the seasonal pages, the plan-customer messages, the weekly post, the profile work and one inbox for the replies.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [landscaping marketing ideas](/blog/landscaping-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I plan landscaping off-season marketing?",
        a: "Sell leaf removal, aeration and bed clean-up in autumn, book spring design and install jobs in January, and add one winter service like snow or holiday lighting if the market allows.",
      },
      {
        q: "How do I keep plan customers over winter?",
        a: "Send one message in late February with the start date and the price, and ask them to reply to keep their day. A dated message keeps the route.",
      },
      {
        q: "Is snow removal worth adding?",
        a: "Only with the right equipment and a clear response promise. One bad night without a plan can cost more than the contract pays.",
      },
      {
        q: "Should I discount to get winter work?",
        a: "No. Sell the work that exists in that month, like aeration or a design visit, at a fair price. A discount sets the price for next year too.",
      },
      {
        q: "When should I start selling spring installs?",
        a: "In January. Fewer companies are calling, and a homeowner who books a design visit in winter usually stops shopping by March.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
      { label: "Local SEO services", href: "/local-seo-services" },
    ],
    related: [
      "landscaping-marketing-ideas",
      "how-to-get-landscaping-clients",
      "painting-slow-season-marketing",
      "landscaping-google-business-profile",
    ],
  },
  {
    slug: "flooring-contractor-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Flooring",
    tradeHref: "/home-service-business-marketing",
    title: "Flooring Contractor Marketing Ideas",
    description:
      "Flooring contractor marketing ideas: showrooms and jobs in photos, one page per material, a room-size price guide and a follow-up that wins the estimate.",
    h1: "Flooring contractor marketing ideas: sell the finished room",
    dek: "A homeowner does not buy planks. She buys a room that looks finished.",
    takeaways: [
      "Show finished rooms, not stacks of flooring. The photo is the product.",
      "One page per material, because homeowners search by material and room.",
      "Give a price per square foot range, plus what moves it.",
      "The estimate usually dies from silence, so follow up on a schedule.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 7,
    sections: [
      {
        id: "real-job",
        h2: "The real job is the finished room",
        paras: [
          "Flooring is a considered purchase. The homeowner compares materials, waits for samples, asks a partner and then books. That takes weeks, and the money decision is large.",
          "So the marketing job is not to shout about price. It is to help her see the finished room, understand the material and trust the install.",
          "Most flooring sites show a catalogue of products with no rooms, no prices and no idea who will install. That is the gap.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score the setup against each line.",
        ],
        bullets: [
          "A profile with flooring contractor as the main category and your materials listed.",
          "One page per material: luxury vinyl plank, hardwood, laminate, tile, carpet.",
          "Photos of finished rooms, not product shots.",
          "A price range per square foot, plus the prep and removal costs.",
          "A sample request form, so a browser becomes a conversation.",
          "Reviews that name the room and the town.",
          "A text back for calls that come while you are on a job.",
          "Three follow-ups after every estimate.",
        ],
      },
      {
        id: "photos",
        h2: "Rooms, not samples",
        paras: [
          "A photo of a finished bedroom with new vinyl plank sells the floor better than any product close-up. It shows the colour in real light and the trim line done properly.",
          "Shoot the finished room from the doorway, with the furniture back. Take one close-up of a transition and one of a stair nosing, because those are the details that fail.",
          "Ask before you post and keep family photos out of the frame. Use your own jobs only, never a manufacturer's room.",
        ],
      },
      {
        id: "pages",
        h2: "One page per material",
        paras: [
          "Homeowners search by material and room: luxury vinyl plank cost, hardwood in a bedroom, tile for a bathroom, carpet for stairs.",
          "Each page should say what the material suits, how long it lasts, what the subfloor needs, how long the install takes and a realistic price per square foot.",
          "Add one page for removal and disposal, because most jobs need it and most sites never mention the cost.",
        ],
      },
      {
        id: "followup",
        h2: "The estimate is a slow sale",
        paras: [
          "Flooring estimates are lost in the gap. The homeowner is waiting on samples, a partner or a budget, and silence from you means the next company.",
          "Send the written quote the same day: material, square footage, prep, removal, trim, timeline and price. Then follow up at day two, day seven and day twenty-one with something useful.",
          "A sample follow-up is useful: a photo of a similar room in the material she is considering. That message gets a reply, and a reply gets the job.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews that name the material and the room",
        paras: [
          "A review that says they laid vinyl plank in our basement in two days tells the next homeowner which material you install, how fast you work and what the room looked like. A generic five-star line tells them nothing.",
          "Ask the day the room is finished and the furniture is back, with a text link. Suggest one sentence: the material, the room and the town. Never write the wording for them or offer a discount for a review.",
          "Put the best three reviews on every material page. A homeowner comparing two installers reads the review that names the same floor she wants.",
        ],
      },
      {
        id: "showroom",
        h2: "The sample bag that closes the sale",
        paras: [
          "Flooring is bought by looking and touching. Bring three samples in the budget range to the estimate, leave them with the customer for three days and book a date to collect them.",
          "While you are there, photograph the room and the light. Send a message two days later with a photo of a similar finished room and one question: is the colour settled, or is the date the problem.",
          "Collect the samples in person for the rooms you want. The visit is the second chance to answer questions and to ask for the deposit. Many quotes that go quiet are lost at the sample stage, not at the price.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong job:",
        ],
        bullets: [
          "Shared leads sold to several flooring companies.",
          "A catalogue site with no prices and no rooms.",
          "Stock rooms from a manufacturer's brochure.",
          "A permanent sale price that teaches every customer to wait.",
          "Ads for installs when the showroom has no one to answer.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, services, hours and ten finished-room photos on the profile.",
          "Week two: three material pages with price ranges and your own photos.",
          "Month one: the sample request form and the written quote template.",
          "Month two: the follow-up sequence and the remaining material pages.",
        ],
      },
      {
        id: "quotes",
        h2: "The flooring contractor marketing ideas that close the room",
        paras: [
          "Flooring is a slow sale, and most quotes sit for weeks while the homeowner compares samples. The installer who follows up first usually wins the room.",
          "Send a message two days after the quote with one useful thing: a photo of a similar room, the delivery time for the material or a reminder that the price holds for thirty days.",
          "Then call once a week later. Ask one question: which room are you starting with? The answer tells you if the job is real or still a wish list.",
          "Keep a simple list of open quotes with the date of the visit and the date of the next call. A list of ten open quotes is worth more than a hundred new visitors to the site.",
          "The quote itself is covered in [flooring estimate follow up](/blog/flooring-estimate-follow-up).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for flooring companies: the material pages, the photo set, the quote follow-up, the profile work, the review requests and one inbox for every enquiry.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the profile setup, read [flooring Google Business Profile](/blog/flooring-google-business-profile).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do flooring companies get more customers?",
        a: "Show finished rooms with your own photos, give a price range per square foot, add one page per material, ask for reviews after the install and follow up every estimate three times.",
      },
      {
        q: "Should I publish flooring prices?",
        a: "Publish a range per square foot with removal and prep listed separately. It filters the callers who cannot afford the job and it answers the first question every buyer has.",
      },
      {
        q: "Which flooring contractor marketing ideas work best for a small installer?",
        a: "Give each material its own page with your own finished-room photos and a price range. Offer a sample visit, not just an estimate, and ask for reviews that name the material and the room. Follow up on every quote at day two, day seven and day twenty-one.",
      },
      {
        q: "How do I compete with a big box store?",
        a: "On installation and trust. Show your own finished rooms, name the install crew, explain the subfloor work and give a written timeline. A store sells material, not a finished room.",
      },
      {
        q: "Do I need a showroom to market flooring?",
        a: "No. Samples brought to the home work well, and a photo gallery does the rest. A showroom helps, but the site and the reviews decide whether anyone visits.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Contractor SEO", href: "/contractor-seo" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "flooring-google-business-profile",
      "flooring-contractor-website-checklist",
      "flooring-estimate-follow-up",
    ],
  },
  {
    slug: "flooring-google-business-profile",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Flooring",
    tradeHref: "/home-service-business-marketing",
    title: "Flooring Google Business Profile Guide",
    description:
      "A flooring Google Business Profile setup: category, showroom or service area, finished-room photos, reviews and the posts that fill the estimate calendar.",
    h1: "Google Business Profile for flooring contractors",
    dek: "A buyer who sees a finished room in the map results taps that name first.",
    takeaways: [
      "Flooring contractor is the main category. Add retail or store only if you really sell that way.",
      "Keep the showroom address if customers visit, otherwise use a service area.",
      "Finished-room photos beat product photos in the profile.",
      "Ask for the review after the install, when the room is back together.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "category",
        h2: "Category and address",
        paras: [
          "Flooring contractor is the main category for installers. Add flooring store only if homeowners really visit and buy material from you.",
          "If you have a showroom, show the address and keep the hours exact. A buyer who drives to a closed door does not try again.",
          "If you install only, use a service-area profile and list the towns you cover.",
        ],
      },
      {
        id: "services",
        h2: "Services and photos",
        paras: [
          "List the materials and the work: hardwood installation, vinyl plank, laminate, tile, carpet, removal and disposal, subfloor repair.",
          "Photos should be finished rooms, from the doorway, with the trim complete. Add one close-up of a transition and one of a stair nosing.",
          "Update them every week. A profile that shows new rooms looks like a company that is working, and that is the whole trust question in flooring.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews after the install",
        paras: [
          "Ask when the room is finished and the furniture is back. That is the moment the homeowner is happiest.",
          "Ask for the material and the room in one sentence. A review that names luxury vinyl plank in a basement matches real searches.",
          "Reply to every review. Answer complaints about dust, a delay or a creak calmly, and say what you changed.",
        ],
      },
      {
        id: "posts",
        h2: "Posts and questions",
        paras: [
          "Post once a week: one finished room, two sentences, and a link to the material page.",
          "Answer the common questions in posts, because buyers ask them before they call: how long does an install take, can you lay over existing tile, what does removal cost.",
          "Add the sample offer to the profile description. A sample request is the cheapest lead in this trade.",
        ],
      },
      {
        id: "area",
        h2: "The showroom, the service area and the hours",
        paras: [
          "If customers visit your showroom, show the address and keep the hours exact. A buyer who drives across town to a locked door leaves a review that stays. If you install only and carry samples in the van, set a service area instead and name the towns you cover.",
          "Add the materials and the work to the services list: hardwood installation, vinyl plank, laminate, tile, carpet, removal and disposal, subfloor repair. Add a short description to each.",
          "Set a phone number that gets answered, and add the link to your sample request form. A homeowner who is ready to book a sample at 9pm will do it from the profile if you let her.",
        ],
      },
      {
        id: "questions",
        h2: "Questions, messages and the sample request",
        paras: [
          "Buyers ask the same few questions before they call: how long does an install take, can you lay new floor over the old one, do you move furniture, what does removal cost. Put those answers in the profile's Q and A and in the description.",
          "Then turn on messages and check them daily. Reply with one useful line and a question about the room. A quick reply that asks about the room leads to a sample visit more often than a price list.",
          "Ask for the sample request as the next step in every reply. A sample visit is easier for the homeowner to say yes to than a full quote, and it puts you in the house.",
        ],
      },
      {
        id: "skip",
        h2: "Mistakes to avoid",
        paras: [
          "These cost estimates:",
        ],
        bullets: [
          "A name stuffed with keywords, like City Flooring Hardwood Tile Vinyl.",
          "Product photos only, with no finished rooms.",
          "A home address shown when nobody works there.",
          "No services, so the profile matches nothing.",
          "Reviews from family who never bought a floor.",
        ],
      },
      {
        id: "routine",
        h2: "The weekly routine that keeps the profile working",
        paras: [
          "A profile does not stay strong by itself. Fifteen minutes a week is enough: add three photos of finished rooms, reply to every new review and answer one question in the profile.",
          "Once a month, check that the hours, phone number and service area are still right, and that the services list matches what you sell this season. A wrong number or an old hour costs calls every week it stays.",
          "Once a quarter, read the description again. If it still names the materials you install and the towns you cover, leave it. If not, update it and keep the first two lines short.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach maintains the profile for flooring companies: the categories, the services, weekly finished-room photos, review requests and the material pages they link to.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [local SEO page](/local-seo-services) shows what is included. For the wider plan, read [flooring contractor marketing ideas](/blog/flooring-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What category should a flooring company use?",
        a: "Flooring contractor for installers. Add flooring store only if homeowners really visit and buy material from you, because each category brings different calls.",
      },
      {
        q: "Should a flooring business show its address?",
        a: "Yes if you have a showroom that customers visit. If you install only, use a service-area profile and list the towns you cover.",
      },
      {
        q: "What photos work best for flooring?",
        a: "Finished rooms from the doorway, plus close-ups of transitions and stairs. Product photos tell a buyer little. Your own rooms tell her what her house could look like.",
      },
      {
        q: "When should I ask for a review?",
        a: "After the install is finished and the furniture is back. That is when the customer is happiest and the room looks best in the photos.",
      },
      {
        q: "What should my flooring Google Business Profile include?",
        a: "Start with flooring contractor as the main category, then add your showroom address or your service area and real hours. List the materials and work you do, and add finished-room photos. Ask for reviews that name the material and the room, and post once a week with a link to a material page.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "flooring-contractor-marketing-ideas",
      "google-business-profile-for-contractors",
      "how-to-get-more-flooring-customers",
      "flooring-contractor-website-checklist",
    ],
  },
  {
    slug: "how-to-get-more-flooring-customers",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Flooring",
    tradeHref: "/home-service-business-marketing",
    title: "How to Get More Flooring Customers",
    description:
      "How to get more flooring customers: the four sources of work, samples in the home, material pages, reviews and a follow-up that wins the job.",
    h1: "How to get more flooring customers",
    dek: "Flooring is a slow sale. The companies that follow up win it.",
    takeaways: [
      "Most flooring work comes from four places: the map, the material search, a referral and a past customer.",
      "A sample in the home turns a browser into a buyer.",
      "Material pages catch the search; the finished-room photo closes it.",
      "Follow up three times after every estimate.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "doors",
        h2: "The four doors",
        paras: [
          "Flooring customers arrive from four places: the map, a search for a material, a referral from a neighbour or a designer, and a customer you already installed for.",
          "The map brings the fastest call. The material search brings the planned job. The referral brings the best margin. The past customer brings the cheapest work, because they already know your install.",
          "Work the map first, because it is free, then build the material pages, then ask for referrals and past-customer work.",
        ],
      },
      {
        id: "samples",
        h2: "The sample is the sale",
        paras: [
          "Nobody buys a floor from a screen. She wants to see the colour next to her cabinet and her light.",
          "So offer a sample visit, not only a free estimate. Bring three samples that fit her budget and her room, leave them for two days and collect them.",
          "A sample visit is cheap, it puts you in the house before the quote, and it makes the follow-up natural. Most companies skip it.",
        ],
      },
      {
        id: "search",
        h2: "Catch the material search",
        paras: [
          "Homeowners search the material and the room: vinyl plank for a basement, hardwood for a bedroom, tile for a bathroom, carpet for stairs.",
          "Write one page per material with the honest answer: what it suits, how long it lasts, what the subfloor needs, what it costs per square foot, and what removal adds.",
          "Put a finished-room photo at the top and three reviews below it. That combination answers the two questions that decide the job.",
        ],
      },
      {
        id: "followup",
        h2: "Follow up, then follow up again",
        paras: [
          "A flooring buyer is waiting on samples, a partner or a budget. Silence means the next company.",
          "Send the quote the same day, then a useful message at day two, day seven and day twenty-one. A photo of a similar room in her material is the best follow-up you can send.",
          "Stop after three. Note the file, and send one message next season, because many flooring jobs move by months rather than weeks.",
        ],
      },
      {
        id: "material-pages",
        h2: "The material pages that bring the plan",
        paras: [
          "Homeowners do not search for a flooring company first. They search the material and the room: vinyl plank for a basement, hardwood for a bedroom, tile for a bathroom, carpet for stairs.",
          "Write one page per material, in the words a homeowner uses, with the honest answer: what it suits, how long it lasts, what the subfloor needs and a price range per square foot. Add photos of finished rooms, taken from the doorway with the trim complete.",
          "Link each material page to the sample request and to one review that names the same material. A page that answers the question and offers a sample is the one that turns a search into a visit.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews and the neighbour who sends the next job",
        paras: [
          "Ask the day the room is finished and the furniture is back. Send a link by text and ask for the material, the room and the town in one sentence.",
          "Then ask for the next job in the same way you ask for the review: in person when the job is done, with a card. A neighbour who is thinking about the same floor wants to see your work in a house down the street before she calls anyone.",
          "Give every finished job a simple door hanger for the four houses beside it: the before and after photo, the material and your number. One finished room can bring two more on the same street that season.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These waste money:",
        ],
        bullets: [
          "Buying shared leads for a considered purchase.",
          "A catalogue site with no rooms and no prices.",
          "Discounting before the sample is even chosen.",
          "Ignoring designers and realtors, who send repeat work.",
          "Promising a start date you cannot keep.",
        ],
      },
      {
        id: "repeat",
        h2: "Turn one flooring job into more flooring customers",
        paras: [
          "A finished install is the best ad you own. Take photos before, during and after, in the same light. Ask how the floor is holding up after thirty days, then ask for the next job: the hall, the stairs or the rental unit.",
          "Put the client on a short list for the next two years. A flooring customer often comes back for another room, and the second job costs nothing to win.",
          "Try the trades: a painter, drywaller or plumber who works in the same homes sees the next floor before you do. Offer a simple thank-you for each job, and keep a card in the van.",
          "The steps for the quote itself are in [flooring estimate follow up](/blog/flooring-estimate-follow-up).",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds the pages and the follow-up for flooring companies: the material pages, the sample offer, the profile work, review requests and one inbox for every enquiry.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [flooring contractor marketing ideas](/blog/flooring-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do flooring contractors get more customers?",
        a: "Work the map profile, write one page per material with real prices, offer a sample visit, ask for reviews after the install and follow up every estimate three times.",
      },
      {
        q: "Do free estimates work for flooring?",
        a: "They bring the visit but not always the job. Add a sample visit and a written quote the same day, then follow up. The follow-up is what wins the slow sale.",
      },
      {
        q: "How do I get work from designers and realtors?",
        a: "One short introduction with two finished-room photos, a price range and your number. Then answer fast and send photos when the job is done. They refer the same name again.",
      },
      {
        q: "How long does it take to get more flooring customers?",
        a: "Winning a flooring job often takes weeks from the first search to the deposit. The homeowner compares materials and waits for samples. Send the quote the same day and follow up on day two, day seven and day twenty-one. Many lost jobs go quiet at the sample stage.",
      },
      {
        q: "Should I sell material only or material and install?",
        a: "Material and install together wins more jobs, because the buyer avoids two vendors and two problems. If you sell material only, name the installers you trust.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "flooring-contractor-marketing-ideas",
      "flooring-estimate-follow-up",
      "flooring-google-business-profile",
      "flooring-contractor-website-checklist",
    ],
  },
  {
    slug: "flooring-contractor-website-checklist",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Flooring",
    tradeHref: "/home-service-business-marketing",
    title: "Flooring Contractor Website Checklist",
    description:
      "A flooring contractor website checklist: room photos, material pages, price ranges, a sample form and the trust lines that win the estimate.",
    h1: "Flooring contractor website: the checklist",
    dek: "A buyer wants to see her room, her price and your install. Most sites show only a catalogue.",
    takeaways: [
      "Lead with rooms and prices, not a product catalogue.",
      "One page per material, each with the honest cost and the subfloor note.",
      "A sample request form beats a contact form in this trade.",
      "Show the install: who does it, how long, and what happens to the old floor.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-31",
    readMinutes: 6,
    sections: [
      {
        id: "top",
        h2: "The first screen",
        paras: [
          "One finished room, one sentence about what you install and where, one price range per square foot, and two buttons: request samples and call.",
          "Do not open with a manufacturer logo wall. Buyers do not care which brand you stock until they know you can install it properly.",
          "Put the service area on the first screen. A buyer outside it should not waste a call.",
        ],
      },
      {
        id: "pages",
        h2: "The pages you need",
        paras: [
          "Start with these:",
        ],
        bullets: [
          "Home, with the room photo and the price range.",
          "One page per material: vinyl plank, hardwood, laminate, tile, carpet.",
          "Removal and disposal, with a price.",
          "Installation, with who does the work and how long it takes.",
          "Samples, with a short form and what happens next.",
          "Reviews and contact, with the phone number.",
        ],
      },
      {
        id: "price",
        h2: "Prices that filter",
        paras: [
          "Give a range per square foot for each material, and list removal, prep and trim separately. Buyers accept ranges when the extra costs are named.",
          "Say what moves the number: subfloor repair, stairs, transitions, furniture, old tile removal. That list answers the question that comes after the price.",
          "A site with no prices gets calls from buyers who cannot afford the job and loses buyers who assume the worst.",
        ],
      },
      {
        id: "trust",
        h2: "Trust and the install",
        paras: [
          "Name the crew, whether it is yours or a subcontractor, and how long they have worked with you. Flooring buyers ask this directly and most sites avoid it.",
          "Say what happens to the old floor, how dust is controlled and whether furniture is moved. Dust and mess are the two fears in this trade.",
          "Put three reviews beside the sample form, and one photo of a finished stair or transition below them.",
        ],
      },
      {
        id: "speed",
        h2: "Photos and speed",
        paras: [
          "Compress every photo. Large galleries slow the site and most of your visitors are on a phone in a store aisle or a kitchen.",
          "Aim for the main content in about 2.5 seconds, which is Google's guidance. Convert photos to a modern format and keep one hero image, not a slider.",
          "Test on mobile data. If the sample form takes more than a minute to reach, fix the layout before you add more pages.",
        ],
      },
      {
        id: "material-page",
        h2: "The material page that answers the question",
        paras: [
          "Each material page should answer what a homeowner wants to know before she books: what it suits, how long it lasts, what the subfloor needs, how long the install takes and a price range per square foot.",
          "Add three finished-room photos taken from the doorway and one close-up of the trim or transition. Write the caption with the material and the room, such as vinyl plank in a finished basement, two-day install.",
          "End the page with one button: request samples. Not contact us, not learn more. One clear next step.",
        ],
      },
      {
        id: "leave-out",
        h2: "What to leave off a flooring site",
        paras: [
          "These slow the site or lose the buyer:",
        ],
        bullets: [
          "Manufacturer logo walls and catalogue pages with no rooms or prices.",
          "Stock rooms from a brochure instead of your own finished jobs.",
          "A permanent sale price that teaches buyers to wait.",
          "A contact form with six fields and no sample option.",
          "A gallery of forty photos that takes ten seconds to load on a phone.",
        ],
      },
      {
        id: "launch",
        h2: "A checklist before you launch",
        paras: [
          "Read the site on a phone in the room you would install a floor for. Check these:",
        ],
        bullets: [
          "The material pages show a price range per square foot and a sample button.",
          "Each page has at least three finished-room photos from the doorway.",
          "The removal, prep and trim costs are listed, not hidden in a quote.",
          "The sample form asks for the room, the material and two photos.",
          "The phone number is a button, and a test request reached your phone the same day.",
          "The site loads in about 2.5 seconds on mobile data.",
        ],
      },
      {
        id: "plan",
        h2: "What a flooring contractor website should say about the install",
        paras: [
          "The visitor already knows the flooring. What she does not know is how the job works in her house. A flooring contractor website that explains the install answers that before she calls.",
          "Give the install its own section on every material page: how long the rooms are out of use, who moves the furniture, when the old floor comes up, and what the crew cleans at the end of the day.",
          "Add the small print that saves an argument: who buys the trim, what happens to a subfloor that is not flat, and when the final payment is due. Written plainly, these lines win calls from people who have been surprised before.",
          "Once the site is live, use the steps in [flooring estimate follow up](/blog/flooring-estimate-follow-up) to turn quotes into booked jobs.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs flooring websites: the material pages, the room photos, the sample form, the profile work and the weekly post.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [website design page](/website-design-for-contractors) shows what is included. For the wider plan, read [flooring contractor marketing ideas](/blog/flooring-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What should a flooring contractor website include?",
        a: "Finished-room photos, one page per material, a price range per square foot, removal and prep costs, a sample request form and a short note about who installs.",
      },
      {
        q: "Should I show prices per square foot?",
        a: "Yes, as a range, with removal, prep and trim listed separately. It filters the buyers who cannot afford the job and answers the first question every buyer has.",
      },
      {
        q: "Is a sample form better than a contact form?",
        a: "For flooring, yes. A sample request is a small step the buyer is happy to take, and it puts you in the house before the estimate.",
      },
      {
        q: "How many photos should a material page have?",
        a: "One strong room photo at the top and three close-ups of the details: a transition, a stair nosing, the trim line. Quality and honesty beat quantity.",
      },
      {
        q: "Do I need an online store?",
        a: "No, unless you really sell material that way. A sample form and a written quote bring more install jobs than a cart nobody finishes.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Website design for contractors", href: "/website-design-for-contractors" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "flooring-contractor-marketing-ideas",
      "contractor-website-design-checklist",
      "how-to-get-more-flooring-customers",
      "flooring-google-business-profile",
    ],
  },
  {
    slug: "flooring-estimate-follow-up",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Flooring",
    tradeHref: "/home-service-business-marketing",
    title: "Flooring Estimate Follow-Up",
    description:
      "A follow-up plan for flooring estimates: the written quote, three messages with something useful, and the last note that keeps the door open.",
    h1: "Flooring estimate follow-up: the slow sale",
    dek: "A flooring quote is not a yes or no. It is a wait, and the wait is where jobs are lost.",
    takeaways: [
      "Send the written quote the same day, with removal and prep named.",
      "Three follow-ups: day two, day seven, day twenty-one.",
      "Send a photo of a similar room in her material, not a reminder to decide.",
      "Keep the file open for the next season, because many jobs move by months.",
    ],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 6,
    sections: [
      {
        id: "quote",
        h2: "The quote that is easy to say yes to",
        paras: [
          "The quote must answer the next three questions before they are asked: what is included, what is not, and when can you start.",
          "List the material, the square footage, the removal, the prep, the trim and the timeline. Then one line of exclusions: furniture moving, subfloor replacement over a set amount, stairs.",
          "A clear exclusion is not a weakness. It is the reason the job does not turn into an argument in the second week.",
        ],
      },
      {
        id: "sequence",
        h2: "The three follow-ups",
        paras: [
          "Day two: did the samples arrive, and is there a question about the material. Day seven: one photo of a similar room in the same material, with a real start date. Day twenty-one: the last message, offering to keep the file open for next season.",
          "Every message adds something. A reminder to decide adds nothing and gets no reply.",
          "Keep them short and written. A buyer who is comparing quotes wants something to read, not a phone call at dinner.",
        ],
      },
      {
        id: "price",
        h2: "When the answer is the price",
        paras: [
          "Flooring buyers often say the price is high because they are comparing material only with an installed price. Explain the difference in one line: the other number is the box, this number is the finished room.",
          "Then offer a choice, not a discount: one room now and the rest in spring, or a different material at the same budget.",
          "If you drop the price without changing the scope, you teach the buyer the first number was not real and you lose the margin you need for the install.",
        ],
      },
      {
        id: "later",
        h2: "The file that comes back",
        paras: [
          "Flooring jobs move. A kitchen remodel slips, a closing date changes, a budget moves to next year.",
          "So keep the file with the material, the square footage and the room. Then send one message next season: we have space in April if the bedroom is still on the list.",
          "That message costs nothing and brings back jobs nobody else remembers.",
        ],
      },
      {
        id: "skip",
        h2: "What not to do",
        paras: [
          "These lose the job:",
        ],
        bullets: [
          "Calling every day.",
          "A discount in the first follow-up.",
          "A quote with no timeline.",
          "Leaving removal and prep out to look cheaper.",
          "Forgetting the file after three messages.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach puts the estimate follow-up on a schedule for flooring companies, and keeps every reply and quote in one inbox with the customer's history.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For the wider plan, read [flooring contractor marketing ideas](/blog/flooring-contractor-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "How soon should I send a flooring quote?",
        a: "The same day. Include the material, the square footage, removal, prep, trim, the timeline and the exclusions. A fast written quote wins trust in a slow sale.",
      },
      {
        q: "How many times should I follow up?",
        a: "Three times: day two, day seven and day twenty-one. Then keep the file and send one message next season.",
      },
      {
        q: "What if the customer says it costs too much?",
        a: "Explain that your number is the finished room and the other is the material only. Then offer a choice: one room now, or a different material at the same budget.",
      },
      {
        q: "Should I discount to win a flooring job?",
        a: "Not without changing the scope. A discount teaches the buyer the first price was not real, and it removes the margin the install needs.",
      },
      {
        q: "How long do flooring buyers take to decide?",
        a: "Often weeks, sometimes months. That is why the follow-up and the seasonal message matter more here than in most trades.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "All-in-one inbox", href: "/all-in-one-inbox" },
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "flooring-contractor-marketing-ideas",
      "how-to-get-more-flooring-customers",
      "painting-estimate-follow-up",
    ],
  },
  {
    slug: "fence-company-marketing-ideas",
    published: true,
    market: "All markets",
    marketHref: "/home-service-business-marketing",
    trade: "Fencing",
    tradeHref: "/home-service-business-marketing",
    title: "Fence Company Marketing Ideas",
    description:
      "Fence company marketing ideas: one page per fence type, real job photos, a repair plan, one street at a time, and reviews that name the town.",
    h1: "Fence company marketing ideas: sell the repair, not just the fence",
    dek: "One install is a one-day sale. A repair, a gate and a stain every spring keep the customer for years.",
    takeaways: [
      "An install is won once. Repair, gate and stain work bring the same customer back.",
      "Photos of your own fence lines win more calls than any paragraph on your site.",
      "Price the repair call and the small gate job. Most fence searches are small jobs.",
      "Ask for the review at the end of the install, when the line is straight and the yard is clean.",
    ],
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    readMinutes: 7,
    sections: [
      {
        id: "real-job",
        h2: "The real job is the repair",
        paras: [
          "A fence company sells two kinds of work. An install is a big one-time payment with a crew, a material order and a date that depends on weather. A repair is a small job: a leaning post, a sagging gate, a split board, a broken hinge.",
          "The install is what most owners advertise. The repair is what most homeowners search for, because a fence fails a few boards at a time and nobody replaces a whole line for one broken panel.",
          "So the site should win both searches and turn the install into years of small work. A homeowner who trusts you with a gate hinge calls you first when the line finally falls.",
          "The season runs the other way too. Installs cluster in spring and early summer, when the ground is soft and the weather is warm. Repairs come all year: a freeze lifts a post, a wind storm drops a panel, a dog pushes through a gate, a car backs into a corner. A company that only sells installs sits empty in the slow months and buys shared leads to fill them.",
          "Read the calls you already get. If three of ten calls are about one sagging gate or two broken boards, that is your market speaking, and a page for that job is worth more than a new slogan.",
        ],
      },
      {
        id: "eight-point",
        h2: "The eight-point list",
        paras: [
          "Score the setup against each line.",
        ],
        bullets: [
          "A profile with fence contractor as the main category and the fence types you install listed.",
          "One page per job: wood fence, vinyl fence, chain link, aluminum, gate repair, fence repair, staining and sealing.",
          "Photos of your own fence lines, with the town in the caption.",
          "A repair page with a short price guide and what the call includes.",
          "A review request at the end of the install, not the first estimate.",
          "A text back for calls that come while the crew is digging or setting posts.",
          "A route map: the neighbourhoods you serve, mixed with places you want.",
          "A written quote that lists posts, rails, pickets, gates and removal, so the price is easy to compare.",
        ],
      },
      {
        id: "photos",
        h2: "Fence lines sell fence lines",
        paras: [
          "A fence is bought with the eyes. Homeowners want to see a straight top line, even post spacing, a gate that closes flush and a clean cut at the ground.",
          "Shoot one wide photo along the full line, one close-up of a post and rail joint, and one of the gate latch side. For repairs, shoot the fence before the fix and the same spot after.",
          "Shoot in morning or late afternoon light. Ask the homeowner before you post, keep the house number out of the frame and never use a stock fence photo. A homeowner can tell a stock photo from a real yard, and it costs you the call.",
          "Do this on every job, not once a year. Take the photos before the crew packs up, label them with the fence type and the town, and add the best three to the matching job page. Over a season you will have a gallery no competitor can copy.",
        ],
      },
      {
        id: "repair",
        h2: "Repair and gates pay the month",
        paras: [
          "A repair is a small job with no big material order and, in most towns, no permit. A gate that no longer shuts is a fast sale if the owner can find your page and book it.",
          "Give the repair its own page and a short price guide: a service call, a post replacement, a gate hinge or latch, a board or panel swap. The exact numbers depend on the town and the fence type, so say what the price depends on and invite a call for a firm quote.",
          "Then offer the small extra on the invoice: a stain or seal next spring, a post cap, a dog gate for the side yard. These add money to work you could not sell on install day.",
          "Gate work deserves its own page for the same reason. A gate is the part of the fence a homeowner touches every day, so it is the part that wears out first. List the jobs you do: hinge replacement, latch alignment, sag repair, frame rebuild, opener and keypad work if you do it. A short video of a gate closing flush tells the whole story.",
          "Send the repair quote the same day, with one photo of the problem marked up. A written quote that names the parts and the visit time wins against a company that says it will call back.",
        ],
      },
      {
        id: "street",
        h2: "One street at a time",
        paras: [
          "Fences run along property lines. That makes one job a sign in the open: two or three neighbours see a clean crew and a straight line while you work.",
          "Put a small yard sign on the fence side while the crew is on site, with the owner's permission. Then knock on each side neighbour when the install is done and ask if they want a quote for the same line. The yards are the same size and age, and one job brings two calls.",
          "Commercial and multi-unit work is repeat work too. Apartment complexes, HOAs, pool enclosures and clubhouse fences all need repairs every year, and one good contact can bring a yearly service list. Keep a separate page or a section for that work and ask for the property manager's number.",
        ],
      },
      {
        id: "reviews",
        h2: "Reviews that name the town and the fence",
        paras: [
          "Ask for the review at the end of the install, in person, while the owner is walking the line with you. That is the moment the work looks best and the card is still in hand. A text with a direct link the same evening works for the owners who want time to think.",
          "Ask for one detail in the review: the fence type or the job, such as a vinyl privacy fence or a gate repair. A review that says \"fixed our leaning gate in one morning\" helps the next homeowner decide and tells Google what you do.",
          "Reply to every review, the good and the short ones. A calm reply to a complaint shows the next reader how you handle a problem. Never write a review for a customer or pay for one. Google can remove them and the trust you bought is gone.",
        ],
      },
      {
        id: "skip",
        h2: "What to skip",
        paras: [
          "These cost money and bring the wrong job:",
        ],
        bullets: [
          "Shared leads for small repairs.",
          "A site with one Services page and no fence-type pages.",
          "Forty town pages with the same text and a new town name.",
          "Discounting the install to win a quote.",
          "Stock photos of a fence you never built.",
        ],
      },
      {
        id: "order",
        h2: "Fix it in this order",
        paras: [
          "Week one: category, service area, hours and ten real photos on the profile.",
          "Week two: the repair and gate pages with photos and a short price guide, plus one install page per fence type you want.",
          "Month one: a review request at the end of each install, and the text back.",
          "Month two: one neighbourhood page, the yard sign, and the stain offer on every invoice.",
          "Month three: read the quote requests and calls for the month and add one page for the job that came up most.",
        ],
      },
      {
        id: "renov-reach",
        h2: "How Renov Reach helps",
        paras: [
          "Renov Reach builds and runs this for fence companies: the fence-type and repair pages, the profile work, the review requests, the stain reminder, the weekly post and one inbox for every enquiry.",
          "The plan is $297 a month with no setup fee and no long contract. We do not sell ad spend or shared leads, and we do not promise a ranking.",
          "The [home service marketing page](/home-service-business-marketing) shows what is included. For a neighbour trade with the same seasonal pattern, read [pressure washing marketing ideas](/blog/pressure-washing-marketing-ideas).",
          "[Book a Free 15-Minute Call](/contact).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best fence company marketing ideas?",
        a: "One page per fence type and per repair job, real photos of your own fence lines, a repair page with a price guide, a review request at the end of each install and one neighbourhood at a time.",
      },
      {
        q: "Should a fence company offer repair work?",
        a: "Yes. Most fence searches are small jobs: a leaning post, a sagging gate, a split board. A repair is quick work, and a satisfied repair customer calls you first for the next install.",
      },
      {
        q: "How do I win bigger fence install jobs?",
        a: "Show photos of similar lines, give a written quote that lists posts, rails, pickets, gates and removal, and follow up three times. Fence buyers compare carefully and most companies go quiet.",
      },
      {
        q: "Are shared fence leads worth the price?",
        a: "Rarely for small repairs. The lead is sold to several companies and the price is high for a small job. Own your street, your photos and your reviews instead.",
      },
      {
        q: "Do I need a blog for a fence company?",
        a: "Less than you need fence-type and repair pages with photos. A weekly post helps for seasonal questions, like when to stain a fence or how deep posts should sit above the frost line.",
      },
    ],
    sources: [
      {
        label: "Guidelines for representing your business on Google: name, address, hours and category rules",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        label: "Google Search Essentials: the requirements and best practices for pages made to help people",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
      },
      {
        label: "Core Web Vitals: largest contentful paint 2.5 seconds, interaction to next paint 200 milliseconds, cumulative layout shift 0.1",
        publisher: "web.dev, Google",
        url: "https://web.dev/articles/vitals",
      },
    ],
    relatedPages: [
      { label: "Home service business marketing", href: "/home-service-business-marketing" },
      { label: "Local SEO services", href: "/local-seo-services" },
      { label: "The $297 plan", href: "/pricing" },
    ],
    related: [
      "pressure-washing-marketing-ideas",
      "landscaping-marketing-ideas",
      "garage-door-repair-marketing-ideas",
    ],
  },
];

export const publishedArticles = articles.filter((a) => a.published);

export const articleBySlug = new Map(publishedArticles.map((a) => [a.slug, a]));
