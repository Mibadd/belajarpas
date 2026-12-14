"use client";

import { use, useEffect, useRef, useState } from "react";
import { browser } from "react-dom";
import { QUESTIONS, calculateScore, getProfile, type QuizSubmission } from "@/data/quizData";
import {
  clearAll,
  loadProgress,
  loadSubmission,
  saveProgress,
  saveSubmission,
  type QuizProgress as Progress,
} from "@/lib/storage";
import { LeadForm } from "./LeadForm";
import { QuizProgress, QuizStep } from "./QuizStep";
import { ResultView } from "./ResultView";

const EMPTY_PROGRESS: Progress = { stage: "quiz", step: 0, answers: {}, name: "", email: "" };
const QUESTION_IDS = QUESTIONS.map((q) => q.id);

/**
 * Alur kuis lengkap: 8 soal -> form nama & email -> hasil.
 * Dirender hanya di browser karena state awalnya dibaca dari localStorage.
 */
export function QuizFlow() {
  use(browser("Progres dan hasil kuis disimpan di localStorage."));

  const [submission, setSubmission] = useState<QuizSubmission | null>(() => loadSubmission());
  const [progress, setProgress] = useState<Progress>(() => loadProgress() ?? EMPTY_PROGRESS);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const viewKey = submission ? "result" : `${progress.stage}-${progress.step}`;
  const firstRender = useRef(true);

  // Simpan progres supaya tidak hilang saat halaman di-refresh.
  useEffect(() => {
    if (!submission) saveProgress(progress);
  }, [progress, submission]);

  // Setiap pindah layar: bawa fokus & posisi gulir ke judul yang baru.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [viewKey]);

  const question = QUESTIONS[progress.step];
  const answeredIds = new Set(QUESTION_IDS.filter((id) => progress.answers[id] !== undefined));

  function update(patch: Partial<Progress>) {
    setProgress((prev) => ({ ...prev, ...patch }));
  }

  function handleSelect(score: number) {
    setProgress((prev) => ({ ...prev, answers: { ...prev.answers, [question.id]: score } }));
  }

  function handleNext() {
    if (progress.answers[question.id] === undefined) return;
    if (progress.step < QUESTIONS.length - 1) update({ step: progress.step + 1 });
    else update({ stage: "form" });
  }

  function handlePrev() {
    if (progress.step > 0) update({ step: progress.step - 1 });
  }

  function handleSubmit() {
    const totalScore = calculateScore(progress.answers);
    const result: QuizSubmission = {
      name: progress.name.trim(),
      email: progress.email.trim(),
      answers: progress.answers,
      totalScore,
      profileId: getProfile(totalScore).id,
      completedAt: new Date().toISOString(),
    };
    saveSubmission(result);
    setSubmission(result);
  }

  function handleRetry() {
    clearAll();
    setSubmission(null);
    setProgress(EMPTY_PROGRESS);
  }

  if (submission) {
    return (
      <Sheet>
        <ResultView submission={submission} onRetry={handleRetry} headingRef={headingRef} />
      </Sheet>
    );
  }

  if (progress.stage === "form") {
    return (
      <>
        <QuizProgress
          current={QUESTIONS.length}
          total={QUESTIONS.length}
          answeredIds={answeredIds}
          questionIds={QUESTION_IDS}
        />
        <Sheet className="mt-5">
          <LeadForm
            name={progress.name}
            email={progress.email}
            onNameChange={(name) => update({ name })}
            onEmailChange={(email) => update({ email })}
            onBack={() => update({ stage: "quiz", step: QUESTIONS.length - 1 })}
            onSubmit={handleSubmit}
            headingRef={headingRef}
          />
        </Sheet>
      </>
    );
  }

  return (
    <>
      <QuizProgress
        current={progress.step + 1}
        total={QUESTIONS.length}
        answeredIds={answeredIds}
        questionIds={QUESTION_IDS}
      />
      <Sheet className="mt-5">
        <QuizStep
          key={question.id}
          question={question}
          index={progress.step}
          total={QUESTIONS.length}
          answers={progress.answers}
          onSelect={handleSelect}
          onPrev={handlePrev}
          onNext={handleNext}
          headingRef={headingRef}
        />
      </Sheet>
    </>
  );
}

function Sheet({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-[#dde1e7] bg-sheet p-5 shadow-[0_1px_0_#d9dde3,0_18px_40px_-24px_rgba(36,38,43,0.3)] sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

/** Kerangka sementara selama state dari localStorage dimuat. */
export function QuizFlowSkeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat kuis">
      <div className="h-5 w-40 rounded bg-[#dfe3e8]" />
      <div className="mt-3 h-2 rounded-full bg-ink-soft" />
      <div className="mt-5 rounded-2xl border border-[#dde1e7] bg-sheet p-5 sm:p-8">
        <div className="h-8 w-4/5 rounded bg-[#eceff2]" />
        <div className="mt-6 space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-14 rounded-xl border-2 border-[#e3e6eb]" />
          ))}
        </div>
      </div>
    </div>
  );
}
