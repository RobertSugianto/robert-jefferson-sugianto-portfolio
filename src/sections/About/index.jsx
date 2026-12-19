import aboutData from '@assets/data/about.json';
import SectionHeader from '@components/common/SectionHeader';
import AboutDetails from '@components/feature/about/AboutDetails';

function About() {
  return (
    <section
      id="about"
      className="relative z-20 bg-light-surface dark:bg-dark-surface py-gutter-xl sm:py-section lg:py-24"
    >
      <SectionHeader title="About Me" />
      <AboutDetails data={aboutData} />
    </section>
  );
}

export default About;
