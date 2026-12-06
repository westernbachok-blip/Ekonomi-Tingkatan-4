import React from 'react';
import { Check, CheckCircle2, ChevronRight } from 'lucide-react';
import { CURRICULUM_CHAPTERS } from '../data/curriculum';
import { ChapterMiniSvg, StudentMascotSvg } from './SceneArtwork';

interface ContentListViewProps {
  completedSubtopics: string[];
  onSelectSubtopic: (subtopicId: string) => void;
  onOpenKbatBab4?: () => void;
}

const LEARNING_CHECKLIST = [
  'Memahami konsep asas & situasi kehidupan harian',
  'Meneroka simulator graf dan data interaktif',
  'Melihat contoh pengiraan & keluk langkah demi langkah',
  'Mengaplikasi ilmu dalam isu ekonomi Malaysia',
  'Merumus peta konsep, formula & glosari visual',
  'Menyelesaikan latihan kuiz, kiraan & soalan KBAT',
];

function GoldCoinDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill="#FACC15" stroke="#0f172a" strokeWidth="3" />
      <circle cx="32" cy="32" r="20" fill="#FEF08A" stroke="#0f172a" strokeWidth="2" />
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill="#0f172a"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        RM
      </text>
    </svg>
  );
}

function SketchStar({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18 3 L21.5 13 L32 13.5 L24 20 L26.5 30.5 L18 24.5 L9.5 30.5 L12 20 L4 13.5 L14.5 13 Z"
        fill="#FEF08A"
        stroke="#0f172a"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContentListView({
  completedSubtopics,
  onSelectSubtopic,
  onOpenKbatBab4,
}: ContentListViewProps) {
  return (
    <div className="relative space-y-8 pt-1 pb-10">
      <div className="pointer-events-none hidden xl:block" aria-hidden="true">
        <GoldCoinDoodle className="w-12 h-12 absolute top-28 -left-10 -rotate-12 drop-shadow-[0_2px_0_#0f172a]" />
        <GoldCoinDoodle className="w-14 h-14 absolute bottom-12 -left-11 rotate-12 drop-shadow-[0_2px_0_#0f172a]" />
        <GoldCoinDoodle className="w-12 h-12 absolute -bottom-6 left-[52%] -rotate-6 drop-shadow-[0_2px_0_#0f172a]" />
        <SketchStar className="w-7 h-7 absolute bottom-4 -left-8 rotate-12" />
      </div>

      {/* Top 3-Part Scrapbook Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
        <div className="lg:col-span-3 flex flex-col items-center space-y-3 relative">
          <div className="relative comic-card bg-white rounded-2xl px-4 py-2.5 text-center text-xs sm:text-sm font-bold text-slate-900">
            Jom teroka 4 bab Ekonomi Tingkatan 4! Pilih bab atau subtopik untuk mula belajar.
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-r-2 border-b-2 border-slate-900 rotate-45"
            />
          </div>

          <div className="relative w-full max-w-[195px] pt-1">
            <SketchStar className="pointer-events-none w-6 h-6 absolute -top-1 -right-6 z-20 rotate-12" />

            <div className="relative bg-white border-2 border-slate-900 rounded-xl p-2.5 pb-4 shadow-[4px_4px_0_#0f172a] -rotate-3 transition-transform hover:rotate-0">
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -top-2.5 left-4 w-11 h-3.5 -rotate-12 z-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -bottom-2 right-3 w-10 h-3.5 rotate-12 z-20"
              />
              <div className="rounded-lg overflow-hidden border-2 border-slate-900 bg-[#ECFDF5]">
                <StudentMascotSvg compact />
              </div>
            </div>
          </div>
        </div>

        {/* Center: Bright Yellow Tilted SENARAI KANDUNGAN Banner with Emerald Backing */}
        <div className="lg:col-span-4 flex justify-center relative">
          <div className="relative w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#059669] border-2 border-slate-900 rounded-xl rotate-2 translate-y-1 shadow-[4px_4px_0_#0f172a]"
            />

            <div className="relative -rotate-2 bg-[#FACC15] border-2 border-slate-900 rounded-xl px-7 py-6 text-center space-y-2.5 shadow-[5px_5px_0_#0f172a]">
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -top-2.5 -right-3 w-12 h-4 rotate-[32deg]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -bottom-2.5 -left-3 w-12 h-4 rotate-[32deg]"
              />

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-tight uppercase">
                SENARAI
                <br />
                KANDUNGAN
              </h1>
              <div className="inline-block bg-white border-2 border-slate-900 rounded-full px-4 py-1 text-[11px] font-extrabold tracking-wide text-slate-900 shadow-[0_2px_0_#0f172a]">
                EKONOMI TINGKATAN 4 (KSSM)
              </div>
            </div>
          </div>
        </div>

        {/* Right: Spiral Notebook 6-Item Checkboxes Box */}
        <div className="lg:col-span-5 relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 bg-slate-100 border-2 border-slate-900 rounded-lg rotate-1 translate-x-1 translate-y-1"
          />

          <div className="relative bg-white border-2 border-slate-900 rounded-lg p-5 sm:pl-8 shadow-[4px_4px_0_#0f172a] space-y-2.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-14 w-5 h-6 bg-[#FDA4AF] border-2 border-slate-900 rounded-t-sm -rotate-3"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 right-6 w-12 h-4 bg-[#BBF7D0]/90 border border-slate-900/35 rotate-[18deg]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:flex flex-col justify-between absolute -left-2.5 top-4 bottom-4 py-1"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((ring) => (
                <span
                  key={ring}
                  className="w-4 h-2.5 rounded-full bg-slate-200 border-2 border-slate-900 block"
                />
              ))}
            </div>

            <h2 className="font-display font-extrabold text-sm sm:text-base text-slate-950">
              Dalam setiap bab, kamu akan:
            </h2>
            <ul className="space-y-2 divide-y divide-emerald-100">
              {LEARNING_CHECKLIST.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 pt-1.5 first:pt-0"
                >
                  <span className="w-5 h-5 rounded-md bg-emerald-600 border-2 border-slate-900 flex items-center justify-center shrink-0 mt-0.5 shadow-[0_1px_0_#0f172a]">
                    <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                  </span>
                  <span className="leading-snug font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Pastel Chapter Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start relative z-10">
        {CURRICULUM_CHAPTERS.map((bab) => {
          const cardBg =
            bab.accentTheme === 'indigo'
              ? 'bg-[#D1FAE5]'
              : bab.accentTheme === 'emerald'
              ? 'bg-[#E0F2FE]'
              : bab.accentTheme === 'amber'
              ? 'bg-[#FEF3C7]'
              : 'bg-[#CCFBF1]';
          const cardTilt =
            bab.id % 2 === 1
              ? 'lg:-rotate-[0.6deg] hover:rotate-0'
              : 'lg:rotate-[0.6deg] hover:rotate-0';
          const subtitleTag =
            bab.id === 1
              ? 'Asas Ekonomi & Sistem'
              : bab.id === 2
              ? 'Permintaan, Penawaran & Keanjalan'
              : bab.id === 3
              ? 'Wang, Bank & Kewangan Individu'
              : 'Pengeluaran, Kos & Eksternaliti';
          const completedInBab = bab.subtopics.filter((s) =>
            completedSubtopics.includes(s.id)
          ).length;

          return (
            <div key={bab.id} className="space-y-4">
              <section
                className={`rounded-lg p-5 sm:p-6 space-y-5 border-[2.5px] border-slate-900 shadow-[6px_6px_0_#0f172a] transition-transform ${cardBg} ${cardTilt}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-4 py-1 rounded-full bg-white border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-display font-extrabold text-xs text-slate-950">
                    Bab {bab.id}
                  </span>
                  <span className="px-4 py-1 rounded-full bg-white border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-mono-num font-extrabold text-xs text-slate-900">
                    {completedInBab}/{bab.subtopics.length} Selesai
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 leading-tight">
                      {bab.title}
                    </h2>
                    <p className="text-xs text-slate-700 font-semibold">
                      {subtitleTag} · {bab.subtopics.length} Subtopik
                    </p>
                  </div>
                  <ChapterMiniSvg svgKey={bab.svgKey} />
                </div>

                <div className="space-y-2.5">
                  {bab.subtopics.map((sub) => {
                    const done = completedSubtopics.includes(sub.id);
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => onSelectSubtopic(sub.id)}
                        className="w-full text-left bg-white hover:bg-amber-50/80 border-2 border-slate-900 shadow-[0_3px_0_#0f172a] rounded-2xl px-4 py-3 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-3 group"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="bg-[#065F46] text-white font-mono-num text-xs font-extrabold px-2.5 py-0.5 rounded-lg shrink-0">
                              {sub.code}
                            </span>
                            <h3 className="font-display font-extrabold text-sm text-slate-950 truncate">
                              {sub.title}
                            </h3>
                            {done && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-600 truncate">
                            {sub.shortDesc}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-slate-950 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </section>

              {bab.id === 4 && (
                <div className="flex justify-end pr-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenKbatBab4 ? onOpenKbatBab4() : onSelectSubtopic('4.2')
                    }
                    className="group relative inline-flex items-center gap-2 -rotate-1 hover:rotate-0 transition-transform"
                  >
                    <span className="bg-gradient-to-r from-[#059669] to-[#0D9488] text-white border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] rounded-xl px-4 py-2 font-display font-extrabold text-xs sm:text-sm leading-tight text-left">
                      Cabaran KBAT &amp;
                      <br />
                      Rumusan Bab 4!
                    </span>
                    <span className="bg-[#FACC15] group-hover:bg-[#fde047] text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a] rounded-lg px-2.5 py-1.5 font-display font-extrabold text-xs sm:text-sm rotate-6">
                      Ready!
                    </span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
