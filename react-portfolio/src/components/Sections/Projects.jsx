import SectionTitle from "../common/SectionTitle";
import ProjectCard from "../UI/ProjectCard";
import { projectsData } from "../../data/projectsData";

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <SectionTitle title="Featured Projects" subtitle="What I've built so far" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;