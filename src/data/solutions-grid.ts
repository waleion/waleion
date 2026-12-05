export type SolutionGridItem = {
  id: string;
  title: string;
  slug: string;
  images: [string, string];
  imageAlts: [string, string];
};

export const solutionGridItems: SolutionGridItem[] = [
  {
    id: "web",
    slug: "web-development",
    title: "Web Development",
    images: ["/images/solutions/web-development-ceramic-storefront.webp", "/images/solutions/web-development-studio-portfolio.webp"],
    imageAlts: ["Ceramic shop website with a sculptural vase and product catalogue", "Architecture studio portfolio featuring a sunlit concrete courtyard"],
  },
  {
    id: "app",
    slug: "mobile-apps",
    title: "App Development",
    images: ["/images/solutions/mobile-apps-transit-planner.webp", "/images/solutions/mobile-apps-fitness-tracker.webp"],
    imageAlts: ["Transit app with a route map and journey itinerary", "Fitness app with daily activity and a weekly workout plan"],
  },
  {
    id: "ai",
    slug: "ai-development",
    title: "AI Applications",
    images: ["/images/solutions/ai-development-document-assistant.webp", "/images/solutions/ai-development-research-workspace.webp"],
    imageAlts: ["AI document assistant with a source excerpt and cited answer", "AI research workspace with sources and a synthesis panel"],
  },
  {
    id: "data",
    slug: "data-products",
    title: "Data Driven Products",
    images: ["/images/solutions/data-products-sales-analytics.webp", "/images/solutions/data-products-inventory-analytics.webp"],
    imageAlts: ["Sales dashboard comparing revenue trends and regional performance", "Inventory analytics with a stock trend chart and product levels"],
  },
  {
    id: "saas",
    slug: "saas-development",
    title: "SaaS Platforms",
    images: ["/images/solutions/saas-development-team-workspace.webp", "/images/solutions/saas-development-workspace-billing.webp"],
    imageAlts: ["SaaS team workspace with a shared project board", "SaaS billing workspace with plan usage and invoices"],
  },
  {
    id: "uiux",
    slug: "ui-ux-design",
    title: "UI/UX",
    images: ["/images/solutions/ui-ux-design-component-library.webp", "/images/solutions/ui-ux-design-checkout-prototype.webp"],
    imageAlts: ["Design system showing typography, color swatches and form controls", "Three linked mobile checkout screens on a design canvas"],
  },
  {
    id: "enterprise",
    slug: "enterprise-software",
    title: "Enterprise Software",
    images: ["/images/solutions/enterprise-software-purchase-approvals.webp", "/images/solutions/enterprise-software-operations-console.webp"],
    imageAlts: ["Procurement workspace with purchase requests and approval details", "Enterprise console showing locations, stock status and tasks"],
  },
  {
    id: "mvp",
    slug: "mvp-development",
    title: "Rapid Prototyping and MVPs",
    images: ["/images/solutions/mvp-development-booking-wireframes.webp", "/images/solutions/mvp-development-booking-pilot.webp"],
    imageAlts: ["Early booking prototype with three connected wireframe screens", "Booking MVP with a calendar, available times and reservation summary"],
  },
  {
    id: "automation",
    slug: "automation",
    title: "Automation & Workflows",
    images: ["/images/solutions/automation-approval-workflow.webp", "/images/solutions/automation-workflow-run-history.webp"],
    imageAlts: ["Automation canvas linking a request to approval and notification", "Workflow monitor showing past runs and their status"],
  },
];
