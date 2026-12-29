# Kembara Masa

Game aksi 3D untuk ulang kaji **Sejarah Tahun 5 dan Tahun 6** (KSSR Semakan 2017). Pemain ialah pengembara masa yang mengutip serpihan Jam Malaysia.

Main: https://kembara-masa.pages.dev (pilih tahun di halaman utama)

Main terus dalam pelayar, telefon atau komputer. Tiada pemasangan dan tiada akaun. Kemajuan disimpan dalam pelayar pemain sahaja, berasingan bagi setiap tahun.

## Kandungan
| Tahun | Alamat | Permainan | Kod |
|---|---|---|---|
| 5 | `/t5/` | 25, Tajuk 6 hingga 9 | `src5/`, simpanan `kembara5` |
| 6 | `/t6/` | 32, Tajuk 10 hingga 12 | `src/`, simpanan `kembara1963` |

## Ubah kandungan
Fakta Tahun 5 ada dalam `src5/data.js`. Fakta Tahun 6 ada dalam `src/data*.js`. Enjin dikongsi daripada `src/`. Selepas mengubah, jalankan `python3 build.py`.

## Rekod kemajuan
`src/plus.js` simpan jawapan betul/salah (`S.ac`), fakta yang perlu diulang (`S.w`) dan masa main (`S.dy`) dalam pelayar pemain sahaja. Ia menghasilkan senarai "Ulang ini", laporan ibu bapa, peringatan rehat (`S.rm`, minit) dan butang dengar soalan. Dalam permainan mini, panggil `rt(soalan)` bila betul dan `wr(soalan, jawapan)` bila salah.

## Sumber
- Sempadan negeri: [Natural Earth](https://www.naturalearthdata.com/) (domain awam)
- 3D: [three.js](https://threejs.org/) r128 (MIT)
- Font: Titan One dan Baloo 2 (SIL Open Font License)

- Jata Negara: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Malaysia.svg), melalui pakej [coat-of-arms](https://www.npmjs.com/package/coat-of-arms)
- Bendera Malaysia dan negeri: Wikimedia Commons, melalui [fuadps/malaysia-state-flags](https://github.com/fuadps/malaysia-state-flags). Pencipta dan lesen setiap fail ada dalam [THIRD_PARTY_NOTICES](https://github.com/fuadps/malaysia-state-flags/blob/main/THIRD_PARTY_NOTICES.md); sebahagiannya CC BY-SA 3.0. Fail ditukar saiz kepada WebP.
- Bendera negara lain: [flag-icons](https://github.com/lipis/flag-icons) (MIT)

Jata dan bendera digunakan untuk pendidikan sahaja. Projek ini bukan produk rasmi kerajaan. Semak undang-undang lambang negara sebelum guna secara komersial.

## Deploy (Cloudflare Pages)
- Sambungkan repo ini di Cloudflare Pages, branch `main`
- Build command: kosong
- Build output directory: `public`

Setiap push ke `main` dideploy secara automatik.

## Liputan DSKP Tahun 5

Fakta disusun daripada teks digital Buku Teks Sejarah Tahun 5 SK. Muka surat ada dalam komen `src5/data.js`.

| Standard | Game |
|---|---|
| 6.1.1 hingga 6.1.3 | Dacing Waadat |
| 6.1.4 | Mesin Zaman |
| 6.1.5 | Kapal Kertas |
| 6.2.1, 6.2.2 | Angin Monsun |
| 6.2.3 hingga 6.2.5 | Domino Damai |
| 6.3.1 | Akar Bahasa |
| 6.3.2, 6.3.3 | Buih Kata |
| 7.1.1, 7.1.2 | Pertahan Kota |
| 7.1.3 | Perisik Malam |
| 7.1.4 | Bina Bandar |
| 7.2.1 | Lastik Wira |
| 7.2.2 | Sungai Rahsia |
| 7.2.3 | Papan Strategi (5 daripada 10 wira) |
| 7.3.1 | Teka Wajah |
| 7.3.2 | Suis Kereta Api |
| 7.3.3 | Detik Merdeka |
| 8.1.1, 8.1.2 | Meja Bulat |
| 8.1.3, 8.1.4 | Istiadat Diraja |
| 8.1.5 | Bayang Misteri |
| 9.1.1 hingga 9.1.3 | Cantum Jata |
| 9.2.1 hingga 9.2.4 | Studio Bendera |
| Pengayaan (bukan kod DSKP) | Hoki ASEAN |
| 9.3.1 hingga 9.3.5 | Berdiri Tegak |
| 9.4.1 hingga 9.4.4 | Penyelamat Kata |
| 9.5.1 hingga 9.5.3 | Lebah Raya |

## Liputan DSKP Tahun 6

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

## Cara belajar: jelajah, ingat, main

Setiap level mengajar dahulu sebelum menguji.

1. **Jelajah** (`src/jelajah.js`): laluan 3D. Hampiri objek untuk kenal fakta, kemudian lari ke pintu yang betul. Silap pintu tidak dihukum.
2. **Dibimbing** (`src/ajar.js`): dalam permainan, fakta baharu dipaparkan bersama jawapan dan anak panah. Salah pertama tidak menghilangkan hati.
3. **Sendiri**: fakta yang sama muncul semula tanpa petunjuk. Jika silap, ia diajar semula.

Isi nota ada dalam `src/nota.js` (Tahun 6) dan `src5/nota.js` (Tahun 5): `[gambar, label, penerangan]`. Laluan, kad Nota dan pintu ingatan semuanya guna senarai yang sama. `S.nt` menyimpan laluan yang siap, `S.kn` menyimpan tahap setiap fakta (0.5 ajar semula, 1 sudah ditunjuk, 2 ingat sendiri). Jangan guna semula nama medan `R` milik enjin seperti `R.ft` (langkah kaki) atau `R.h` (hati).

## Kampung Harmoni: standard nilai (kod K)

Kod K dalam DSKP (contohnya K10.1.5, K9.2.6) ialah nilai dan kepentingan, bukan fakta. Selepas semua level bagi satu standard siap, orang kampung meminta bantuan dalam situasi harian dan pemain memilih tindakan. Setiap pilihan baik menambah satu benda pada kampung. Tahun 5 ada 37 situasi, Tahun 6 ada 30, satu bagi setiap kod K.

- Kandungan: `src5/nilai.js` dan `src/nilai.js`. Enjin: `src/kampung.js`.
- Rekod: `S.kh` dalam simpanan sedia ada.

## Hadiah datang dan trivia

`src/hadiah.js`: hadiah harian (kitaran 7 hari), peti mingguan dengan warna beg baharu, dan satu trivia sehari (28 soalan). Simpanan `kembaraHadiah` dikongsi oleh Tahun 5 dan 6. Kiraan ialah jumlah hari datang, bukan hari berturut-turut, supaya anak tidak rasa dihukum apabila terlepas sehari.

### Lapan ragam jelajah

`src/ragam.js` memberi lapan cara mengenal fakta (jalan, gelap, belayar, kamera, puzzle, belon, tv, dinding), setiap satu dengan tiga suasana. `aturR()` membahagikannya supaya dua level berturut-turut tidak sama. `TERUS` dalam fail nota menyenaraikan level yang terus ke permainan, dan `LAIN` mengelakkan ragam yang serupa dengan permainannya.
