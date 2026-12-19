import cn from '@utils/cn';

function ExperienceTabs({ companies, activeCompanyIndex, onSelectCompany }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xs md:gap-gutter-sm lg:gap-gutter-md">
      {companies.map((item, idx) => {
        const isActive = idx === activeCompanyIndex;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectCompany(idx)}
            aria-pressed={isActive}
            className={cn(
              'rounded text-light-on-primary px-gutter-md py-gutter-sm lg:px-gutter-lg lg:py-gutter-md text-left transition cursor-pointer',
              isActive
                ? 'bg-brand-navy ring-2 ring-brand-gold'
                : 'bg-brand-navy/85 hover:bg-brand-navy'
            )}
          >
            <p className="font-title text-body-sm lg:text-title-md">
              {item.company}
            </p>
            <p className="font-body text-label-sm lg:text-body-sm text-light-secondary-container">
              <span className="md:inline lg:hidden">{item.shortType || item.type}</span>
              <span className="inline md:hidden lg:inline">{item.type}</span>
            </p>
          </button>
        );
      })}
    </div>
  );
}

export default ExperienceTabs;
