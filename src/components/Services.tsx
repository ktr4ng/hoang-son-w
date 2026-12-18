import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations, ServiceItemData } from '../context/translations';

// Bảng màu các phiến gỗ xếp tầng tự nhiên (từ sáng đến gỗ óc chó trầm)
const STRIP_THEMES = [
  {
    bg: 'bg-[#FAF7F2]',
    text: 'text-[#2C1E16]',
    border: 'border-[#2C1E16]/10',
    shadow: 'shadow-[0_-8px_25px_rgba(44,30,22,0.06)]',
  },
  {
    bg: 'bg-[#F2ECE1]',
    text: 'text-[#2C1E16]',
    border: 'border-[#2C1E16]/10',
    shadow: 'shadow-[0_-8px_25px_rgba(44,30,22,0.07)]',
  },
  {
    bg: 'bg-[#E9DFCE]',
    text: 'text-[#2C1E16]',
    border: 'border-[#2C1E16]/12',
    shadow: 'shadow-[0_-8px_25px_rgba(44,30,22,0.08)]',
  },
  {
    bg: 'bg-[#DFD1BD]',
    text: 'text-[#2C1E16]',
    border: 'border-[#2C1E16]/12',
    shadow: 'shadow-[0_-8px_25px_rgba(44,30,22,0.09)]',
  },
  {
    bg: 'bg-[#D6C5AF]',
    text: 'text-[#2C1E16]',
    border: 'border-[#2C1E16]/12',
    shadow: 'shadow-[0_-8px_25px_rgba(44,30,22,0.10)]',
  },
];

const STRIP_HEADER_HEIGHT = 72; // px - Chiều cao dải header lộ ra chuẩn khi xếp tầng
const STRIP_HEADER_HEIGHT_MOBILE = 56; // px - Dải thấp hơn trên điện thoại để thẻ cuối vẫn vừa màn hình

const useIsMobile = () => {
  const query = '(max-width: 639px)';
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setIsMobile(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return isMobile;
};

export const Services: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].services;
  const services: ServiceItemData[] = t.items;
  const isMobile = useIsMobile();
  const stripHeight = isMobile ? STRIP_HEADER_HEIGHT_MOBILE : STRIP_HEADER_HEIGHT;

  return (
    <section
      id="services"
      className="relative bg-ivory text-chocolate-dark pt-16 sm:pt-24 pb-36 sm:pb-48"
    >
      {/* SECTION HEADER: TIÊU ĐỀ "OEM SERVICES" / "DỊCH VỤ SẢN XUẤT OEM" */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-8 sm:pb-12">
        <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-chocolate">
          {t.heading}
        </h2>
      </div>

      {/* 
        STACKING FULL-WIDTH HORIZONTAL STRIPS (FIGMA SPEC)
        - Mỗi card có dải Header h-[72px] chứa STT, Tiêu đề và mảng ảnh trên cùng
        - Khi scroll xuống, mỗi card xếp tầng cách nhau đúng STRIP_HEADER_HEIGHT (72px)
        - Đảm bảo 100% TIÊU ĐỀ VÀ SỐ THỨ TỰ LUÔN LỘ RÕ, KHÔNG BỊ CHE KHUẤT
      */}
      <div className="space-y-12 sm:space-y-16">
        {services.map((item, index) => {
          const theme = STRIP_THEMES[index % STRIP_THEMES.length];
          const topOffset = `calc(${isMobile ? '4rem' : '4.75rem'} + ${index * stripHeight}px)`;

          return (
            <div
              key={item.id}
              className={`sticky w-full transition-all duration-300 ${theme.bg} ${theme.text} ${theme.shadow} border-t ${theme.border}`}
              style={{ top: topOffset }}
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 min-h-0 sm:min-h-[380px] lg:min-h-[420px]">
                
                {/* GRID 3 CỘT: STT | TIÊU ĐỀ + MÔ TẢ | HÌNH ẢNH */}
                <div className="grid grid-cols-12 gap-4 lg:gap-8 items-start">
                  
                  {/* CỘT 1: SỐ THỨ TỰ (01, 02...) - Căn giữa trong dải 72px */}
                  <div className="col-span-2 sm:col-span-1 h-14 sm:h-[72px] flex items-center">
                    <span className="font-mono text-base sm:text-lg lg:text-xl font-medium opacity-60">
                      {item.number}
                    </span>
                  </div>

                  {/* CỘT 2: TIÊU ĐỀ & MÔ TẢ CHI TIẾT */}
                  <div className="col-span-10 sm:col-span-6 lg:col-span-6 flex flex-col justify-start">
                    {/* Tiêu đề luôn nằm trọn vẹn trong h-[72px], không bao giờ bị card sau che lấp */}
                    <div className="h-14 sm:h-[72px] flex items-center pr-2">
                      <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-normal leading-tight">
                        {item.title}
                      </h3>
                    </div>

                    {/* Đoạn văn mô tả chi tiết: hiển thị ở card active, tự động bị che khi card tiếp theo trượt lên */}
                    <div className="pt-1 sm:pt-4 pb-6 sm:pb-12 pr-0 sm:pr-4">
                      <p className="text-sm sm:text-base lg:text-lg leading-relaxed opacity-85 font-light max-w-xl">
                        {item.description}
                      </p>

                      {/* Ảnh hiển thị trên mobile khi card đang active */}
                      <div className="sm:hidden pt-4 pb-2">
                        <div className="relative w-full h-40 overflow-hidden rounded-lg shadow-sm border border-black/5">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CỘT 3: HÌNH ẢNH DESKTOP (Bắt đầu từ Y=0, khi xếp tầng lộ dải ảnh preview 72px chuẩn Figma) */}
                  <div className="hidden sm:flex sm:col-span-5 lg:col-span-5 justify-end pb-8 sm:pb-12">
                    <div className="relative w-full sm:w-80 lg:w-96 xl:w-[420px] h-64 sm:h-72 lg:h-80 overflow-hidden rounded-b-xl lg:rounded-xl shadow-md group border border-black/5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>

                </div>

              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};
