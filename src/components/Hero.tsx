import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

export const Hero: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-chocolate-dark text-ivory">
      {/* 1. FULLPAGE BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/homepage-team.webp"
          alt="Tập thể xưởng mộc và nhà máy sản xuất đồ gỗ Hoàng Sơn"
          className="w-full h-full object-cover object-[center_65%] sm:object-[center_60%]"
          loading="eager"
        />
        {/* Gradient đổ từ trên xuống: đậm ở trên để nổi bật chữ & header, mờ dần về trong suốt xuống phía dưới để ảnh sáng rõ */}
        <div className="absolute inset-0 bg-gradient-to-b from-chocolate-darker/90 via-chocolate-dark/40 to-transparent pointer-events-none" />
      </div>

      {/* 2. TOP-RIGHT CONTENT BLOCK (Tucked into top-right sky/roof, exactly matching user mockup) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-28 sm:pt-34 lg:pt-40 flex justify-end">
        <div className="w-full max-w-4xl lg:max-w-5xl text-ivory space-y-3 sm:space-y-3.5 text-right">
          {/* Main heading - Unified, cohesive, solid typography without disjointed font shifts */}
          <h1 className="font-display text-[28px] sm:text-[34px] md:text-[40px] lg:text-[46px] xl:text-[50px] font-normal leading-[1.25] text-ivory drop-shadow-md tracking-[0.01em]">
            <span className="sm:whitespace-nowrap">{t.h1_main}</span> <br className="hidden sm:inline" />
            <span className="sm:whitespace-nowrap">{t.h1_italic}</span>
          </h1>

          {/* Supporting text - Wide bar right under title matching user's description box */}
          <p className="text-xs sm:text-sm md:text-base lg:text-[17px] text-ivory/95 font-light leading-relaxed drop-shadow-sm">
            {t.sub}
          </p>

          {/* Action buttons */}
          <div className="pt-1.5 flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
            <a
              href="#projects"
              className="px-5 py-2.5 bg-beige text-chocolate-darker text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-white transition-colors duration-200 shadow-md"
            >
              {t.btn_projects}
            </a>
            <a
              href="#services"
              className="px-5 py-2.5 border border-ivory/70 text-ivory text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-ivory/15 transition-colors duration-200 backdrop-blur-sm"
            >
              {t.btn_services}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
