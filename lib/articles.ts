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

export const articles: Article[] = [
  {
    slug: "indianapolis-plumber-frozen-burst-pipes",
    published: true,
    ...indianapolis,
    trade: "Plumbing",
    tradeHref: "/plumber-marketing",
    title: "Frozen Pipe Calls in Indianapolis | Plumber SEO",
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
          "We would audit your current pages and profile, build or rewrite the frozen and burst pipe pages, add the emergency page with your real hours, connect text-back to your business number, and set the review request to go out after each completed job. Then we would publish a short article a week on the questions customers ask in winter.",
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
          "July and August: audit the site, write the heating pages, fix titles and internal links. September: publish the pages, update the profile, start the weekly articles. October: check Search Console, refresh the seasonal page, add the maintenance offer. November: watch the phone, keep the follow-up moving, and ask every finished customer for a review.",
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
          "Audit the current pages and profile, build the four cooling pages with real response times, add the license and service area to each page, connect text-back to the business number, and set a review request to go out after every completed job. Then publish one article a week on the questions your dispatchers hear.",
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
        a: "A fast website with a page for each service, local SEO, Google Business Profile work, weekly articles, missed-call text-back, review requests, quote forms and a lead CRM. $297 a month, $0 setup, month to month.",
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
    title: "Plumber Marketing in El Paso: Slab Leaks and Scale",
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
];

export const publishedArticles = articles.filter((a) => a.published);

export const articleBySlug = new Map(publishedArticles.map((a) => [a.slug, a]));
