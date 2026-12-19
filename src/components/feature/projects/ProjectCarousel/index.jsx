import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@components/common/Button';
import Icon from '@components/common/Icon';
import cn from '@utils/cn';

function ProjectCarousel({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCenterHovered, setIsCenterHovered] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const total = projects.length;
  const activeProject = projects[activeIndex];
  const prevProject = projects[(activeIndex - 1 + total) % total];
  const nextProject = projects[(activeIndex + 1) % total];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelectDot = (idx) => {
    setActiveIndex(idx);
  };

  return (
    <>
      {/* Small, Tablet & Desktop 3-Card Stage */}
      <div className="hidden sm:block w-full overflow-hidden py-gutter-xs md:py-gutter-sm">
        <div
          id="proj-carousel-stage"
          className={cn(
            'proj-carousel-stage-desktop w-full flex items-center justify-center gap-gutter-sm md:gap-gutter-md transition-all duration-card-hover',
            isCenterHovered && 'is-center-hovered'
          )}
        >
          {/* Left Darkened Side Card */}
          <button
            id="proj-prev-btn"
            type="button"
            onClick={handlePrev}
            aria-label={`Move previous project (${prevProject.title}) to center`}
            className="proj-side-card relative w-64 md:w-80 lg:w-full lg:max-w-lg shrink-0 rounded-lg overflow-hidden bg-brand-cyan/90 dark:bg-dark-primary-container flex items-center justify-center transition-all duration-card-hover hover:brightness-110 cursor-pointer"
          >
            <Icon
              name={prevProject.icon}
              className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-brand-navy dark:text-dark-on-primary-container"
              aria-hidden="true"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-brand-navy/65" />
          </button>

          {/* Center Featured Project Card (widens leaving only padding on hover) */}
          <div
            id="proj-center-card"
            onMouseEnter={() => setIsCenterHovered(true)}
            onMouseLeave={() => setIsCenterHovered(false)}
            onClick={(e) => {
              if (!e.target.closest('a')) {
                setIsCenterHovered((prev) => !prev);
              }
            }}
            className="proj-center-card-desktop relative shrink-0 rounded-lg overflow-hidden bg-transparent border-0 flex items-center gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl transition-all duration-card-hover cursor-pointer"
          >
            {/* Cyan Preview Box: full card at rest with no text, 1:1 square on hover */}
            <div
              id="proj-preview-box"
              className="proj-preview-box-desktop relative z-10 w-full h-full shrink-0 rounded-lg bg-brand-cyan/90 dark:bg-dark-primary-container p-gutter-md md:p-gutter-lg lg:p-gutter-xl flex items-center justify-center transition-all duration-card-hover"
            >
              <Icon
                name={activeProject.icon}
                className="w-10 h-10 md:w-12 md:h-12 lg:w-20 lg:h-20 text-brand-navy dark:text-dark-on-primary-container"
                aria-hidden="true"
              />
            </div>

            {/* Right-side Hover Details over Blurred Parallax */}
            <div
              id="proj-hover-details"
              className="proj-hover-details-desktop flex-1 min-w-0 py-gutter-sm md:py-gutter-md lg:py-gutter-lg flex flex-col justify-center gap-gutter-xs md:gap-gutter-sm lg:gap-gutter-md opacity-0 translate-x-4 lg:translate-x-6 pointer-events-none transition-all duration-card-hover"
            >
              <p
                id="proj-stack-hover"
                className="font-label text-label-sm lg:text-label-md text-light-secondary dark:text-dark-secondary"
              >
                {activeProject.stack}
              </p>
              <h3
                id="proj-title-hover"
                className="font-display text-title-md md:text-title-lg lg:text-headline-md text-light-primary dark:text-dark-primary"
              >
                {activeProject.title}
              </h3>
              <p
                id="proj-desc-hover"
                className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty"
              >
                {activeProject.description}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs">
                <Button
                  href={activeProject.primaryAction.href}
                  variant="primary"
                  className="px-gutter-md py-gutter-xs lg:px-gutter-xl lg:py-gutter-sm rounded font-label text-label-sm lg:text-label-lg"
                >
                  {activeProject.primaryAction.label}
                </Button>
                <Button
                  href={activeProject.secondaryAction.href}
                  variant="navy"
                  className="px-gutter-md py-gutter-xs lg:px-gutter-xl lg:py-gutter-sm rounded font-label text-label-sm lg:text-label-lg"
                >
                  {activeProject.secondaryAction.label}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Darkened Side Card */}
          <button
            id="proj-next-btn"
            type="button"
            onClick={handleNext}
            aria-label={`Move next project (${nextProject.title}) to center`}
            className="proj-side-card relative w-64 md:w-80 lg:w-full lg:max-w-lg shrink-0 rounded-lg overflow-hidden bg-brand-cyan/90 dark:bg-dark-primary-container flex items-center justify-center transition-all duration-card-hover hover:brightness-110 cursor-pointer"
          >
            <Icon
              name={nextProject.icon}
              className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-brand-navy dark:text-dark-on-primary-container"
              aria-hidden="true"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-brand-navy/65" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div
          id="proj-dots"
          className="flex items-center justify-center gap-gutter-sm mt-gutter-md lg:mt-gutter-lg"
        >
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => handleSelectDot(idx)}
              aria-label={`Project ${idx + 1}: ${project.title}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={cn(
                'w-3 h-3 rounded-full transition-transform cursor-pointer',
                idx === activeIndex
                  ? 'bg-light-primary dark:bg-dark-primary scale-125'
                  : 'bg-light-outline-variant dark:bg-dark-outline-variant hover:scale-110'
              )}
            />
          ))}
        </div>
      </div>

      {/* Phone Single-Card Carousel */}
      <div className="sm:hidden px-gutter-md flex flex-col gap-gutter-md">
        <div className="w-full">
          <div
            onMouseEnter={() => setIsMobileExpanded(true)}
            onMouseLeave={() => setIsMobileExpanded(false)}
            onClick={(e) => {
              if (!e.target.closest('a')) {
                setIsMobileExpanded((prev) => !prev);
              }
            }}
            className="w-full flex flex-col cursor-pointer"
          >
            <div className="w-full aspect-video rounded-lg bg-brand-cyan/90 dark:bg-dark-primary-container flex items-center justify-center transition-all duration-card-hover">
              <Icon
                name={activeProject.icon}
                className="w-10 h-10 text-brand-navy dark:text-dark-on-primary-container"
                aria-hidden="true"
              />
            </div>

            <div
              className={cn(
                'overflow-hidden flex flex-col gap-gutter-xs transition-all duration-card-hover',
                isMobileExpanded
                  ? 'max-h-[32rem] opacity-100 mt-3 pointer-events-auto'
                  : 'max-h-0 opacity-0 pointer-events-none'
              )}
            >
              <p className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                {activeProject.stack}
              </p>
              <h3 className="font-display text-title-md text-light-primary dark:text-dark-primary">
                {activeProject.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {activeProject.description}
              </p>
              <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                <Button
                  href={activeProject.primaryAction.href}
                  variant="primary"
                  className="px-gutter-md py-gutter-xs rounded font-label text-label-sm"
                >
                  {activeProject.primaryAction.label}
                </Button>
                <Button
                  href={activeProject.secondaryAction.href}
                  variant="navy"
                  className="px-gutter-md py-gutter-xs rounded font-label text-label-sm"
                >
                  {activeProject.secondaryAction.mobileLabel ||
                    activeProject.secondaryAction.label}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-navy text-light-on-primary hover:opacity-90 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center justify-center gap-gutter-sm">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => handleSelectDot(idx)}
                aria-label={`Project ${idx + 1}: ${project.title}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={cn(
                  'w-2.5 h-2.5 rounded-full transition-transform cursor-pointer',
                  idx === activeIndex
                    ? 'bg-light-primary dark:bg-dark-primary scale-125'
                    : 'bg-light-outline-variant dark:bg-dark-outline-variant'
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-navy text-light-on-primary hover:opacity-90 transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}

export default ProjectCarousel;
