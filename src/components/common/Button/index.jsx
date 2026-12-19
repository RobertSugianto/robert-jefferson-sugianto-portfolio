import cn from '@utils/cn';

const VARIANT_CLASSES = {
  primary:
    'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary hover:opacity-90',
  navy: 'bg-brand-navy text-light-on-primary hover:opacity-90',
  blue: 'bg-brand-blue text-light-on-primary hover:opacity-90',
  gold: 'bg-brand-gold text-light-primary hover:scale-105 active:scale-95',
  neutral:
    'bg-light-surface-container-highest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface hover:scale-105 active:scale-95',
  secondary:
    'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary hover:scale-105 active:scale-95',
};

function Button({
  href,
  type = 'button',
  variant = 'primary',
  external = false,
  className,
  children,
  ...props
}) {
  const baseClasses = cn(
    'inline-flex items-center justify-center transition duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    className
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClasses}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={baseClasses} {...props}>
      {children}
    </button>
  );
}

export default Button;
