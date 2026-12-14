"use client";

import { useId, type Ref } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { OPTION_LETTERS, type QuizQuestion } from "@/data/quizData";
import { btnPrimary, btnSecondary } from "./ui";

interface QuizStepProps {
  question: QuizQuestion;
  index: number;
  total: number;
  answers: Record<number, number>;
  onSelect: (score: number) => void;
  onPrev: () => void;
  onNext: () => void;
  headingRef: Ref<HTMLHeadingElement>;
}

export function QuizProgress({
  current,
  total,
  answeredIds,
  questionIds,
}: {
  current: number;
  total: number;
  answeredIds: Set<number>;
  questionIds: number[];
}) {
  const percent = Math.round((current / total) * 100);
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-bold text-graphite" aria-live="polite">
          Pertanyaan {current} dari {total}
        </p>
        {/* barisan bulatan ala LJK: terisi jika sudah dijawab */}
        <ol className="flex gap-1.5" aria-hidden="true">
          {questionIds.map((id, i) => (
            <li
              key={id}
              className={`h-3 w-4 rounded-[50%] border-[1.5px] ${
                answeredIds.has(id) ? "border-graphite bg-graphite" : "border-ink bg-transparent"
              } ${i + 1 === current ? "ring-2 ring-pencil ring-offset-1" : ""}`}
            />
          ))}
        </ol>
      </div>
      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-ink-soft"
        role="progressbar"
        aria-label="Progres kuis"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <div className="h-full rounded-full bg-graphite transition-[width] duration-300" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function QuizStep({ question, index, total, answers, onSelect, onPrev, onNext, headingRef }: QuizStepProps) {
  const groupName = useId();
  const headingId = useId();
  const selected = answers[question.id];
  const isLast = index === total - 1;

  return (
    <div className="step-in">
      <h1
        id={headingId}
        ref={headingRef}
        tabIndex={-1}
        className="text-[1.6rem] leading-tight font-extrabold tracking-[-0.02em] text-balance outline-none sm:text-3xl"
      >
        {question.question}
      </h1>

      <fieldset className="mt-6" aria-labelledby={headingId}>
        <div className="space-y-3">
          {question.options.map((option, i) => {
            const checked = selected === option.score;
            const letter = OPTION_LETTERS[i];
            return (
              <label
                key={option.label}
                className={`group flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-xl border-2 px-4 py-3 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink ${
                  checked ? "border-graphite bg-sheet" : "border-[#d5d9e0] bg-sheet hover:border-graphite-soft"
                }`}
              >
                <input
                  type="radio"
                  name={groupName}
                  value={option.score}
                  checked={checked}
                  onChange={() => onSelect(option.score)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`relative grid h-8 w-11 shrink-0 place-items-center rounded-[50%] border-2 text-sm font-bold ${
                    checked ? "border-graphite text-sheet" : "border-ink text-ink"
                  }`}
                >
                  {checked && <span className="bubble-fill absolute inset-0.5 rounded-[50%] bg-graphite" />}
                  <span className="relative">{letter}</span>
                </span>
                <span className={`text-base leading-snug ${checked ? "font-semibold text-graphite" : "text-graphite-soft"}`}>
                  {option.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button type="button" onClick={onPrev} disabled={index === 0} className={`${btnSecondary} w-full sm:w-auto`}>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          Sebelumnya
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={selected === undefined}
          className={`${btnPrimary} w-full sm:w-auto`}
        >
          {isLast ? "Lanjut ke Langkah Terakhir" : "Selanjutnya"}
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      {selected === undefined && (
        <p className="mt-3 text-center text-sm text-muted sm:text-right">Pilih salah satu jawaban untuk melanjutkan.</p>
      )}
    </div>
  );
}
