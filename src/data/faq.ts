export type HomeFaq = {
  id: string;
  question: string;
  answer: string;
};

export const homeFaqs: HomeFaq[] = [
  {
    id: "services",
    question: "What does Waleion build?",
    answer:
      "We build websites, mobile apps, SaaS, and custom software, from strategy through launch.",
  },
  {
    id: "custom",
    question: "Can you take a custom product from idea to launch?",
    answer:
      "Yes. We take products from scope and design through development and launch.",
  },
  {
    id: "turnaround",
    question: "How do timelines and pricing work?",
    answer:
      "We agree on scope, timeline, and price after a discovery call.",
  },
  {
    id: "support",
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We support maintenance, upgrades, and new features after launch.",
  },
  {
    id: "geo",
    question: "Can you work with teams outside India?",
    answer:
      "Yes. We work remotely worldwide with clear, regular updates.",
  },
  {
    id: "delivery",
    question: "How do you keep a project on track?",
    answer:
      "Milestones, regular updates, and shared reviews keep projects on track.",
  },
];
