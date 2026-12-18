import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

interface CustomerItem {
  id: string;
  name: string;
  logo: string;
}

export const Clients: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].clients;

  // 8 Thương hiệu đối tác thực tế (đã xử lý nền sáng/trong suốt và bust cache trình duyệt)
  const customers: CustomerItem[] = [
    {
      id: 'vanguard',
      name: 'Vanguard Furniture Company',
      logo: '/assets/customers/vanguard-furniture.png?v=2',
    },
    {
      id: 'serena-lily',
      name: 'Serena & Lily',
      logo: '/assets/customers/serena-lily.png?v=2',
    },
    {
      id: 'woodbridge',
      name: 'Woodbridge Furniture',
      logo: '/assets/customers/woodbridge.png?v=2',
    },
    {
      id: 'curve-hospitality',
      name: 'Curve Hospitality',
      logo: '/assets/customers/curve-hospitality.png?v=2',
    },
    {
      id: 'the-artisans-workshop',
      name: 'The Artisans Workshop',
      logo: '/assets/customers/the-artisans-workshop.png?v=2',
    },
    {
      id: 'hulhule',
      name: 'Hulhule Island Hotel',
      logo: '/assets/customers/hulhule-island-hotel.png?v=2',
    },
    {
      id: 'madifushi',
      name: 'Madifushi Private Island Maldives',
      logo: '/assets/customers/madifushi.png?v=2',
    },
    {
      id: 'gihc',
      name: 'Gary Inman Interior Design (GIHC)',
      logo: '/assets/customers/gary-inman.png?v=2',
    },
  ];

  // Nhân 3 danh sách để vòng lặp cuộn ngang vô tận mượt mà
  const marqueeList = [...customers, ...customers, ...customers];

  return (
    <section
      id="clients"
      className="py-16 sm:py-24 bg-ivory text-chocolate-dark border-b border-beige/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header: Căn trái đồng bộ với Liên hệ */}
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-chocolate">
            {t.heading}
          </h2>
          {t.sub && (
            <p className="text-chocolate/75 text-base sm:text-lg font-light leading-relaxed">
              {t.sub}
            </p>
          )}
        </div>
      </div>

      {/* 
        LOOP SCROLL NGANG (INFINITE MARQUEE CAROUSEL)
        - Kích thước vừa vặn (w-48 sm:w-56, h-20 sm:h-24)
        - Logo Gary Inman nền trắng sáng chữ xanh navy sang trọng (hết đen)
        - Tự động cuộn êm, hover vào tạm dừng
      */}
      <div className="relative w-full overflow-hidden py-2">
        
        {/* Hiệu ứng mờ 2 mép trái & phải */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-ivory to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-ivory to-transparent z-10" />

        {/* Dải logo chạy vòng lặp vô tận */}
        <div className="animate-marquee flex items-center gap-4 sm:gap-5">
          {marqueeList.map((customer, idx) => (
            <div
              key={`${customer.id}-${idx}`}
              className="w-48 sm:w-56 h-20 sm:h-24 px-4 py-2.5 bg-white border border-beige/65 rounded-xl shadow-2xs hover:shadow-sm hover:border-chocolate/40 hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center justify-between shrink-0 group select-none cursor-pointer"
              title={customer.name}
            >
              {/* Vùng hiển thị Logo kích thước vừa vặn, chuẩn màu gốc */}
              <div className="h-12 sm:h-14 w-full flex items-center justify-center">
                <img
                  src={customer.logo}
                  alt={customer.name}
                  className="max-h-9 sm:max-h-11 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Tên thương hiệu phụ đề thanh mảnh ở dưới */}
              <span className="text-[10px] font-medium text-chocolate/65 group-hover:text-chocolate transition-colors text-center truncate max-w-full pt-1 border-t border-beige/30 w-full">
                {customer.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
