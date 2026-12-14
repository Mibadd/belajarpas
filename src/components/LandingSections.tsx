import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Clock3,
  Hourglass,
  ListChecks,
  ScanSearch,
  Signpost,
  Zap,
} from "lucide-react";
import { AnswerSheet } from "./AnswerSheet";
import { Brand } from "./Brand";
import { btnPrimary } from "./ui";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#dde1e7] bg-desk/90 backdrop-blur">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <Brand />
        <Link
          href="/kuis"
          className="inline-flex min-h-11 items-center rounded-xl border-2 border-graphite bg-pencil px-4 text-sm font-bold text-graphite hover:bg-pencil-deep"
        >
          Mulai Kuis
        </Link>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className={`${container} grid items-center gap-12 pt-8 pb-16 md:grid-cols-[1.2fr_0.8fr] md:pt-16 md:pb-24`}>
      <div>
        <p className="inline-flex rounded-full border border-ink-line bg-sheet px-3 py-1 text-sm font-semibold text-ink">
          Kuis Gratis • 2 Menit • 8 Pertanyaan
        </p>
        <h1 className="mt-5 text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-balance sm:text-5xl lg:text-[3.6rem]">
          Capek Belajar Lama Tapi Cepat Lupa? Temukan Cara Belajar yang Pas untukmu.
        </h1>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">
          Jawab 8 pertanyaan singkat di BelajarPas dan dapatkan profil gaya belajarmu beserta tips
          praktis yang langsung bisa dicoba hari ini.
        </p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:items-start">
          <Link href="/kuis" className={`${btnPrimary} w-full text-lg sm:w-auto`}>
            Mulai Kuis Sekarang
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <p className="text-sm text-muted">Gratis, tanpa perlu daftar akun.</p>
        </div>
      </div>
      <div className="pb-4 md:pb-0">
        <AnswerSheet />
      </div>
    </section>
  );
}

const PROBLEMS = [
  {
    icon: Hourglass,
    title: "Belajar berjam-jam tapi materi tidak menempel",
    text: "Waktunya sudah habis, tapi besoknya isi materi menguap karena metodenya tidak cocok dengan cara kerja otakmu.",
  },
  {
    icon: BellRing,
    title: "Mudah terdistraksi dan cepat bosan",
    text: "Sudah coba ikut cara belajar teman atau konten viral, tapi baru 10 menit tanganmu sudah meraih HP.",
  },
  {
    icon: Signpost,
    title: "Bingung mulai dari mana",
    text: "Menghadapi materi baru, persiapan ujian, atau skill baru terasa berat karena tidak tahu langkah pertamanya.",
  },
];

export function Problems() {
  return (
    <section id="masalah" className="scroll-mt-20 bg-sheet py-16 md:py-24">
      <div className={container}>
        <h2 className="max-w-2xl text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
          Belajarnya sudah, hasilnya belum kelihatan?
        </h2>
        <p className="mt-3 max-w-xl text-lg text-muted">Kalau salah satu ini terasa akrab, kamu tidak sendirian.</p>

        <ul className="mt-10 grid border-y-2 border-ink md:grid-cols-3">
          {PROBLEMS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="border-ink-line py-7 not-last:border-b md:px-7 md:not-last:border-r md:not-last:border-b-0 md:first:pl-0 md:last:pr-0"
            >
              <Icon className="h-7 w-7 text-ink" strokeWidth={2} aria-hidden="true" />
              <h3 className="mt-4 text-xl leading-snug font-bold">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    icon: ScanSearch,
    title: "Kenali pola belajarmu",
    text: "Tahu kekuatan dan hambatan belajarmu secara objektif, bukan sekadar tebakan.",
  },
  {
    icon: ListChecks,
    title: "Tips singkat, langsung praktik",
    text: "Rekomendasi spesifik untuk profilmu, tanpa teori yang bertele-tele.",
  },
  {
    icon: Clock3,
    title: "Hemat waktu belajar",
    text: "Fokus pada metode yang paling efektif untukmu dan tinggalkan yang tidak berdampak.",
  },
  {
    icon: Zap,
    title: "Cepat dan praktis",
    text: "Cukup 2 menit dari HP atau laptop, hasilnya langsung keluar.",
  },
];

export function Benefits() {
  return (
    <section id="manfaat" className="scroll-mt-20 py-16 md:py-24">
      <div className={container}>
        <h2 className="max-w-2xl text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
          Yang kamu dapat dari 2 menit ini
        </h2>
        <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pencil">
                <Icon className="h-6 w-6 text-graphite" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: "Jawab 8 pertanyaan",
    text: "Pilih jawaban yang paling menggambarkan kebiasaan belajarmu.",
  },
  {
    title: "Isi nama dan email",
    text: "Masukkan nama panggilan dan email agar hasilmu dipersonalisasi.",
  },
  {
    title: "Lihat hasil dan tips",
    text: "Dapatkan kategori belajarmu lengkap dengan langkah perbaikan singkat.",
  },
];

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-sheet py-16 md:py-24">
      <div className={container}>
        <h2 className="max-w-2xl text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
          Cuma 3 langkah
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 md:flex-col md:gap-4">
              {i < STEPS.length - 1 && (
                // garis putus-putus ke langkah berikutnya
                <span
                  aria-hidden="true"
                  className="absolute top-14 -bottom-8 left-7 border-l-2 border-dashed border-ink-line md:top-7 md:right-[-2.5rem] md:bottom-auto md:left-14 md:border-t-2 md:border-l-0"
                />
              )}
              <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-[50%] border-2 border-ink bg-sheet">
                <span className="grid h-10 w-10 place-items-center rounded-[50%] bg-graphite text-lg font-black text-sheet">
                  {i + 1}
                </span>
              </span>
              <div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-1 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className={`${container} py-16 md:py-24`}>
      <div className="rounded-2xl bg-graphite px-6 py-12 text-sheet sm:px-12 md:flex md:items-center md:justify-between md:gap-10">
        <div>
          <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.02em] text-balance sm:text-4xl">
            Siap tahu cara belajar paling efektif buatmu?
          </h2>
          <p className="mt-3 text-lg text-[#c9cdd4]">8 pertanyaan, sekitar 2 menit, hasilnya langsung keluar.</p>
        </div>
        <Link href="/kuis" className={`${btnPrimary} mt-8 w-full shrink-0 border-pencil shadow-[0_4px_0_0_#f0ae00] md:mt-0 md:w-auto`}>
          Coba Kuis BelajarPas Sekarang
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#dde1e7]">
      <div className={`${container} flex flex-col gap-2 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between`}>
        <div className="flex flex-col gap-1">
          <Brand />
          <p>Cara belajar yang pas, bukan yang paling lama.</p>
        </div>
        <p className="max-w-sm md:text-right">
          Prototipe aplikasi mini. Jawaban, nama, dan email hanya disimpan di perangkatmu.
        </p>
      </div>
    </footer>
  );
}
