export type GetStartedStep = {
  id: "vision" | "collaborate" | "build";
  step: string;
  title: string;
  description: string;
  visualLabel: string;
};

export const getStartedSteps: GetStartedStep[] = [
  {
    id: "vision",
    step: "01",
    title: "Share your idea",
    description:
      "Tell us what you want to build, who it serves, and what success means to you.",
    visualLabel: "Your idea, clearly defined",
  },
  {
    id: "collaborate",
    step: "02",
    title: "Agree on the plan",
    description:
      "We shape the scope, priorities, and timeline together before work begins.",
    visualLabel: "A plan we agree on",
  },
  {
    id: "build",
    step: "03",
    title: "Build and launch",
    description:
      "We design, build, and launch your product, keeping you informed at every step.",
    visualLabel: "Your product, ready to launch",
  },
];
