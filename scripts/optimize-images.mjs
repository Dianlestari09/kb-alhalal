import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('assets/images');
const OUT_DIR = path.resolve('public/images');

// Map original filenames to clean, SEO-friendly webp filenames
const IMAGE_MAP = [
  ['kb-halal.png', 'hero-kb-al-halal.webp', 1600],
  ['kartun.png', 'ilustrasi-anak.webp', 640],
  ['kepala-sekolah.PNG', 'kepala-sekolah.webp', 800],
  ['guru-arrahman.PNG', 'guru-arrahman.webp', 800],
  ['guru-arrahiim.PNG', 'guru-arrahiim.webp', 800],
  ['guru-almalik.PNG', 'guru-almalik.webp', 800],
  ['doa-pembiasaan.jpeg', 'doa-pembiasaan.webp', 1200],
  ['ibadah-pembiasaan1.jpeg', 'ibadah-pembiasaan.webp', 1200],
  ['senam.jpeg', 'senam-1.webp', 1200],
  ['senam2.jpeg', 'senam-2.webp', 1200],
  ['pondok-ramadhan.jpeg', 'pondok-ramadhan.webp', 1200],
  ['maulid-nabi.jpeg', 'maulid-nabi.webp', 1200],
  ['isramiraj.jpeg', 'isra-miraj.webp', 1200],
  ['kunjungan-balai-kota.jpeg', 'kunjungan-balai-kota.webp', 1200],
  ['kunjungan-wisata.jpeg', 'kunjungan-wisata.webp', 1200],
  ['lepas-pisah.jpeg', 'lepas-pisah-1.webp', 1200],
  ['lepas-pisah2.jpeg', 'lepas-pisah-2.webp', 1200],
  ['mewarnai1.jpeg', 'mewarnai-1.webp', 1200],
  ['mewarnai2.jpeg', 'mewarnai-2.webp', 1200],
  ['menanam.jpeg', 'menanam.webp', 1200],
  ['lomba-mewarnai.jpeg', 'lomba-mewarnai.webp', 1200],
  ['ekstra-mengaji1.jpeg', 'ekstra-mengaji-1.webp', 1200],
  ['ekstra-mengaji2.jpeg', 'ekstra-mengaji-2.webp', 1200],
  ['ruang-kelas1.jpeg', 'ruang-kelas-1.webp', 1200],
  ['ruang-kelas2.jpeg', 'ruang-kelas-2.webp', 1200],
  ['ruang-kelas3.jpeg', 'ruang-kelas-3.webp', 1200],
  ['bermain.jpeg', 'bermain-1.webp', 1200],
  ['bermain2.jpeg', 'bermain-2.webp', 1200],
  ['motorik1.jpeg', 'motorik-1.webp', 1200],
  ['motorik2.jpeg', 'motorik-2.webp', 1200],
  ['lapangan.jpeg', 'lapangan-1.webp', 1200],
  ['lapangan2.jpeg', 'lapangan-2.webp', 1200],
  ['lapangan3.jpeg', 'lapangan-3.webp', 1200],
  ['buku-cerita.jpeg', 'buku-cerita.webp', 1200],
  ['loker.jpeg', 'loker-buku.webp', 1200],
  ['visual.jpeg', 'audio-visual-1.webp', 1200],
  ['visual2.jpeg', 'audio-visual-2.webp', 1200],
  ['kotak-p3k.jpeg', 'kotak-p3k.webp', 1200],
  ['pembelajaran1.jpeg', 'pembelajaran-1.webp', 1200],
  ['pembelajaran2.jpeg', 'pembelajaran-2.webp', 1200],
];

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  let totalIn = 0;
  let totalOut = 0;

  for (const [srcName, outName, maxWidth] of IMAGE_MAP) {
    const srcPath = path.join(SRC_DIR, srcName);
    const outPath = path.join(OUT_DIR, outName);

    try {
      const statIn = await fs.stat(srcPath);
      totalIn += statIn.size;

      await sharp(srcPath)
        .rotate()
        .resize({ width: maxWidth, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(outPath);

      const statOut = await fs.stat(outPath);
      totalOut += statOut.size;
      console.log(
        `OK ${srcName} -> ${outName} (${(statIn.size / 1024).toFixed(0)} KB -> ${(statOut.size / 1024).toFixed(0)} KB)`
      );
    } catch (err) {
      console.warn(`SKIP ${srcName}: ${err.message}`);
    }
  }

  console.log(
    `\nTotal: ${(totalIn / 1024 / 1024).toFixed(2)} MB -> ${(totalOut / 1024 / 1024).toFixed(2)} MB (${((1 - totalOut / totalIn) * 100).toFixed(1)}% hemat)`
  );
}

run();
