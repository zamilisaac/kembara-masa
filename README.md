# Kembara Masa

Game aksi 3D untuk ulang kaji **Sejarah Tahun 6** (KSSR Semakan 2017). Pemain ialah pengembara masa yang mengutip serpihan Jam Malaysia.

Main terus dalam pelayar, telefon atau komputer. Tiada pemasangan dan tiada akaun. Kemajuan disimpan dalam pelayar pemain sahaja.

## Kandungan
19 tahap, 16 jenis permainan, meliputi Tajuk 10, 11 dan 12.

## Ubah kandungan
Soalan dan teks ada dalam `src/data*.js`. Selepas mengubah, jalankan `python3 build.py`.

## Sumber
- Sempadan negeri: [Natural Earth](https://www.naturalearthdata.com/) (domain awam)
- 3D: [three.js](https://threejs.org/) r128 (MIT)
- Font: Titan One dan Baloo 2 (SIL Open Font License)

## Deploy (Cloudflare Pages)
- Sambungkan repo ini di Cloudflare Pages, branch `main`
- Build command: kosong
- Build output directory: `public`

Setiap push ke `main` dideploy secara automatik.

## Stesen Masa (mod utama)

Pemain berjalan bebas di stesen 6 bilik, menyiapkan tugasan tangan rawak (`src/tasks.js`), membaiki sabotaj dan mencari penyamar yang bercakap fakta salah (`src/station.js`). 19 game lama ada dalam menu Arked.
