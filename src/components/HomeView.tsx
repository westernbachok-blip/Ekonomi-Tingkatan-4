import React, { useState } from 'react';
import { BookOpen, ChevronRight, LineChart, Play, PlaySquare, Target } from 'lucide-react';
import type { NavSection, ProgressState } from '../types';
import { ALL_SUBTOPICS } from '../data/curriculum';
import { ClassroomEconomicsSvg, StudentMascotSvg } from './SceneArtwork';

interface HomeViewProps {
  progress: ProgressState;
  onStartLearning: () => void;
  onNavigate: (section: NavSection) => void;
  onOpenSubtopicTab: (subtopicId: string, tab: 'kefahaman' | 'latihan') => void;
}

const PROP_LABELS: Record<string, string> = {
  kkp: 'Kekurangan, Pilihan, Kos Lepas & Keluk KKP',
  pasaran: 'Keseimbangan Pasaran (DD-SS) & Keanjalan Harga',
  wang_bank: 'Wang, Bank & Pengurusan Pendapatan Individu',
  pengeluaran: 'Pengeluaran, Kos, Hasil, Produktiviti & Eksternaliti',
};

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

function StarDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18 3 L21.8 13 L32 13.5 L24 20 L26.8 30.5 L18 24.5 L9.2 30.5 L12 20 L4 13.5 L14.2 13 Z"
        fill="#FEF08A"
        stroke="#0f172a"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomeView({
  progress,
  onStartLearning,
  onNavigate,
  onOpenSubtopicTab,
}: HomeViewProps) {
  const [selectedProp, setSelectedProp] = useState<string>('kkp');
  const totalSubtopics = ALL_SUBTOPICS.length;
  const completedCount = progress.completedSubtopics.length;
  const pct = Math.round((completedCount / totalSubtopics) * 100);

  return (
    <div className="relative space-y-8 pt-2 pb-12">
      {/* Decorative Notebook & RM Coin Margin Doodles */}
      <div className="pointer-events-none hidden xl:block" aria-hidden="true">
        <GoldCoinDoodle className="w-14 h-14 absolute -top-2 -left-10 -rotate-12 drop-shadow-[0_2px_0_#0f172a]" />
        <GoldCoinDoodle className="w-10 h-10 absolute top-11 -left-8 rotate-12 drop-shadow-[0_2px_0_#0f172a]" />

        <div className="absolute -right-12 top-6 w-14 h-44 bg-white border-2 border-slate-900 rounded-l-xl shadow-[3px_3px_0_#0f172a] rotate-3 p-2 flex flex-col justify-between">
          <div className="space-y-2.5 pt-1">
            {[0, 1, 2, 3, 4, 5].map((line) => (
              <div key={line} className="h-0.5 bg-emerald-200 rounded-full" />
            ))}
          </div>
        </div>

        <div className="absolute -bottom-10 -left-10 w-36 h-24 bg-white border-2 border-slate-900 rounded-tr-xl shadow-[3px_3px_0_#0f172a] -rotate-6 p-3 space-y-2.5">
          <div className="h-0.5 bg-rose-300 rounded-full" />
          <div className="h-0.5 bg-emerald-200 rounded-full" />
          <div className="h-0.5 bg-emerald-200 rounded-full w-4/5" />
          <div className="h-0.5 bg-rose-200 rounded-full w-3/4" />
        </div>

        <GoldCoinDoodle className="w-16 h-16 absolute -bottom-11 left-[58%] rotate-12 drop-shadow-[0_2px_0_#0f172a]" />
      </div>

      {/* 3-Column Scrapbook Comic Hero with Subtle Tingkatan 4 Emerald-Teal Palette */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center relative z-10">
        {/* Left Column: Speech Bubble + Clickable Flippable Mascot Card */}
        <div className="lg:col-span-3 flex flex-col items-center space-y-3.5 relative">
          <div className="relative flex items-center gap-2">
            <div className="relative comic-card bg-white rounded-full px-5 py-2 text-center font-display font-extrabold text-sm text-slate-900">
              Jom teroka dunia Ekonomi!
              <span
                aria-hidden="true"
                className="absolute -bottom-2 right-8 w-3.5 h-3.5 bg-white border-r-2 border-b-2 border-slate-900 rotate-45"
              />
            </div>
            <StarDoodle className="w-6 h-6 shrink-0 rotate-12" />
          </div>

          <div className="relative w-full max-w-[260px] pt-1">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-y-1 -rotate-3 bg-[#D1FAE5] border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0_#0f172a]"
            />

            <div className="relative bg-white border-2 border-slate-900 rounded-2xl p-3 shadow-[4px_4px_0_#0f172a] space-y-2.5">
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -top-2.5 right-3 w-12 h-4 rotate-[26deg] z-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-striped absolute -bottom-2 -left-4 w-14 h-4 -rotate-[32deg] z-20"
              />

              <div className="rounded-xl overflow-hidden bg-[#ECFDF5] border-2 border-slate-900">
                <StudentMascotSvg />
              </div>

              <div className="relative border-2 border-slate-900 rounded-xl bg-white px-3 py-2 text-center font-display font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l-2 border-t-2 border-slate-900 rotate-45"
                />
                Fahami Konsep, Graf &amp; Keputusan Bijak
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Tilted Tags + Emerald-Teal Tingkatan 4 Banner + MULA CTA */}
        <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4 relative">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="animate-float-slow -rotate-3 px-3.5 py-1 rounded-full bg-[#D1FAE5] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-mono-num text-xs font-extrabold text-slate-900 whitespace-nowrap">
              Kos Lepas &amp; KKP
            </span>
            <span className="px-3.5 py-1 rounded-full bg-[#E0F2FE] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-mono-num text-xs font-extrabold text-slate-900 whitespace-nowrap">
              DD, SS &amp; Keanjalan
            </span>
            <span className="rotate-3 px-3.5 py-1 rounded-full bg-[#FEF08A] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-mono-num text-xs font-extrabold text-slate-900 whitespace-nowrap">
              Wang, Bank &amp; Kos
            </span>
          </div>

          <div className="relative w-full max-w-[440px] my-1">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#FACC15] border-2 border-slate-900 -rotate-1 rounded-sm translate-y-1"
            />

            <div className="relative bg-gradient-to-r from-[#059669] via-[#0D9488] to-[#0284C7] border-2 border-slate-900 shadow-[5px_5px_0_#0f172a] py-6 sm:py-7 px-6 rotate-[0.6deg]">
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -top-2.5 -left-3 w-12 h-4 -rotate-[28deg]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -bottom-2.5 -left-2 w-10 h-4 rotate-[22deg]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -top-3 -right-3 w-14 h-5 rotate-[28deg]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none washi-tape-cream absolute -bottom-2.5 -right-2 w-11 h-4 -rotate-[24deg]"
              />

              <h1 className="font-display font-extrabold tracking-tight leading-tight flex flex-col items-center">
                <span className="text-4xl sm:text-5xl text-white drop-shadow-[0_2px_0_#0f172a]">
                  Ekonomi
                </span>
                <span className="mt-2 inline-block bg-[#FACC15] border-2 border-slate-900 shadow-[0_3px_0_#0f172a] rounded-xl px-5 py-1 text-2xl sm:text-4xl text-slate-950 -rotate-[0.6deg]">
                  Tingkatan 4
                </span>
              </h1>
            </div>
          </div>

          <div className="px-6 py-2 rounded-full bg-white border-2 border-slate-900 shadow-[0_3px_0_#0f172a] text-slate-900 font-display font-extrabold text-xs sm:text-sm">
            Kurikulum Standard Sekolah Menengah (KSSM)
          </div>

          <div className="relative flex items-center justify-center gap-4 w-full">
            <svg
              viewBox="0 0 64 56"
              className="hidden sm:block w-14 h-12 text-slate-900 shrink-0 -mt-3"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 8 C10 34, 24 44, 52 40"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M44 33 L54 40 L45 48"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <button
              type="button"
              onClick={onStartLearning}
              className="inline-flex items-center justify-center gap-2.5 px-11 py-3.5 rounded-2xl bg-[#FACC15] hover:bg-[#fde047] active:translate-y-0.5 text-slate-950 border-2 border-slate-900 shadow-[0_4px_0_#0f172a] font-display font-extrabold text-xl transition-all"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>MULA</span>
            </button>

            <svg
              viewBox="0 0 64 56"
              className="hidden sm:block w-14 h-12 text-slate-900 shrink-0 -mt-3"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M52 10 C40 6, 22 18, 14 40"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M11 30 L13 42 L23 36"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="text-xs sm:text-sm font-bold text-slate-800">
            4 Bab Lengkap · {totalSubtopics} Subtopik Interaktif · Kemajuan{' '}
            <span className="font-mono-num">
              {completedCount}/{totalSubtopics}
            </span>{' '}
            Subtopik
          </p>
        </div>

        {/* Right Column: Interactive Economics Whiteboard Scene */}
        <div className="lg:col-span-4 relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 rotate-2 bg-[#D1FAE5] border-2 border-slate-900 rounded-2xl shadow-[4px_4px_0_#0f172a]"
          />

          <div className="relative bg-white border-2 border-slate-900 rounded-xl p-3.5 shadow-[4px_4px_0_#0f172a] space-y-2.5">
            <div
              aria-hidden="true"
              className="pointer-events-none washi-tape-cream absolute -top-2.5 right-3 w-12 h-4 rotate-[28deg] z-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none washi-tape-navy absolute -bottom-2.5 right-6 w-12 h-4 -rotate-[22deg] z-20"
            />

            <div className="border-2 border-slate-900 rounded-xl overflow-hidden bg-white">
              <ClassroomEconomicsSvg selectedProp={selectedProp} onSelectProp={setSelectedProp} />
            </div>

            <div className="flex items-center justify-between gap-3 px-0.5 pt-0.5">
              <span className="font-display font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                {PROP_LABELS[selectedProp] || PROP_LABELS.kkp}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('penerokaan')}
                className="text-xs font-extrabold text-[#065F46] hover:text-[#047857] whitespace-nowrap shrink-0"
              >
                Teroka →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 4 Pastel Comic Quick-Access Cards */}
      <section aria-label="Akses Pantas" className="relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('kandungan')}
            className="relative group text-left bg-[#D1FAE5] hover:bg-[#A7F3D0]/80 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0_#0f172a] p-4 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-3"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none washi-tape-navy absolute -bottom-2 -left-2 w-9 h-3.5 rotate-[35deg]"
            />
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-[#065F46]" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Senarai Kandungan
                </div>
                <div className="text-xs text-slate-700">
                  4 Bab KSSM ({totalSubtopics} Subtopik)
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-800 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('penerokaan')}
            className="relative group text-left bg-[#E0F2FE] hover:bg-[#BAE6FD]/80 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0_#0f172a] p-4 transition-all hover:-translate-y-0.5 sm:rotate-[0.5deg] flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <PlaySquare className="w-5 h-5 text-sky-700" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Aktiviti Interaktif
                </div>
                <div className="text-xs text-slate-700">Simulasi &amp; Keluk Ekonomi</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-800 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenSubtopicTab(progress.lastSubtopicId || '1.1', 'latihan')}
            className="relative group text-left bg-[#FEF3C7] hover:bg-[#FDE68A]/80 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0_#0f172a] p-4 transition-all hover:-translate-y-0.5 sm:-rotate-[0.5deg] flex items-center justify-between gap-3"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none washi-tape-dots absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 -rotate-2"
            />
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Latihan &amp; Penilaian
                </div>
                <div className="text-xs text-slate-700">Kuiz, Kiraan &amp; KBAT</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-800 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('kemajuan')}
            className="relative group text-left bg-[#CCFBF1] hover:bg-[#99F6E4]/80 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0_#0f172a] p-4 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <LineChart className="w-5 h-5 text-teal-700" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Rekod Kemajuan
                </div>
                <div className="text-xs text-slate-700 font-mono-num">
                  {pct}% Selesai · {progress.xp} XP
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-800 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
}
