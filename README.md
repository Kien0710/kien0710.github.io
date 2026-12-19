# IT Portfolio — "System / Signal"

Portfolio tĩnh (HTML + CSS + JS thuần, không framework, không cần build). Lấy cảm hứng từ antiantiart.com
(HUD máy quay → HUD khởi động hệ thống, nhãn metadata `R: L: S: A:`, cursor có chữ, chuyển trang clip-path),
được đơn giản hoá cho nhà tuyển dụng IT.

## Cấu trúc

```
index.html            Khung trang, header, overlay (preloader, curtain, palette…)
assets/css/style.css  Toàn bộ giao diện + chuyển động (design tokens ở đầu file)
assets/js/data.js     ← THÔNG TIN CỦA BẠN: chỉ cần sửa file này
assets/js/app.js      Router, hiệu ứng, cursor, command palette, GitHub live, i18n
assets/cv.pdf         (tuỳ chọn) CV — đặt file vào đây rồi ghi `cv: 'assets/cv.pdf'` trong data.js
storyboard.html       Storyboard thiết kế & thông số chuyển động
```

## Thay thông tin cá nhân (`assets/js/data.js`)

1. `profile`: họ tên, chữ viết tắt logo, vai trò, câu headline, nơi ở, email, số năm kinh nghiệm, bio (VI/EN).
2. `socials`: link GitHub, LinkedIn… (để `''` để ẩn).
3. `githubUser`: tên đăng nhập GitHub → trang **Stack** tự lấy số repo, sao, ngôn ngữ, repo mới nhất
   (cache 1 giờ, tự dùng dữ liệu dự phòng nếu API lỗi).
4. `projects`: 3–5 dự án tốt nhất. Mỗi dự án: vấn đề → giải pháp → kết quả (số liệu thật) → bài học, link Live/Code.
   Ảnh bìa được vẽ tự động; muốn dùng ảnh thật thì thêm `cover: 'assets/img/ten-anh.jpg'`.
5. `experience`, `education`, `certifications`, `skills` (mức `primary` / `secondary` / `learning`), `uses`.

## Chạy thử trên máy

```powershell
python -m http.server 5173 --bind 127.0.0.1
```
rồi mở http://127.0.0.1:5173

## Đưa lên mạng miễn phí (GitHub Pages)

1. Tạo repo `<username>.github.io` trên GitHub, đẩy toàn bộ thư mục này lên nhánh `main`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / root.
3. Vài phút sau site có tại `https://<username>.github.io`. Router dùng `#/` nên không cần cấu hình thêm.
   (Netlify / Vercel / Cloudflare Pages: kéo-thả thư mục là chạy.)

## Tính năng

- Preloader HUD (1 lần / phiên, bấm hoặc nhấn phím để bỏ qua) hiển thị số năm kinh nghiệm, số dự án, chứng chỉ.
- Chuyển trang curtain + nhãn route kiểu terminal; Back/Forward giữ vị trí cuộn; focus về tiêu đề trang (a11y).
- Cursor tùy biến có nhãn (Xem / Mở / Sao chép), ảnh preview bám chuột khi hover dự án (chỉ desktop).
- Command palette `Ctrl/⌘ K` hoặc `/`: điều hướng, sao chép email, mở GitHub/LinkedIn, tải CV, đổi theme/ngôn ngữ.
- Song ngữ VI/EN, sáng/tối (nhớ lựa chọn), lọc dự án theo loại, đếm số khi cuộn tới, marquee theo vận tốc cuộn.
- Tôn trọng `prefers-reduced-motion` (tắt preloader, cursor, parallax). Responsive tới 375px.

## Kiểm thử

Được kiểm bằng Playwright + Edge qua 8 vòng: 87 kiểm tra (chuyển trang, back/forward, bấm nhanh liên tiếp,
palette, copy email, lọc, ngôn ngữ, theme, 404, deep link, bàn phím, mobile menu, tràn ngang, reduced-motion,
độ mượt khung hình khi chuyển trang ≈ 60fps, 0 lỗi console).
