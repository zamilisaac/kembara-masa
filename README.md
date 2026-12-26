# Kembara Masa

Game aksi 3D untuk ulang kaji **Sejarah Tahun 6** (KSSR Semakan 2017). Pemain ialah pengembara masa yang mengutip serpihan Jam Malaysia.

Main terus dalam pelayar, telefon atau komputer. Tiada pemasangan dan tiada akaun. Kemajuan disimpan dalam pelayar pemain sahaja.

## Sumber
- Sempadan negeri: [Natural Earth](https://www.naturalearthdata.com/) (domain awam)
- 3D: [three.js](https://threejs.org/) r128 (MIT)
- Font: Titan One dan Baloo 2 (SIL Open Font License)

## Deploy (Cloudflare Workers)
Folder `public/` dihidangkan sebagai aset statik. Tiada langkah build.

- Automatik: sambungkan repo ini dalam Workers Builds, deploy command `npx wrangler deploy`
- Manual: `npx wrangler deploy`
