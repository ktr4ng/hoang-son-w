import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const tNav = translations[lang].nav;
  const tFooter = translations[lang].footer;
  const tContact = translations[lang].contact;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: tNav.about, path: '#about' },
    { label: tNav.products, path: '/products', isRoute: true },
    { label: tNav.projects, path: '#projects' },
    { label: tNav.services, path: '#services' },
    { label: tNav.contact, path: '#contact' },
    { label: tNav.clients, path: '#clients' },
  ];

  const handleNavClick = (link: { label: string; path: string; isRoute?: boolean }) => {
    if (link.isRoute) {
      if (location.pathname === link.path) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(link.path);
      }
      return;
    }

    if (location.pathname === '/') {
      const target = document.querySelector(link.path);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/' + link.path);
    }
  };

  return (
    <footer className="bg-chocolate text-ivory pt-16 pb-12 border-t border-ivory/15">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-ivory/15">
          {/* Brand & Description */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" onClick={scrollToTop} className="flex items-center gap-3.5 group focus:outline-none">
              <img loading="lazy"
                src="/assets/logo-hs.png"
                alt="Hoàng Sơn Logo"
                className="h-12 sm:h-14 w-auto object-contain bg-ivory rounded-md p-1.5"
              />
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-semibold tracking-wider uppercase text-ivory">
                  HOÀNG SƠN
                </span>
                <p className="text-xs uppercase tracking-widest text-beige mt-1">
                  {lang === 'vi' ? 'Xưởng mộc & Sản xuất nội thất' : 'Woodworking & Furniture Manufacturing'}
                </p>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-wider text-beige font-medium">
              {tFooter.nav_title}
            </p>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link)}
                    className="text-ivory/75 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-wider text-beige font-medium">
              {tFooter.contact_title}
            </p>
            <div className="space-y-2 text-xs text-ivory/75 font-light leading-relaxed">
              <p>
                <strong className="text-ivory font-medium">{lang === 'vi' ? 'Doanh nghiệp:' : 'Company:'}</strong> {tContact.company_name}
              </p>
              <p>
                <strong className="text-ivory font-medium">{lang === 'vi' ? 'Địa chỉ:' : 'Address:'}</strong> {tContact.factory_address_val}
              </p>
              <p>
                <strong className="text-ivory font-medium">{lang === 'vi' ? 'Điện thoại:' : 'Phone:'}</strong>{' '}
                <a href="tel:+842743731636" className="hover:text-white hover:underline transition-colors">
                  +84 274 3731 636
                </a>
              </p>
              <p>
                <strong className="text-ivory font-medium">Email:</strong>{' '}
                <a href="mailto:info@hoangsonfurniture.com" className="hover:text-white hover:underline transition-colors">
                  info@hoangsonfurniture.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/50 gap-4">
          <p>© {new Date().getFullYear()} HOÀNG SƠN {lang === 'vi' ? 'Furniture. Bảo lưu mọi quyền.' : 'Wood Manufacturing. All rights reserved.'}</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-beige hover:text-white transition-colors uppercase tracking-wider cursor-pointer"
            aria-label={tFooter.back_to_top}
          >
            <span>{tFooter.back_to_top}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
