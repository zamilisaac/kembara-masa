# Kembara Masa

Game aksi 3D untuk ulang kaji **Sejarah Tahun 6** (KSSR Semakan 2017). Pemain ialah pengembara masa yang mengutip serpihan Jam Malaysia.

Main terus dalam pelayar, telefon atau komputer. Tiada pemasangan dan tiada akaun. Kemajuan disimpan dalam pelayar pemain sahaja.

## Kandungan
32 game, meliputi Tajuk 10, 11 dan 12.

## Ubah kandungan
Soalan dan teks ada dalam `src/data*.js`. Selepas mengubah, jalankan `python3 build.py`.

## Rekod kemajuan
`src/plus.js` simpan jawapan betul/salah (`S.ac`), fakta yang perlu diulang (`S.w`) dan masa main (`S.dy`) dalam pelayar pemain sahaja. Ia menghasilkan senarai "Ulang ini", laporan ibu bapa, peringatan rehat (`S.rm`, minit) dan butang dengar soalan. Dalam permainan mini, panggil `rt(soalan)` bila betul dan `wr(soalan, jawapan)` bila salah.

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

Fakta disemak dengan Buku Teks Sejarah Tahun 6 SK (DBP, 2021).

| Standard | Game |
|---|---|
| 10.1.1, 10.1.3 | Gali Tokoh, Pecah Halangan |
| 10.1.2 | Menara Sejarah, Potong Fakta MA63, Labirin Suara |
| 10.1.4 | Pecah Halangan |
| 10.2.1 | Peta Malaysia, Peti Jata (asal nama) |
| 10.2.2, 10.2.3 | Kilang Gelaran, Meriam Pos, Kad Ingatan |
| 10.2.4 | Kad Ingatan (bendera, lagu), Peti Jata (jata) |
| 10.3.1, 10.3.3 | Tarik Tali, Ketuk Kebencian, Terbang Amalan |
| 10.3.2 | Jambatan Prinsip, Wau Matlamat |
| 11.1.1, 11.1.2 | Barisan Muhibah, Kanta Masa |
| 11.1.3 | Pesta Muzik |
| 11.1.4, 11.1.5 | Gasing Pangkah |
| 11.2.1 hingga 11.2.4 | Larian Harmoni |
| 11.3.1 hingga 11.3.3 | Rumah Terbuka, Sambung Cahaya, Kanta Masa |
| 12.1.1 hingga 12.1.3 | Menara Pemimpin, Memancing Jasa |
| 12.2.1 hingga 12.2.3 | Lombong Masa, Kilang Negara, Cantum Ekonomi |
| 12.3.1 hingga 12.3.4 | Gelanggang Juara, Penalti Legenda |
| 12.4.1 hingga 12.4.5 | Misi Dunia |

Jata digambarkan melalui satu unsur utama, bukan lukisan jata penuh. Bagi Perak dan Selangor, game menggunakan tajuk lagu negeri.
