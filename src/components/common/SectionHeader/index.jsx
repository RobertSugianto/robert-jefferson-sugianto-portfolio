import cn from '@utils/cn';

function SectionHeader({ title, className }) {
  return (
    <div
      className={cn(
        'w-full px-gutter-md sm:px-gutter-lg md:px-gutter-xl lg:px-12 mb-gutter-md sm:mb-gutter-lg lg:mb-gutter-xl flex items-center gap-gutter-sm sm:gap-gutter-md',
        className
      )}
    >
      <span className="w-8 sm:w-10 md:w-12 lg:w-16 h-0.5 bg-light-primary dark:bg-dark-primary" />
      <h2 className="font-display text-headline-md text-light-primary dark:text-dark-primary shrink-0">
        {title}
      </h2>
      <span className="flex-1 h-0.5 bg-light-primary dark:bg-dark-primary" />
    </div>
  );
}

export default SectionHeader;
