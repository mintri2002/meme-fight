# Hướng dẫn phát hành Meme Fight: Dojo of Rizz

## Các đường dẫn chính thức

* **GitHub Repository:** https://github.com/mintri2002/meme-fight
* **Chơi ngay (Cloudflare Pages):** https://meme-fight.pages.dev
* **Chơi ngay (GitHub Pages):** https://mintri2002.github.io/meme-fight/
* **itch.io (Web HTML5 + Android APK):** https://mintri2002.itch.io/meme-fight-dojo-of-rizz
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

## 2. Đăng & cập nhật trên itch.io (bằng `butler` CLI)

Trang game đã tạo tại **https://mintri2002.itch.io/meme-fight-dojo-of-rizz** (`mintri2002/meme-fight-dojo-of-rizz`).

### Đẩy bản mới bằng 1 lệnh (`butler`)
```bash
# Đẩy bản Web HTML5 (tự build & bỏ _headers)
npm run deploy:itch

# Đẩy bản Android APK
butler push release/meme-fight-android.apk mintri2002/meme-fight-dojo-of-rizz:android
```

### Thiết lập lần đầu trên trang edit itch.io
*(Hoặc tải thủ công **`release/meme-fight-itch.zip`** từ [Releases → latest](https://github.com/mintri2002/meme-fight/releases/latest) nếu không dùng `butler`.)*

1. Vào trang chỉnh sửa game (`meme-fight-dojo-of-rizz`) và tải lại trang (F5).
2. **Uploads:** tick **`This file will be played in the browser`** ở kênh `html5` (và kiểm tra `Android` đã tick ở kênh `android`).
3. **Embed options:**
   * Chọn **`Embed in page`**.
   * **Viewport dimensions:** **`1280 × 720`**.
   * Tick chọn: **`Mobile friendly`**, **`Automatically start on page load`**, **`Fullscreen button`**.
   * **Orientation (mobile):** **`Landscape`**.
4. **Cover image:** tải lên **`docs/cover-itch.jpg`** *(hoặc `public/icon.svg`)*.
5. **Tags:** `fighting`, `meme`, `2d`, `anime`, `arcade`, `local-multiplayer`, `html5`.
6. Bấm **Save & view page** (đổi Draft → Public khi sẵn sàng).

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

---

## 4. Tự động hóa 1 lệnh (`npm run deploy:all`) & GitHub Secrets

### Deploy cục bộ 1 lệnh (đã xác thực sẵn `wrangler` + `butler`)
```bash
npm run deploy:all       # typecheck -> test:sim -> pack:itch -> Cloudflare Pages -> itch.io (html5)
npm run deploy:all:full  # như trên + deploy Online Worker (server/) + đẩy Android APK lên itch.io
```

### Tự động 100% trên GitHub Actions khi `git push main`
Hai workflow đã gắn sẵn bước tùy chọn (không làm hỏng CI nếu chưa thêm secret):
- `gh secret set BUTLER_API_KEY --repo mintri2002/meme-fight` *(lấy tại https://itch.io/user/settings/api-keys)* → tự đẩy cả `:html5` và `:android` lên itch.io.
- `gh secret set CLOUDFLARE_API_TOKEN --repo mintri2002/meme-fight` & `gh secret set CLOUDFLARE_ACCOUNT_ID --repo mintri2002/meme-fight` → tự deploy Cloudflare Pages từ GitHub Actions.

---

## 5. Vercel & Netlify (tự động từ GitHub, 1-click)

Đã cấu hình sẵn **`vercel.json`** và **`netlify.toml`** (build `npm run build`, output `dist`). Chỉ cần vào [Vercel](https://vercel.com/new) hoặc [Netlify](https://app.netlify.com/start) → **Import repo `mintri2002/meme-fight`** là tự động deploy mỗi lần push GitHub.

---

## 6. Checklist đăng thủ công lên Newgrounds, Game Jolt & Kho Android APK

Dùng chung 3 file đã chuẩn bị sẵn:
- **HTML5 ZIP:** `release/meme-fight-itch.zip` *(viewport **`1280 × 720`**, hướng **`Landscape`**, hỗ trợ mobile)*
- **Android APK:** `release/meme-fight-android.apk` *(hoặc tải mới nhất từ [Releases → latest](https://github.com/mintri2002/meme-fight/releases/latest))*
- **Ảnh bìa:** `docs/cover-itch.jpg`
- **Mô tả & tags:** copy trực tiếp từ mục **Gợi ý mô tả đăng itch.io (VI / EN)** ở trên.
