import experiencesData from '@assets/data/experiences.json';
import SectionHeader from '@components/common/SectionHeader';
import ExperienceDetail from '@components/feature/experiences/ExperienceDetail';
import ExperienceTabs from '@components/feature/experiences/ExperienceTabs';
import ExperienceTimeline from '@components/feature/experiences/ExperienceTimeline';
import useDirectionalSwipe from '@hooks/feature/experiences/useDirectionalSwipe';

function Experiences() {
  const {
    activeIndex: activeCompanyIndex,
    selectIndex: selectCompanyIndex,
    containerRef: splitContainerRef,
  } = useDirectionalSwipe({
    initialIndex: 0,
    forwardClass: 'anim-from-right',
    backwardClass: 'anim-from-left',
  });

  const {
    activeIndex: activeRoleIndex,
    selectIndex: selectRoleIndex,
    resetIndex: resetRoleIndex,
    containerRef: detailInnerRef,
  } = useDirectionalSwipe({
    initialIndex: 0,
    forwardClass: 'anim-from-bottom',
    backwardClass: 'anim-from-top',
  });

  const handleSelectCompany = (nextCompanyIdx) => {
    if (nextCompanyIdx === activeCompanyIndex) return;
    resetRoleIndex(0);
    selectCompanyIndex(nextCompanyIdx);
  };

  const activeCompany =
    experiencesData[activeCompanyIndex] || experiencesData[0];
  const activeRoles = activeCompany.roles || [];
  const activeRole = activeRoles[activeRoleIndex] || activeRoles[0];

  return (
    <section
      id="experiences"
      className="relative z-20 bg-light-surface dark:bg-dark-surface py-gutter-xl sm:py-section"
    >
      <SectionHeader title="Experiences" />

      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <ExperienceTabs
          companies={experiencesData}
          activeCompanyIndex={activeCompanyIndex}
          onSelectCompany={handleSelectCompany}
        />

        {/* Split Content: swipes horizontally on Company Tab click */}
        <div
          id="exp-split-container"
          ref={splitContainerRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md sm:gap-gutter-lg overflow-hidden"
        >
          <ExperienceTimeline
            roles={activeRoles}
            activeRoleIndex={activeRoleIndex}
            onSelectRole={selectRoleIndex}
          />

          <ExperienceDetail
            role={activeRole}
            detailInnerRef={detailInnerRef}
          />
        </div>
      </div>
    </section>
  );
}

export default Experiences;
