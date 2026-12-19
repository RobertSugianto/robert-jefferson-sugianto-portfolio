import cn from '@utils/cn';

function Field({
  id,
  name,
  label,
  type = 'text',
  placeholder,
  rows = 3,
  value,
  onChange,
  required = false,
  showLabel = true,
  className,
}) {
  const inputClasses =
    'w-full rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface px-gutter-md py-gutter-xs md:py-gutter-sm text-body-sm border border-light-outline-variant focus:outline-none focus:ring-2 focus:ring-brand-blue';

  return (
    <label htmlFor={id} className={cn('flex flex-col gap-gutter-xs', className)}>
      <span
        className={cn(
          'font-label text-label-md text-light-on-primary',
          !showLabel && 'sr-only'
        )}
      >
        {label}
      </span>
      {type === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={inputClasses}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={inputClasses}
        />
      )}
    </label>
  );
}

export default Field;
