import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

export const About: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <section id="about" className="py-24 sm:py-32 bg-ivory text-chocolate-dark">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* 
            LEFT SIDE:
            [IMAGE PLACEHOLDER: UPLOAD CRAFTSMAN WORKING WITH WOOD PHOTO HERE]
            Target Asset: /assets/about-craftsman.webp
          */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none overflow-hidden rounded-sm bg-beige/30 shadow-md">
              <img
                src="/assets/about.webp"
                alt={t.alt_craftsman}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pl-4">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-chocolate">
                {t.heading}
              </h2>
            </div>

            <div className="space-y-5 text-chocolate/85 text-base sm:text-lg leading-relaxed font-light">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>

            <p className="text-chocolate/55 text-xs sm:text-sm italic font-light">
              {t.placeholderNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
