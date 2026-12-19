import footerData from '@assets/data/footer.json';
import navigationData from '@assets/data/navigation.json';
import { logoFooter } from '@assets/images';
import ContactForm from '@components/feature/contact/ContactForm';

function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-20 bg-brand-navy text-light-on-primary"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-xl lg:py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Column 1: Contact Me Form */}
        <ContactForm config={footerData} />

        {/* Mobile Bottom Row / Tablet & Desktop Columns 2 & 3 */}
        <div className="md:contents flex items-center justify-between gap-gutter-md">
          {/* Column 2: Centered Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex-1 md:col-span-4 flex flex-col items-center justify-center text-center gap-gutter-xs lg:gap-gutter-sm h-full"
          >
            {navigationData.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-body text-label-sm md:text-body-sm text-light-secondary-container hover:text-light-on-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Column 3: Enlarged Monogram Logo */}
          <div className="md:col-span-3 flex justify-center md:justify-end items-center">
            <img
              src={logoFooter}
              alt="Robert Jefferson Sugianto Monogram"
              className="w-36 md:w-48 lg:w-64 h-auto rounded object-contain"
            />
          </div>
        </div>
      </div>

      {/* Gold Copyright Strip */}
      <div className="bg-brand-gold text-brand-navy py-gutter-xs">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex items-center justify-center gap-gutter-lg lg:gap-gutter-xl text-label-sm font-label">
          <span>{footerData.copyright}</span>
          <span className="tabular-nums">{footerData.version}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
