import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { BrandStory } from '../components/BrandStory';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { Services } from '../components/Services';
import { Craftsmanship } from '../components/Craftsmanship';
import { Contact } from '../components/Contact';

export const HomePage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        const timer = window.setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return () => window.clearTimeout(timer);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <main>
      {/* SECTION 02 — HERO / COMPANY INTRODUCTION */}
      <Hero />

      {/* SECTION 03 — ABOUT / GIỚI THIỆU */}
      <About />

      {/* SECTION 04 — COMPANY IMAGE / BRAND STORY */}
      <BrandStory />

      {/* SECTION 05 — PROJECTS / DỰ ÁN (Tủ 3D) */}
      <ProjectShowcase />

      {/* SECTION 06 — SERVICES / DỊCH VỤ OEM */}
      <Services />

      {/* SECTION 07 — CRAFTSMANSHIP / NGƯỜI THỢ */}
      <Craftsmanship />

      {/* SECTION 08 — CONTACT / LIÊN HỆ & CLIENTS SOCIAL PROOF */}
      <Contact />
    </main>
  );
};
