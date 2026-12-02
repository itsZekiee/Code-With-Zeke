import { PortfolioWorkspace } from "@/components/sections/PortfolioWorkspace";
import {
  getExperiences,
  getPlaygroundItems,
  getProjects,
} from "@/db/queries";

export const revalidate = 3600;

export default async function HomePage() {
  const [projects, experiences, playgroundItems] = await Promise.all([
    getProjects("all"),
    getExperiences(),
    getPlaygroundItems(),
  ]);

  return (
    <PortfolioWorkspace
      projects={projects}
      experiences={experiences}
      playgroundItems={playgroundItems}
    />
  );
}
