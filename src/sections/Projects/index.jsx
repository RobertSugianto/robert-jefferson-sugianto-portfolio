import projectsData from '@assets/data/projects.json';
import SectionHeader from '@components/common/SectionHeader';
import ProjectCarousel from '@components/feature/projects/ProjectCarousel';

function Projects({ projectsSectionRef }) {
  return (
    <section
      id="projects"
      ref={projectsSectionRef}
      className="relative z-10 bg-light-surface/75 dark:bg-dark-surface/80 backdrop-blur-md py-gutter-xl md:py-section lg:pt-gutter-xl lg:pb-section border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30"
    >
      <SectionHeader title="Projects" />
      <ProjectCarousel projects={projectsData} />
    </section>
  );
}

export default Projects;
