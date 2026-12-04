# Saytni o‘zingizda ishga tushirish

Bu sayt — Next.js + SQLite (Node 24). SQLite uchun **doimiy disk** kerak: `data/` papkasida
baza (`firdavs.db`) va yuklangan rasm/CV fayllari turadi. Shu papkani saqlab qolsangiz,
ma’lumotlaringiz hech qachon yo‘qolmaydi.

Loyihada `Dockerfile` bor — uni istalgan serverda ishga tushirsa bo‘ladi.

---

## 1-variant: VPS (eng arzon va to‘liq nazorat)

Kerak: Ubuntu 24.04 server (masalan Hetzner CX22 ~€4/oy), domen (ixtiyoriy).

1. Serverga SSH bilan kiring: `ssh root@SERVER_IP`
2. Docker o‘rnating: `curl -fsSL https://get.docker.com | sh`
3. Loyihani serverga yuklang (GitHub’dan klon yoki `scp` bilan).
4. `.env.production` faylini yarating:

   ```
   ADMIN_PASSWORD="kuchli-parolingiz"
   AUTH_SECRET="openssl rand -hex 32 natijasi"
   SITE_URL="https://domeningiz.uz"
   ```

   `openssl rand -hex 32` bilan tasodifiy kalit yasang.

5. Imidjni yig‘ing: `docker build -t firdavs-dev .`
6. Ishga tushiring (baza `data/` ni tashqarida saqlaydi):

   ```
   docker run -d --name firdavs --restart unless-stopped \
     -p 80:3000 \
     -v /srv/firdavs/data:/app/data \
     --env-file .env.production \
     firdavs-dev
   ```

7. Sayt `http://SERVER_IP` da ochiladi. Domen uchun DNS’da `A` yozuvini server IP’siga
   qarating; HTTPS uchun Caddy o‘rnating (`/etc/caddy/Caddyfile`):

   ```
   domeningiz.uz {
     reverse_proxy 127.0.0.1:80
   }
   ```

   `systemctl reload caddy` — sertifikat o‘zi olinadi.

**Yangilash:** yangi kodni yuklab, `docker build` → `docker rm -f firdavs` → 6-qadamni qayta
bajaring. `data/` volume’da bo‘lgani uchun ma’lumot saqlanadi.

---

## 2-variant: Render / Railway (server boshqarishsiz)

1. Loyihani GitHub’ga yuklang (`.env.local` hech qachon commit qilinmasin — `.gitignore` da).
2. Render’da **New → Web Service → Docker**.
3. **Disk** qo‘shing: mount path `/app/data`, 1 GB. Busiz ma’lumot har deployda o‘chadi
   (free tarifda disk yo‘q — Starter tarifi kerak).
4. Environment: `ADMIN_PASSWORD`, `AUTH_SECRET`, `SITE_URL` (Render bergan domen).
5. Deploy → `https://….onrender.com` manzili ishlaydi; o‘z domeningizni Settings → Custom
   Domain’da ulashingiz mumkin.

---

## Zaxira (backup) — eng muhim odat

Baza va rasmlar `data/` da. Zaxira uchun:

```
tar -czf firdavs-backup-$(date +%F).tar.gz data/
```

Bu faylni kompyuteringizga yoki boshqa joyga saqlang. Tiklash: tar’ni ochib, `data/` ni
joyiga qo‘yib, konteynerni qayta ishga tushiring.

---

## Muhim eslatmalar

- `ADMIN_PASSWORD` va `AUTH_SECRET` o‘zgarmasin: parolni almashtirsangiz saytga qayta kirasiz,
  `AUTH_SECRET` o‘zgarsa barcha eski sessiyalar bekor bo‘ladi.
- Dev server ishlab turgan paytda `next build` qilmang — `.next` buziladi.
- Sayt Node 24 talab qiladi (`node:sqlite`), shuning uchun imijdagi `node:24-slim` ni
  o‘zgartirmang.
- Admin panel: `https://domeningiz.uz/admin` — parol `.env.production` dagi `ADMIN_PASSWORD`.
