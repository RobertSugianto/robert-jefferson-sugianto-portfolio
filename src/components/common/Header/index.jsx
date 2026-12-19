import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import navigationData from '@assets/data/navigation.json';
import { logoHeader } from '@assets/images';
import ThemeToggle from '@components/common/ThemeToggle';

function Header({ isDark, onToggleDarkMode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleNavClick = (e, href) => {
    handleCloseDrawer();
    if (href === '#home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#home');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-20 lg:h-24 flex items-center justify-between gap-gutter-sm sm:gap-gutter-md lg:gap-gutter-lg">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-gutter-sm shrink-0"
        >
          <img
            src={logoHeader}
            alt="Robert Jefferson Sugianto Logo"
            className="h-32 sm:h-20 md:h-22 lg:h-32 w-auto object-contain rounded-sm dark:brightness-0 dark:invert"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-gutter-md lg:gap-gutter-lg"
        >
          {navigationData.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-label text-label-xs lg:text-label-md text-light-on-surface dark:text-dark-on-surface hover:text-light-secondary dark:hover:text-dark-secondary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md lg:gap-gutter-md">
          <ThemeToggle isDark={isDark} onToggle={onToggleDarkMode} />

          <button
            id="drawer-toggle"
            type="button"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-drawer"
            aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            {isDrawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isDrawerOpen && (
        <nav
          id="mobile-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden px-gutter-md sm:px-gutter-lg pb-gutter-md flex flex-col gap-gutter-xs border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30 bg-light-surface dark:bg-dark-surface"
        >
          {navigationData.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="py-gutter-xs font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:text-light-secondary dark:hover:text-dark-secondary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
