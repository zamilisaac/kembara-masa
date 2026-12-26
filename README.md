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

## Liputan DSKP (KSSR Semakan 2017)

Enam game dalam `src/mini3.js` menampung standard yang dahulu tertinggal: Pecah Halangan (10.1.1, 10.1.3, 10.1.4), Wau Matlamat (10.3.2), Gasing Pangkah (11.1.4, 11.1.5), Kanta Masa (11.1.1, 11.1.2, 11.3.3), Memancing Jasa (12.1.1 hingga 12.1.3), Cantum Ekonomi (12.2.3). Kad Ingatan kini ada 13 bendera dan lagu negeri (10.2.4). Belum ada: jata negeri.
