import cn from '@utils/cn';

function ExperienceTimeline({ roles, activeRoleIndex, onSelectRole }) {
  return (
    <div className="md:col-span-5 lg:col-span-4 rounded-lg bg-light-surface-container-highest dark:bg-dark-surface-container p-gutter-md sm:p-gutter-lg md:p-gutter-md lg:p-gutter-lg">
      <div
        id="exp-timeline-list"
        className="relative flex flex-col gap-gutter-xs sm:gap-gutter-sm"
      >
        {roles.length > 1 && (
          <span
            aria-hidden="true"
            className="absolute left-2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-light-primary dark:bg-dark-primary"
          />
        )}

        {roles.map((role, idx) => {
          const isActive = idx === activeRoleIndex;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => onSelectRole(idx)}
              aria-pressed={isActive}
              className={cn(
                'relative z-10 flex items-center gap-gutter-sm w-full text-left rounded pr-gutter-sm lg:pr-gutter-md py-gutter-xs lg:py-gutter-sm transition cursor-pointer',
                isActive
                  ? 'border border-light-primary dark:border-dark-primary bg-brand-gold/25'
                  : 'border border-transparent hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container-high/60'
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'w-4 h-4 rounded-full shrink-0 border-2 border-light-surface dark:border-dark-surface transition-colors',
                  isActive
                    ? 'bg-brand-gold'
                    : 'bg-light-primary dark:bg-dark-primary'
                )}
              />
              <span className="min-w-0 flex-1">
                <span className="block font-title text-label-sm lg:text-label-md text-light-primary dark:text-dark-primary">
                  {role.title}
                </span>
                <span className="block font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {role.date}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ExperienceTimeline;
