import ProjectsGrid from "./ProjectGrid";
import { getPortfolio } from "@/content/server";

export default async function ProjectsPage() {
  const content = await getPortfolio();
  return (
    <div className="p-8 Seccontainer my-[10rem]!">
      <h2 className="gradient">{content.headings.allProjects}</h2>
      <ProjectsGrid projects={content.projects} />
    </div>
  );
}
