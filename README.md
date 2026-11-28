# VORDEV

Landing page satu halaman studio pengembangan website dan sistem bisnis custom (React 18 + Vite 5 + TypeScript + Tailwind CSS 3.4).

## Struktur

```text
frontend/
  public/assets/           Logo resmi VORDEV, favicon, og-cover, dan screenshot proyek WebP
  public/fonts/            Font self-hosted (Sora & IBM Plex Sans WOFF2)
  src/components/          Header, Hero, Services, Work, Process, Faq, ContactFooter
  src/data/content.ts      Data layanan, 5 proyek nyata, alur kerja, dan FAQ
  src/lib/utils.ts         Helper WhatsApp (+62 859-2001-4454) dan kontak resmi
  src/index.css            @font-face, token permukaan browser, dan animasi
  dist/                    Hasil build produksi statis
backend/
  README.md                Ruang pengembangan API berikutnya
```

## Menjalankan

```bash
npm run dev       # Dev server lokal (Vite)
npm run build     # Typecheck (tsc --noEmit) + build produksi ke frontend/dist/
npm run preview   # Pratinjau build produksi
```

Upload isi `frontend/dist/` ke hosting statis (Vercel, Cloudflare Pages, Netlify, dll.).

## Menambah Proyek Portofolio

1. Simpan screenshot WebP (rasio 16:10, 1440×900) di `frontend/public/assets/projects/`.
2. Tambahkan entri baru pada array `PROJECTS` di `frontend/src/data/content.ts`.
3. Jalankan `npm run build` untuk memverifikasi tipe dan bundle.
