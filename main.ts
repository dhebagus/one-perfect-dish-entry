import { mkdirSync, writeFileSync } from "node:fs";

// One Perfect Dish: Rendang Daging Sapi Minang — one concrete Indonesian
// recipe, written deterministically to /output/entry.txt.
const recipe = `RENDANG DAGING SAPI MINANG (4 porsi)

Bahan: 500 g daging sapi has dalam, potong 4 cm; 500 ml santan kental dari 1 butir kelapa; 100 ml santan encer; 2 lembar daun kunyit, sobek; 3 lembar daun jeruk; 1 batang serai, memarkan; 2 cm lengkuas, memarkan; 1 sdm asam kandis; 1 sdt garam; 1 sdt gula merah.

Bumbu halus: 8 cabai merah keriting, 6 bawang merah, 4 bawang putih, 3 cm jahe, 3 cm kunyit, 1 sdt ketumbar sangrai.

Cara: Tumis bumbu halus dengan 2 sdm minyak di api sedang 5 menit sampai harum dan berminyak. Masukkan daging, aduk hingga berubah warna. Tuang santan encer, daun kunyit, daun jeruk, serai, lengkuas, asam kandis, garam, gula; masak api kecil 1 jam. Tuang santan kental, aduk perlahan tiap 10 menit agar santan tidak pecah. Masak 1,5 jam lagi sampai kuah menyusut dan berminyak, daging empuk berwarna cokelat gelap. Sajikan hangat dengan nasi putih.

Wangi rempah, gurih santan, daging lembut berserat — dimasak perlahan, rasanya makin dalam keesokan harinya.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
