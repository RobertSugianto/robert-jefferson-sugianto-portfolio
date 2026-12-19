import { formalPhoto } from '@assets/images';
import cn from '@utils/cn';

function AboutDetails({ data }) {
  return (
    <div className="w-full px-gutter-md sm:px-gutter-lg md:px-gutter-xl lg:px-16 grid grid-cols-1 md:grid-cols-12 gap-gutter-lg sm:gap-gutter-xl lg:gap-16 items-center">
      {/* Formal Portrait with 2px brand-gold border (on top on Phone/sm, right column on Tablet/Desktop) */}
      <div className="order-1 md:order-2 md:col-span-5 flex justify-center md:justify-end">
        <div className="overflow-hidden rounded-lg border-2 border-brand-gold p-gutter-xs bg-light-surface-container-lowest dark:bg-dark-surface-container transition-transform duration-card-hover ease-card-hover hover:scale-105">
          <img
            src={formalPhoto}
            alt="Robert Jefferson Sugianto Formal Portrait"
            className="w-52 h-64 sm:w-60 sm:h-76 md:w-60 md:h-80 lg:w-76 lg:h-[25rem] object-cover rounded"
          />
        </div>
      </div>

      {/* Bio + Personal Key-Value Details */}
      <div className="order-2 md:order-1 md:col-span-7 flex flex-col gap-gutter-sm sm:gap-gutter-md lg:gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-sm sm:text-headline-md md:text-headline-sm lg:text-headline-md text-light-primary dark:text-dark-primary">
            {data.greetingPrefix}{' '}
            <span className="text-light-secondary dark:text-dark-secondary">
              {data.highlightName}
            </span>
          </h3>
          <p className="font-body text-body-sm sm:text-body-md lg:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {data.bio}
          </p>
        </div>

        <dl className="grid grid-cols-12 gap-y-gutter-xs sm:gap-y-gutter-sm text-body-sm sm:text-body-md font-body pt-gutter-xs sm:pt-0">
          {data.details.map((item) => (
            <div key={item.label} className="contents">
              <dt className="col-span-4 sm:col-span-3 md:col-span-4 lg:col-span-3 font-label text-label-sm sm:text-label-md text-light-primary dark:text-dark-primary">
                <span className="sm:hidden">{item.mobileLabel || item.label}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </dt>
              <dd
                className={cn(
                  'col-span-8 sm:col-span-9 md:col-span-8 lg:col-span-9 text-light-on-surface-variant dark:text-dark-on-surface-variant',
                  item.tabular && 'tabular-nums',
                  item.breakAllOnMobile && 'break-all sm:break-normal'
                )}
              >
                : {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default AboutDetails;
