/**
 * River Apps website content.
 *
 * Edit this file to change copy, links, and placeholders.
 *
 * Visible placeholder chips are the yellow dashed labels on the site.
 * They are any string below that still starts with "[" and ends with "]".
 * Replace the whole string with the real value and the chip styling drops
 * away. Leave a string as-is until the founder has approved the real value.
 *
 * Image slots: set `src` to a file in /public (for example
 * "/partners/station.png"). While `src` is empty, the dashed box stays.
 * When you add an image, replace `label` with a short description so it
 * can be used as the alt text.
 *
 * Do not add numbers, testimonials, customer counts, or partner names
 * that are not already in this file. The copy comes from the approved
 * design.
 *
 * Partner form delivery is NOT configured here. See
 * src/lib/partner-form.ts (`submitPartnerLead`).
 */

/**
 * Public URL of this marketing site. Used for canonical links, Open Graph,
 * sitemap, and robots.
 *
 * Confirm before launch. app.riverph.com is already the product workspace;
 * this default assumes the marketing site lives on the apex domain.
 */
export const siteUrl = "https://myriver.ph";

export const company = {
  brand: "River Apps",
  legalName: "River Tech Inc.",
  founder: "Jimboy Regalado",
  foundedYear: 2025,
  country: "Philippines",
  region: "Metro Manila",
  copyrightYear: 2026,
  contactEmail: "hello@riverph.com",
  officeAddress: "Metro Manila, Philippines",
  /** Leave the list empty until public social profiles are published. */
  socialLinksLabel: "",
  socialProfiles: [] as { label: string; href: string }[],
  privacy: { label: "Privacy Policy", href: "/privacy" },
  terms: { label: "Terms of Use", href: "/terms" },
  /**
   * Journey page "Follow our journey" button.
   * Leave href empty to hide the secondary CTA until a social channel is live.
   */
  followJourney: { href: "", label: "" },
  footerNote: "Built in the Philippines · Founded 2025 · Starting in Metro Manila",
  motto: "Innovation · Automation · Growth",
};

export const links = {
  smartRefill: "https://wrstation.myriver.ph",
  workspace: "https://app.myriver.ph",
  laundry: "https://laundry.myriver.ph",
  carwash: "https://carwash.myriver.ph",
  gym: "https://fitness.myriver.ph",
  shops: "https://stores.myriver.ph",
  barber: "https://barbershop.myriver.ph",
  mobile: "https://app.myriver.ph",
};

/** Live install pages on the production app domains. */
export const installLinks = {
  smartRefill: "https://wrstation.myriver.ph",
  laundry: "https://laundry.myriver.ph/settings/install",
  carwash: "https://carwash.myriver.ph/settings/install",
  gym: "https://fitness.myriver.ph/settings/install",
  barber: "https://barbershop.myriver.ph/settings/install",
  shops: "https://stores.myriver.ph/settings/install",
};

export const seo = {
  siteName: "River Apps",
  themeColor: "#0D7377",
  ogImage: "/web-cover.png",
  ogImageAlt: "River Apps. Digitize. Connect. Grow.",
  ogImageWidth: 1920,
  ogImageHeight: 640,
  /** Square wave mark (not the wordmark lockup). */
  logo: "/assets/river-logo-mark.png",
  /** Full “river” lockup — schema.org Organization.logo / wide uses. */
  logoMark: "/assets/river-logo.png",
  logoMarkAlt: "River",
  /** River Mobile app icon for browser tabs and home-screen shortcuts. */
  appleTouchIcon: "/assets/river-mobile-favicon-180.png",
  favicon: "/assets/river-mobile-favicon-32.png",
  favicon48: "/assets/river-mobile-favicon-48.png",
  faviconIco: "/favicon.ico",
  home: {
    title: "River Apps: Take your business from offline to online",
    description:
      "River Apps brings local businesses online and connects them with their customers.",
  },
  journey: {
    title: "Our Journey | River Apps",
    description:
      "The River Apps journey: Smart Refill, River for Business, River Mobile and what's next.",
  },
  privacy: {
    title: "Privacy Policy | River Apps",
    description:
      "How River Tech Inc. collects, uses, and protects information across River Apps, Smart Refill, River Mobile, and related products.",
  },
  terms: {
    title: "Terms of Use | River Apps",
    description:
      "Terms governing use of the River Apps marketing site and related River Tech Inc. products and services.",
  },
  apps: {
    title: "Choose Apps | River Apps",
    description: "Choose a River app: Smart Refill, laundry, car wash, gym, barber, and retail.",
  },
  partner: {
    title: "Bring your business online | River Apps",
    description:
      "Tell River Apps about your shop. Inquire for free — founding partner rates are shared during onboarding.",
  },
  riverMobile: {
    title: "River Mobile | River Apps",
    description:
      "The customer side of River Apps. Households reach the local businesses they already trust, without hunting for a number.",
  },
};

export const nav = {
  choose: "Choose Apps",
  chooseHref: "/#apps",
  items: [],
};

export const chooseApps = {
  title: "choose apps for your business",
  apps: [
    {
      id: "smart-refill",
      product: "smartRefill" as const,
      name: "Water Station",
      icon: "/assets/logo-smart-refill.png",
      href: installLinks.smartRefill,
      cta: "Open smartrefill.io",
      use: "A water business uses it for orders, deliveries, riders, inventory, and water quality / TDS.",
    },
    {
      id: "laundry",
      product: "laundry" as const,
      name: "Laundry Shop",
      icon: "/assets/logo-laundry.png",
      href: installLinks.laundry,
      cta: "Open mylaundry.ph",
      use: "A laundry shop uses it for pickup & delivery, load tracking, and customer updates.",
    },
    {
      id: "carwash",
      product: "carwash" as const,
      name: "Carwash & Detailing",
      icon: "/assets/logo-carwash.png",
      href: installLinks.carwash,
      cta: "Open mycarwash.ph",
      use: "A carwash uses it for bookings, queues, and service tracking.",
    },
    {
      id: "gym",
      product: "gym" as const,
      name: "Fitness Center",
      icon: "/assets/logo-gym.png",
      href: installLinks.gym,
      cta: "Open mygym.ph",
      use: "A gym uses it for memberships, check-ins, and class schedules.",
    },
    {
      id: "barber",
      product: "barber" as const,
      name: "Barbershop",
      icon: "/assets/logo-barber.png",
      href: installLinks.barber,
      cta: "Join the early list",
      use: "A barbershop uses it for bookings, queues, and client updates.",
    },
    {
      id: "shops",
      product: "shops" as const,
      name: "Retail Business",
      icon: "/assets/logo-shops.png",
      href: installLinks.shops,
      cta: "Open Shops.ph",
      use: "A retail business uses it for inventory, barcode sales, online orders, and services.",
    },
  ],
};

export const footer = {
  blurb:
    "River Apps takes local businesses from offline to online, and connects them with their customers.",
  columns: [
    {
      title: "Businesses",
      links: [
        { label: "Choose Apps", href: "/#apps" },
        { label: "Partner with us", href: "/partner" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "Water Station", href: links.smartRefill },
        { label: "Laundry Shop", href: links.laundry },
        { label: "Carwash & Detailing", href: links.carwash },
        { label: "Fitness Center", href: links.gym },
        { label: "Barbershop", href: links.barber },
        { label: "Retail Business", href: links.shops },
      ],
    },
  ],
  companyTitle: "Company",
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Journey", href: "/journey" },
  ],
};

export const hero = {
  titleLead: "Making business online.",
  titleAccent: "Connected to customers.",
  audiences: [
    {
      label: "I own a business",
      body: "Put the shop online and stay connected to customers.",
      cta: "Choose Apps",
      href: "/#apps",
      soon: false,
      icon: "/assets/icon-business-3d.png",
    },
    {
      label: "I'm a customer",
      body: "Order from the local businesses you already use.",
      cta: "Meet River Mobile",
      href: links.mobile,
      soon: false,
      icon: "/assets/icon-personal-3d.png",
    },
  ],
  linkup: {
    connected: "Connected",
    toProvider: "New order →",
    toCustomer: "← On the way",
    appsLabel: "River Apps",
    sent: [
      "2 gallons, please",
      "Pickup my laundry",
      "Wash the car",
      "Book the 6pm class",
      "Haircut at 3",
    ],
  },
  tags: [
    { title: "AI Dashboard", detail: "Your day at a glance" },
    { title: "River Mobile", detail: "Customer app" },
    { title: "Refill Forecaster", detail: "Predicts next refills" },
    { title: "Smart Scan", detail: "Gallon QR to order" },
    { title: "Rider Tracking", detail: "Live delivery status" },
    { title: "River Insights", detail: "Trends from your data" },
  ],
  dashboard: {
    product: "River Apps",
    url: "app.riverph.com",
    greeting: "Good morning 👋",
    greetingSub: "Here's your station today",
    search: "Search orders",
    summary: "AI summary · What needs attention",
    points: [
      "Stock running low on caps & seals",
      "Regular customers due for a refill",
      "Afternoon demand expected to rise",
      "Water quality (TDS) update ready to share",
    ],
    kpis: ["Orders", "Deliveries", "Stock", "Riders out"],
    chart: "Demand · Refill Forecaster",
    actual: "Actual",
    forecast: "Forecast",
    columns: ["Order", "Rider", "Status"],
    statuses: ["Delivered", "On the way", "Preparing"],
    scan: "Smart Scan",
    scanReady: "Ready",
    scanHint: "Scan a gallon to start an order",
    quality: "Water quality",
    tds: "TDS updated",
    tdsSub: "Shared with customers",
    riders: "Riders",
    riderNames: ["Marco", "Ana", "Ben"],
  },
  /**
   * Provider-side preview inside the hero. The address bar stays on River Apps;
   * these switch the workspace the station is looking at.
   */
  apps: [
    {
      id: "ha-water",
      label: "Water",
      tone: "water",
      onlineTitle: "Water is online.",
      onlineBody: "The station takes refill orders here, from the customers who already use it.",
      greeting: "Good morning 👋",
      greetingSub: "Here's your shop today",
      ready: "Ready",
      incoming: "Incoming from a customer",
      orderTitle: "Water refill",
      orderMeta: "Household · River Mobile",
      orderStatus: "Preparing",
      orderStatusClass: "s3",
      who: "Ana",
      whoRole: "Riders",
      status: "On the way",
      statusClass: "s2",
      kpis: [
        { label: "Orders", bar: "72%" },
        { label: "Deliveries", bar: "55%" },
        { label: "Riders out", bar: "64%" },
      ],
      note: "Regular customers are ready to order",
    },
    {
      id: "ha-laundry",
      label: "Laundry",
      tone: "laundry",
      onlineTitle: "Laundry is online.",
      onlineBody: "Pickups land with the shop, so the day's loads stay in one place.",
      greeting: "Good morning 👋",
      greetingSub: "Here's your shop today",
      ready: "Ready",
      incoming: "Incoming from a customer",
      orderTitle: "Laundry pickup",
      orderMeta: "Household · River Mobile",
      orderStatus: "Preparing",
      orderStatusClass: "s3",
      who: "Pickup",
      whoRole: "Loads",
      status: "On the way",
      statusClass: "s2",
      kpis: [
        { label: "Pickups", bar: "68%" },
        { label: "Loads", bar: "46%" },
        { label: "Turnaround", bar: "58%" },
      ],
      note: "Customer updates for today's loads",
    },
    {
      id: "ha-carwash",
      label: "Carwash",
      tone: "carwash",
      onlineTitle: "The car wash is online.",
      onlineBody: "Washes are booked here, and the bay can see which car is next.",
      greeting: "Good morning 👋",
      greetingSub: "Here's your bay today",
      ready: "Ready",
      incoming: "Incoming from a customer",
      orderTitle: "Car wash",
      orderMeta: "Household · River Mobile",
      orderStatus: "Preparing",
      orderStatusClass: "s3",
      who: "Bay",
      whoRole: "Queue",
      status: "On the way",
      statusClass: "s2",
      kpis: [
        { label: "Bookings", bar: "61%" },
        { label: "Queues", bar: "40%" },
        { label: "Service", bar: "74%" },
      ],
      note: "Service tracking for the next car",
    },
    {
      id: "ha-fitness",
      label: "Fitness",
      tone: "fitness",
      onlineTitle: "The gym is online.",
      onlineBody: "Check-ins and class bookings stay with the front desk.",
      greeting: "Good morning 👋",
      greetingSub: "Here's your gym today",
      ready: "Ready",
      incoming: "Incoming from a customer",
      orderTitle: "Check-in",
      orderMeta: "Household · River Mobile",
      orderStatus: "Preparing",
      orderStatusClass: "s3",
      who: "Front desk",
      whoRole: "Check-ins",
      status: "On the way",
      statusClass: "s2",
      kpis: [
        { label: "Memberships", bar: "80%" },
        { label: "Check-ins", bar: "52%" },
        { label: "Classes", bar: "44%" },
      ],
      note: "Class schedules for today",
    },
    {
      id: "ha-barber",
      label: "Barber",
      tone: "barber",
      onlineTitle: "The barbershop is online.",
      onlineBody: "Haircuts are booked here, and the chair knows who is next.",
      greeting: "Good morning 👋",
      greetingSub: "Here's your shop today",
      ready: "Ready",
      incoming: "Incoming from a customer",
      orderTitle: "Haircut",
      orderMeta: "Household · River Mobile",
      orderStatus: "Preparing",
      orderStatusClass: "s3",
      who: "Chair",
      whoRole: "Queue",
      status: "On the way",
      statusClass: "s2",
      kpis: [
        { label: "Bookings", bar: "70%" },
        { label: "Queue", bar: "36%" },
        { label: "Chairs", bar: "60%" },
      ],
      note: "Next client is booked in",
    },
  ],
};

export const partnerLogos = {
  caption: "Local businesses, online with River Apps",
  note: "Shops and services across Metro Manila",
  /**
   * Ecosystem wordmarks until approved partner logos are available.
   */
  slots: [
    { name: "River for Business", src: "", href: links.workspace },
    { name: "River Mobile", src: "", href: links.mobile },
    { name: "Mylaundry.ph", src: "", href: links.laundry },
    { name: "Mycarwash.ph", src: "", href: links.carwash },
    { name: "MyGym.ph", src: "", href: links.gym },
    { name: "Smart Refill", src: "", href: links.smartRefill },
  ],
};

export const about = {
  label: "Offline to online",
  titleLead: "Your business, online.",
  titleAccent: "Your customers, connected.",
  businessKicker: "River Apps · for businesses",
  businessTitle: "Run your shop smarter",
  businessBody:
    "AI-powered operations software built for how Philippine local businesses actually work.",
  businessPoints: [
    "Orders, deliveries and riders in one place",
    "Inventory that tells you before you run low",
    "AI Dashboard, forecasting and insights",
    "Team Hub for staff, salary and time-in",
  ],
  customerKicker: "River Mobile · for households",
  customerTitle: "All your suki, in one app",
  customerBody: "The bridge between your home and the local providers you already trust.",
  customerPoints: [
    "Find the businesses you already use",
    "Order from your providers in a few taps",
    "Track your rider in real time",
    "Launching soon on App Store & Google Play",
  ],
};

export const ai = {
  eyebrow: "Once you're online",
  titleLead: "Convenient for customers.",
  titleAccent: "Simplify for business owners.",
  lead: "The customer shows a QR. The provider scans it. The visit is done.",
  foot: "Show the code, scan it, and both sides are finished.",
  moments: [
    {
      kicker: "Customer",
      title: "Customer shows the QR.",
      body: "The code is on their phone, ready for the shop.",
      screen: "River Mobile",
      heading: "Your code",
      hint: "Show this at the shop",
    },
    {
      kicker: "Provider",
      title: "Provider scans.",
      body: "The shop scans the code and the visit is in.",
      screen: "River Apps",
      heading: "Scan the code",
      hint: "Point the camera at the QR",
    },
  ],
};

export interface IndustryFeature {
  text: string;
  ai?: boolean;
}

export interface IndustryTab {
  id: "t1" | "t2" | "t3" | "t4" | "t5";
  panel: "p1" | "p2" | "p3" | "p4" | "p5";
  tab: string;
  statusClass: "live" | "soon" | "plan";
  status: string;
  title: string;
  body: string;
  features?: IndustryFeature[];
  cta: { label: string; href: string };
  photoLabel: string;
  photoSrc: string;
  photoAlt: string;
}

export const industries = {
  label: "Built for local services",
  titleLead: "Expertise across",
  titleAccent: "industries",
  lead: "River Apps brings each kind of local business online, then connects it with customers.",
  tabs: [
    {
      id: "t1",
      panel: "p1",
      tab: "💧 Water",
      statusClass: "live",
      status: "On River Apps",
      title: "Water",
      body: "One of the businesses River Apps brings online: orders, deliveries and customers in one place.",
      features: [
        { text: "Orders and customers" },
        { text: "The shop, online" },
        { text: "Connected to River Mobile", ai: true },
      ],
      cta: { label: "Open River Apps", href: links.workspace },
      photoLabel: "Water refilling station operations",
      photoSrc: "/assets/smart-refill-app.png",
      photoAlt: "Smart Refill app for water refilling stations — dashboard with delivery in the field",
    },
    {
      id: "t2",
      panel: "p2",
      tab: "🧺 Laundry",
      statusClass: "soon",
      status: "Coming soon · Mylaundry.ph",
      title: "Laundry",
      body: "Pickups, loads, turnaround and customer updates for laundry shops, connected to River Mobile.",
      cta: { label: "Join the early list", href: links.laundry },
      photoLabel: "Neighborhood laundry shop",
      photoSrc: "",
      photoAlt: "Laundry shop ready for pickup and delivery on River",
    },
    {
      id: "t3",
      panel: "p3",
      tab: "🚗 Carwash",
      statusClass: "soon",
      status: "Coming soon · Mycarwash.ph",
      title: "Carwash",
      body: "Bookings, queues and service tracking for carwashes, connected to River Mobile.",
      cta: { label: "Join the early list", href: links.carwash },
      photoLabel: "Local carwash bay",
      photoSrc: "",
      photoAlt: "Carwash bay with queue and booking flow on River",
    },
    {
      id: "t4",
      panel: "p4",
      tab: "🏋️ Gym",
      statusClass: "soon",
      status: "Coming soon · MyGym.ph",
      title: "Gym",
      body: "Memberships, check-ins and class schedules for gyms, connected to River Mobile.",
      cta: { label: "Explore MyGym.ph", href: links.gym },
      photoLabel: "Neighborhood gym floor",
      photoSrc: "",
      photoAlt: "Gym floor with memberships and check-ins on River",
    },
    {
      id: "t5",
      panel: "p5",
      tab: "＋ More soon",
      statusClass: "plan",
      status: "Planned",
      title: "More local services",
      body: "River is built to bring more neighborhood businesses online over time. Run a different kind of local service? Tell us.",
      cta: { label: "Talk to us", href: "/partner" },
      photoLabel: "Local service business",
      photoSrc: "",
      photoAlt: "Neighborhood service business going digital with River Apps",
    },
  ] satisfies IndustryTab[],
};

export const riverMobile = {
  brandLead: "River",
  brandBadge: "Mobile",
  eyebrowKicker: "",
  eyebrow: "for households",
  titleLead: "Your home,",
  titleAccent: "connected",
  titleAfter: "to every local provider.",
  lead: "The customer side of River Apps. Households reach the local businesses they already trust, without hunting for a number.",
  features: [
    { title: "Your providers", body: "The shops you already use, in one app." },
    { title: "Order in the app", body: "Book from your providers in a few taps." },
    { title: "Track your rider", body: "Know exactly when it arrives." },
    { title: "Easy reorders", body: "Your usual order, one tap away." },
  ],
  stores: [
    { small: "Download on the", name: "App Store", badge: "" },
    { small: "Get it on", name: "Google Play", badge: "" },
  ],
  floats: [
    { title: "Scan QR" },
    { title: "Rider Tracking" },
    { title: "Order reminders", detail: "" },
  ],
  phoneImage: "/assets/how-customers.png",
  phoneImageAlt: "A customer smiling at an order on her phone",
  phone: {
    greeting: "Magandang araw!",
    name: "River Mobile",
    rider: "Your rider is on the way",
    orderBefore: "2 × 5-gal refill · ",
    stationName: "Suki Water · Parañaque",
    tiles: [
      { icon: "💧", label: "Water", state: "Live" },
      { icon: "🧺", label: "Laundry", state: "Soon" },
      { icon: "🚗", label: "Carwash", state: "Soon" },
      { icon: "🏋️", label: "Gym", state: "Soon" },
    ],
    usual: "Your usual",
    usualSub: "One tap to reorder",
  },
};

export const products = {
  label: "Our products",
  titleLead: "The business,",
  titleAccent: "online.",
  lead: "River Apps is how a local business leaves the notebook and meets customers online. Each app is one kind of shop, on the same platform.",
  smartRefill: {
    name: "Smart Refill",
    href: links.smartRefill,
    status: "Live",
    domain: "smartrefill.io",
    body: "Online operations for a water business, connected to customers through River Apps.",
    chips: ["Orders", "Deliveries", "Riders", "Inventory", "Water quality / TDS"],
    aiChips: ["AI Dashboard", "Smart Scan", "Refill Forecaster", "River Insights"],
    cta: "Visit smartrefill.io",
    screenshotLabel: "Smart Refill AI dashboard",
    screenshotSrc: "/assets/smart-refill-app.png",
    screenshotAlt: "Smart Refill app with water station dashboard, delivery rider, and operator on tablet",
  },
  laundry: {
    name: "Mylaundry.ph",
    href: links.laundry,
    status: "Coming soon",
    domain: "mylaundry.ph",
    body: "Operations and customer updates for laundry shops.",
    chips: ["Pickup & delivery", "Load tracking", "Customer updates"],
    aiChips: ["Connected to River Mobile"],
    cta: "Join the early list",
    icon: "🧺",
  },
  carwash: {
    name: "Mycarwash.ph",
    href: links.carwash,
    status: "Coming soon",
    domain: "mycarwash.ph",
    body: "Bookings, queues and service tracking for carwashes.",
    chips: ["Bookings", "Queues", "Service tracking"],
    aiChips: ["Connected to River Mobile"],
    cta: "Join the early list",
    icon: "🚗",
  },
  gym: {
    name: "MyGym.ph",
    href: links.gym,
    status: "Coming soon",
    domain: "mygym.ph",
    body: "Memberships, check-ins and class schedules for gyms.",
    chips: ["Memberships", "Check-ins", "Class schedules"],
    aiChips: ["Connected to River Mobile"],
    cta: "Visit mygym.ph",
    icon: "🏋️",
  },
  barber: {
    name: "Barbers",
    href: links.barber,
    status: "Coming soon",
    domain: "River Apps",
    body: "Bookings, queues and client updates for barbershops.",
    chips: ["Bookings", "Queue", "Client updates"],
    aiChips: ["Connected to River Mobile"],
    cta: "Join the early list",
    icon: "💈",
  },
  shops: {
    name: "Retail Business",
    href: links.shops,
    status: "Shops.ph",
    domain: "Shops.ph",
    body: "Inventory, barcode sales, online orders, and services for a retail business.",
    chips: ["Inventory", "Barcode scan", "Sales", "Online orders", "Services"],
    aiChips: ["Connected to River Mobile"],
    cta: "Open Shops.ph",
    icon: "🛍️",
  },
  workspace: {
    name: "River for Business",
    href: links.workspace,
    domain: "app.riverph.com",
    status: "Live",
    brandLead: "River",
    brandBadge: "Business",
    sectionLabel: "AI-powered for teams",
    titleLead: "The AI-powered platform",
    titleAccent: "built for teams.",
    lead: "For companies, offices, and teams — one premium workspace to collaborate, run Team Hub, keep files, and automate busywork so your organization moves faster without the noise.",
    body: "AI-powered workspace for companies, offices, and teams — not a consumer app.",
    modules: [
      {
        icon: "📄",
        title: "Collaboration",
        detail: "Docs",
        body: "Shared docs and notes so office teams stay aligned without the group-chat scramble.",
      },
      {
        icon: "👥",
        title: "Team Hub",
        detail: "Staff · salary · time-in",
        body: "Staff roster, salary, and time-in for the people who keep your company running.",
      },
      {
        icon: "📁",
        title: "Files",
        detail: "Shared storage",
        body: "One place for contracts, SOPs, and company files your team actually needs.",
      },
      {
        icon: "⚡",
        title: "Automation",
        detail: "Less manual work",
        body: "AI-assisted workflows cut repetitive office tasks so managers focus on the work that matters.",
      },
    ],
    cta: "Open workspace",
  },
  mobile: {
    name: "River Mobile",
    href: links.mobile,
    status: "Launching soon",
    domain: "iOS · Android",
    body: "The app customers use to reach a business once it is online with River Apps.",
    cta: "Meet River Mobile",
  },
};


export const howItWorks = {
  label: "How it works",
  titleLead: "Your business, online.",
  titleAccent: "Connected with your customers.",
  steps: [
    {
      num: "01",
      who: "Business",
      cover: "Your business\njoins River.",
      tone: "c1" as const,
      title: "Your business joins River",
      body: "Move the shop off notebooks and group chats. River Apps puts the business online.",
      image: "/assets/how-business.png",
      imageAlt: "A business owner checking the shop on a tablet",
    },
    {
      num: "02",
      who: "Customers",
      cover: "Customers\nconnect.",
      tone: "c2" as const,
      title: "Customers connect via River Mobile",
      body: "Customers find the business on River Mobile and order from their phones.",
      image: "/assets/how-customers.png",
      imageAlt: "A customer smiling at an order on her phone",
    },
  ],
};

export const journeyPreview = {
  label: "Journey & updates",
  titleLead: "Follow the",
  titleAccent: "River journey.",
  cta: "View full timeline",
  cards: [
    {
      cover: "River Mobile\nis built.",
      statusClass: "live" as const,
      status: "Done",
      date: "Sep 2026",
      title: "River Mobile customer app is fully developed",
      body: "Scan, order and track, ready for beta with station customers.",
      cta: "Read the journey",
      tone: "c1",
    },
    {
      cover: "Beta, then\nthe stores.",
      statusClass: "soon" as const,
      status: "Upcoming",
      date: "Oct 2026",
      title: "Closed beta, then App Store & Google Play submission",
      body: "Closed beta Oct 5–19, store submission Oct 20.",
      cta: "See the timeline",
      tone: "c2",
    },
    {
      cover: "Soft launch\nin Parañaque.",
      statusClass: "soon" as const,
      status: "Upcoming",
      date: "Oct 27, 2026",
      title: "Soft launch with 5 partner stations",
      body: "Starting in Parañaque, then expanding across Metro Manila.",
      cta: "See what's next",
      tone: "c3",
    },
  ],
};

export const partner = {
  eyebrowKicker: "Now",
  eyebrow: "Take the business online",
  titleLead: "Bring your business",
  titleMid: "online.",
  titleAccent: "",
  lead: "If the shop still runs on paper, calls and group chats, River Apps is the move online. Tell us about the business and our team will reach out.",
  checks: [
    "Guided onboarding from the River team",
    "AI tools built in from day one",
    "Be discoverable on River Mobile at launch",
  ],
  pricingLabel: "Pricing:",
  pricing: "Founding partner rates — details shared during onboarding",
  formTitle: "Partner interest form",
  formIntro: "Takes less than a minute. Walang bayad para mag-inquire.",
  submit: "Send my details",
  fine: "By submitting, you agree to be contacted by River Tech Inc.",
  privacy: "/privacy",
  fields: {
    name: { label: "Full name", placeholder: "Juan Dela Cruz" },
    type: {
      label: "Business type",
      options: ["Choose a business", "Laundry shop", "Carwash", "Gym", "Barber", "Water refilling station", "Other"],
    },
    city: { label: "City", placeholder: "e.g. Parañaque" },
    mobile: { label: "Mobile number", placeholder: "09XX XXX XXXX" },
  },
};

export const partnerFaqs = {
  titleLead: "Worth knowing",
  titleAccent: "before you download.",
  items: [
    {
      q: "What is River Apps?",
      a: "River Apps is the set of apps that puts a local shop online and connects it with customers. Each app is one kind of business — water, laundry, carwash, gym, barber, or retail — and customers reach those shops from their phones.",
    },
    {
      q: "Who is it for?",
      a: "It's for the customers who already use those neighborhood shops, and for the people who run them. Customers order from the phone. The shop runs the visit in the matching app.",
    },
    {
      q: "Which apps can I choose?",
      a: "Water Station is live. Laundry Shop, Carwash & Detailing, Fitness Center, and Barbershop are on the way. Retail Business is for a retail business. River Mobile is the app customers use.",
    },
    {
      q: "How do I join?",
      a: "Open Choose Apps, pick the app for the shop, and download it. Customers download River Mobile.",
    },
    {
      q: "What is River Mobile?",
      a: "River Mobile is the customer app. The shops you already trust sit in one place. You order in a few taps, track the rider, and reorder your usual order. It's coming soon on the App Store and Google Play.",
    },
  ],
};

export type TimelineKind = "past" | "up" | "plan";

export interface TimelineEvent {
  kind: TimelineKind;
  side: "l" | "r";
  /** A [bracketed] value renders as a placeholder chip. */
  date: string;
  pulse?: boolean;
  badge: string;
  title: string;
  body: string;
  tags: string[];
  href?: string;
  ai?: boolean;
}

export const journey = {
  eyebrowKicker: "Journey",
  eyebrow: "Building in the Philippines",
  titleLead: "From one station",
  titleMid: "to a",
  titleAccent: "connected city.",
  lead: "River Tech was founded in 2025 with Smart Refill — the idea that local businesses deserve great technology, and their customers deserve an easier way to reach them. Here's how far we've come, and where we're going next.",
  legend: [
    { className: "past", label: "Done / live" },
    { className: "up", label: "Upcoming" },
    { className: "plan", label: "Planned" },
  ],
  /** Inserted on the timeline where past events meet upcoming ones. */
  nowLabel: "● We are here · Sep 2026",
  aiNote: "AI built in",
  aiTags: ["AI Dashboard", "Smart Scan", "Refill Forecaster", "River Insights"],
  events: [
    {
      kind: "past",
      side: "l",
      date: "2025",
      badge: "Founded",
      title: "River Tech Inc. founded with Smart Refill",
      body: "Jimboy Regalado starts River Tech Inc. and launches Smart Refill — AI-powered operations for water refilling stations (orders, deliveries, riders, inventory, and water quality/TDS). River Apps begins here. Now live with 5 stations in Metro Manila.",
      tags: ["Company", "Smart Refill", "Metro Manila"],
      href: links.smartRefill,
      ai: true,
    },
    {
      kind: "past",
      side: "r",
      date: "2025",
      badge: "Live",
      title: "River for Business workspace",
      body: "A shared workspace at app.riverph.com with Collaboration, Team Hub (staff, salary, time-in), Files and Automation.",
      tags: ["Workspace", "Teams"],
      href: links.workspace,
    },
    {
      kind: "past",
      side: "l",
      date: "2025",
      badge: "Built",
      title: "River Kit white-label platform",
      body: "River Kit, our white-label app template for launching industry apps on the River platform.",
      tags: ["Platform", "White-label"],
    },
    {
      kind: "past",
      side: "r",
      date: "Sep 2026",
      pulse: true,
      badge: "Done",
      title: "River Mobile is fully developed",
      body: "The customer app that bridges households and their local providers: scan your gallon's QR or order in the app, then track your rider.",
      tags: ["River Mobile", "iOS", "Android"],
    },
    {
      kind: "up",
      side: "l",
      date: "Oct 5–19, 2026",
      badge: "Upcoming",
      title: "Closed beta with station customers",
      body: "River Mobile goes into the hands of real station customers for a closed beta.",
      tags: ["Beta"],
    },
    {
      kind: "up",
      side: "r",
      date: "Oct 20, 2026",
      badge: "Upcoming",
      title: "App Store and Google Play submission",
      body: "River Mobile is submitted to the App Store and Google Play.",
      tags: ["iOS", "Android"],
    },
    {
      kind: "up",
      side: "l",
      date: "Oct 27, 2026",
      badge: "Upcoming",
      title: "Soft launch with 5 partner stations",
      body: "River Mobile's soft launch with 5 partner stations, starting in Parañaque.",
      tags: ["Launch", "Parañaque"],
    },
    {
      kind: "plan",
      side: "r",
      date: "Next",
      badge: "Planned",
      title: "More providers, more of Metro Manila",
      body: "Mylaundry.ph, Mycarwash.ph and MyGym.ph bridged into River Mobile, and expansion across Metro Manila.",
      tags: ["Laundry", "Carwash", "Gym", "Expansion"],
    },
  ] satisfies TimelineEvent[],
  ctaLabel: "Innovation · Automation · Growth",
  ctaTitleLead: "Be part of the",
  ctaTitleAccent: "next chapter.",
  ctaLead:
    "Run a water refilling station, laundry shop, carwash or gym? Partner with us ahead of launch, or follow along as River Mobile goes live.",
  ctaPartner: "Partner with us",
  ctaFollow: "Follow our journey",
};
