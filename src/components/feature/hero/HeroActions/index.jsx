import Button from '@components/common/Button';
import Icon from '@components/common/Icon';

function HeroActions({ actions }) {
  return (
    <div className="flex items-center justify-center lg:justify-end gap-gutter-md md:pt-gutter-sm lg:pt-gutter-md">
      {actions.map((action) => (
        <Button
          key={action.id}
          href={action.href}
          external={action.external}
          variant={action.variant}
          aria-label={action.label}
          className="w-12 h-12 lg:w-14 lg:h-14 rounded"
        >
          <Icon
            name={action.icon}
            className="w-5 h-5 lg:w-6 lg:h-6"
            aria-hidden="true"
          />
        </Button>
      ))}
    </div>
  );
}

export default HeroActions;
