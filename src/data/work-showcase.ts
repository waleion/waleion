import { shippedProjects } from "./projects";

export type WorkShowcaseItem = {
  id: string;
  name: string;
  image: string;
};

/** Homepage cards sourced from the shipped-project catalog. */
export const workShowcase: WorkShowcaseItem[] = shippedProjects.map((project) => ({
  id: project.slug,
  name: project.slug === "emori" ? "EMORI" : project.name,
  image: project.screenshot,
}));
