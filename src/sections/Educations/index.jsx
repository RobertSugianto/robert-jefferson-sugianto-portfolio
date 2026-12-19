import educationsData from '@assets/data/educations.json';
import SectionHeader from '@components/common/SectionHeader';
import EducationItem from '@components/feature/educations/EducationItem';

function Educations() {
  return (
    <section
      id="educations"
      className="relative z-20 bg-light-surface dark:bg-dark-surface py-gutter-xl sm:py-section"
    >
      <SectionHeader title="Educations" />

      <div className="w-full px-gutter-md sm:px-gutter-lg md:px-gutter-xl lg:px-12">
        <div className="relative w-full flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          {/* Continuous Center Vertical Rail (Tablet & Desktop) */}
          <span
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-2 lg:top-3 bottom-2 lg:bottom-3 w-0.5 bg-light-primary dark:bg-dark-primary"
          />

          {/* Continuous Left Vertical Rail (Phone & sm) */}
          <span
            aria-hidden="true"
            className="md:hidden absolute left-2 sm:left-2.5 -translate-x-1/2 top-2 bottom-2 w-0.5 bg-light-primary dark:bg-dark-primary"
          />

          {educationsData.map((edu) => (
            <EducationItem key={edu.id} education={edu} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Educations;
