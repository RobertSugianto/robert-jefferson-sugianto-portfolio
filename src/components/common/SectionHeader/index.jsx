import cn from '@utils/cn';

function SectionHeader({ title, className }) {
  return (
    <div
      className={cn(
        'max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl mb-gutter-md md:mb-gutter-lg lg:mb-gutter-xl flex items-center gap-gutter-sm md:gap-gutter-md',
        className
      )}
    >
      <span className="w-8 md:w-12 lg:w-16 h-0.5 bg-light-primary dark:bg-dark-primary" />
      <h2 className="font-display text-headline-md text-light-primary dark:text-dark-primary shrink-0">
        {title}
      </h2>
      <span className="flex-1 h-0.5 bg-light-primary dark:bg-dark-primary" />
    </div>
  );
}

export default SectionHeader;
