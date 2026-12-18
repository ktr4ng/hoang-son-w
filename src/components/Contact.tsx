import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FormData {
  fullName: string;
  contactInfo: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  contactInfo?: string;
}

export const Contact: React.FC = () => {
  const { lang } = useLanguage();

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    contactInfo: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = lang === 'vi' ? 'Vui lòng nhập họ và tên' : 'Please enter your name';
    }

    if (!formData.contactInfo.trim()) {
      newErrors.contactInfo = lang === 'vi' ? 'Vui lòng nhập số điện thoại hoặc email' : 'Please enter your phone or email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = lang === 'vi' ? 'Yêu cầu tư vấn sản xuất' : 'Manufacturing inquiry';
    const body = `${formData.fullName.trim()}\n${formData.contactInfo.trim()}\n\n${formData.message.trim()}`;
    window.location.href = `mailto:contact@hoangsonfurniture.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#F6F3EE] text-chocolate border-t border-chocolate/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* 2-Column Minimal Layout - Đúng layout cũ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* LEFT COLUMN: Heading & Real Company Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-chocolate tracking-[0.01em]">
                {lang === 'vi' ? 'Liên hệ' : 'Contact'}
              </h2>
            </div>

            <div className="pt-4 space-y-5 text-sm">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-chocolate/5 border border-chocolate/10 flex items-center justify-center text-chocolate shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-chocolate/70" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-chocolate/50 font-medium">
                    {lang === 'vi' ? 'Nhà máy & Văn phòng' : 'Factory & Atelier'}
                  </p>
                  <p className="text-chocolate font-normal mt-0.5 leading-snug">
                    {lang === 'vi'
                      ? '80 đường Đ. Nguyễn Thị Minh Khai, P. Dĩ An, TP. Dĩ An, Bình Dương, Việt Nam'
                      : '80 Nguyen Thi Minh Khai St., Di An Ward, Di An City, Binh Duong, Vietnam'}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-chocolate/5 border border-chocolate/10 flex items-center justify-center text-chocolate shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-chocolate/70" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-chocolate/50 font-medium">
                    {lang === 'vi' ? 'Điện thoại' : 'Phone'}
                  </p>
                  <a href="tel:+842743731636" className="text-chocolate font-medium mt-0.5 block hover:underline">
                    +84 274 3731 636
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-chocolate/5 border border-chocolate/10 flex items-center justify-center text-chocolate shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-chocolate/70" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-chocolate/50 font-medium">
                    Email
                  </p>
                  <a href="mailto:contact@hoangsonfurniture.com" className="text-chocolate font-medium mt-0.5 block hover:underline">
                    contact@hoangsonfurniture.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Simple Form Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-chocolate/10 shadow-xs">
            {isSubmitted ? (
              <div className="py-10 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-chocolate font-normal">
                  {lang === 'vi' ? 'Email yêu cầu đã sẵn sàng' : 'Your inquiry is ready'}
                </h3>
                <p className="text-sm text-chocolate/70 max-w-sm mx-auto leading-relaxed font-light">
                  {lang === 'vi'
                    ? 'Vui lòng nhấn Gửi trong ứng dụng email để hoàn tất. Trang web chưa gửi thông tin của bạn.'
                    : 'Please press Send in your email app to finish. This website has not sent your information.'}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-md bg-chocolate text-ivory text-xs uppercase tracking-wider font-medium hover:bg-chocolate-dark transition-colors cursor-pointer"
                >
                  {lang === 'vi' ? 'Quay lại nội dung yêu cầu' : 'Back to your inquiry'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Full name */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-fullName" className="block text-xs font-medium text-chocolate/80">
                    {lang === 'vi' ? 'Họ và tên' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    id="contact-fullName"
                    name="fullName"
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={lang === 'vi' ? 'Nguyễn Văn A' : 'John Doe'}
                    className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] text-chocolate placeholder:text-chocolate/35 text-sm border border-chocolate/15 focus:border-chocolate focus:bg-white focus:outline-none transition-all"
                  />
                  {errors.fullName && (
                    <p id="contact-fullName-error" role="alert" className="flex items-center gap-1 text-[11px] text-red-500 pt-0.5">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Phone or Email */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-contactInfo" className="block text-xs font-medium text-chocolate/80">
                    {lang === 'vi' ? 'Số điện thoại / Email' : 'Phone / Email'}
                  </label>
                  <input
                    type="text"
                    id="contact-contactInfo"
                    name="contactInfo"
                    required
                    aria-invalid={Boolean(errors.contactInfo)}
                    aria-describedby={errors.contactInfo ? 'contact-contactInfo-error' : undefined}
                    value={formData.contactInfo}
                    onChange={handleChange}
                    placeholder={lang === 'vi' ? 'Số điện thoại hoặc email liên hệ' : 'Phone number or email address'}
                    className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] text-chocolate placeholder:text-chocolate/35 text-sm border border-chocolate/15 focus:border-chocolate focus:bg-white focus:outline-none transition-all"
                  />
                  {errors.contactInfo && (
                    <p id="contact-contactInfo-error" role="alert" className="flex items-center gap-1 text-[11px] text-red-500 pt-0.5">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.contactInfo}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-chocolate/80">
                    {lang === 'vi' ? 'Nội dung chi tiết' : 'Message'}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={
                      lang === 'vi'
                        ? 'Mô tả thêm về yêu cầu bản vẽ, quy cách hoặc số lượng...'
                        : 'Describe your requirements, specifications, or volume...'
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] text-chocolate placeholder:text-chocolate/35 text-sm border border-chocolate/15 focus:border-chocolate focus:bg-white focus:outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#251A14] text-[#FAF8F5] rounded-lg hover:bg-black transition-colors text-sm font-medium tracking-wide flex items-center justify-center cursor-pointer shadow-xs disabled:opacity-75"
                  >
                    <span>{lang === 'vi' ? 'Soạn email yêu cầu' : 'Prepare inquiry email'}</span>
                  </button>
                  <p className="mt-3 text-xs text-chocolate/65 leading-relaxed">
                    {lang === 'vi'
                      ? 'Mở ứng dụng email của bạn để kiểm tra nội dung và gửi yêu cầu.'
                      : 'Open your email app to review and send your inquiry.'}
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* ── BOTTOM SOCIAL PROOF: KHÁCH HÀNG & ĐỐI TÁC ── */}
        <div id="clients" className="mt-16 sm:mt-20 pt-12 border-t border-chocolate/10">
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal leading-snug">
              {lang === 'vi' ? 'Khách hàng & Đối tác' : 'Clients & Partners'}
            </h3>
          </div>

          {/* Marquee carousel */}
          <div className="relative w-full overflow-hidden py-2">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F6F3EE] to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F6F3EE] to-transparent z-10" />

            <div className="animate-marquee flex items-center gap-4 sm:gap-6">
              {[
                { id: 'vanguard', name: 'Vanguard Furniture Company', logo: '/assets/customers/vanguard-furniture.png?v=2' },
                { id: 'serena-lily', name: 'Serena & Lily', logo: '/assets/customers/serena-lily.png?v=2' },
                { id: 'woodbridge', name: 'Woodbridge Furniture', logo: '/assets/customers/woodbridge.png?v=2' },
                { id: 'curve-hospitality', name: 'Curve Hospitality', logo: '/assets/customers/curve-hospitality.png?v=2' },
                { id: 'the-artisans-workshop', name: 'The Artisans Workshop', logo: '/assets/customers/the-artisans-workshop.png?v=2' },
                { id: 'hulhule', name: 'Hulhule Island Hotel', logo: '/assets/customers/hulhule-island-hotel.png?v=2' },
                { id: 'madifushi', name: 'Madifushi Private Island Maldives', logo: '/assets/customers/madifushi.png?v=2' },
                { id: 'gihc', name: 'Gary Inman Interior Design (GIHC)', logo: '/assets/customers/gary-inman.png?v=2' },
                { id: 'vanguard-2', name: 'Vanguard Furniture Company', logo: '/assets/customers/vanguard-furniture.png?v=2' },
                { id: 'serena-lily-2', name: 'Serena & Lily', logo: '/assets/customers/serena-lily.png?v=2' },
                { id: 'woodbridge-2', name: 'Woodbridge Furniture', logo: '/assets/customers/woodbridge.png?v=2' },
                { id: 'curve-hospitality-2', name: 'Curve Hospitality', logo: '/assets/customers/curve-hospitality.png?v=2' },
                { id: 'the-artisans-workshop-2', name: 'The Artisans Workshop', logo: '/assets/customers/the-artisans-workshop.png?v=2' },
                { id: 'hulhule-2', name: 'Hulhule Island Hotel', logo: '/assets/customers/hulhule-island-hotel.png?v=2' },
                { id: 'madifushi-2', name: 'Madifushi Private Island Maldives', logo: '/assets/customers/madifushi.png?v=2' },
                { id: 'gihc-2', name: 'Gary Inman Interior Design (GIHC)', logo: '/assets/customers/gary-inman.png?v=2' },
              ].map((customer, idx) => (
                <div
                  key={`${customer.id}-${idx}`}
                  className="w-44 sm:w-52 h-20 sm:h-22 px-4 py-2.5 bg-white/90 hover:bg-white border border-beige/55 hover:border-chocolate/40 rounded-xl shadow-2xs hover:shadow-xs transition-all duration-300 flex flex-col items-center justify-between shrink-0 group select-none cursor-pointer"
                  title={customer.name}
                >
                  <div className="h-11 sm:h-12 w-full flex items-center justify-center">
                    <img
                      src={customer.logo}
                      alt={customer.name}
                      className="max-h-8 sm:max-h-10 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-[10px] font-medium text-chocolate/55 group-hover:text-chocolate transition-colors text-center truncate max-w-full pt-1 border-t border-beige/25 w-full">
                    {customer.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
