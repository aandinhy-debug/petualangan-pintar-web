# Petualangan Pintar: Misi Dunia Kecil

Proyek web React + TypeScript + Vite + Tailwind CSS yang dibungkus dari file TSX yang diberikan.

## Jalankan di komputer
1. Instal Node.js versi LTS dari https://nodejs.org/ jika belum tersedia.
2. Ekstrak ZIP ini.
3. Buka terminal di folder proyek.
4. Jalankan `npm install`.
5. Jalankan `npm run dev` lalu buka alamat lokal yang ditampilkan di terminal.
6. Untuk membuat versi publikasi, jalankan `npm run build`. Hasilnya berada di folder `dist`.

## Publikasikan ke Vercel
1. Unggah folder proyek ke repositori GitHub.
2. Masuk ke https://vercel.com/ dan pilih Add New → Project.
3. Impor repositori GitHub tersebut.
4. Framework preset: Vite; Build Command: `npm run build`; Output Directory: `dist`.
5. Pilih Deploy. Setelah sukses, Vercel akan memberi URL publik.

Catatan: aplikasi ini saat ini menggunakan penyimpanan lokal browser (`localStorage`), sehingga progres tidak otomatis tersinkron antarperangkat atau antarbrowser.

## Pembaruan tingkat kesulitan dan visual
- Misi Keranjang Warna kini menggunakan lebih banyak objek, empat warna pada level C, dan urutan objek yang diacak.
- Tantangan berhitung, ingatan urutan, perbandingan jumlah, pola, dan jembatan dibuat lebih menantang secara bertahap.
- Objek interaktif dan keranjang mendapatkan efek kedalaman, bayangan, gradasi, dan respons gerakan bergaya mainan 3D menggunakan CSS.

Catatan: jalankan `npm install` lalu `npm run build` untuk memverifikasi build sebelum deployment.
