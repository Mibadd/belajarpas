import { OPTION_LETTERS } from "@/data/quizData";

/*
  Ilustrasi hero: lembar jawaban LJK 8 soal yang terisi satu per satu
  saat halaman dibuka, lalu "dinilai" dengan cap tinta. Murni dekoratif.
*/
const FILLED = [2, 0, 3, 1, 3, 2, 3, 0];
const START_MS = 450;
const STEP_MS = 170;

export function AnswerSheet() {
  const stampDelay = START_MS + FILLED.length * STEP_MS + 200;

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-88 rotate-[1.5deg] rounded-lg border border-ink-line bg-sheet p-5 shadow-[0_1px_0_#d9dde3,0_18px_40px_-18px_rgba(36,38,43,0.35)] sm:p-6"
    >
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
        <p className="text-sm font-bold text-ink">Lembar jawabanmu</p>
        <p className="text-xs text-ink">Isi dengan pensil 2B</p>
      </div>

      <ol className="mt-3 space-y-[0.45rem]">
        {FILLED.map((filledIndex, row) => (
          <li key={row} className="flex items-center gap-3">
            <span className="w-5 text-right text-sm font-bold tabular-nums text-ink">{row + 1}</span>
            <span className="flex flex-1 justify-between gap-2">
              {OPTION_LETTERS.map((letter, col) => (
                <span
                  key={letter}
                  className="relative grid h-6 w-9 place-items-center rounded-[50%] border-[1.5px] border-ink text-[0.65rem] font-semibold text-ink"
                >
                  {letter}
                  {col === filledIndex && (
                    <span
                      className="bubble-fill absolute inset-0.5 rounded-[50%] bg-graphite"
                      style={{ animationDelay: `${START_MS + row * STEP_MS}ms` }}
                    />
                  )}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>

      <div
        className="stamp absolute -right-3 -bottom-5 rounded-lg border-[3px] border-ink bg-sheet/90 px-3 py-1.5 text-center text-ink sm:-right-6"
        style={{ animationDelay: `${stampDelay}ms` }}
      >
        <p className="text-2xl leading-none font-black tabular-nums">28/32</p>
        <p className="mt-0.5 text-[0.7rem] leading-none font-bold">Pembelajar Strategis</p>
      </div>
    </div>
  );
}
