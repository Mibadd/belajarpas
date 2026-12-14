export interface QuizOption {
  label: string;
  score: 1 | 2 | 3 | 4;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface ResultProfile {
  id: "pemula" | "berkembang" | "strategis";
  minScore: number;
  maxScore: number;
  title: string;
  badge: string;
  summary: string;
  tips: string[];
}

export interface QuizSubmission {
  name: string;
  email: string;
  answers: Record<number, number>; // questionId -> score
  totalScore: number;
  profileId: ResultProfile["id"];
  completedAt: string;
}

/** Huruf pilihan ala LJK, sesuai urutan opsi. */
export const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

/*
  Urutan opsi sengaja diacak per soal supaya jawaban "terbaik" (skor 4)
  tidak selalu berada di posisi yang sama.
*/
export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Seberapa konsisten jadwal belajarmu dalam seminggu terakhir?",
    options: [
      { label: "Belajar 3–4 hari, tapi jamnya berubah-ubah.", score: 3 },
      { label: "Hampir tidak ada jadwal, biasanya baru belajar menjelang ujian.", score: 1 },
      { label: "Hampir setiap hari di jam yang kurang lebih sama.", score: 4 },
      { label: "Belajar kalau ingat atau kalau ada tugas saja.", score: 2 },
    ],
  },
  {
    id: 2,
    question: "Saat menemukan materi sulit, apa yang biasanya kamu lakukan pertama kali?",
    options: [
      { label: "Melewatinya dulu dan berharap nanti paham sendiri.", score: 1 },
      { label: "Memecahnya jadi bagian kecil, lalu mencari contoh atau penjelasan lain.", score: 4 },
      { label: "Membaca ulang bagian yang sama berkali-kali.", score: 2 },
      { label: "Langsung bertanya ke teman, guru, atau dosen.", score: 3 },
    ],
  },
  {
    id: 3,
    question: "Bagaimana caramu mencatat atau merangkum materi yang baru dipelajari?",
    options: [
      { label: "Menyalin hampir semua kalimat dari buku atau slide.", score: 2 },
      { label: "Menandai bagian penting dengan stabilo.", score: 3 },
      { label: "Jarang mencatat, cukup dibaca saja.", score: 1 },
      { label: "Merangkum dengan kata-kataku sendiri, lengkap dengan contoh.", score: 4 },
    ],
  },
  {
    id: 4,
    question: "Seberapa sering fokusmu terpecah oleh notifikasi HP saat belajar?",
    options: [
      { label: "Sesekali, tapi aku cepat kembali fokus.", score: 3 },
      { label: "Hampir setiap beberapa menit aku mengecek HP.", score: 1 },
      { label: "Jarang. HP sudah kujauhkan atau kubuat senyap.", score: 4 },
      { label: "Cukup sering, apalagi kalau grup chat sedang ramai.", score: 2 },
    ],
  },
  {
    id: 5,
    question: "Bagaimana caramu mengecek apakah kamu benar-benar paham materi tersebut?",
    options: [
      { label: "Menjelaskan ulang tanpa melihat catatan, atau mengerjakan soal latihan.", score: 4 },
      { label: "Membaca ulang catatan sampai terasa familiar.", score: 2 },
      { label: "Tidak mengecek. Baru ketahuan saat ujian.", score: 1 },
      { label: "Mengerjakan beberapa soal sambil sesekali mengintip catatan.", score: 3 },
    ],
  },
  {
    id: 6,
    question: "Kapan kamu biasanya mengulang kembali materi yang sudah dipelajari?",
    options: [
      { label: "Beberapa hari sebelum ujian.", score: 2 },
      { label: "Terjadwal: sehari, beberapa hari, dan seminggu setelah belajar.", score: 4 },
      { label: "Malam sebelum ujian, sistem kebut semalam.", score: 1 },
      { label: "Kalau ada waktu luang di minggu yang sama.", score: 3 },
    ],
  },
  {
    id: 7,
    question: "Lingkungan seperti apa yang biasanya kamu gunakan untuk belajar?",
    options: [
      { label: "Di mana saja, sering sambil rebahan atau menonton.", score: 1 },
      { label: "Tempat yang cukup tenang, walau kadang ramai.", score: 3 },
      { label: "Kamar atau kafe, tapi banyak gangguan di sekitar.", score: 2 },
      { label: "Tempat khusus yang rapi, tenang, dan bebas gangguan.", score: 4 },
    ],
  },
  {
    id: 8,
    question: "Setelah selesai belajar satu topik, langkah apa yang biasa kamu ambil?",
    options: [
      { label: "Mengerjakan beberapa soal latihan.", score: 3 },
      { label: "Langsung beralih ke hal lain.", score: 1 },
      { label: "Mencatat bagian yang belum paham dan merencanakan sesi berikutnya.", score: 4 },
      { label: "Menutup buku dan merasa sudah cukup.", score: 2 },
    ],
  },
];

export const MIN_SCORE = QUESTIONS.length * 1; // 8
export const MAX_SCORE = QUESTIONS.length * 4; // 32

export const PROFILES: ResultProfile[] = [
  {
    id: "pemula",
    minScore: 8,
    maxScore: 15,
    title: "Penjelajah Pemula",
    badge: "Perlu Struktur",
    summary:
      "Kamu punya niat belajar, tetapi ritme dan sistem belajarmu masih mudah goyah oleh distraksi.",
    tips: [
      "Mulai dari sesi super singkat 15–20 menit (Pomodoro) dengan HP di mode Do Not Disturb.",
      "Tetapkan 1 target spesifik sebelum membuka materi, misalnya “selesai 1 sub-bab”.",
      "Tulis 3 kalimat rangkuman dengan bahasamu sendiri setiap selesai sesi.",
    ],
  },
  {
    id: "berkembang",
    minScore: 16,
    maxScore: 24,
    title: "Pembelajar Berkembang",
    badge: "Cukup Terarah",
    summary:
      "Fondasi belajarmu sudah cukup baik, namun retensi dan evaluasi pemahaman masih bisa dinaikkan.",
    tips: [
      "Terapkan Active Recall: tutup catatan, lalu coba jelaskan ulang poin penting tanpa melihat teks.",
      "Jadwalkan pengulangan singkat (Spaced Repetition) di hari ke-1, ke-3, dan ke-7.",
      "Berhenti mencatat semua kalimat. Fokus hanya pada konsep inti dan contoh soal.",
    ],
  },
  {
    id: "strategis",
    minScore: 25,
    maxScore: 32,
    title: "Pembelajar Strategis",
    badge: "Siap Optimal",
    summary: "Kamu sudah memiliki kebiasaan belajar yang kuat, terstruktur, dan reflektif.",
    tips: [
      "Coba metode Feynman: ajarkan atau tulis ulang materi sulit seolah menjelaskan ke pemula.",
      "Tantang dirimu dengan proyek mini atau studi kasus nyata agar ilmumu langsung teruji.",
      "Lakukan evaluasi mingguan untuk memangkas aktivitas belajar yang kurang berdampak.",
    ],
  },
];

export function calculateScore(answers: Record<number, number>): number {
  return QUESTIONS.reduce((total, q) => total + (answers[q.id] ?? 0), 0);
}

export function getProfile(totalScore: number): ResultProfile {
  return (
    PROFILES.find((p) => totalScore >= p.minScore && totalScore <= p.maxScore) ??
    (totalScore < PROFILES[0].minScore ? PROFILES[0] : PROFILES[PROFILES.length - 1])
  );
}

export function getProfileById(id: ResultProfile["id"]): ResultProfile {
  return PROFILES.find((p) => p.id === id) ?? PROFILES[0];
}
