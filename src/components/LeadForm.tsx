"use client";

import { useId, useState, type FormEvent, type Ref } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { btnPrimary, btnQuiet } from "./ui";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Nama wajib diisi.";
  if (trimmed.length < 2) return "Nama minimal 2 karakter.";
  return null;
}

export function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Email wajib diisi.";
  if (!EMAIL_PATTERN.test(trimmed)) return "Format email belum benar. Contoh: nama@domain.com";
  return null;
}

interface LeadFormProps {
  name: string;
  email: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  headingRef: Ref<HTMLHeadingElement>;
}

export function LeadForm({ name, email, onNameChange, onEmailChange, onBack, onSubmit, headingRef }: LeadFormProps) {
  const nameId = useId();
  const emailId = useId();
  const [touched, setTouched] = useState({ name: false, email: false });

  const nameError = validateName(name);
  const emailError = validateEmail(email);
  const showNameError = touched.name && nameError;
  const showEmailError = touched.email && emailError;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true });
    if (nameError) {
      document.getElementById(nameId)?.focus();
      return;
    }
    if (emailError) {
      document.getElementById(emailId)?.focus();
      return;
    }
    onSubmit();
  }

  const inputBase =
    "mt-2 block min-h-12 w-full rounded-xl border-2 bg-sheet px-4 py-3 text-base text-graphite placeholder:text-[#8a909c] focus:border-graphite focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink";

  return (
    <div className="step-in">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em] outline-none sm:text-3xl"
      >
        Hasilmu Sudah Siap!{"\u00a0"}🎉
      </h1>
      <p className="mt-3 text-lg text-muted">
        Masukkan nama dan emailmu untuk melihat profil belajarmu serta tips singkat yang dipersonalisasi.
      </p>

      <form noValidate onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label htmlFor={nameId} className="text-base font-bold">
            Nama lengkap / panggilan
          </label>
          <input
            id={nameId}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Contoh: Dinda"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            aria-invalid={showNameError ? true : undefined}
            aria-describedby={showNameError ? `${nameId}-error` : undefined}
            className={`${inputBase} ${showNameError ? "border-ink bg-ink-soft/40" : "border-[#c9cdd4]"}`}
          />
          {showNameError && (
            <p id={`${nameId}-error`} className="mt-2 text-sm font-semibold text-ink">
              {nameError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={emailId} className="text-base font-bold">
            Alamat email
          </label>
          <input
            id={emailId}
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            placeholder="nama@domain.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            aria-invalid={showEmailError ? true : undefined}
            aria-describedby={showEmailError ? `${emailId}-error` : undefined}
            className={`${inputBase} ${showEmailError ? "border-ink bg-ink-soft/40" : "border-[#c9cdd4]"}`}
          />
          {showEmailError && (
            <p id={`${emailId}-error`} className="mt-2 text-sm font-semibold text-ink">
              {emailError}
            </p>
          )}
        </div>

        <p className="flex items-start gap-2 text-sm text-muted">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Data ini hanya digunakan untuk menampilkan hasil kuis secara personal.
        </p>

        <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button type="button" onClick={onBack} className={`${btnQuiet} w-full sm:w-auto`}>
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            Ubah jawaban
          </button>
          <button type="submit" className={`${btnPrimary} w-full sm:w-auto`}>
            Lihat Hasil Saya
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
