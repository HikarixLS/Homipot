# HomiPot

Website cửa hàng HomiPot giới thiệu và bán các mẫu hộp đựng đồ kết hợp chậu cây mini. Giao diện được xây dựng bằng React, tập trung vào trải nghiệm mua sắm responsive và nội dung tiếng Việt.

## Tính năng

- Danh sách sản phẩm với danh mục, xem nhanh, biến thể và giá.
- Giỏ hàng, mã khuyến mãi, tính phí giao hàng và thanh toán miễn phí vận chuyển từ ngưỡng đơn hàng.
- Mua nhanh, xem ảnh phóng to, thư viện ảnh, đánh giá, chính sách và câu hỏi thường gặp.
- Giao diện tối ưu cho máy tính và thiết bị di động.

> **Lưu ý:** Đây hiện là giao diện frontend. Biểu mẫu đặt hàng chỉ tạo xác nhận đơn hàng ở phía trình duyệt; chưa kết nối backend, lưu đơn hàng hoặc xử lý thanh toán thực tế.

## Yêu cầu

- Node.js 20 trở lên
- npm

## Chạy trên máy local

```bash
npm ci
npm run dev
```

Mở URL được Vite hiển thị trong terminal (thường là `http://localhost:5173`).

## Build và xem thử bản production

```bash
npm run build
npm run preview
```

Lệnh build tạo website tĩnh trong thư mục `dist/`; `npm run preview` phục vụ bản build đó để kiểm tra local.

## Deploy

Workflow tại `.github/workflows/deploy.yml` tự build và deploy lên GitHub Pages khi có thay đổi trên nhánh `main`, hoặc khi được chạy thủ công trong GitHub Actions. Trong phần cài đặt Pages của repository, chọn **GitHub Actions** làm nguồn deploy.

Vite hiện cấu hình `base: '/Homipot/'` trong `vite.config.js` cho đường dẫn GitHub Pages của repository này. Nếu đổi tên repository hoặc deploy tại domain root, hãy cập nhật `base` tương ứng.

## Cấu trúc chính

```text
src/
  components/     Các phần giao diện và modal
  data/           Dữ liệu sản phẩm, cửa hàng và mã khuyến mãi
  hooks/          React hooks dùng chung
  utils/          Hàm tiện ích
  App.jsx         Trạng thái giỏ hàng và điều phối giao diện
  index.css       Tailwind CSS và kiểu nền tảng
public/images/    Hình ảnh sản phẩm
```

Thông tin liên hệ, sản phẩm, giá và mã khuyến mãi được khai báo trong `src/data/homipotData.js`. Hình sản phẩm được đặt trong `public/images/`.

## Công nghệ

- React 19
- Vite 6
- Tailwind CSS 4
- Lucide React
- anime.js
