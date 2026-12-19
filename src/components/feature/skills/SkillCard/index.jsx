import Icon from '@components/common/Icon';

function SkillCard({ skill, ariaHidden = false }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="w-56 h-20 sm:w-60 sm:h-24 md:w-64 md:h-24 lg:w-72 lg:h-28 shrink-0 rounded-lg bg-brand-cyan/85 dark:bg-dark-primary-container px-gutter-md lg:px-gutter-lg flex items-center gap-gutter-sm lg:gap-gutter-md text-brand-navy dark:text-dark-on-primary-container select-none"
    >
      <Icon
        name={skill.icon}
        className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 shrink-0"
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p className="font-title text-body-sm sm:text-title-md truncate">
          {skill.title}
        </p>
        <p className="font-body text-label-sm sm:text-body-sm truncate">
          {skill.category}
        </p>
      </div>
    </div>
  );
}

export default SkillCard;
