# 📚 Language Arts Grade 4 (4GE) — End-of-Term 1 Revision App

Ứng dụng ôn tập tương tác **Language Arts Grade 4 (4GE)** đầy đủ âm thanh giọng đọc offline (**326 file MP3** đa giọng Aria / Emma / Andrew + từ vựng) và **80 ảnh thật** cho toàn bộ từ vựng & Flashcards/Games.

## 🚀 Cấu trúc thư mục deploy (100% Static & Offline-ready)
- `index.html` — Trang chính (đã bật sẵn `SQ_USE_LOCAL_AUDIO = true`, không cần API Key vẫn phát đầy đủ giọng đọc)
- `.nojekyll` — Tắt Jekyll khi deploy GitHub Pages
- `css/style.css` — Giao diện responsive đầy đủ
- `js/` — `engine.js`, `audio.js`, `games.js`, `exporter.js`
- `data/` — `registry.js`, `subjects/la-4ge.js`
- `assets/la-4ge/vocab/` — 80 ảnh thật chất lượng cao
- `audio/la-4ge/` — 27 file bài đọc/bài mẫu đa giọng (`aria`, `emma`, `andrew`) + 299 file phát âm từ vựng trong `words/`

## 🌐 Cách Deploy lên GitHub Pages
1. Tạo repository mới trên GitHub (ví dụ `LAgrade4`).
2. Upload toàn bộ nội dung bên trong thư mục `deploy/LAgrade4/` lên nhánh `main` (đảm bảo `index.html` nằm ở thư mục gốc repo).
   ```bash
   cd deploy/LAgrade4
   git init
   git add .
   git commit -m "Deploy LA Grade 4 (4GE) offline revision app"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
3. Vào **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → bấm **Save**.
4. Sau 1–2 phút, mở link `https://<USERNAME>.github.io/<REPO>/` để sử dụng và chia sẻ!

## 💻 Chạy Offline trên máy tính
- Chỉ cần mở trực tiếp file `index.html` bằng Chrome / Edge / Safari (hoặc chạy local server), toàn bộ **80 ảnh thật** và **326 file giọng đọc MP3** đều hoạt động không cần mạng.
