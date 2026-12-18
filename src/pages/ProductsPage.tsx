import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations, ProductItemData } from '../context/translations';

export const ProductsPage: React.FC = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const t = translations[lang].products;

  const [activeMode, setActiveMode] = useState<'indoor' | 'outdoor'>('indoor');
  const [activeModalProduct, setActiveModalProduct] = useState<ProductItemData | null>(null);
  const [animating, setAnimating] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleModeSwitch = (mode: 'indoor' | 'outdoor') => {
    if (mode === activeMode || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveMode(mode);
      setAnimating(false);
    }, 250);
  };

  const allItems: ProductItemData[] = t.items;
  const filteredItems = allItems.filter((item) => item.type === activeMode);

  const handleInquire = () => {
    setActiveModalProduct(null);
    navigate('/#contact');
  };


  const paddedIndex = (i: number) => String(i + 1).padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#f5f2ee] text-chocolate-dark pt-16">

      {/* ── TOP CONTROL BAR ── */}
      <div className="sticky top-16 z-30 bg-[#f5f2ee]/95 backdrop-blur-sm border-b border-chocolate/10">
        {/* Breadcrumb / count row */}
        <div className="max-w-screen-xl mx-auto px-6 sm:px-10 lg:px-16 h-12 flex items-center justify-between gap-4">
          {/* Left: product count */}
          <div className="min-w-0 text-xs text-chocolate/60 font-light tracking-wide whitespace-nowrap truncate">
            <span className="hidden sm:inline font-medium text-chocolate">
              {activeMode === 'indoor' ? t.mode_indoor : t.mode_outdoor}
            </span>
            <span className="sm:ml-2 text-chocolate/40">{filteredItems.length} {lang === 'vi' ? 'sản phẩm' : 'pieces'}</span>
          </div>

          {/* Center: Indoor / Outdoor toggle */}
          <div className="flex items-center gap-4 sm:gap-6 text-xs font-normal shrink-0">
            <button
              type="button"
              onClick={() => handleModeSwitch('indoor')}
              className={`relative py-1.5 tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                activeMode === 'indoor'
                  ? 'text-chocolate font-medium'
                  : 'text-chocolate/45 hover:text-chocolate/70'
              }`}
            >
              {lang === 'vi' ? 'Nội thất' : 'Indoor'}
              {activeMode === 'indoor' && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-chocolate rounded-full" />
              )}
            </button>

            <span className="text-chocolate/20">|</span>

            <button
              type="button"
              onClick={() => handleModeSwitch('outdoor')}
              className={`relative py-1.5 tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                activeMode === 'outdoor'
                  ? 'text-chocolate font-medium'
                  : 'text-chocolate/45 hover:text-chocolate/70'
              }`}
            >
              {lang === 'vi' ? 'Ngoại thất' : 'Outdoor'}
              {activeMode === 'outdoor' && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-chocolate rounded-full" />
              )}
            </button>
          </div>

          {/* Right: Inquiry CTA */}
          <button
            type="button"
            onClick={handleInquire}
            className="hidden sm:block text-xs text-chocolate/60 hover:text-chocolate transition-colors tracking-wide cursor-pointer whitespace-nowrap"
          >
            {lang === 'vi' ? 'Yêu cầu báo giá' : 'Request Inquiry'} ↗
          </button>
        </div>
      </div>

      {/* ── GALLERY GRID ── */}
      <div>
        <div
          ref={gridRef}
          className={`columns-2 md:columns-3 lg:columns-4 gap-0 transition-opacity duration-250 ${animating ? 'opacity-0' : 'opacity-100'}`}
        >
          {filteredItems.map((item, i) => (
            <div
              key={item.id}
              onClick={() => setActiveModalProduct(item)}
              className="relative break-inside-avoid group cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-400 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[11px] tracking-[0.15em] uppercase font-light border border-white/60 px-4 py-2">
                    {lang === 'vi' ? 'Xem chi tiết' : 'View Details'}
                  </span>
                </div>
              </div>

              {/* Caption row */}
              <div className="flex items-baseline justify-between px-3 py-3 border-b border-chocolate/10 bg-[#f5f2ee]">
                <span className="text-[11px] font-mono text-chocolate/50 font-medium tabular-nums mr-3 flex-shrink-0 tracking-wider">
                  {paddedIndex(i)}
                </span>
                <span className="text-[12px] text-chocolate font-normal leading-snug text-right flex-1 tracking-normal">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CUSTOM OEM BANNER ── */}
      <div className="max-w-screen-xl mx-auto px-6 sm:px-10 lg:px-16 py-20 mt-10 border-t border-chocolate/10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-chocolate/50 font-medium">
              {lang === 'vi' ? 'Gia công theo yêu cầu' : 'Custom OEM Manufacturing'}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal leading-snug">
              {lang === 'vi'
                ? 'Cần sản xuất theo bản vẽ kỹ thuật riêng?'
                : 'Need production based on your own technical drawings?'}
            </h3>
            <p className="text-sm text-chocolate/60 font-light leading-relaxed">
              {lang === 'vi'
                ? 'Hoàng Sơn tiếp nhận từ khâu làm mẫu thử đến gia công đại trà, cam kết bảo mật bản vẽ và chuẩn hóa chất lượng xuất khẩu.'
                : 'Hoang Son handles sampling to volume production with strict IP protection and export-grade QC.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleInquire}
            className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 border border-chocolate text-chocolate text-xs font-medium tracking-wider uppercase hover:bg-chocolate hover:text-ivory transition-colors duration-200 cursor-pointer"
          >
            <span>{lang === 'vi' ? 'Gửi yêu cầu gia công' : 'Submit OEM Inquiry'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── DETAIL MODAL ── */}
      {activeModalProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setActiveModalProduct(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#f5f2ee] text-chocolate-dark overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[96vh] sm:max-h-[90vh] animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-4 right-4 z-20 p-1.5 text-chocolate/50 hover:text-chocolate transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image */}
            <div className="md:w-1/2 aspect-[4/3] md:aspect-auto flex-shrink-0 overflow-hidden bg-chocolate-darker">
              <img loading="lazy"
                src={activeModalProduct.image}
                alt={activeModalProduct.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="md:w-1/2 p-6 sm:p-10 overflow-y-auto min-h-0 flex flex-col gap-6">
              <div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-chocolate/50 font-medium">
                  {activeModalProduct.badge}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal mt-2 leading-snug">
                  {activeModalProduct.title}
                </h3>
                <p className="mt-3 text-sm text-chocolate/70 font-light leading-relaxed">
                  {activeModalProduct.description}
                </p>
              </div>

              {/* Specs */}
              <div className="border-t border-chocolate/10 pt-5 space-y-3 text-xs">
                <p className="text-[11px] font-medium tracking-wider uppercase text-chocolate/50 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t.standard_label}
                </p>
                <div className="space-y-2 font-light text-chocolate/80">
                  {[
                    [t.spec_wood, activeModalProduct.specs.woodType],
                    [t.spec_joint, activeModalProduct.specs.jointType],
                    [t.spec_moisture, activeModalProduct.specs.moisture],
                    [t.spec_durability, activeModalProduct.specs.durability],
                    [t.finish_label, activeModalProduct.finish],
                  ].map(([label, val]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <span className="text-chocolate/50 flex-shrink-0">{label}</span>
                      <span className="text-right">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-2 text-xs font-light text-chocolate/65">
                {[
                  lang === 'vi' ? 'Sản xuất trực tiếp tại xưởng Hoàng Sơn theo bản vẽ kỹ thuật' : 'Directly manufactured at Hoang Son per technical drawings',
                  lang === 'vi' ? 'Tiêu chuẩn kiểm soát dung sai khắt khe cho thị trường xuất khẩu' : 'Strict tolerance & export-grade QC inspection',
                ].map((b) => (
                  <div key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-olive flex-shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={handleInquire}
                className="mt-auto w-full py-3.5 bg-chocolate text-ivory text-xs font-medium tracking-wider uppercase hover:bg-chocolate-dark transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.quick_inquire}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
