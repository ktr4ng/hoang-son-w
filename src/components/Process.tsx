import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

export const Process: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].process;

  const processPhotos = [
    {
      src: '/assets/process/process-01.jpg',
      label: lang === 'vi' ? 'Bản vẽ kỹ thuật & Khảo sát phương án mộc' : 'Technical Drawings & Joinery Engineering',
    },
    {
      src: '/assets/process/process-02.webp',
      label: lang === 'vi' ? 'Tuyển chọn phôi gỗ thô & kiểm tra độ ẩm' : 'Timber Lumber Selection & Moisture Inspection',
    },
    {
      src: '/assets/process/process-03.jpg',
      label: lang === 'vi' ? 'Lắp ráp hoàn thiện & đóng gói thành phẩm' : 'Assembly, Finishing & Quality Packaging',
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-32 bg-ivory-light border-y border-beige/40 text-chocolate-dark">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-medium tracking-widest uppercase text-olive block">
            {lang === 'vi' ? 'Quy trình làm việc' : 'Engineering Workflow'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-chocolate">
            {t.heading}
          </h2>
          <p className="text-chocolate/75 text-base sm:text-lg font-light leading-relaxed">
            {t.sub}
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.steps.map((step) => (
            <div
              key={step.num}
              className="bg-ivory border border-beige/60 p-8 rounded-sm shadow-sm hover:border-chocolate/40 transition-colors duration-200"
            >
              <span className="font-mono text-xl text-olive font-semibold block mb-4">
                {step.num}
              </span>

              <h3 className="font-serif text-xl text-chocolate font-normal mb-3">
                {step.title}
              </h3>

              <p className="text-sm text-chocolate/80 leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Process Photography Strip */}
        <div className="mt-16 pt-12 border-t border-beige/40">
          <p className="text-xs uppercase tracking-wider text-chocolate/60 font-medium mb-6">
            {lang === 'vi' ? 'Hình ảnh thực tế tại các xưởng công đoạn' : 'Production Floor Photography'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {processPhotos.map((photo, i) => (
              <div key={i} className="overflow-hidden rounded-sm bg-beige/20 shadow-sm border border-beige/40">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.label}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div className="p-3.5 bg-ivory border-t border-beige/30">
                  <p className="text-xs text-chocolate font-normal">{photo.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
