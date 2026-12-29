# Hướng dẫn phát hành Meme Fight: Dojo of Rizz

## Các đường dẫn chính thức

* **GitHub Repository:** https://github.com/mintri2002/meme-fight
* **Chơi ngay (Cloudflare Pages):** https://meme-fight.pages.dev
* **Chơi ngay (GitHub Pages):** https://mintri2002.github.io/meme-fight/
* **Online Room Server (Cloudflare Workers + Durable Objects):** `wss://meme-fight-online.meme-fight-server.workers.dev`
* **Tải Android APK & gói itch.io mới nhất:** https://github.com/mintri2002/meme-fight/releases/latest

Mỗi khi bạn `git push` code mới lên nhánh `main`, GitHub Actions sẽ **tự động**:
1. Build & cập nhật web trên **GitHub Pages**.
2. Build file **`meme-fight-android.apk`** (cài chơi trên Android) và **`meme-fight-itch.zip`**, rồi đẩy lên mục **Releases → latest**.

---

## 1. Cloudflare Pages & Online Server

### Web Frontend (đã deploy bằng Wrangler)
* Project name: `meme-fight` (`https://meme-fight.pages.dev`)
* Deploy lại thủ công khi sửa code:
  ```bash
  npm run deploy:cf
  ```
* *(Tùy chọn)* Nối tự động với GitHub: vào [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **meme-fight** → **Settings** → kết nối repo `mintri2002/meme-fight` với **Build command:** `npm run build`, **Build output directory:** `dist`.

### Online Room Server (đã deploy bằng Wrangler)
* Worker name: `meme-fight-online` (`https://meme-fight-online.meme-fight-server.workers.dev`, WebSocket: `wss://meme-fight-online.meme-fight-server.workers.dev/ws`)
* Endpoint kiểm tra sức khỏe: `https://meme-fight-online.meme-fight-server.workers.dev/health`
* Deploy lại khi sửa `server/`:
  ```bash
  cd server
  npm run deploy
  ```

---

## 2. Đăng lên itch.io (cộng đồng game indie & nhận góp ý)

Dùng file **`release/meme-fight-itch.zip`** *(đã đóng gói sẵn trong repo cục bộ, hoặc tải từ [Releases → latest](https://github.com/mintri2002/meme-fight/releases/latest))*. Gói zip này đã loại bỏ `_headers` để nhúng iframe trên itch.io không bị chặn.

1. Vào https://itch.io/game/new
2. **Title:** `Meme Fight: Dojo of Rizz`
3. **Kind of project:** chọn **`HTML`**.
4. **Uploads:** tải lên **`release/meme-fight-itch.zip`** và tick **`This file will be played in the browser`**.
5. **Embed options:**
   * Chọn **`Embed in page`**.
   * **Viewport dimensions:** **`1280 × 720`**.
   * Tick chọn: **`Mobile friendly`**, **`Automatically start on page load`**, **`Fullscreen button`**.
   * **Orientation (mobile):** **`Landscape`**.
6. **Cover image:** tải lên **`docs/cover-itch.jpg`** *(hoặc `public/icon.svg`)*.
7. **Tags:** `fighting`, `meme`, `2d`, `anime`, `arcade`, `local-multiplayer`, `html5`.
8. Bấm **Save & view page** (đổi Draft → Public khi sẵn sàng).

### Gợi ý mô tả đăng itch.io (VI / EN)

> **Meme Fight: Dojo of Rizz** is a fast-paced 2D comic fighting game mixing *Shadow Fight 2* readability with *Dragon Ball FighterZ* 6-button combos — featuring **80 global meme fighters**, each with their own body silhouette, outfit, weapons, and supers!
>
> **Features:**
> - **80 Meme Fighters** across 4 categories (Hot Trend, Animals, Icons, Real & Film)
> - **FighterZ 6-button combat** (`WASD` + `J` Light / `K` Medium / `L` Heavy & `2L` Launcher / `U` Skills / `I` Super Dash, Vanish, Ki Charge, Grab / `O` Lv.1 & Lv.3 Supers)
> - **7-Chapter Campaign (42 Bosses) + Armory upgrades**
> - **VS CPU, Local 2P** (`Arrows` + `Numpad 1–6`), and **Online Room Code**
> - **Bilingual English / Vietnamese (`EN ↔ VI`)** toggle + landscape mobile touch controls
>
> ---
>
> **Meme Fight: Dojo of Rizz** là tựa game đối kháng 2D phong cách comic kết hợp *Shadow Fight 2* và bộ nút combo 6 phím kiểu *Dragon Ball FighterZ*, quy tụ **80 nhân vật meme toàn cầu** với ngoại hình/trang phục/chiêu thức riêng!
> - Chế độ **Campaign 7 chương (42 Boss)** + nâng cấp **Armory**
> - Chế độ **VS CPU**, **Local 2P** (2 người chung bàn phím) và **Online Room Code**
> - Hỗ trợ song ngữ **Việt – Anh** và nút cảm ứng ngang trên **Android/Mobile**

---

## 3. Cài đặt trên Android (APK & PWA)

* **APK offline:** Tải **`meme-fight-android.apk`** từ [Releases → latest](https://github.com/mintri2002/meme-fight/releases/latest) → mở file `.apk` → cho phép cài ứng dụng không rõ nguồn gốc.
* **PWA nhanh không cần cài APK:** Mở https://meme-fight.pages.dev bằng Chrome trên điện thoại → menu `⋮` → **Thêm vào màn hình chính (Install app)** → xoay ngang màn hình để chơi toàn màn hình.
