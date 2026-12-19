import useScrollReveal from '@hooks/common/useScrollReveal';
import cn from '@utils/cn';

function EducationItem({ education }) {
  const { elementRef, isVisible } = useScrollReveal({ threshold: 0.2 });
  const isRightContent = education.side === 'right';

  const detailsBlock = (alignClass) => (
    <div className={alignClass}>
      <h3 className="font-headline text-title-lg lg:text-headline-sm text-light-primary dark:text-dark-primary">
        {education.institution}
      </h3>
      <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {education.program}
      </p>
      {education.gpa && (
        <p className="font-label text-label-sm lg:text-label-md text-light-secondary dark:text-dark-secondary tabular-nums mt-gutter-xs">
          {education.gpa}
        </p>
      )}
    </div>
  );

  const periodBlock = (alignClass) => (
    <div className={cn('pt-gutter-xs', alignClass)}>
      <span className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
        {education.period}
      </span>
    </div>
  );

  return (
    <div
      ref={elementRef}
      className={cn(
        'edu-reveal relative z-10',
        isVisible && 'is-visible'
      )}
    >
      {/* Tablet & Desktop Centered Alternating Row */}
      <div className="hidden md:grid grid-cols-12 items-start gap-gutter-md">
        {isRightContent ? (
          <>
            {periodBlock('col-span-5 text-right')}
            <div className="col-span-2 flex flex-col items-center">
              <span className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-light-primary dark:bg-dark-primary border-2 lg:border-4 border-light-surface dark:border-dark-surface" />
            </div>
            {detailsBlock('col-span-5 text-left')}
          </>
        ) : (
          <>
            {detailsBlock('col-span-5 text-right')}
            <div className="col-span-2 flex flex-col items-center">
              <span className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-light-primary dark:bg-dark-primary border-2 lg:border-4 border-light-surface dark:border-dark-surface" />
            </div>
            {periodBlock('col-span-5 text-left')}
          </>
        )}
      </div>

      {/* Phone & Small Left-Rail Row */}
      <div className="md:hidden flex items-start gap-gutter-md sm:gap-gutter-lg">
        <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-light-primary dark:bg-dark-primary border-2 border-light-surface dark:border-dark-surface shrink-0 mt-gutter-xs" />
        <div>
          <span className="font-label text-label-sm sm:text-label-md text-light-secondary dark:text-dark-secondary tabular-nums">
            {education.period}
          </span>
          <h3 className="font-headline text-title-md sm:text-title-lg text-light-primary dark:text-dark-primary">
            {education.institution}
          </h3>
          <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {education.program}
            {education.gpa ? ` • ${education.gpa}` : ''}
          </p>
        </div>
      </div>
    </div>
  );
}

export default EducationItem;
