import React, { useState } from 'react';
import { X, FolderTree, Check } from 'lucide-react';

export const AssetGuideModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const assetList = [
    {
      section: 'Section 01 & 11 — Header & Footer',
      path: 'public/assets/logo.png',
      desc: 'Logo Hoàng Sơn (định dạng PNG trong suốt hoặc màu sô cô la)',
      type: 'Logo',
    },
    {
      section: 'Section 02 — Hero Banner',
      path: 'public/assets/hero-factory.webp',
      desc: 'Ảnh ngang toàn cảnh xưởng sản xuất, máy móc hoặc tập thể thợ',
      type: 'Hero Photo',
    },
    {
      section: 'Section 03 — Giới thiệu',
      path: 'public/assets/about-craftsman.webp',
      desc: 'Ảnh dọc cận cảnh đôi tay người thợ đục, gọt hoặc ráp mộng gỗ',
      type: 'Portrait',
    },
    {
      section: 'Section 04 — Bản sắc / Xưởng',
      path: 'public/assets/company-sign.jpg',
      desc: 'Ảnh biển hiệu công ty, cổng chào hoặc mặt tiền nhà xưởng chính',
      type: 'Architecture',
    },
    {
      section: 'Section 05 — Dự án (5 ảnh)',
      path: 'public/assets/projects/project-01.jpg -> 05.jpg',
      desc: 'Bộ sưu tập ghế ăn, bàn gỗ nguyên tấm, tủ credenza, nội thất đặt riêng',
      type: 'Portfolio',
    },
    {
      section: 'Section 06 — Khách hàng (6 logo)',
      path: 'public/assets/clients/client-01.svg -> 06.svg',
      desc: 'Logo vector đối tác dạng SVG đơn sắc xám/đen tinh tế',
      type: 'Vector SVG',
    },
    {
      section: 'Section 07 — Dịch vụ (4 ảnh)',
      path: 'public/assets/services/service-01.jpg -> 04.jpg',
      desc: 'Ảnh gia công OEM, sản xuất nội thất dự án, chế tác mộc & hoàn thiện sơn PU/dầu',
      type: 'Services',
    },
    {
      section: 'Section 08 — Quy trình (3 ảnh)',
      path: 'public/assets/process/process-01.jpg -> 03.jpg',
      desc: 'Bản vẽ kỹ thuật, phôi gỗ thô & kiểm định thành phẩm đóng gói',
      type: 'Process',
    },
    {
      section: 'Section 09 — Người thợ',
      path: 'public/assets/craftsmanship.webp',
      desc: 'Ảnh nghệ nhân thao tác trên bàn workbench lớn với ánh sáng tự nhiên',
      type: 'Editorial',
    },
  ];

  return (
    <>
      {/* Floating Pill Trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-chocolate text-ivory px-4 py-2.5 rounded-full shadow-2xl border border-beige/40 text-xs font-semibold tracking-wider uppercase flex items-center gap-2 hover:bg-chocolate-light hover:scale-105 transition-all duration-300 group"
        title="Hướng dẫn thay thế ảnh & vị trí assets"
      >
        <FolderTree className="w-4 h-4 text-beige group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline">Sơ đồ vị trí ảnh (Assets Slot)</span>
        <span className="sm:hidden">Assets</span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-chocolate-darker/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-ivory text-chocolate max-w-3xl w-full max-h-[85vh] flex flex-col rounded-xl shadow-2xl border border-beige/60 overflow-hidden animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 bg-chocolate text-ivory flex items-center justify-between border-b border-ivory/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-ivory/10 rounded">
                  <FolderTree className="w-5 h-5 text-beige" />
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-normal">
                    Hướng dẫn vị trí &amp; Thay thế hình ảnh
                  </h3>
                  <p className="text-xs text-beige font-light mt-0.5">
                    Hệ thống thư mục chuẩn hóa: <code className="bg-chocolate-darker px-1.5 py-0.5 rounded text-white font-mono">public/assets/</code>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-ivory/80 hover:text-white"
                aria-label="Đóng hướng dẫn"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content List */}
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="p-4 bg-beige/25 border border-beige/60 rounded-lg text-xs leading-relaxed text-chocolate/85">
                <p className="font-semibold text-chocolate flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-olive" />
                  Khi bạn có ảnh thật của công ty Hoàng Sơn:
                </p>
                <p className="mt-1">
                  Chỉ cần sao chép các tệp ảnh thực tế đè vào đúng đường dẫn tương ứng bên dưới. Toàn bộ giao diện website, bố cục tỉ lệ vàng và hiệu ứng sẽ tự động nhận diện mà không cần chỉnh sửa code!
                </p>
              </div>

              <div className="space-y-3">
                {assetList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-ivory-light border border-beige/50 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-chocolate/40 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-olive/15 text-olive px-2 py-0.5 rounded">
                          {item.type}
                        </span>
                        <span className="text-xs font-semibold text-chocolate font-serif">
                          {item.section}
                        </span>
                      </div>
                      <p className="text-xs text-chocolate/75 font-light">
                        {item.desc}
                      </p>
                    </div>

                    <div className="shrink-0 text-left sm:text-right">
                      <code className="text-xs font-mono font-medium text-chocolate bg-beige/30 px-2 py-1 rounded">
                        {item.path}
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-ivory-light border-t border-beige/40 flex items-center justify-between text-xs text-chocolate/70">
              <span>Được xây dựng độc lập và dễ bảo trì</span>
              <button
                onClick={() => setIsOpen(false)}
                className="px-5 py-2 bg-chocolate text-ivory rounded font-semibold text-xs tracking-wider uppercase hover:bg-chocolate-light transition-colors"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
