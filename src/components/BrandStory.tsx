import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';
import { useEscapeKey } from '../hooks/useEscapeKey';

export const BrandStory: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  useEscapeKey(modalOpen, () => setModalOpen(false));
  const { lang } = useLanguage();
  const t = translations[lang].brandStory;

  return (
    <section className="py-20 sm:py-28 bg-ivory-light border-y border-beige/40">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-chocolate">
            {t.heading}
          </h2>
        </div>

        {/* 
          [IMAGE PLACEHOLDER: UPLOAD COMPANY SIGNBOARD OR FACTORY ENTRANCE PHOTO HERE]
          Target Asset: /assets/company-sign.jpg
        */}
        <div className="relative group max-w-4xl mx-auto overflow-hidden rounded-sm shadow-md bg-beige/20 cursor-pointer">
          <div
            onClick={() => setModalOpen(true)}
            className="relative aspect-[16/9] w-full overflow-hidden"
          >
            <img
              src="/assets/company-sign.jpg"
              alt={t.badge}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-200 flex items-center justify-center">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-ivory/95 backdrop-blur-sm text-chocolate text-xs uppercase tracking-wider font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md rounded-sm">
                <Maximize2 className="w-3.5 h-3.5 text-olive" />
                <span>{lang === 'vi' ? 'Xem ảnh lớn' : 'View Fullscreen'}</span>
              </span>
            </div>
          </div>

          {/* Caption */}
          <div className="bg-ivory px-6 py-3.5 border-t border-beige/40 flex items-center justify-between text-xs text-chocolate/70">
            <span>{t.badge}</span>
            <span className="text-[11px] text-chocolate/50 italic">{t.click_to_view}</span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-ivory text-chocolate overflow-hidden shadow-2xl rounded-sm animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-chocolate text-ivory flex items-center justify-between">
              <p className="font-serif text-lg">{t.badge}</p>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-ivory/80 hover:text-white"
                aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full bg-chocolate-dark">
              <img loading="lazy"
                src="/assets/company-sign.jpg"
                alt="Hoàng Sơn Woodworking Facility"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
