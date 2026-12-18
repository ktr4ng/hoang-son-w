import React, { useState, useEffect } from 'react';
import { Home, Sun, Sparkles, ShieldCheck, ArrowRight, Maximize2, X, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations, ProductItemData } from '../context/translations';

export const Products: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].products;

  // Active Mode: 'indoor' | 'outdoor'
  const [activeMode, setActiveMode] = useState<'indoor' | 'outdoor'>('indoor');
  // Selected Category filter
  const [selectedCategory, setSelectedCategory] = useState<string>(t.filter_all);
  // Modal for Quick View
  const [activeModalProduct, setActiveModalProduct] = useState<ProductItemData | null>(null);

  useEffect(() => {
    setSelectedCategory(t.filter_all);
  }, [t.filter_all]);

  // Switch mode handler
  const handleModeSwitch = (mode: 'indoor' | 'outdoor') => {
    setActiveMode(mode);
    setSelectedCategory(t.filter_all);
  };

  // Get current categories based on active mode
  const currentCategories = activeMode === 'indoor' ? t.categories_indoor : t.categories_outdoor;

  // Filter items based on active mode & selected category
  const allItems: ProductItemData[] = t.items;
  const filteredItems = allItems.filter((item) => {
    if (item.type !== activeMode) return false;
    if (selectedCategory === t.filter_all) return true;
    return item.category === selectedCategory;
  });

  // Handle Inquire CTA click
  const handleInquire = () => {
    setActiveModalProduct(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="py-24 sm:py-32 bg-ivory text-chocolate-dark border-t border-beige/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs tracking-[0.25em] uppercase text-olive font-medium">
            {lang === 'vi' ? 'SHOWCASE SẢN PHẨM CHẾ TÁC' : 'SIGNATURE PRODUCT SHOWCASE'}
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-chocolate">
            {t.heading}
          </h2>

          <p className="text-chocolate/80 text-base sm:text-lg font-light leading-relaxed">
            {t.sub}
          </p>
        </div>

        {/* 1. THE MODE SWITCHER (INDOOR / OUTDOOR) */}
        <div className="mt-10 sm:mt-12 flex flex-col items-center">
          <div className="inline-flex p-1.5 rounded-full bg-beige/35 border border-beige/60 shadow-inner">
            {/* Indoor Button */}
            <button
              type="button"
              onClick={() => handleModeSwitch('indoor')}
              className={`flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                activeMode === 'indoor'
                  ? 'bg-chocolate text-ivory shadow-md scale-100'
                  : 'text-chocolate/75 hover:text-chocolate hover:bg-beige/40 scale-95'
              }`}
            >
              <Home className={`w-4 h-4 ${activeMode === 'indoor' ? 'text-beige' : 'text-chocolate/60'}`} />
              <span>{t.mode_indoor}</span>
            </button>

            {/* Outdoor Button */}
            <button
              type="button"
              onClick={() => handleModeSwitch('outdoor')}
              className={`flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                activeMode === 'outdoor'
                  ? 'bg-chocolate text-ivory shadow-md scale-100'
                  : 'text-chocolate/75 hover:text-chocolate hover:bg-beige/40 scale-95'
              }`}
            >
              <Sun className={`w-4 h-4 ${activeMode === 'outdoor' ? 'text-beige animate-spin-slow' : 'text-chocolate/60'}`} />
              <span>{t.mode_outdoor}</span>
            </button>
          </div>

          {/* Mode Highlights Tagline */}
          <div className="mt-4 px-4 py-2 rounded-full bg-ivory-light border border-beige/40 text-xs text-chocolate/80 text-center flex items-center justify-center gap-2 max-w-2xl shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-olive flex-shrink-0" />
            <span className="font-light">
              {activeMode === 'indoor' ? t.indoor_tagline : t.outdoor_tagline}
            </span>
          </div>
        </div>

        {/* 2. CATEGORY FILTER TABS */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {currentCategories.map((cat: string) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 border ${
                  isSelected
                    ? 'bg-chocolate/90 text-ivory border-chocolate shadow-sm'
                    : 'bg-ivory text-chocolate/75 border-beige/60 hover:border-chocolate/40 hover:text-chocolate'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3. PRODUCT SHOWCASE GRID */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalProduct(item)}
              className="group bg-white rounded-sm overflow-hidden border border-beige/40 hover:border-beige/80 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col cursor-pointer"
            >
              {/* Product Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige/20">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Badge top-left */}
                <div className="absolute top-3 left-3 z-10">
                  <span className={`px-2.5 py-1 rounded-sm text-[10px] tracking-wider uppercase font-medium backdrop-blur-md shadow-sm border ${
                    item.type === 'indoor'
                      ? 'bg-black/65 text-ivory border-white/20'
                      : 'bg-olive/90 text-ivory border-white/20'
                  }`}>
                    {item.badge}
                  </span>
                </div>

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-ivory text-chocolate text-xs uppercase tracking-wider font-medium shadow-md rounded-sm transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <Maximize2 className="w-3.5 h-3.5 text-olive" />
                    <span>{t.view_details}</span>
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-olive font-medium">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-chocolate font-normal leading-snug group-hover:text-chocolate-dark transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-chocolate/75 font-light line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Specs Snippet */}
                <div className="pt-4 border-t border-beige/30 space-y-1.5 text-xs text-chocolate/80 font-light">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-chocolate/60 font-medium">{t.material_label}</span>
                    <span className="text-right font-normal text-chocolate">{item.material}</span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-chocolate/60 font-medium">{t.finish_label}</span>
                    <span className="text-right text-[11px] text-chocolate/75 truncate max-w-[180px]">{item.finish}</span>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-2 flex items-center justify-between text-xs text-olive font-medium group-hover:translate-x-0.5 transition-transform">
                  <span>{t.view_details}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 4. DETAIL LIGHTBOX MODAL */}
      {activeModalProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalProduct(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-ivory text-chocolate-dark rounded-sm overflow-hidden shadow-2xl border border-beige/40 max-h-[92vh] flex flex-col md:flex-row animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button Top-right */}
            <button
              type="button"
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors focus:outline-none"
              aria-label={t.close}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image View */}
            <div className="relative md:w-1/2 aspect-[4/3] md:aspect-auto bg-chocolate-darker">
              <img loading="lazy"
                src={activeModalProduct.image}
                alt={activeModalProduct.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-sm text-xs tracking-wider uppercase font-medium backdrop-blur-md border ${
                  activeModalProduct.type === 'indoor'
                    ? 'bg-black/65 text-ivory border-white/20'
                    : 'bg-olive text-ivory border-white/20'
                }`}>
                  {activeModalProduct.badge}
                </span>
              </div>
            </div>

            {/* Right Details Info */}
            <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-olive font-semibold">
                    {activeModalProduct.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal mt-1 leading-snug">
                    {activeModalProduct.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-chocolate/85 font-light leading-relaxed">
                  {activeModalProduct.description}
                </p>

                {/* Technical Specs Table */}
                <div className="bg-ivory-light p-4 rounded-sm border border-beige/40 space-y-2.5 text-xs text-chocolate/85">
                  <p className="text-[11px] font-semibold tracking-wider uppercase text-chocolate/90 pb-1 border-b border-beige/30 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-olive" />
                    <span>{t.standard_label}</span>
                  </p>
                  
                  <div className="grid grid-cols-1 gap-2 pt-1 font-light">
                    <div>
                      <span className="font-medium text-chocolate/70">{t.spec_wood} </span>
                      <span>{activeModalProduct.specs.woodType}</span>
                    </div>
                    <div>
                      <span className="font-medium text-chocolate/70">{t.spec_joint} </span>
                      <span>{activeModalProduct.specs.jointType}</span>
                    </div>
                    <div>
                      <span className="font-medium text-chocolate/70">{t.spec_moisture} </span>
                      <span>{activeModalProduct.specs.moisture}</span>
                    </div>
                    <div>
                      <span className="font-medium text-chocolate/70">{t.spec_durability} </span>
                      <span>{activeModalProduct.specs.durability}</span>
                    </div>
                    <div>
                      <span className="font-medium text-chocolate/70">{t.finish_label} </span>
                      <span>{activeModalProduct.finish}</span>
                    </div>
                  </div>
                </div>

                {/* Quality Commitment Bullets */}
                <div className="space-y-2 text-xs text-chocolate/75 font-light">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-olive flex-shrink-0" />
                    <span>{lang === 'vi' ? 'Sản xuất trực tiếp tại xưởng Hoàng Sơn theo bản vẽ kỹ thuật' : 'Directly manufactured at Hoang Son atelier per technical drawings'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-olive flex-shrink-0" />
                    <span>{lang === 'vi' ? 'Tiêu chuẩn kiểm soát dung sai khắt khe cho thị trường xuất khẩu' : 'Strict tolerance and export-grade QC inspection'}</span>
                  </div>
                </div>
              </div>

              {/* Inquiry Action */}
              <div className="pt-4 border-t border-beige/40">
                <button
                  type="button"
                  onClick={handleInquire}
                  className="w-full py-3.5 px-6 bg-chocolate text-ivory text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-chocolate-dark transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
                >
                  <span>{t.quick_inquire}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
