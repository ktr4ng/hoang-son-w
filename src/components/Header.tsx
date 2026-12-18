import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

interface NavItem {
  id: string;
  label: string;
  isRoute?: boolean;
  path: string;
}

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { lang, setLang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const t = translations[lang].nav;

  // On pages other than home (e.g. /products), or when scrolled down on home, header should be light with dark text
  const isLightHeader = location.pathname !== '/' || isScrolled;

  const leftNavLinks: NavItem[] = [
    { id: 'about', label: t.about, path: '#about' },
    { id: 'products', label: t.products, isRoute: true, path: '/products' },
    { id: 'projects', label: t.projects, path: '#projects' },
  ];

  const rightNavLinks: NavItem[] = [
    { id: 'services', label: t.services, path: '#services' },
    { id: 'clients', label: t.clients, path: '#clients' },
    { id: 'contact', label: t.contact, path: '#contact' },
  ];

  const navLinks: NavItem[] = [...leftNavLinks, ...rightNavLinks];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 30);

      if (location.pathname !== '/') {
        setActiveSection('');
        return;
      }

      // When at the top (in Hero section), no section should be active
      if (scrollY < 200) {
        setActiveSection('');
        return;
      }

      const sections = ['about', 'projects', 'services', 'clients', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [location.pathname]);

  const handleNavClick = (link: NavItem) => {
    setMobileMenuOpen(false);

    if (link.isRoute) {
      if (location.pathname === link.path) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(link.path);
      }
      return;
    }

    // It's a hash anchor to the home page sections
    if (location.pathname === '/') {
      const target = document.querySelector(link.path);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/' + link.path);
    }
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#contact');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-ivory/95 backdrop-blur-md shadow-xs border-b border-beige/40 py-2.5 sm:py-3 text-chocolate'
          : 'bg-transparent py-4 sm:py-5 text-ivory'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 min-[360px]:px-6 sm:px-8 lg:px-12 flex items-center justify-between">

        {/* ── DESKTOP LUXURY ATELIER LAYOUT (NATURAL HARMONIC GAPS) ── */}
        <div className="hidden lg:flex items-center w-full">
          {/* Left: Brand Identity (Emblem Logo + Typography) */}
          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-3 group focus:outline-none shrink-0"
            aria-label="HOÀNG SƠN Furniture"
          >
            <img
              src="/assets/logo-hs.png"
              alt="Hoàng Sơn Logo"
              className={`h-10 lg:h-11 xl:h-12 w-auto object-contain transition-all duration-300 ${
                !isLightHeader ? 'bg-ivory/95 rounded-md p-1 shadow-sm' : ''
              }`}

            />
            <div className="flex flex-col text-left">
              <span className="font-serif text-lg lg:text-xl xl:text-2xl font-medium tracking-[0.1em] uppercase leading-none">
                HOÀNG SƠN
              </span>
              <span className="text-[8.5px] lg:text-[9px] xl:text-[10px] tracking-[0.16em] uppercase opacity-75 font-normal mt-1 leading-none">
                {t.sublogo}
              </span>
            </div>
          </Link>

          {/* Navigation Menu (Natural Proportional Gap from Brand) */}
          <nav className="flex items-center space-x-3 xl:space-x-4 2xl:space-x-6 ml-4 xl:ml-6 2xl:ml-8">
            {navLinks.map((link) => {
              const isActive = link.isRoute
                ? location.pathname === link.path
                : (location.pathname === '/' && activeSection === link.id);

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className={`py-1 text-[11px] xl:text-xs uppercase tracking-[0.08em] xl:tracking-[0.1em] 2xl:tracking-[0.16em] font-medium transition-colors duration-200 relative cursor-pointer whitespace-nowrap ${
                    isActive
                      ? isLightHeader
                        ? 'text-chocolate font-semibold border-b-2 border-chocolate'
                        : 'text-beige font-semibold border-b-2 border-beige'
                      : isLightHeader
                      ? 'text-chocolate/75 hover:text-chocolate'
                      : 'text-ivory/85 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Language Switcher + CTA Button (Guaranteed Spacing from Nav) */}
          <div className="flex items-center justify-end space-x-3 xl:space-x-4 ml-auto pl-4 xl:pl-6 shrink-0">
            {/* Language Toggle */}
            <div
              className={`inline-flex items-center p-0.5 rounded-full border text-[11px] font-medium transition-colors shrink-0 whitespace-nowrap ${
                isLightHeader
                  ? 'border-chocolate/25 bg-chocolate/5 text-chocolate'
                  : 'border-ivory/30 bg-black/25 text-ivory'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-2 py-0.5 rounded-full transition-all duration-200 cursor-pointer ${
                  lang === 'vi'
                    ? isLightHeader
                      ? 'bg-chocolate text-white shadow-xs font-semibold'
                      : 'bg-ivory text-chocolate font-semibold shadow-xs'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                VI
              </button>
              <span className="opacity-30">|</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded-full transition-all duration-200 cursor-pointer ${
                  lang === 'en'
                    ? isLightHeader
                      ? 'bg-chocolate text-white shadow-xs font-semibold'
                      : 'bg-ivory text-chocolate font-semibold shadow-xs'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                EN
              </button>
            </div>

            {/* CTA Button */}
            <button
              type="button"
              onClick={handleCtaClick}
              className={`hidden xl:inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-1.5 xl:py-2 text-[11px] xl:text-xs font-medium tracking-wide uppercase transition-all duration-200 rounded-sm border cursor-pointer whitespace-nowrap shrink-0 ${
                isLightHeader
                  ? 'border-chocolate text-chocolate hover:bg-chocolate hover:text-ivory'
                  : 'border-ivory/80 text-ivory hover:bg-ivory hover:text-chocolate'
              }`}
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ── MOBILE VIEW (< lg) ── */}
        <div className="flex lg:hidden items-center justify-between w-full">
          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 min-[360px]:gap-2.5 min-w-0 group focus:outline-none"
            aria-label="HOÀNG SƠN Furniture"
          >
            <img
              src="/assets/logo-hs.png"
              alt="Hoàng Sơn Furniture"
              className={`${
                isLightHeader ? 'h-8 min-[360px]:h-10' : 'h-9 min-[360px]:h-11'
              } w-auto shrink-0 object-contain transition-all duration-300 ${
                !isLightHeader ? 'bg-ivory/95 rounded-md p-1 shadow-sm' : ''
              }`}
            />
            <div className="flex flex-col text-left min-w-0">
              <span className="font-serif text-base min-[360px]:text-lg font-medium tracking-wide min-[360px]:tracking-wider uppercase leading-none whitespace-nowrap">
                HOÀNG SƠN
              </span>
              <span className="hidden min-[360px]:block text-[8.5px] tracking-wider whitespace-nowrap uppercase opacity-75 font-normal mt-0.5 leading-none">
                {t.sublogo}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 min-[360px]:gap-2.5 shrink-0">
            <div className={`inline-flex items-center p-0.5 rounded-full border text-[11px] font-medium ${
              isLightHeader
                ? 'border-chocolate/20 bg-chocolate/5 text-chocolate'
                : 'border-ivory/30 bg-black/30 text-ivory'
            }`}>
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-2 py-0.5 rounded-full ${
                  lang === 'vi'
                    ? isLightHeader
                      ? 'bg-chocolate text-white font-semibold'
                      : 'bg-ivory text-chocolate font-semibold'
                    : 'opacity-70'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded-full ${
                  lang === 'en'
                    ? isLightHeader
                      ? 'bg-chocolate text-white font-semibold'
                      : 'bg-ivory text-chocolate font-semibold'
                    : 'opacity-70'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 focus:outline-none transition-colors ${
                isLightHeader ? 'text-chocolate' : 'text-ivory'
              }`}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto bg-ivory text-chocolate border-b border-beige/40 px-6 pt-4 pb-6 shadow-xl animate-fade-in">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = link.isRoute
                ? location.pathname === link.path
                : (location.pathname === '/' && activeSection === link.id);

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className={`text-left py-2.5 text-base border-b border-beige/30 transition-colors ${
                    isActive ? 'font-semibold text-chocolate' : 'hover:text-olive'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 flex flex-col gap-2.5">
              <div className="flex items-center justify-between py-2 border-b border-beige/30 text-xs">
                <span className="text-chocolate/70 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  Ngôn ngữ / Language:
                </span>
                <div className="inline-flex items-center p-0.5 rounded-full border border-chocolate/20 bg-chocolate/5">
                  <button
                    type="button"
                    onClick={() => setLang('vi')}
                    className={`px-3 py-1 rounded-full ${lang === 'vi' ? 'bg-chocolate text-white font-semibold' : 'text-chocolate/70'}`}
                  >
                    Tiếng Việt
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-3 py-1 rounded-full ${lang === 'en' ? 'bg-chocolate text-white font-semibold' : 'text-chocolate/70'}`}
                  >
                    English
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCtaClick}
                className="block text-center w-full py-3 bg-chocolate text-ivory text-xs font-medium uppercase tracking-wider rounded-sm hover:bg-chocolate-light transition-colors"
              >
                {t.cta}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
