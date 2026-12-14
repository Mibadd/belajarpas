import { QUESTIONS, type QuizSubmission } from "@/data/quizData";

const SUBMISSION_KEY = "belajarpas:submission";
const PROGRESS_KEY = "belajarpas:progress";

export type QuizStage = "quiz" | "form";

export interface QuizProgress {
  stage: QuizStage;
  step: number;
  answers: Record<number, number>;
  name: string;
  email: string;
}

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function isValidScore(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 4;
}

export function loadSubmission(): QuizSubmission | null {
  const data = safeParse<QuizSubmission>(localStorage.getItem(SUBMISSION_KEY));
  if (!data || typeof data.name !== "string" || typeof data.email !== "string") return null;
  if (typeof data.totalScore !== "number" || !data.answers) return null;
  return data;
}

export function saveSubmission(submission: QuizSubmission) {
  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(submission));
  localStorage.removeItem(PROGRESS_KEY);
}

export function loadProgress(): QuizProgress | null {
  const data = safeParse<QuizProgress>(localStorage.getItem(PROGRESS_KEY));
  if (!data || typeof data.answers !== "object" || data.answers === null) return null;

  const answers: Record<number, number> = {};
  for (const q of QUESTIONS) {
    const value = (data.answers as Record<number, unknown>)[q.id];
    if (isValidScore(value)) answers[q.id] = value;
  }
  const allAnswered = QUESTIONS.every((q) => answers[q.id] !== undefined);
  const step = Number.isInteger(data.step)
    ? Math.min(Math.max(data.step, 0), QUESTIONS.length - 1)
    : 0;

  return {
    stage: data.stage === "form" && allAnswered ? "form" : "quiz",
    step,
    answers,
    name: typeof data.name === "string" ? data.name : "",
    email: typeof data.email === "string" ? data.email : "",
  };
}

export function saveProgress(progress: QuizProgress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function clearAll() {
  localStorage.removeItem(SUBMISSION_KEY);
  localStorage.removeItem(PROGRESS_KEY);
}
