import heroData from '@assets/data/hero.json';
import { heroPhoto } from '@assets/images';
import HeroActions from '@components/feature/hero/HeroActions';

function Hero({ heroLayerRef }) {
  return (
    <section
      id="home"
      className="sticky top-20 lg:top-24 z-0 overflow-hidden bg-light-surface dark:bg-dark-surface transition-colors"
    >
      <div
        id="hero-parallax-layer"
        ref={heroLayerRef}
        className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-lg sm:py-gutter-xl transition-[filter,transform,opacity] duration-state-change will-change-[filter,transform]"
      >
        {/* Tablet & Desktop 12-Column Split */}
        <div className="hidden md:grid grid-cols-12 items-center gap-gutter-lg lg:gap-gutter-xl min-h-[540px] lg:min-h-[760px]">
          <div className="col-span-5 flex justify-center lg:justify-start">
            <img
              src={heroPhoto}
              alt="Robert Jefferson Sugianto"
              className="w-full max-w-xs lg:max-w-md h-auto object-contain rounded-lg"
            />
          </div>

          <div className="col-span-7 flex flex-col items-end text-right gap-gutter-md lg:gap-gutter-lg">
            <div className="flex flex-col items-end gap-gutter-sm lg:gap-gutter-md">
              <h1 className="font-display text-display-xl-tablet lg:text-display-xl tracking-tight text-light-primary dark:text-dark-primary select-none">
                {heroData.title}
              </h1>
              <div className="flex flex-col items-end gap-gutter-sm max-w-lg">
                <p className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-secondary dark:text-dark-secondary">
                  {heroData.role}
                </p>
                <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {heroData.tagline}
                </p>
              </div>
            </div>

            <HeroActions actions={heroData.actions} />
          </div>
        </div>

        {/* Phone & Small Centered Stack */}
        <div className="md:hidden flex flex-col items-center text-center gap-gutter-md sm:gap-gutter-lg">
          <h1 className="font-display text-display-xl-mobile sm:text-display-lg tracking-tight text-light-primary dark:text-dark-primary select-none">
            {heroData.title}
          </h1>
          <p className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-secondary dark:text-dark-secondary">
            {heroData.role}
          </p>
          <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-xs sm:max-w-md">
            {heroData.tagline}
          </p>
          <img
            src={heroPhoto}
            alt="Robert Jefferson Sugianto"
            className="w-56 sm:w-64 h-auto object-contain rounded-lg"
          />
          <HeroActions actions={heroData.actions} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
