import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

export const Craftsmanship: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].craftsmanship;

  return (
    <section className="relative w-full py-24 sm:py-32 bg-chocolate text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            {/* Heading */}
            <h2 className="font-serif text-[1.9rem] min-[400px]:text-4xl sm:text-5xl lg:text-[2.5rem] xl:text-5xl font-normal leading-[1.15] text-ivory">
              {lang === 'vi' ? 'Tận tâm' : 'We care'} <br />
              <span className="italic font-normal text-beige min-[390px]:whitespace-nowrap">
                {lang === 'vi' ? 'từ đôi bàn tay vàng' : 'with our golden hands'}
              </span>
            </h2>

            {/* Content */}
            <div className="space-y-4 text-ivory/85 text-base sm:text-lg font-light leading-relaxed max-w-xl">
              <p>{t.quote_lead}</p>
              <p>{t.p1}</p>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-beige text-chocolate-darker text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-white transition-colors duration-200 shadow-sm"
              >
                <span>{lang === 'vi' ? 'Khám phá năng lực sản xuất' : 'Explore OEM Capabilities'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 
            Editorial Large Photograph
            [IMAGE PLACEHOLDER: UPLOAD CRAFTSMAN WORKING ON FURNITURE HERE]
            Target Asset: /assets/craftsmanship.webp
          */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] sm:aspect-[1/1] w-full overflow-hidden rounded-sm shadow-xl bg-chocolate-darker">
              <img
                src="/assets/craftsmanship.webp"
                alt="Nghệ nhân Hoàng Sơn tận tâm gia công nội thất gỗ"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
