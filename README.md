# LUMINA PVC – Konfigurator Lampu Tidur Pipa PVC

## Struktur
```
lumina-pvc/
├─ index.html          halaman utama (Hero, Konfigurator, Komponen, K3, HPP)
├─ css/style.css       tema gelap + aksen amber (#fbbf24 / #f59e0b)
├─ js/patterns.js      generator pola lubang (bintang/polkadot/spiral/gradasi)
├─ js/lamp.js          360° (drag/slider/auto), warna, pola, bor/ukir, simpan
├─ js/parts.js         exploded view bongkar-pasang + animasi
├─ js/k3.js            checklist APD + progres
├─ js/hpp.js           kalkulator HPP, harga jual, export JSON
├─ figma/Desain-UI-Figma-Lampu-PVC.html   desain statis awal
├─ figma/Lumina-PVC-Figma.html            HTML statis siap-Figma (4 variasi pola + frame desktop)
├─ figma/Lumina-PVC-Figma-Lengkap.html    LENGKAP: variasi pola + 5 halaman desktop + 5 layar mobile (pakai ini)
└─ figma/build-figma.js                   generator file di atas: node figma/build-figma.js
```
## Menjalankan
Buka `index.html` di browser, atau `npx serve .` Tanpa library/build, bisa langsung di-deploy ke Netlify.

## Ke Figma
1. Pasang plugin **html.to.design** di Figma.
2. Impor `figma/Desain-UI-Figma-Lampu-PVC.html` (upload file) untuk frame desain, atau tempel URL situs yang sudah di-deploy.
3. Interaksi (drag, slider) tidak ikut terimpor; buat ulang pakai Prototype/Variants di Figma. Acuan logikanya ada di folder `js/`.

## Catatan
- Rincian harga bahan di `js/hpp.js` hanyalah asumsi yang dijumlahkan ke Rp66.750 (sesuai desain). Sesuaikan dengan harga aslimu.
- Pembulatan Rp1.000 membuat Rp81.750 × 1,3 = Rp106.000, sama seperti desain.

## Tampilan 3D (three.js)
`js/lamp.js` kini memakai three.js r128 dari CDN (butuh internet). Untuk offline / hosting final, unduh
https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js ke `js/three.min.js`, lalu ganti `src` script three.js di `index.html` menjadi `js/three.min.js`.
Kontrol: drag = putar &amp; miring, scroll = zoom, tombol Sudut / Bongkar Pasang / Lampu Nyala di atas tampilan.
