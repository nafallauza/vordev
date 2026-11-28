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
