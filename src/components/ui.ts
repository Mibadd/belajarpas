/** Kelas tombol bersama. Tombol utama = kuning badan pensil dengan tepi grafit yang bisa "ditekan". */
export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-graphite bg-pencil px-5 py-3 text-center sm:px-6 text-base font-bold text-graphite shadow-[0_4px_0_0_#24262b] transition-[transform,box-shadow,background-color] hover:bg-pencil-deep active:translate-y-[3px] active:shadow-[0_1px_0_0_#24262b] disabled:cursor-not-allowed disabled:border-[#b9bec8] disabled:bg-[#e3e6eb] disabled:text-[#7b8190] disabled:shadow-none disabled:active:translate-y-0";

export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-graphite bg-sheet px-4 py-3 text-center sm:px-6 text-base font-bold text-graphite transition-colors hover:bg-desk disabled:cursor-not-allowed disabled:border-[#c9cdd4] disabled:text-[#9aa0ac] disabled:hover:bg-sheet";

export const btnQuiet =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-semibold text-muted underline-offset-4 hover:text-graphite hover:underline";
