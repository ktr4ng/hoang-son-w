# HOÀNG SƠN — Woodworking & Furniture Manufacturing Website

Trang web giới thiệu doanh nghiệp và xưởng sản xuất nội thất gỗ, gia công OEM/ODM cao cấp cho thương hiệu **HOÀNG SƠN**. Được xây dựng với React 18, TypeScript, Tailwind CSS, theo ngôn ngữ thiết kế tối giản Nhật Bản kết hợp phong cách nội thất Bắc Âu (Scandinavian Minimalism) và Contemporary Editorial.

---

## 🎨 Global Design System

- **Bảng màu chủ đạo:**
  - Chocolate Brown: `#4A2E1F`
  - Warm Ivory: `#F8F5EF`
  - Natural Beige: `#D8C6AD`
  - Olive Green: `#68714C`
  - Pure White: `#FFFFFF`
- **Typography:**
  - Headings: `Playfair Display` (Serif cổ điển, thanh lịch)
  - Body & UI: `Inter` (Sans-serif hiện đại, rõ ràng, dễ đọc)

---

## 📸 Cấu trúc thư mục Hình ảnh & Hướng dẫn Thay thế (Image Slots)

Toàn bộ ảnh và tài nguyên của website được đặt trong thư mục `public/assets/` theo đúng phân cấp độc lập:

```text
public/assets/
├── logo.png                       # Logo công ty Hoàng Sơn (Header & Footer)
├── hero-factory.jpg               # [Section 02] Ảnh toàn cảnh nhà xưởng, máy móc hoặc tập thể
├── about-craftsman.jpg            # [Section 03] Ảnh dọc cận cảnh đôi tay người thợ đục, ráp mộng
├── company-sign.jpg               # [Section 04] Ảnh biển hiệu, mặt tiền cổng hoặc toà nhà xưởng
├── craftsmanship.jpg              # [Section 09] Ảnh nghệ nhân thao tác trên bàn workbench lớn
├── projects/                      # [Section 05] Danh mục tác phẩm & Dự án
│   ├── project-01.jpg             # Ghế ăn gỗ tự nhiên
│   ├── project-02.jpg             # Bàn ăn khối gỗ tấm lớn
│   ├── project-03.jpg             # Tủ credenza nan gỗ nghệ thuật
│   ├── project-04.jpg             # Ghế thư giãn lounge phòng khách
│   └── project-05.jpg             # Hệ tủ kệ sách âm tường theo yêu cầu
├── clients/                       # [Section 06] Logo đối tác (SVG tối giản monochrome)
│   ├── client-01.svg
│   ├── client-02.svg
│   ├── client-03.svg
│   ├── client-04.svg
│   ├── client-05.svg
│   └── client-06.svg
├── services/                      # [Section 07] Dịch vụ sản xuất & gia công
│   ├── service-01.jpg             # 01 - Sản xuất OEM
│   ├── service-02.jpg             # 02 - Sản xuất ODM
│   ├── service-03.jpg             # 03 - Gia công nội thất gỗ
│   └── service-04.jpg             # 04 - Hoàn thiện sản phẩm
└── process/                       # [Section 08] Hình ảnh thực tế các bước quy trình
    ├── process-01.jpg             # Bản vẽ kỹ thuật & khảo sát
    ├── process-02.jpg             # Tuyển chọn phôi gỗ thô
    └── process-03.jpg             # Lắp ráp kiểm tra & đóng gói
```

### ⚡ Cách thay thế ảnh thật khi sẵn sàng:
1. Bạn chỉ cần sao chép các tệp ảnh thực tế đè vào đúng tên tệp và thư mục tương ứng trong `public/assets/`.
2. Không cần sửa bất kỳ dòng code nào. Giao diện và các tỷ lệ khung hình đã được tối ưu hóa responsive tự động thích ứng.

---

## 🏗️ Danh sách các Section độc lập

1. **Section 01 — Header & Navigation:** Logo text/image fallback, navigation mượt mà, đổi màu tự động khi cuộn trang, menu mobile drawer.
2. **Section 02 — Hero:** Bố cục toàn màn hình với hình ảnh xưởng sản xuất, typography tinh tế, slogan *"Kiến tạo giá trị từ gỗ."*, nút scroll indicator.
3. **Section 03 — About (Giới thiệu):** Bố cục tạp chí bất đối xứng (Asymmetrical Editorial Grid), ảnh chân dung người thợ bên trái, thông điệp thương hiệu bên phải.
4. **Section 04 — Company Image (Bản sắc):** Khối hình ảnh trung tâm giới thiệu nhà máy Hoàng Sơn, hỗ trợ nhấp chuột mở xem ảnh phóng to chi tiết (Lightbox Modal).
5. **Section 05 — Projects (Dự án):** Nền chocolate sang trọng `#4A2E1F`, thanh trượt carousel trực quan, bộ lọc danh mục sản phẩm, modal chi tiết thông số vật liệu.
6. **Section 06 — Clients (Khách hàng):** Dải logo vector monochrome tối giản trên nền ngà ivory.
7. **Section 07 — Services (Dịch vụ):** Bố cục lưới bất đối xứng cao cấp với khối nổi bật OEM dark brown và 3 khối ODM, gia công gỗ, hoàn thiện.
8. **Section 08 — Manufacturing Process (Quy trình):** 6 bước quy trình sản xuất chuẩn hóa với số thứ tự, đường nối desktop và timeline mobile.
9. **Section 09 — Craftsmanship (Người thợ):** Kể chuyện thương hiệu với tiêu đề *"We care with our golden hands"*, ảnh thợ thao tác lớn và các chỉ số đo lường chuẩn xác.
10. **Section 10 — Contact (Liên hệ):** Thông tin công ty chuẩn hóa phía bên trái, form gửi yêu cầu đối tác màu nâu chocolate với trường nhập liệu màu kem, kiểm tra hợp lệ (validation) và thông báo thành công.
11. **Section 11 — Footer:** Chân trang độc lập với liên kết nhanh, triết lý, mạng xã hội và bản quyền.

---

## 🚀 Khởi chạy dự án

```bash
# Cài đặt thư viện (nếu cần)
npm install

# Chạy môi trường phát triển (Dev server)
npm run dev

# Đóng gói sản phẩm (Build production)
npm run build
```
