import { shippedProjects } from "./projects";

export type ClientLogo = {
  id: string;
  name: string;
  /** Optional path under /public — when omitted, a text mark is shown */
  src?: string;
  color?: string;
  href?: string;
};

export type TrustAchievement = {
  id: string;
  title: string;
  description: string;
};

/** Project names come from the shipped-project catalog; no placeholder clients. */
export const projectBrands: ClientLogo[] = [
  ...shippedProjects.map((project) => ({
    id: project.slug,
    name: project.slug === "emori" ? "EMORI" : project.name,
    src: `/images/projects/brands/${project.slug}.png`,
    color: project.brand,
  })),
  {
    id: "techways-inc",
    name: "Techways Inc.",
    color: "#1f4e8c",
  },
];

export const trustAchievements: TrustAchievement[] = [
  {
    id: "projects",
    title: "30+ Projects Delivered",
    description: "Reliable software across industries.",
  },
  {
    id: "end-to-end",
    title: "End-to-End Development",
    description: "From discovery to long-term support.",
  },
  {
    id: "stack",
    title: "Modern Technology Stack",
    description: "AI, cloud, and scalable architectures.",
  },
  {
    id: "partner",
    title: "Long-Term Partner",
    description: "Improve, maintain, and scale with you.",
  },
];
