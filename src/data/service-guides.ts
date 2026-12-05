import { solutionDetails } from "./solutions-page";
import { solutionGridItems } from "./solutions-grid";

type Guide = {
  searchTitle: string;
  searchDescription: string;
  approach: string;
  useCase: string;
  example: { label: string; href: string };
  questions: [string, string][];
  related: string;
};

const guides: Record<string, Guide> = {
  "web-development": {
    searchTitle: "Website & Web Application Development Services",
    searchDescription: "Build a business website, storefront or web application with Waleion. Plan content, CMS editing, mobile performance and redirects before launch.",
    approach: "We start with the action a visitor came to take. We map the content and product data around that journey, prototype the critical screens, then test the build on a small screen and a slow connection before launch.",
    useCase: "A retailer selling refurbished appliances needs buyers to see inspection details and warranty terms before they enquire about a model.",
    example: { label: "Explore the Protronics storefront", href: "/projects/protronics" },
    questions: [
      ["Will our team be able to edit the website?", "We can give editors a CMS for the pages and product fields they manage. During discovery we identify what needs approvals, previews or a publishing schedule."],
      ["Can we keep our existing URLs during a rebuild?", "We inventory the current URLs and their destinations before launch. Where a page moves, its redirect and internal links belong in the release plan."],
    ],
    related: "ui-ux-design",
  },
  "mobile-apps": {
    searchTitle: "Mobile App Development Services for iOS & Android",
    searchDescription: "Plan and build a mobile app for iOS and Android. Waleion helps teams choose a platform, design offline workflows and prepare for release.",
    approach: "We map the tasks that happen away from a desk and check which ones depend on a camera, notifications or an unreliable connection. Those requirements guide the platform choice, device testing and store release plan.",
    useCase: "A field team needs to record a job on site and let dispatch know when the work is complete, even if connectivity drops between visits.",
    example: { label: "Read the field service workflow", href: "/work/field-automation" },
    questions: [
      ["Should we build for Android and iOS together?", "A shared React Native app can suit common workflows. Native modules or separate builds can make sense when a key task depends on device-specific behaviour."],
      ["How does an offline workflow recover?", "Define which actions can wait, keep a local record of pending changes, then show the user which actions synced and which need attention when the connection returns."],
    ],
    related: "mvp-development",
  },
  "ai-development": {
    searchTitle: "AI Application Development & Integration",
    searchDescription: "Build an AI assistant around your documents or product workflows. Waleion helps define evaluation examples, test answers and design human review.",
    approach: "We choose one task and a set of representative examples. Together we define an acceptable answer, test retrieval and model behaviour against those examples, and build a handoff to a person when the system lacks enough evidence.",
    useCase: "A coding mentor can use the learner’s project and current step to offer a relevant hint while leaving the problem-solving to the learner.",
    example: { label: "See the Suprabase learning platform", href: "/projects/suprabase" },
    questions: [
      ["Do we need to train a model on our documents?", "Often a retrieval workflow can supply the relevant passages at request time. We test that approach on real questions before deciding whether further model work is justified."],
      ["How will we know if an update made answers worse?", "Keep a set of representative tasks and expected behaviours. Run them before releasing a model or prompt change, including examples that should trigger a handoff."],
    ],
    related: "data-products",
  },
  "data-products": {
    searchTitle: "Data Products & Analytics Dashboards",
    searchDescription: "Bring operational data into a reporting product your team can use. Define metrics, connect sources and trace dashboard numbers back to their origin.",
    approach: "We trace one decision back to the source records, agree on the calculation with the people who use it, and compare the first dashboard against a known reporting period before adding more metrics.",
    useCase: "A finance team investigating a change in monthly spending needs the categories and individual transactions behind the total.",
    example: { label: "Explore the analytics platform case study", href: "/work/analytics-platform" },
    questions: [
      ["What if departments calculate the same metric differently?", "Document both definitions and their intended decisions. Agree on labels, units, dates and ownership before combining figures in one report."],
      ["How fresh does our dashboard data need to be?", "Start with the decision deadline. A daily import can suit a weekly review, while an operational queue may need much more frequent updates."],
    ],
    related: "enterprise-software",
  },
  "saas-development": {
    searchTitle: "SaaS Product Development for Multi-Tenant Apps",
    searchDescription: "Build a SaaS platform with clear tenant boundaries, onboarding and billing workflows. Explore Waleion’s approach to designing for more than one customer.",
    approach: "We map the first customer’s path from signup to a useful result. Tenant boundaries, roles, billing events and support access are designed alongside that path, then tested with more than one customer workspace.",
    useCase: "A franchise platform needs to give each location its own working view while allowing headquarters to follow activity across the network.",
    example: { label: "See the franchise management case study", href: "/work/franchise-management" },
    questions: [
      ["What belongs in the first SaaS release?", "Include the task a customer would pay for, the onboarding needed to reach it and the administration needed to support it. Prioritise additional plans and features using early customer feedback."],
      ["Can we start with one pricing plan?", "Yes. We can model subscriptions and entitlements separately so a second plan can be introduced without changing how customer data is stored."],
    ],
    related: "mvp-development",
  },
  "ui-ux-design": {
    searchTitle: "UI/UX Design for Digital Products",
    searchDescription: "Improve a product journey with user research, interactive prototypes and accessible interface states. Explore Waleion’s design process and engineering handoff.",
    approach: "We trace the user’s task, prototype the decisions that cause friction and test those screens before detailing the interface. Handoff includes component states, responsive behaviour and accessibility notes.",
    useCase: "A shopper browsing a saree catalogue needs to see the fabric and colour clearly and carry the correct item into a WhatsApp enquiry.",
    example: { label: "Explore the Jyoti Sarees catalogue", href: "/projects/jyoti-sarees" },
    questions: [
      ["Can we redesign one journey in an existing product?", "Yes. A checkout, onboarding flow or reporting task can be scoped separately. We review the surrounding screens and existing components so the changes fit the product."],
      ["What will our engineers receive?", "The handoff can include interactive Figma flows, reusable components and specifications for responsive layouts, empty states, validation and errors."],
    ],
    related: "web-development",
  },
  "enterprise-software": {
    searchTitle: "Custom Enterprise Software Development",
    searchDescription: "Replace spreadsheet handoffs with custom internal software. Waleion designs role-based access, integrations and approval flows around how your teams work.",
    approach: "We follow a real request across teams, identify who can approve or change it, and model those permissions before building screens. A limited rollout lets staff check the new workflow against their daily work.",
    useCase: "Franchise teams need to see who owns a stock request, which location it affects and whether the next step is with the store or headquarters.",
    example: { label: "See how Harbor supports franchise operations", href: "/projects/harbor" },
    questions: [
      ["Can the new system work alongside our current tools?", "We review their APIs, export formats and data ownership first. A staged integration can let one team adopt the new workflow while others continue on the current system."],
      ["How do we scope access for different teams?", "List the records each role may read, create, change and approve. Test representative roles and exceptions alongside the normal approval path."],
    ],
    related: "automation",
  },
  "mvp-development": {
    searchTitle: "MVP Development & Product Prototyping",
    searchDescription: "Decide what your first release needs to prove. Waleion helps founders prototype a critical workflow, build a working MVP and learn from early users.",
    approach: "We agree on the riskiest product assumption and the smallest real journey that tests it. A clickable prototype can test comprehension first. The working release then captures the evidence needed to choose the next investment.",
    useCase: "A marketplace founder can test whether buyers complete a booking with a limited catalogue before investing in a full seller operations suite.",
    example: { label: "Read the marketplace MVP case study", href: "/work/founder-mvp" },
    questions: [
      ["Do we need a prototype or working software?", "Use a prototype when the question is whether people understand the flow. Build a working release when the question involves real payments, repeat use or integration with another system."],
      ["What happens to the features outside the first release?", "Keep them in a prioritised backlog with the assumption behind each one. Review that backlog against what the first users actually do."],
    ],
    related: "saas-development",
  },
  automation: {
    searchTitle: "Business Process & Workflow Automation",
    searchDescription: "Connect approvals, reporting and recurring operational tasks across your tools. Plan triggers, manual reviews and recovery when a connected service fails.",
    approach: "We walk through a complete handoff, including the cases that fail. We define the trigger, owner and recovery path, connect the systems and test retries before switching on the workflow.",
    useCase: "An operations team can route a submitted request to a manager, record the decision and notify the requester without re-entering the same details.",
    example: { label: "Explore the enterprise HR workflow", href: "/work/enterprise-hrms" },
    questions: [
      ["Can a person still approve an automated step?", "Yes. The workflow can pause at a decision point, record who approved it and continue once the decision arrives."],
      ["What happens if a connected service is unavailable?", "Time-sensitive steps need a retry policy and a visible exception queue. We identify which operations can be safely repeated and which require a person to review them."],
    ],
    related: "enterprise-software",
  },
};

export const servicePages = solutionGridItems.map(({ slug, title: label, images }) => {
  const detail = solutionDetails.find(item => item.id === slug);
  const guide = guides[slug];
  if (!detail || !guide) throw new Error(`Missing service content for ${slug}`);
  const path = `/services/${slug}`;
  return {
    ...detail, ...guide, slug, path, label, images,
    seo: { title: `${guide.searchTitle} | Waleion`, description: guide.searchDescription, path, image: `/og/${slug}.png` },
  };
});
