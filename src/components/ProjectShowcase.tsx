import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';
// Three.js is only downloaded when the visitor scrolls near this section.
const Cabinet = lazy(() => import('./Projects').then((m) => ({ default: m.Projects })));

class CabinetBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error('Cabinet preview unavailable:', error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// The page stays usable while WebGL loads, or when the browser cannot run it.
export const ProjectShowcase: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '400px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const gallery = (
    <section className="py-24 bg-ivory text-chocolate">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <h2 className="font-serif text-3xl sm:text-5xl">{t.heading}</h2>
        <p className="mt-4 max-w-3xl text-chocolate/75">{t.sub}</p>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {t.items.map((item) => (
            <a key={item.id} href={item.image} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-chocolate">
              <img src={item.image} alt={item.title} loading="lazy" className="w-full aspect-square object-cover rounded-sm" />
              <p className="mt-3 text-sm group-hover:underline">{item.title}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div id="projects" ref={sectionRef} className="scroll-mt-24 min-h-[660px]">
      {nearViewport ? (
        <CabinetBoundary fallback={gallery}>
          <Suspense fallback={gallery}>
            <Cabinet />
          </Suspense>
        </CabinetBoundary>
      ) : gallery}
    </div>
  );
};
