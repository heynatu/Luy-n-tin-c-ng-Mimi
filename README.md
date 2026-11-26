# Tin Học Vui — Website Thực Hành Tin Học Tiểu Học (GDPT 2018)

Ứng dụng web tương tác giúp học sinh Tiểu học (**Lớp 3, Lớp 4, Lớp 5**) luyện tập trực tiếp kỹ năng Tin học trên trình duyệt, hoạt động hoàn toàn phía Client (Frontend-only), lưu tiến độ bằng `localStorage` và sẵn sàng triển khai lên **Vercel**.

## Tính năng nổi bật

- **Khối Lớp 3 — Làm quen & Thao tác nền tảng**
  - **Luyện thao tác chuột (5 cấp độ):** Di chuyển (Hover), Nháy trái (Left Click), Nháy đúp (Double Click), Nháy phải mở menu ngữ cảnh hoạt hình (Right Click), Kéo thả phân loại & ghép bộ phận máy tính (Drag & Drop). Tích hợp SVG con chuột phát sáng nút cần bấm.
  - **Luyện gõ 10 ngón chuẩn khoa học (5 cấp độ):** Bàn phím ảo QWERTY và đôi bàn tay 10 ngón đồng bộ màu 100%, đánh dấu phím có gai `F` và `J`, đo tốc độ WPM, độ chính xác (%), chuỗi Combo và thưởng 1–3 Sao.
- **Khối Lớp 4 — Thành thạo & Khám phá**
  - **Luyện gõ tiếng Việt có dấu (Telex & VNI):** Tích hợp bộ gõ Telex/VNI ngay trong trình duyệt kèm bảng quy tắc gợi ý tự đổi theo kiểu gõ, luyện từ chữ đơn, từ ghép đến ca dao tục ngữ.
  - **Mô phỏng Quản lý Tệp & Thư mục (Mini File Explorer):** Thực hành tạo thư mục, đổi tên, sắp xếp tệp vào đúng thư mục môn học và xóa tệp rác.
  - **An toàn trên Internet:** Trò chơi tình huống trực quan giúp nhận biết liên kết lạ, bảo vệ mật khẩu và ứng xử văn minh.
- **Khối Lớp 5 — Tư duy & Ứng dụng**
  - **Soạn thảo văn bản & Phím tắt:** Trình soạn thảo mini chấm điểm tự động định dạng (`Ctrl+B`, `Ctrl+I`, `Ctrl+U`, màu chữ, căn giữa) + Mini-game phản xạ phím tắt (`Ctrl+C`, `Ctrl+V`, `Ctrl+Z`, `Ctrl+S`).
  - **Tư duy lập trình kéo-thả (5 màn mê cung 5×5):** Ghép khối lệnh kiểu Scratch (`Đi thẳng`, `Rẽ trái`, `Rẽ phải`, `Lặp lại 2/3 lần`) và bấm Chạy để điều khiển nhân vật đến ngôi sao.
  - **Đua Tên Lửa gõ nhanh:** Thử thách gõ đoạn văn tiếng Việt điều khiển tên lửa về đích và nhận huy hiệu tốc độ.
- **Gamification & Thân thiện phòng máy trường học:** Nhân vật đồng hành Cú Mèo Bíp, âm thanh Web Audio API (có nút Bật/Tắt), bộ sưu tập Huy hiệu, nút **Đổi học sinh / Xóa tiến độ**.

## Cài đặt & chạy trên máy (Local)

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển (http://localhost:3000)
npm run dev

# 3. Kiểm tra kiểu TypeScript và đóng gói production
npm run lint
npm run build
```

## Đưa lên GitHub và triển khai lên Vercel

1. Khởi tạo Git và đẩy mã nguồn lên GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Tin Hoc Vui"
   git branch -M main
   git remote add origin https://github.com/<ten-tai-khoan>/tin-hoc-vui.git
   git push -u origin main
   ```
2. Truy cập [vercel.com](https://vercel.com), chọn **Add New → Project** và kết nối repository `tin-hoc-vui`.
3. Vercel sẽ tự động nhận diện **Vite** (`Build Command: npm run build`, `Output Directory: dist`). File `vercel.json` đã cấu hình sẵn rewrite mọi đường dẫn về `/index.html` để không bị lỗi 404 khi tải lại trang.
4. Nhấn **Deploy** và chia sẻ đường link cho học sinh thực hành!
