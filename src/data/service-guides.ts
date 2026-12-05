import { solutionDetails } from "./solutions-page";
import { solutionGridItems } from "./solutions-grid";

type Guide = {
  searchTitle: string;
  searchDescription: string;
  approach: string;
  useCase: string;
  scope: { heading: string; advice: string; cta: string };
  example?: { label: string; href: string };
  questions: [string, string][];
  related: string;
};

const guides: Record<string, Guide> = {
  "web-development": {
    searchTitle: "Website & Web Application Development Services",
    searchDescription: "Build a business website, storefront or web application with Waleion. Plan content, CMS editing, mobile performance and redirects before launch.",
    approach: "We start with the action a visitor came to take. We map the content and product data around that journey, prototype the critical screens, then test the build on a small screen and a slow connection before launch.",
    useCase: "For Protronics, we placed warranty and inspection details beside each appliance and built a comparison for new and refurbished models. The enquiry form asks for budget and delivery timing so the store can recommend a suitable model.",
    scope: { heading: "Planning a website rebuild?", advice: "Bring three URLs that already earn enquiries and one page your editors struggle to update. We can use them to scope redirects, CMS permissions and launch checks.", cta: "Scope my website" },
    example: { label: "Explore the Protronics storefront", href: "/projects/protronics" },
    questions: [
      ["Will our team be able to edit the website?", "We can give editors a CMS for the pages and product fields they manage. During discovery we identify what needs approvals, previews or a publishing schedule."],
      ["Can we keep our existing URLs during a rebuild?", "We inventory the current URLs and their destinations before launch. Where a page moves, its redirect and internal links belong in the release plan."],
      ["How do you check mobile performance?", "We test the main pages on a small screen and a slow connection, checking when content appears, how quickly images load and whether the layout shifts."],
    ],
    related: "ui-ux-design",
  },
  "mobile-apps": {
    searchTitle: "Mobile App Development Services for iOS & Android",
    searchDescription: "Plan and build a mobile app for iOS and Android. Waleion helps teams choose a platform, design offline workflows and prepare for release.",
    approach: "We map the tasks that happen away from a desk and check which ones depend on a camera, notifications or an unreliable connection. Those requirements guide the platform choice, device testing and store release plan.",
    useCase: "Our field service case study follows a job from dispatch to the technician’s status update and the customer notification. For a mobile rollout, that handoff is where we would test missing connectivity and repeat submissions.",
    scope: { heading: "What needs to work offline?", advice: "Bring a typical field visit, the devices your team carries and an example of a failed sync. That gives us a test for the first build and helps decide which work belongs on the device.", cta: "Scope my app" },
    example: { label: "Read the field service workflow", href: "/work/field-automation" },
    questions: [
      ["Should we build for Android and iOS together?", "A shared React Native app can suit common workflows. Native modules or separate builds can make sense when a key task depends on device-specific behaviour."],
      ["How does an offline workflow recover?", "Define which actions can wait, keep a local record of pending changes, then show the user which actions synced and which need attention when the connection returns."],
      ["Can we try the app before it reaches the stores?", "Yes. We can share a test build so your team can try the main tasks on its own devices and flag issues before submission."],
    ],
    related: "mvp-development",
  },
  "ai-development": {
    searchTitle: "AI Application Development & Integration",
    searchDescription: "Build an AI assistant around your documents or product workflows. Waleion helps define evaluation examples, test answers and design human review.",
    approach: "We choose one task and a set of representative examples. Together we define an acceptable answer, test retrieval and model behaviour against those examples, and build a handoff to a person when the system lacks enough evidence.",
    useCase: "On Suprabase, we placed the AI mentor inside the lesson. Learners can ask about the code they are writing, continue the project and share a verifiable credential after assessment.",
    scope: { heading: "Which answers need human review?", advice: "Share anonymised examples of a good answer, an incorrect answer and a question the assistant should decline. We can use them to agree on a pilot and a release test.", cta: "Scope my AI pilot" },
    example: { label: "See the Suprabase learning platform", href: "/projects/suprabase" },
    questions: [
      ["Do we need to train a model on our documents?", "Often a retrieval workflow can supply the relevant passages at request time. We test that approach on real questions before deciding whether further model work is justified."],
      ["How will we know if an update made answers worse?", "Keep a set of representative tasks and expected behaviours. Run them before releasing a model or prompt change, including examples that should trigger a handoff."],
      ["What happens when the assistant cannot answer?", "We design a fallback for that task, such as asking for missing context or passing the question and its source material to a reviewer."],
    ],
    related: "data-products",
  },
  "data-products": {
    searchTitle: "Data Products & Analytics Dashboards",
    searchDescription: "Bring operational data into a reporting product your team can use. Define metrics, connect sources and trace dashboard numbers back to their origin.",
    approach: "We trace one decision back to the source records, agree on the calculation with the people who use it, and compare the first dashboard against a known reporting period before adding more metrics.",
    useCase: "In the analytics platform case study, product, growth and leadership teams first compared their metric definitions. The resulting catalogue gives a dashboard and its exports the same definition for each measure.",
    scope: { heading: "Which decision should the dashboard support?", advice: "Choose one metric and bring a sample of the two reports that disagree about it. Agreeing on its owner, time window and source gives the first dashboard a testable definition.", cta: "Scope my dashboard" },
    example: { label: "Explore the analytics platform case study", href: "/work/analytics-platform" },
    questions: [
      ["What if departments calculate the same metric differently?", "Document both definitions and their intended decisions. Agree on labels, units, dates and ownership before combining figures in one report."],
      ["How fresh does our dashboard data need to be?", "Start with the decision deadline. A daily import can suit a weekly review, while an operational queue may need much more frequent updates."],
      ["Can we check a dashboard against our existing report?", "Yes. Pick a reporting period and compare totals against the underlying records. We review any differences in dates, filters or metric definitions together."],
    ],
    related: "enterprise-software",
  },
  "saas-development": {
    searchTitle: "SaaS Product Development for Multi-Tenant Apps",
    searchDescription: "Build a SaaS platform with clear tenant boundaries, onboarding and billing workflows. Explore Waleion’s approach to designing for more than one customer.",
    approach: "We map the first customer’s path from signup to a useful result. Tenant boundaries, roles, billing events and support access are designed alongside that path, then tested with more than one customer workspace.",
    useCase: "Our franchise management case study shows how location-level permissions and headquarters reporting fit together. For a subscription product, plan changes and billing would be additional decisions to test with the first customer.",
    scope: { heading: "What happens when a customer changes plan?", advice: "Bring the roles in one customer workspace and a real upgrade or cancellation scenario. We can trace access, billing and support responsibilities before estimating the first release.", cta: "Scope my SaaS product" },
    example: { label: "See the franchise management case study", href: "/work/franchise-management" },
    questions: [
      ["What belongs in the first SaaS release?", "Include the task a customer would pay for, the onboarding needed to reach it and the administration needed to support it. Prioritise additional plans and features using early customer feedback."],
      ["Can we start with one pricing plan?", "Yes. We can model subscriptions and entitlements separately so a second plan can be introduced without changing how customer data is stored."],
      ["How do you check that customer workspaces stay separate?", "We test the same actions with users from different workspaces and check which records each role can view or change."],
    ],
    related: "mvp-development",
  },
  "ui-ux-design": {
    searchTitle: "UI/UX Design for Digital Products",
    searchDescription: "Improve a product journey with user research, interactive prototypes and accessible interface states. Explore Waleion’s design process and engineering handoff.",
    approach: "We trace the user’s task, prototype the decisions that cause friction and test those screens before detailing the interface. Handoff includes component states, responsive behaviour and accessibility notes.",
    useCase: "For Jyoti Sarees, we connected the catalogue to a product-specific WhatsApp enquiry. Shoppers can compare designs and carry the selected item into the conversation with the store.",
    scope: { heading: "Which journey should we redesign first?", advice: "Bring a screen recording of one difficult task and the constraints your engineers work within. We can define the prototype, usability test and handoff around that journey.", cta: "Scope my design project" },
    example: { label: "Explore the Jyoti Sarees catalogue", href: "/projects/jyoti-sarees" },
    questions: [
      ["Can we redesign one journey in an existing product?", "Yes. A checkout, onboarding flow or reporting task can be scoped separately. We review the surrounding screens and existing components so the changes fit the product."],
      ["What will our engineers receive?", "The handoff can include interactive Figma flows, reusable components and specifications for responsive layouts, empty states, validation and errors."],
      ["Can we try the design before development starts?", "Yes. A clickable prototype lets your team walk through the main task and give feedback before engineering handoff."],
    ],
    related: "web-development",
  },
  "enterprise-software": {
    searchTitle: "Custom Enterprise Software Development",
    searchDescription: "Replace spreadsheet handoffs with custom internal software. Waleion designs role-based access, integrations and approval flows around how your teams work.",
    approach: "We follow a real request across teams, identify who can approve or change it, and model those permissions before building screens. A limited rollout lets staff check the new workflow against their daily work.",
    useCase: "For Harbor, we separated head-office reporting from the store manager’s daily tasks. Headquarters can open a location from the network view, while each store team tracks its own inventory and tasks.",
    scope: { heading: "Which team should pilot the system?", advice: "Pick one team and trace an approval that crosses two roles. Include one exception and the system that owns the record so we can scope access, migration and acceptance tests.", cta: "Scope my internal system" },
    example: { label: "See how Harbor supports franchise operations", href: "/projects/harbor" },
    questions: [
      ["Can the new system work alongside our current tools?", "We review their APIs, export formats and data ownership first. A staged integration can let one team adopt the new workflow while others continue on the current system."],
      ["How do we scope access for different teams?", "List the records each role may read, create, change and approve. Test representative roles and exceptions alongside the normal approval path."],
      ["Can one team try the software first?", "Yes. A pilot team can use the workflow on a limited set of records and flag missing steps before a wider rollout."],
    ],
    related: "automation",
  },
  "mvp-development": {
    searchTitle: "MVP Development & Product Prototyping",
    searchDescription: "Decide what your first release needs to prove. Waleion helps founders prototype a critical workflow, build a working MVP and learn from early users.",
    approach: "We agree on the riskiest product assumption and the smallest real journey that tests it. A clickable prototype can test comprehension first. The working release then captures the evidence needed to choose the next investment.",
    useCase: "For a first pilot, choose one task a real user can finish. Agree on what you need to learn from that task before committing to the next release.",
    scope: { heading: "What should the first release prove?", advice: "Name the first user, the action you want them to complete and the decision you will make from the result. Those three answers help distinguish prototype work from paid pilot development.", cta: "Scope my MVP" },
    questions: [
      ["Do we need a prototype or working software?", "Use a prototype when the question is whether people understand the flow. Build a working release when the question involves real payments, repeat use or integration with another system."],
      ["What happens to the features outside the first release?", "Keep them in a prioritised backlog with the assumption behind each one. Review that backlog against what the first users actually do."],
      ["How do we decide what to build after the pilot?", "We review where people finish or abandon the core task, then use those findings and their feedback to prioritise the next release."],
    ],
    related: "saas-development",
  },
  automation: {
    searchTitle: "Business Process & Workflow Automation",
    searchDescription: "Connect approvals, reporting and recurring operational tasks across your tools. Plan triggers, manual reviews and recovery when a connected service fails.",
    approach: "We walk through a complete handoff, including the cases that fail. We define the trigger, owner and recovery path, connect the systems and test retries before switching on the workflow.",
    useCase: "Our enterprise HR case study traces a leave request through a manager’s approval queue. Employees can see its status, and the audit trail gives HR a record of the decision.",
    scope: { heading: "Which handoff costs your team time?", advice: "Choose a recurring handoff. Bring an anonymised request, its destination and a failed example. We can scope who owns retries, escalations and the manual fallback.", cta: "Scope my workflow" },
    example: { label: "Explore the enterprise HR workflow", href: "/work/enterprise-hrms" },
    questions: [
      ["Can a person still approve an automated step?", "Yes. The workflow can pause at a decision point, record who approved it and continue once the decision arrives."],
      ["What happens if a connected service is unavailable?", "Time-sensitive steps need a retry policy and a visible exception queue. We identify which operations can be safely repeated and which require a person to review them."],
      ["How do we choose the first workflow to automate?", "Start with a frequent handoff that has clear inputs and an owner. We map a typical request and its exceptions before connecting the tools."],
    ],
    related: "enterprise-software",
  },
};

export const servicePages = solutionGridItems.map(({ slug, title: label, images, imageAlts }) => {
  const detail = solutionDetails.find(item => item.id === slug);
  const guide = guides[slug];
  if (!detail || !guide) throw new Error(`Missing service content for ${slug}`);
  const path = `/services/${slug}`;
  return {
    ...detail, ...guide, slug, path, label, images, imageAlts,
    seo: { title: `${guide.searchTitle} | Waleion`, description: guide.searchDescription, path, image: `/og/${slug}.png` },
  };
});
