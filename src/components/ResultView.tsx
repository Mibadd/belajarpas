"use client";

import Link from "next/link";
import { useId, type Ref } from "react";
import {
  CalendarClock,
  ClipboardCheck,
  FlaskConical,
  Highlighter,
  Home,
  Mail,
  MessagesSquare,
  PenLine,
  RotateCcw,
  Target,
  Timer,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { MAX_SCORE, PROFILES, getProfileById, type QuizSubmission, type ResultProfile } from "@/data/quizData";
import { btnPrimary, btnSecondary } from "./ui";

const TIP_ICONS: Record<ResultProfile["id"], LucideIcon[]> = {
  pemula: [Timer, Target, PenLine],
  berkembang: [Undo2, CalendarClock, Highlighter],
  strategis: [MessagesSquare, FlaskConical, ClipboardCheck],
};

interface ResultViewProps {
  submission: QuizSubmission;
  onRetry: () => void;
  headingRef: Ref<HTMLHeadingElement>;
}

export function ResultView({ submission, onRetry, headingRef }: ResultViewProps) {
  const profile = getProfileById(submission.profileId);
  const icons = TIP_ICONS[profile.id];
  const profileHeadingId = useId();
  const tipsHeadingId = useId();
  const percent = Math.round((submission.totalScore / MAX_SCORE) * 100);

  return (
    <div className="step-in">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.02em] break-words outline-none sm:text-4xl"
        >
          Halo, {submission.name.trim()}!
        </h1>
      </div>
      <p className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#d5d9e0] bg-desk px-3 py-1 text-sm text-muted">
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{submission.email.trim()}</span>
      </p>

      {/* Kartu profil + skor */}
      <section aria-labelledby={profileHeadingId} className="mt-8 rounded-xl border-2 border-graphite p-5 sm:p-7">
        <div className="flex flex-col-reverse items-start gap-5 sm:flex-row sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-muted">Profil belajarmu</p>
            <h2 id={profileHeadingId} className="mt-1 text-2xl leading-tight font-extrabold tracking-[-0.015em] sm:text-3xl">
              {profile.title}
            </h2>
            <p className="mt-2 inline-flex rounded-full bg-pencil px-3 py-0.5 text-sm font-bold text-graphite">
              {profile.badge}
            </p>
          </div>
          {/* cap nilai bertinta, gema dari lembar jawaban di beranda */}
          <div className="stamp shrink-0 self-end rounded-lg sm:self-start border-[3px] border-ink px-3 py-2 text-center text-ink" style={{ animationDelay: "150ms" }}>
            <p className="text-3xl leading-none font-black tabular-nums sm:text-4xl">
              {submission.totalScore}
              <span className="text-lg font-bold sm:text-xl">/{MAX_SCORE}</span>
            </p>
            <p className="mt-1 text-xs font-bold">skor</p>
          </div>
        </div>

        <p className="mt-5 text-lg leading-relaxed">{profile.summary}</p>

        <div className="mt-6">
          <div
            className="h-3 overflow-hidden rounded-full bg-ink-soft"
            role="progressbar"
            aria-label={`Skor ${submission.totalScore} dari ${MAX_SCORE}`}
            aria-valuemin={0}
            aria-valuemax={MAX_SCORE}
            aria-valuenow={submission.totalScore}
          >
            <div className="h-full rounded-full bg-graphite" style={{ width: `${percent}%` }} />
          </div>
          <ul className="mt-2 grid grid-cols-3 gap-2 text-xs sm:text-sm">
            {PROFILES.map((p) => {
              const active = p.id === profile.id;
              return (
                <li key={p.id} className={`${active ? "font-bold text-graphite" : "text-muted"} last:text-right [&:nth-child(2)]:text-center`}>
                  <span className="block tabular-nums">
                    {p.minScore}–{p.maxScore}
                  </span>
                  <span className="block leading-tight">{p.title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Tips */}
      <section aria-labelledby={tipsHeadingId} className="mt-10">
        <h2 id={tipsHeadingId} className="text-2xl font-extrabold tracking-[-0.015em]">
          3 tips untuk dicoba minggu ini
        </h2>
        <ul className="mt-5 space-y-4">
          {profile.tips.map((tip, i) => {
            const Icon = icons[i] ?? PenLine;
            return (
              <li key={tip} className="flex gap-4 border-b border-ink-soft pb-4 last:border-b-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pencil">
                  <Icon className="h-5 w-5 text-graphite" aria-hidden="true" />
                </span>
                <p className="pt-2 text-base leading-relaxed">{tip}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onRetry} className={`${btnPrimary} w-full sm:w-auto`}>
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          Ulangi Kuis
        </button>
        <Link href="/" className={`${btnSecondary} w-full sm:w-auto`}>
          <Home className="h-5 w-5" aria-hidden="true" />
          Kembali ke Halaman Utama
        </Link>
      </div>
    </div>
  );
}
