import { useRef } from 'react';
import Footer from '@components/common/Footer';
import Header from '@components/common/Header';
import useDarkMode from '@hooks/common/useDarkMode';
import useHeroParallax from '@hooks/feature/hero/useHeroParallax';
import About from '@sections/About';
import Educations from '@sections/Educations';
import Experiences from '@sections/Experiences';
import Hero from '@sections/Hero';
import Projects from '@sections/Projects';
import Skills from '@sections/Skills';

function App() {
  const { isDark, toggleDarkMode } = useDarkMode(false);
  const heroLayerRef = useRef(null);
  const projectsSectionRef = useRef(null);

  useHeroParallax(heroLayerRef, projectsSectionRef);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body transition-colors duration-state-change">
      <Header isDark={isDark} onToggleDarkMode={toggleDarkMode} />

      <main className="flex-1">
        {/* Hero + Projects Parallax Stage (Parallax ends cleanly after Projects) */}
        <div id="hero-project-stage" className="relative">
          <Hero heroLayerRef={heroLayerRef} />
          <Projects projectsSectionRef={projectsSectionRef} />
        </div>

        <About />
        <Skills />
        <Experiences />
        <Educations />
      </main>

      <Footer />
    </div>
  );
}

export default App;
