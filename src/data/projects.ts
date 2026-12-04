export type ProjectScreen = {
  description: string;
  image: string;
};

export type ShippedProject = {
  slug: string;
  name: string;
  subtitle: string;
  galleryCaption: string;
  searchTitle: string;
  searchDescription: string;
  category: string;
  industry: string;
  services: string[];
  challenge: string;
  founderSpotlight?: { name: string; quote: string };
  nextStep: string;
  promise: string;
  status: "Shipped";
  liveUrl?: string;
  cover: string;
  screenshot: string;
  whatItIs: string;
  whatItsFor: string;
  brand: string;
  approach: string[];
  features: string[];
  results: string[];
  showcaseImage?: { src: string; alt: string };
  screens: ProjectScreen[];
  growth: {
    story: string;
    metricLabel: string;
    metricValue: string;
  };
};

export type ProjectSummary = Pick<ShippedProject, "slug" | "name" | "subtitle" | "status" | "cover">;

export const shippedProjects: ShippedProject[] = [
  {
    slug: "protronics",
    name: "Protronics",
    subtitle: "Refurbished electronics",
    galleryCaption: "An online store for certified refurbished appliances.",
    searchTitle: "Protronics Refurbished Appliance Store",
    searchDescription: "See how the Protronics storefront helps buyers compare new and refurbished appliances, check warranty details and send an enquiry to the store.",
    category: "Refurbished Electronics E-commerce Platform",
    industry: "Appliance retail",
    services: ["E-commerce development", "Product comparison design", "Store enquiry flow", "UI/UX"],
    challenge:
      "A buyer comparing a refurbished refrigerator with a new one needs more than a price. What was inspected? What does the warranty cover? We needed to put those answers beside the appliances and give buyers a direct way to ask the store about a particular model.",
    founderSpotlight: {
      name: "Shasaif",
      quote: "I wanted the warranty to be as easy to find as the price.",
    },
    nextStep:
      "Buyers can use the comparison to shortlist a refrigerator, then ask the store about its condition, warranty, and delivery before ordering.",
    promise:
      "Certified refurbished electronics. Warranty on. Doorstep next. Feels new — costs like it shouldn’t.",
    status: "Shipped",
    liveUrl: "https://www.protronics.store/",
    cover: "/images/projects/protronicscover.png",
    screenshot: "/images/projects/pro1.png",
    brand: "#e11d2e",
    whatItIs:
      "A live store for certified refurbished appliances. Inspected, warrantied, delivered. You pick it. It shows up.",
    whatItsFor:
      "People who want the real machine — fridge, washer, TV — without paying first-owner money.",
    approach: [
      "Put inspection details, warranty cover, and delivery information beside the appliances buyers were considering.",
      "Designed a side-by-side comparison that uses the same criteria for new and refurbished appliances.",
      "Built an enquiry form around the details the store needs to recommend a model.",
    ],
    features: [
      "Appliance catalogue with inspection and warranty details",
      "Comparison of price, quality checks, warranty, and delivery",
      "Product enquiries with fields for budget and delivery timing",
      "Store map, opening hours, and contact details",
    ],
    results: [
      "A buyer can check what the price includes before shortlisting a refrigerator.",
      "The store receives the buyer’s requirements in the first enquiry and can reply with suitable models and delivery options.",
    ],
    screens: [
      { description: "the appliance storefront", image: "/images/projects/mobile/pro1.webp" },
      { description: "new and refurbished appliances compared", image: "/images/projects/mobile/pro2.webp" },
      { description: "the store enquiry form", image: "/images/projects/mobile/pro3.webp" },
    ],
    growth: {
      story:
        "Trust is on the first screen. The comparison is honest. The ask is short. Buyers move — and the store is growing with them.",
      metricLabel: "Conversion rate",
      metricValue: "400%",
    },
  },
  {
    slug: "suprabase",
    name: "Suprabase",
    subtitle: "AI learning platform",
    galleryCaption: "An AI mentor for hands-on coding projects.",
    searchTitle: "Suprabase AI Learning Platform",
    searchDescription: "Explore the Suprabase learning platform, where developers build coding projects, get help from an in-lesson AI mentor and share verifiable credentials.",
    category: "Full Stack & AI Engineering Learning Platform",
    industry: "Education technology",
    services: ["Learning platform design", "AI mentor integration", "Credential verification", "UI/UX"],
    challenge:
      "Developers need help when they get stuck on a project and a way to show employers what they can do. The challenge was to connect practice, mentoring, and verifiable credentials within one learning experience.",
    founderSpotlight: {
      name: "Sumanth Reddy",
      quote: "We wanted our learners to walk into an interview with something they’d built.",
    },
    nextStep:
      "After completing a project, learners can take the skills assessment and share a verifiable credential alongside their work.",
    promise:
      "Become the developer companies actually hire. Real projects. An AI mentor. Proof they can open.",
    status: "Shipped",
    liveUrl: "https://www.suprabase.in/",
    cover: "/images/projects/supracover.png",
    screenshot: "/images/projects/su1.png",
    brand: "#e24a3b",
    whatItIs:
      "A live school for Full Stack, AI, system design, and DevOps. One profile. One mentor in the module. A credential a hiring manager can verify.",
    whatItsFor:
      "Developers done collecting unfinished courses — and ready to show work that survives a screen.",
    approach: [
      "Organised each engineering track around projects learners can build and discuss in an interview.",
      "Placed Supra, the AI mentor, inside the lesson so learners can ask about the code they are working on.",
      "Connected projects, progress, and skills assessments to a single learner profile.",
    ],
    features: [
      "Learning roadmaps for full-stack development, AI engineering, system design, and DevOps",
      "Hands-on coding projects with progress tracking",
      "In-lesson AI help for debugging and design questions",
      "Timed skills assessments and credentials with public verification IDs",
    ],
    results: [
      "A learner who gets stuck can work through an error with Supra and continue the same project.",
      "At interview time, learners can share their work alongside a credential the hiring team can verify independently.",
    ],
    showcaseImage: {
      src: "/images/projects/su2.png",
      alt: "Suprabase learning platform on a laptop, phone, and tablet, showing the roadmap, progress, and certifications.",
    },
    screens: [
      { description: "the course overview", image: "/images/projects/mobile/su1.webp" },
      { description: "the learning roadmap", image: "/images/projects/mobile/su2.webp" },
      { description: "Supra, the in-lesson AI mentor", image: "/images/projects/mobile/su3.webp" },
      { description: "the programme comparison", image: "/images/projects/mobile/su4.webp" },
    ],
    growth: {
      story:
        "Learn. Ship. Get unstuck. Certify. That’s the loop 700+ developers are still in.",
      metricLabel: "Learner retention",
      metricValue: "240%",
    },
  },
  {
    slug: "zentra",
    name: "Zentra",
    subtitle: "Personal finance",
    galleryCaption: "A personal dashboard for spending and savings goals.",
    searchTitle: "Zentra Personal Finance Dashboard",
    searchDescription: "See how Zentra brings balances, spending patterns and savings goals into one personal finance dashboard, with filters to explore individual transactions.",
    category: "Personal Finance Operating System",
    industry: "Personal finance",
    services: ["Dashboard design", "Transaction filtering", "Financial data visualization", "UI/UX"],
    challenge:
      "A balance shows how much money is available today. Understanding why it changed takes more work. The dashboard needed to connect the overview to individual transactions so users could follow a spending pattern back to its source.",
    nextStep:
      "With balances and spending in view, users can revisit their savings goals and track how their day-to-day choices affect their progress.",
    promise:
      "Your money, in one quiet view. Balances, spend, the next move — already on screen.",
    status: "Shipped",
    cover: "/images/projects/zentracover.png",
    screenshot: "/images/projects/zen1.png",
    brand: "#3b82f6",
    whatItIs:
      "A live finance surface. Net worth first. Spend underneath. The next decision sitting in the same place you already are.",
    whatItsFor:
      "People tired of apps that report and spreadsheets that never decide.",
    approach: [
      "Started the dashboard with the account balance and recent spending, the two figures people check first.",
      "Paired the spending chart with a transaction history organised by date.",
      "Gave income, expenses, and transfers separate filters so users can investigate a change in their balance.",
    ],
    features: [
      "Balance summary and spending chart",
      "Transaction history with merchant names, dates, and amounts",
      "Filters for income, expenses, and transfers",
      "Savings goals and account shortcuts",
    ],
    results: [
      "Someone reviewing an expensive day can find the purchases behind the total.",
      "Users can compare recent spending with their savings goals when deciding how much to set aside.",
    ],
    screens: [
      { description: "the introduction to Zentra", image: "/images/projects/mobile/zen1.webp" },
      { description: "the filtered transaction history", image: "/images/projects/mobile/zen2.webp" },
      { description: "the account dashboard", image: "/images/projects/mobile/zen3.webp" },
    ],
    growth: {
      story:
        "Less dashboard. More signal. People come back because the next money decision is already on the page.",
      metricLabel: "Weekly return",
      metricValue: "180%",
    },
  },
  {
    slug: "harbor",
    name: "Harbor",
    subtitle: "Franchise operations",
    galleryCaption: "Inventory and task tracking for franchise teams.",
    searchTitle: "Harbor Franchise Operations Platform",
    searchDescription: "Explore how Harbor helps franchise teams track inventory requests and tasks across locations, with a shared operations dashboard and role-based access.",
    category: "Multi-Location Franchise Operations Platform",
    industry: "Franchise operations",
    services: ["Operations dashboard design", "Location management", "Role-based access", "UI/UX"],
    challenge:
      "A head office needs to see exceptions across the network, while a store manager needs to know what needs attention today. The challenge was to connect those views and keep each team’s access specific to its locations.",
    nextStep:
      "As the network adds stores, managers can bring each location into the same operations view and give its team access to the work they own.",
    promise:
      "Every location. One view. Inventory, tasks, performance — without the spreadsheet fog.",
    status: "Shipped",
    cover: "/images/projects/harborcover.png",
    screenshot: "/images/projects/ha1.png",
    brand: "#7c3aed",
    whatItIs:
      "The live ops board for a franchise network. Stores run the day. HQ sees the rollup. Permissions stay by location.",
    whatItsFor:
      "Operators running more than one roof who need the same truth in every store — without forcing the same screen.",
    approach: [
      "Separated the questions head office asks about the network from the tasks a store manager handles each day.",
      "Brought store locations, operating status, and recent activity into a shared view.",
      "Matched access permissions to each team’s locations and responsibilities.",
    ],
    features: [
      "Network dashboard with revenue and store status",
      "Searchable location directory with a map",
      "Location-based access for head office and store teams",
      "Inventory and task tracking by store",
      "In-product support by phone, email, and live chat",
    ],
    results: [
      "Head office can identify a location that needs attention and open its details from the network overview.",
      "Store managers can keep track of inventory and daily tasks for the locations they run.",
    ],
    screens: [
      { description: "the operations dashboard", image: "/images/projects/mobile/ha1.webp" },
      { description: "the franchise platform overview", image: "/images/projects/mobile/ha2.webp" },
      { description: "the location directory and map", image: "/images/projects/mobile/ha3.webp" },
      { description: "the support options", image: "/images/projects/mobile/ha4.webp" },
    ],
    growth: {
      story:
        "Ops left the inbox. Shared visibility first — then the habits that keep every location on the same page.",
      metricLabel: "Ops cycle time",
      metricValue: "3.2×",
    },
  },
  {
    slug: "emori",
    name: "Emori",
    subtitle: "Landing page",
    galleryCaption: "A franchise enquiry site for diamond retailers.",
    searchTitle: "Emori Jewellery Franchise Landing Page",
    searchDescription: "See how the Emori landing page brings its lab-grown diamond stores, franchise investment details and enquiry options together for prospective partners.",
    category: "Franchise Landing Page · Lab-Grown Diamonds",
    industry: "Jewellery retail",
    services: ["Landing page development", "Investment breakdown design", "Franchise enquiry flow", "UI/UX"],
    challenge:
      "Before contacting EMORI, a prospective franchise partner needs to understand the store format, the investment, and the eligibility criteria. The page needed to answer those questions in a clear sequence and carry the investor’s details into the first conversation.",
    nextStep:
      "Prospective franchise partners can compare the investment with their budget, then share their preferred city and store format with the EMORI team.",
    promise:
      "A Shark Tank-backed franchise story, clear numbers, and a path to talk — built to convert serious investors.",
    status: "Shipped",
    liveUrl: "https://emori.ifranchise.in/",
    cover: "/images/projects/emoricover.png",
    screenshot: "/images/projects/lp1.png",
    brand: "#b8956a",
    whatItIs:
      "A live franchise landing page for EMORI Lab-Grown Diamonds. Investment, stores, proof, and eligibility — one calm surface.",
    whatItsFor:
      "Investors weighing a premium retail franchise who need the deal, the footprint, and a real next step — not a brochure maze.",
    approach: [
      "Put the investment and franchise fee at the start of the page so prospective partners can assess the opportunity early.",
      "Used photographs from existing stores to show the retail format and floor space.",
      "Placed the eligibility and enquiry form after the investment breakdown, where visitors have the details they need to get in touch.",
    ],
    features: [
      "Itemised breakdown of the franchise investment",
      "Store gallery covering Gurugram, Noida, and Dwarka",
      "Founder profile and background on the Shark Tank deal",
      "Franchise enquiry form with city and store preferences",
      "Direct contact by WhatsApp and email",
    ],
    results: [
      "Prospective partners can compare the proposed investment with their budget and see what an operating store looks like.",
      "The franchise team can start the first conversation with the investor’s preferred city and store format already in hand.",
    ],
    screens: [
      { description: "the franchise opportunity", image: "/images/projects/mobile/lp1.webp" },
      { description: "the founder and investors", image: "/images/projects/mobile/lp2.webp" },
      { description: "the store gallery", image: "/images/projects/mobile/lp3.webp" },
      { description: "the investment breakdown", image: "/images/projects/mobile/lp4.webp" },
      { description: "the franchise enquiry options", image: "/images/projects/mobile/lp5.webp" },
    ],
    growth: {
      story:
        "Hero. Proof. Stores. Numbers. Ask. The page does the sales call before the call — and qualified leads keep coming through.",
      metricLabel: "Qualified leads",
      metricValue: "3.8×",
    },
  },
  {
    slug: "jyoti-sarees",
    name: "Jyoti Sarees",
    subtitle: "Premium sarees",
    galleryCaption: "A digital saree catalogue with WhatsApp enquiries.",
    searchTitle: "Jyoti Sarees Digital Catalogue",
    searchDescription: "Explore how the Jyoti Sarees catalogue helps shoppers browse collections, filter styles and start a WhatsApp enquiry about a specific saree.",
    category: "Saree Catalogue & WhatsApp Commerce",
    industry: "Fashion retail",
    services: ["Digital catalogue design", "Collection filtering", "WhatsApp enquiry flow", "UI/UX"],
    challenge:
      "Shoppers may start with a weave, a colour, or a budget. The catalogue needed to help them narrow the collection and reach the store to confirm availability once they found a saree they liked.",
    founderSpotlight: {
      name: "Jyoti",
      quote: "Asking us about a saree should feel as easy online as it does in our shop.",
    },
    nextStep:
      "Once shoppers find a weave they like, they can contact the store on WhatsApp to confirm availability and get help choosing their saree.",
    promise:
      "Timeless sarees, thoughtfully curated for celebrations, everyday drapes, and everything in between.",
    status: "Shipped",
    liveUrl: "https://www.jyotisarees.co.in/",
    cover: "/images/projects/jyoti-sarees-hero.png",
    screenshot: "/images/projects/jyoti-sarees-hero.png",
    brand: "#18377f",
    whatItIs:
      "A premium saree catalogue with collection filters, new arrivals, customer stories, and direct WhatsApp enquiries. Purchases are confirmed with the store team.",
    whatItsFor:
      "Customers exploring a weave, colour, or occasion who want personal help checking availability and choosing the right drape.",
    approach: [
      "Organised the catalogue around how customers ask for sarees in the shop, starting with weave, colour, and budget.",
      "Gave seasonal collections and new arrivals their own browsing paths.",
      "Kept a direct route to the shop team for questions about availability and styling.",
    ],
    features: [
      "Curated weave collections and new arrivals",
      "Filters for collection, colour, fabric, and price",
      "Product details and customer reviews",
      "WhatsApp enquiries with the store team",
    ],
    results: [
      "Shoppers can narrow a full collection to sarees that suit an occasion and budget.",
      "Once a shopper finds a saree they like, the shop team can confirm availability and help them choose a drape on WhatsApp.",
    ],
    showcaseImage: {
      src: "/images/projects/jyoti-sarees-devices.webp",
      alt: "Jyoti Sarees storefront on a laptop and phone, with the saree collection on a tablet.",
    },
    screens: [
      { description: "the saree storefront", image: "/images/projects/mobile/jyoti-sarees-hero.webp" },
      { description: "the collection filters", image: "/images/projects/mobile/jyoti-sarees-collections.webp" },
      { description: "customer reviews", image: "/images/projects/mobile/jyoti-sarees-testimonials.webp" },
    ],
    growth: {
      story:
        "Seven curated weave categories, a catalogue of new arrivals, customer reviews, and direct WhatsApp support make the shopping journey easy to follow.",
      metricLabel: "Customer rating",
      metricValue: "4.8/5",
    },
  },
];

export function getShippedProject(slug: string) {
  return shippedProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = shippedProjects.findIndex((project) => project.slug === slug);
  const len = shippedProjects.length;
  const prev = shippedProjects[(index - 1 + len) % len];
  const next = shippedProjects[(index + 1) % len];
  const more = shippedProjects[(index + 2) % len];
  return { prev, next, more };
}
