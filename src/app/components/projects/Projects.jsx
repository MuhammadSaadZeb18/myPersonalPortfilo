"use client";

import { useState } from "react";
import ProjectBox from "./ProjectBox";
import ProjectModal from "../modal/ProjectModal";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { usePortfolio } from "@/content/PortfolioProvider";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const { projects: allProjects, headings, labels } = usePortfolio();
  const projects = allProjects.filter((project) => project.featured);

  if (!projects.length)
    return <p className="text-center py-10">{labels.noProjects}</p>;

  return (
    <motion.div
      id="work"
      className="Seccontainer scroll-mt-28 flex flex-col gap-12"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false }}
    >
      <motion.h2 variants={fadeUp} className="gradient">
        {headings.projects}
      </motion.h2>

      <motion.p variants={fadeUp}>
        {headings.projectsIntro}
      </motion.p>

      {projects.map((p, i) => (
        <ProjectBox
          key={p.title || i}
          index={i}
          {...p}
          onClick={() => setSelectedProject(p)}
        />
      ))}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.div>
  );
};

export default Projects;

