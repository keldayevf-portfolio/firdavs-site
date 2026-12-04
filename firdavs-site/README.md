# Firdavs.dev — portfolio va loyihalar

Shaxsiy portfel sayti: loyihalar, journal (maqolalar), lab (tajribalar), resume va aloqa
formasi. Ikki tilda (o‘zbekcha / inglizcha), telefonga ilova (PWA) sifatida o‘rnatiladi.

## Texnologiyalar

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- SQLite (`node:sqlite`) — baza `data/firdavs.db`, yuklangan fayllar `data/uploads/`
- Admin panel: parol + HMAC imzolangan HttpOnly cookie

## Ishga tushirish

```bash
npm ci
npm run dev
```

`.env.example` ni `.env.local` ga nusxalab, `ADMIN_PASSWORD`, `AUTH_SECRET` va `SITE_URL`
qiymatlarini to‘ldiring. Admin panel: `/admin`.

Production uchun:

```bash
npm run build
npm start
```

## Serverda (Docker)

```bash
docker build -t firdavs-dev .
docker run -d --name firdavs --restart unless-stopped \
  -p 3000:3000 \
  -v /srv/firdavs/data:/app/data \
  --env-file .env.production \
  firdavs-dev
```

`/app/data` — doimiy disk: baza va rasmlar shu yerda saqlanadi.

## Muhim

- `data/` papkasini o‘chirmang — kontent va rasmlar shu yerda.
- `.env.local` va `.env.production` fayllari hech qachon repoga qo‘shilmaydi.
- Deploy bo‘yicha batafsil: `DEPLOY.md`.
