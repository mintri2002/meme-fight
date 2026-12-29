# Meme Fight: Dojo of Rizz

Game đối kháng 2D phong cách comic full-color lấy cảm hứng từ **Shadow Fight 2** + **Dragon Ball FighterZ**, chơi trên **PC (Web)** và **Android (Capacitor / APK / PWA)**.

## Link chơi & tải xuống
- **Chơi ngay (Cloudflare Pages):** https://meme-fight.pages.dev
- **Chơi ngay (GitHub Pages):** https://mintri2002.github.io/meme-fight/
- **Chơi & tải trên itch.io:** https://mintri2002.itch.io/meme-fight-dojo-of-rizz
- **Tải Android APK & gói itch.io mới nhất:** https://github.com/mintri2002/meme-fight/releases/latest
- **Online Room Server (Cloudflare Workers + Durable Objects):** `wss://meme-fight-online.meme-fight-server.workers.dev`
- **Hướng dẫn phát hành chi tiết:** [DEPLOY.md](./DEPLOY.md)

## Tính năng nổi bật
- **80 nhân vật meme toàn cầu** chia thành 4 nhóm (`20 Hot Trend`, `18 Động Vật`, `19 Icons`, `23 Phim & Đời Thực`) — mỗi nhân vật có ngoại hình/tỷ lệ cơ thể, trang phục, vũ khí và hitbox riêng (đã tối ưu hitbox công bằng cho các nhân vật nhỏ gọn như Anya, Pikachu, Smurf Cat, El Gato, Tom & Jerry).
- **Cơ chế chiến đấu FighterZ 6 nút:** Light (`J`), Medium (`K`), Heavy/Launcher (`L` / `2L`), Skill (`5U` / `6U` / `2U`), Super Dash / Vanish / Ki Charge / Dragon Grab (`I` / `4I` / `2I`), Lv.1 Super @ 50 Rizz & Lv.3 Ultimate @ 100 Rizz (`O`).
- **Auto-Block & Mix-up:** Đứng đỡ High/Mid, ngồi đỡ Low, phá giáp (Guard Break), Gatling cancel `J → K → L`.
- **Campaign 7 Chương (42 Boss) + Armory:** Nâng cấp HP / ATK / Rizz, mở khóa vũ khí và nhân vật, chế độ Hard.
- **VS Mode:** VS CPU, **Local 2P** trên 1 bàn phím PC, và **Online Room Code** (Cloudflare Workers + Durable Objects).
- **Song ngữ Việt – Anh (`VI ↔ EN`)** lưu tự động trong `localStorage`.
- **Đa nền tảng:** Điều khiển bàn phím đầy đủ trên PC + bộ nút 6 phím multi-touch xoay ngang (Landscape) trên Android/mobile.

## Điều khiển (PC)
- **Player 1:** `W A S D` di chuyển · `J` Nhẹ · `K` Trung · `L` Nặng (`2L` Hất tung) · `U` Chiêu thức (`5U`/`6U`/`2U`) · `I` Lao/Tốc biến/Tụ Rizz/Bắt · `O` Siêu chiêu (`Lv.1`/`Lv.3`)
- **Player 2 (Local 2P):** `Phím mũi tên` di chuyển · `Numpad 1/2/3/4/5/6` tương ứng `J/K/L/U/I/O`

## Phát triển & Kiểm thử
```bash
npm install
npm run dev          # Chạy dev server (Vite)
npm run typecheck    # Kiểm tra TypeScript
npm run test:sim     # Chạy 12 bài test mô phỏng chiến đấu & đủ 80 nhân vật
npm run build        # Build production ra dist/
npm run pack:itch    # Đóng gói release/meme-fight-itch.zip
npm run deploy:itch  # Build & đẩy thẳng bản HTML5 lên itch.io qua butler
npm run cap:sync     # Đồng bộ web assets sang project Android
```

## Online Room Server (Cloudflare Workers + Durable Objects)
```bash
cd server
npm install
npm run dev          # Local WebSocket tại ws://localhost:8787
npm run deploy       # Deploy lên Cloudflare Workers
```
Server production mặc định đã được gắn sẵn (`wss://meme-fight-online.meme-fight-server.workers.dev`). Bạn vẫn có thể dán URL server riêng trong mục **Online Room Code** hoặc đặt biến môi trường `VITE_ONLINE_SERVER_URL` khi build.

## Android (Capacitor)
GitHub Actions tự động build `meme-fight-android.apk` và `meme-fight-itch.zip` mỗi khi push lên nhánh `main` (tải ở mục [Releases → latest](https://github.com/mintri2002/meme-fight/releases/latest)). Để build cục bộ, chạy `npm run cap:sync` rồi mở thư mục `android/` trong Android Studio (`sensorLandscape`).
