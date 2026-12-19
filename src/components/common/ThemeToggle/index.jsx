import { Moon, Sun } from 'lucide-react';
import cn from '@utils/cn';

function ThemeToggle({ isDark, onToggle, className }) {
  return (
    <button
      id="theme-toggle"
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={onToggle}
      className={cn(
        'relative inline-flex items-center w-14 h-8 rounded-full bg-brand-navy text-light-on-primary border border-light-outline-variant dark:border-dark-outline p-gutter-xs transition duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue shrink-0 cursor-pointer',
        className
      )}
    >
      <span
        id="theme-thumb"
        className={cn(
          'inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-surface-container-lowest text-brand-navy transition-transform duration-state-change',
          isDark ? 'translate-x-6' : 'translate-x-0'
        )}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}

export default ThemeToggle;
