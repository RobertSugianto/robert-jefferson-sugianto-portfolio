import { useState } from 'react';
import skillsData from '@assets/data/skills.json';
import SectionHeader from '@components/common/SectionHeader';
import SkillCard from '@components/feature/skills/SkillCard';
import cn from '@utils/cn';

function Skills() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="skills"
      className="relative z-20 bg-light-surface dark:bg-dark-surface py-gutter-xl sm:py-section"
    >
      <SectionHeader title="Skills" />

      <div
        id="skill-carousel"
        role="region"
        aria-label="Technical and leadership skills marquee"
        title="Hover or click to pause"
        onClick={() => setIsPaused((prev) => !prev)}
        className={cn(
          'skill-carousel overflow-hidden w-full py-gutter-xs sm:py-gutter-sm cursor-pointer',
          isPaused && 'is-paused'
        )}
      >
        <div className="skill-track gap-gutter-sm sm:gap-gutter-md lg:gap-gutter-lg pr-gutter-sm sm:pr-gutter-md lg:pr-gutter-lg">
          {/* Set 1 */}
          {skillsData.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}

          {/* Set 2 (Duplicate for seamless -50% infinite loop) */}
          {skillsData.map((skill) => (
            <SkillCard
              key={`${skill.id}-clone`}
              skill={skill}
              ariaHidden
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
