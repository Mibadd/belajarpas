# BelajarPas

Aplikasi web mini: halaman penjualan (`/`) + kuis 8 pertanyaan (`/kuis`) yang memberi profil belajar dan 3 tips praktis. Tanpa login dan tanpa database. Semua data (jawaban, nama, email, hasil) disimpan di `localStorage` perangkat pengguna.

## Fitur

- **Halaman penjualan**: hero dengan CTA, Masalah, Manfaat, Cara Kerja, CTA akhir, dan footer. Navbar sticky dengan tombol "Mulai Kuis".
- **Kuis 8 soal**: 1 soal per layar, progress bar dan teks "Pertanyaan X dari 8", 4 opsi per soal (skor 1–4, urutannya diacak). Tombol Sebelumnya aktif mulai soal ke-2, dan Selanjutnya baru aktif setelah memilih jawaban.
- **Form nama & email**: wajib diisi sebelum hasil muncul. Validasinya: nama minimal 2 karakter, email berformat `nama@domain.com`, dan pesan error tampil inline.
- **Hasil**: skor total 8–32 dibagi ke 3 profil (Penjelajah Pemula 8–15, Pembelajar Berkembang 16–24, Pembelajar Strategis 25–32), sapaan nama, badge email, visual skor, dan 3 tips.
- **Persistensi**: progres dan hasil tetap ada saat halaman di-refresh. "Ulangi Kuis" menghapus data.
- **Mobile-first**: layout 1 kolom di bawah 768px, tombol dan opsi selebar layar dengan tinggi ≥ 48px, font body 16px, tanpa scroll horizontal.

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Lucide React · Vercel

## Struktur

```text
src/
├── app/
│   ├── layout.tsx          # font, metadata
│   ├── page.tsx            # halaman penjualan
│   └── kuis/page.tsx       # alur kuis
├── components/
│   ├── LandingSections.tsx # Navbar, Hero, Masalah, Manfaat, Cara Kerja, CTA, Footer
│   ├── AnswerSheet.tsx     # ilustrasi lembar jawaban di hero
│   ├── QuizFlow.tsx        # state: soal -> form -> hasil (+ localStorage)
│   ├── QuizStep.tsx        # kartu 1 soal + progress
│   ├── LeadForm.tsx        # form nama & email + validasi
│   └── ResultView.tsx      # halaman hasil + tips
├── data/quizData.ts        # 8 soal, 3 profil, fungsi skor
└── lib/storage.ts          # baca/tulis localStorage
```

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
```

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Di vercel.com, pilih **Add New → Project**, impor repo tersebut, lalu klik **Deploy** (tanpa konfigurasi tambahan).

Alternatif tanpa GitHub: jalankan `npx vercel` lalu `npx vercel --prod` dari folder ini.
