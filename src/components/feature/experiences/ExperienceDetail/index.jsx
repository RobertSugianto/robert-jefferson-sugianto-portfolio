import images from '@assets/images';

const GALLERY_ALTS = {
  exp1: 'Event collaboration',
  exp2: 'Event documentation',
  exp3: 'Team leadership',
};

function ExperienceDetail({ role, detailInnerRef }) {
  const galleryKeys = role.gallery || ['exp1', 'exp2', 'exp3'];

  return (
    <div className="md:col-span-7 lg:col-span-8 rounded-lg bg-light-surface-container-highest dark:bg-dark-surface-container p-gutter-md sm:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between overflow-hidden md:min-h-[21.25rem] lg:min-h-[26.25rem]">
      <div
        id="exp-detail-inner"
        ref={detailInnerRef}
        className="flex flex-col justify-between gap-gutter-md sm:gap-gutter-lg lg:gap-gutter-xl h-full"
      >
        <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
          <h3
            id="exp-role-title"
            className="font-headline text-title-md sm:text-title-lg lg:text-headline-sm text-light-primary dark:text-dark-primary"
          >
            {role.detailTitle || role.title}
          </h3>
          <p
            id="exp-role-desc"
            className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty"
          >
            {role.description}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-gutter-xs sm:gap-gutter-sm lg:gap-gutter-md">
          {galleryKeys.map((imgKey) => (
            <img
              key={imgKey}
              src={images[imgKey]}
              alt={GALLERY_ALTS[imgKey] || role.title}
              className="w-full h-20 sm:h-28 md:h-24 lg:h-32 object-cover rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExperienceDetail;
