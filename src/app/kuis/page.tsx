import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Brand } from "@/components/Brand";
import { QuizFlow, QuizFlowSkeleton } from "@/components/QuizFlow";

export const metadata: Metadata = {
  title: "Kuis BelajarPas: 8 Pertanyaan Kebiasaan Belajar",
  description: "Jawab 8 pertanyaan singkat dan lihat profil belajarmu beserta 3 tips praktis.",
};

export default function KuisPage() {
  return (
    <>
      <header className="border-b border-[#dde1e7]">
        <div className="mx-auto flex h-16 w-full max-w-2xl items-center justify-between px-5 sm:px-8">
          <Brand />
          <Link href="/" className="rounded-md px-2 py-2 text-sm font-semibold text-muted hover:text-graphite hover:underline">
            Beranda
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 pt-6 pb-16 sm:px-8 sm:pt-10">
        <Suspense fallback={<QuizFlowSkeleton />}>
          <QuizFlow />
        </Suspense>
      </main>
    </>
  );
}
