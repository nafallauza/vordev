# Design — VORDEV Interactive 3D Studio

## Visual World

Interactive 3D cutaway architectural studio room built in Three.js with warm walnut wood, matte micro-cement concrete, charcoal steel, two animated stylized studio developers (typing at the mechanical desk keyboard and working on a laptop at the window sofa lounge), and solid VORDEV orange `#FF6600` accents.

## Pin-Free Interactive Discovery

No always-on floating text pills clutter the 3D scene. Each clickable object carries a subtle pulsing `#FF6600` 3D ring beacon; hovering smoothly highlights the 3D object in warm `#FF6600` emissive tint, lifts it slightly, brightens its beacon, and shows a single cursor-following tooltip.

## Clickable 3D Objects

1. `Karya` — Main desk monitor displaying live project textures (5 real workspace builds).
2. `Layanan` — Left architectural pinboard wall (`Company Profile`, `Toko Online`, `ERP Custom`).
3. `Alur Kerja` — Window Sofa Lounge with seated character holding an open laptop + coffee table.
4. `FAQ` — Back-left archive bookshelf with orange VORDEV binder & studio plant.
5. `WhatsApp` — Stylized smartphone resting face-up on the front studio rug with periodic subtle buzz & screen glow.
6. `Lampu Meja` — Articulated desk lamp toggling Night / Day studio lighting.

## Section di bawah hero (revisi 3, 28 Nov 2026)

**Arah:** color-blocking berani ala landing page produk. Oranye VORDEV dipakai sebagai bidang warna besar, bukan cuma aksen. Ritme latar: kertas, grafit, kertas, tinta, kertas, oranye penuh, tinta.

**Palet**
| Nama | Hex | Peran |
|---|---|---|
| Paper | `#F5F5F2` | Latar terang (bukan krem) |
| Ink | `#141516` | Teks utama, latar Cara kerja dan footer |
| Graphite | `#232527` | Latar Karya, panel mock |
| VORDEV orange | `#FF6600` | Bidang warna besar (blok 100%, Kontak), hover baris layanan |
| Muted | `#5B5C60` | Teks pendukung di latar terang |

**Pilihan komponen dari 21st.dev per section**
| Section | Referensi 21st | Kenapa cocok | Penyesuaian |
|---|---|---|---|
| Tentang | Bold Stats (uilayout, id 18908) | Angka besar memberi isi, bukan cuma kalimat | Gambar diganti blok oranye "100%" + daftar klien; angka hanya yang nyata |
| Karya | Expandable Gallery (pola galeri 21st) | Sudah disukai user, tetap | Tidak diubah |
| Layanan | Services List (balick, id 33903) | Baris besar yang bisa dipindai, beda dari kartu bergambar Karya | Nomor dibuang (bukan urutan), harga diganti "cocok untuk", baris jadi oranye saat disorot |
| Cara kerja | Sticky Scroll Reveal (aceternity, id 952) | Tiap tahap punya visual sendiri | Dibuat tab dalam satu frame; panel kanan berisi mock UI nyata per tahap |
| Pertanyaan | FAQ Two Column (id 26656) | Rapi dan padat | Kolom kiri berisi ajakan tanya + testimoni |
| Kontak | CTA Section (shadcnstore) + HP 3D | Penutup paling berani | Latar oranye penuh, HP 3D, pesan WA |
| Footer | Footer "Northwind" | Sudah besar dan berfungsi | Tidak diubah |

**Revisi 4 (hasil audit, 29 Nov 2026)**
- Hero: teks utama "Website rapi. Milik Anda sepenuhnya." (menonjolkan kepemilikan source code). Ruangan 3D dimuat setelah halaman tampil, hanya kalau perangkat mendukung WebGL. Tanpa WebGL tampil tiga tampilan proyek nyata (`StudioFallback`), bukan pesan teknis. Tombol Siang/Malam hanya muncul kalau 3D aktif.
- three.js dipisah dari JS utama (awal 282 → 124 KB gzip). HP 3D di Kontak baru dimuat saat section-nya mendekat.
- Cara kerja: panel tahap Brief berisi percakapan WhatsApp lengkap (header, 6 pesan, kolom ketik); gelembung muncul bergantian saat terlihat.
- Karya: screenshot dipotong dari kiri-atas supaya judul website klien tidak terpotong.
- Halaman Template: template "Index" tampil (status "Segera rilis" sampai `lynkUrl` diisi), langkah beli pakai ikon (tanpa label "Langkah 01"), header dan lebar halaman sama dengan beranda.
- Build: `scripts/prerender.mjs` mengisi HTML beranda dan /template/ (teks terbaca sebelum JavaScript jalan), menambah JSON-LD ProfessionalService dan robots.txt. Isi `SITE_URL` di `frontend/src/lib/utils.ts` dengan domain final supaya canonical, og:url, gambar preview absolut, dan sitemap.xml ikut dibuat.
- Masih butuh bahan asli: foto founder, testimoni klien, angka Tentang yang lebih kuat, link Lynk.id, domain.

**Revisi 5: arah A "studio gelap yang menyatu" (disetujui user, 29 Nov 2026)**
- Masalah: ruangan 3D gelap dan kaya detail, lalu bagian bawah pindah ke krem/putih dengan banyak ruang kosong, sehingga terasa seperti situs lain.
- Referensi (dibuka lewat Chrome user):
  - basement.studio, hero-nya juga ruangan studio 3D. Diambil: bagian bawah tetap gelap, dinding klien, kemampuan 4 kolom, email raksasa di footer.
  - Cuberto, diambil: bento "kenapa kami" dengan angka besar.
  - Lusion, diambil: kalimat besar berundak setelah hero, garis dengan tanda +.
  - 21st: Logo Grid Cloud (#28152), Bento Features (#8320), polanya saja.
- Signature: **garis "lantai studio"**, yaitu garis tipis dengan tanda + di atas tiap section, menyambung ruangan 3D ke halaman datar. Oranye hanya untuk aksi, blok "100%", dan Kontak penuh.
- Palet bagian bawah: `#111113` dan `#161719` bergantian, teks `#F1EFEA`/`#A9A8A4`, garis putih 8%, oranye `#FF6600`.

| Frame | Pola | Latar |
|---|---|---|
| Tentang | Kalimat besar berundak + dinding 5 klien nyata (hover menampilkan screenshot) + sel ajakan oranye | #111113 |
| Karya | Galeri melebar (favorit user) + label jenis pekerjaan | #161719 |
| Layanan | Kalimat besar + 4 kolom dipisah garis, tiap kolom ada "Tanya harga" | #111113 |
| Cara kerja | Tab tahap + chat WhatsApp | #161719 |
| Kenapa VORDEV | Bento: blok oranye "100%" (angka berjalan) + 4 kartu | #111113 |
| Pertanyaan | Dua kolom, versi gelap | #161719 |
| Kontak | Oranye penuh + HP 3D; footer dengan email raksasa + wordmark | Oranye / #141516 |

**Revisi 6: fokus supaya pengunjung langsung menghubungi (29 Nov 2026)**
- HP 3D di Kontak dihapus (user: kurang). Gantinya pembuat brief: pilih jenis website, kapan dibutuhkan, dan nama usaha (opsional). Pesan WhatsApp tersusun otomatis, estimasi pengerjaan ikut tampil, lalu satu tombol besar "Kirim ke WhatsApp".
- Layanan: tiap kolom menampilkan lama pengerjaan dan harga ("Mulai …" kalau `priceFrom` diisi di `content.ts`, selain itu "Sesuai kebutuhan").
- Hero: baris bukti "Dipercaya Wedang Uwuh Bu Ngadi, FSLDK D.I. Yogyakarta, dan 3 klien lain".
- HP: tombol "Konsultasi gratis" menempel di bawah setelah hero (disembunyikan di Kontak).
- three.js sekarang hanya dipakai ruangan 3D di hero.

**Revisi 7: bagian bawah ikut tombol Siang/Malam (29 Nov 2026)**
- User: tanpa harga (harga ditentukan saat konsultasi), garis "+" dihapus, gaya harus nyaman di mata untuk orang yang mau konsultasi. Pilihan user: warna mengikuti tombol Siang/Malam di header.
- Malam = gelap lembut (`#1C1A19`/`#22201E`, kartu `#2A2725`, teks `#F3EDE6`). Siang = terang hangat (`#F7F2EA`/`#EFE8DD`, kartu putih, teks `#1F1A15`). Semua lewat variabel `.vd-lower` di `index.css`. Kontras teks ≥4,5:1 di kedua mode.
- Tombol Siang/Malam selalu tampil (juga tanpa WebGL). Hero siang: teks di atas panel krem supaya terbaca di depan dinding kayu.
- Layanan: hanya lama pengerjaan + tombol "Konsultasi gratis". Pesan WhatsApp Kontak ditutup "Boleh saya konsultasi dulu?".

**Revisi 8: lebih banyak karya asli, lebih sedikit kotak teks (29 Nov 2026)**
- Referensi: Halo Lab (penutup: ajakan di tengah dikelilingi screenshot karya yang dimiringkan), Clay (karya sebagai gambar besar).
- Tentang: kalimat berundak + pita screenshot karya yang berjalan pelan (berhenti saat disorot; mati untuk reduced motion).
- Layanan: 4 kartu bergambar; tiap layanan memakai screenshot proyek nyata sebagai contoh (label "Contoh: …"), cocok untuk siapa, lama pengerjaan, tombol konsultasi.
- Kontak: ajakan di tengah + kolase 6 screenshot di tepi (layar ≥1280px), pilihan layanan/waktu/nama usaha, kotak "Pesan yang akan terkirim", tombol besar ke WhatsApp.
