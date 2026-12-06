import React, { useState } from 'react';
import { Award, CheckCircle2, ClipboardCheck, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import type { ProgressState } from '../types';
import { ALL_SUBTOPICS } from '../data/curriculum';

interface ProgressViewProps {
  progress: ProgressState;
  onResetProgress: () => void;
  onOpenSubtopic: (id: string) => void;
}

export function ProgressView({
  progress,
  onResetProgress,
  onOpenSubtopic,
}: ProgressViewProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const quizValues = Object.values(progress.quizScores);
  const totalQuizCorrect = quizValues.reduce((acc, q) => acc + q.score, 0);
  const totalQuizQuestions = quizValues.reduce((acc, q) => acc + q.total, 0);
  const avgQuizPct =
    totalQuizQuestions > 0 ? Math.round((totalQuizCorrect / totalQuizQuestions) * 100) : 0;

  const drillsAndKbatCount =
    progress.completedDrills.length + Object.keys(progress.completedKbats).length;

  return (
    <div className="space-y-6">
      <div className="comic-card-lg bg-white rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#FACC15] border-2 border-slate-900 text-slate-950 flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-950">
              Rekod Kemajuan Pelajar
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Disimpan secara automatik dalam pelayar anda tanpa perlu log masuk.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="comic-card inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-extrabold transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Set Semula Kemajuan</span>
        </button>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="comic-card-lg bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <h2 className="font-display text-lg font-extrabold text-slate-950">
              Sahkan Set Semula Kemajuan?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Semua rekod XP, skor kuiz objektif, kiraan dan status subtopik selesai akan dipadamkan daripada pelayar ini.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 border-2 border-slate-900 text-slate-900 text-xs font-extrabold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmOpen(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 border-2 border-slate-900 text-white text-xs font-extrabold"
              >
                Ya, Set Semula
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="comic-card bg-[#ECFDF5] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-700">
            <span>Subtopik Selesai</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="font-mono-num text-3xl font-extrabold text-slate-950 mt-2">
            {progress.completedSubtopics.length} / {ALL_SUBTOPICS.length}
          </div>
        </div>

        <div className="comic-card bg-[#FEFCE8] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-700">
            <span>Jumlah XP</span>
            <Sparkles className="w-4 h-4 text-amber-600" />
          </div>
          <div className="font-mono-num text-3xl font-extrabold text-slate-950 mt-2">
            {progress.xp} XP
          </div>
        </div>

        <div className="comic-card bg-[#E0F2FE] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-700">
            <span>Skor Kuiz Objektif</span>
            <ClipboardCheck className="w-4 h-4 text-sky-700" />
          </div>
          <div className="font-mono-num text-3xl font-extrabold text-slate-950 mt-2">
            {avgQuizPct}%
          </div>
        </div>

        <div className="comic-card bg-[#CCFBF1] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-700">
            <span>Kiraan &amp; KBAT Selesai</span>
            <Award className="w-4 h-4 text-teal-700" />
          </div>
          <div className="font-mono-num text-3xl font-extrabold text-slate-950 mt-2">
            {drillsAndKbatCount}
          </div>
        </div>
      </div>

      <div className="comic-card-lg bg-white rounded-3xl overflow-hidden">
        <div className="px-6 py-4 border-b-2 border-slate-900 bg-slate-50 font-display font-extrabold text-base text-slate-950">
          Status Penguasaan Mengikut Subtopik
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-slate-800 border-b border-slate-300">
              <tr>
                <th className="px-6 py-3 font-extrabold">Subtopik</th>
                <th className="px-4 py-3 font-extrabold">Status</th>
                <th className="px-4 py-3 font-extrabold">Kuiz</th>
                <th className="px-4 py-3 font-extrabold">Kiraan</th>
                <th className="px-4 py-3 font-extrabold">KBAT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ALL_SUBTOPICS.map((sub) => {
                const done = progress.completedSubtopics.includes(sub.id);
                const q = progress.quizScores[sub.id];
                const drillDone = progress.completedDrills.includes(sub.id);
                const kbat = progress.completedKbats[sub.id];
                return (
                  <tr key={sub.id} className="hover:bg-emerald-50/50">
                    <td className="px-6 py-3">
                      <button
                        type="button"
                        onClick={() => onOpenSubtopic(sub.id)}
                        className="font-bold text-[#065F46] hover:underline text-left"
                      >
                        <span className="font-mono-num mr-1.5">{sub.code}</span>
                        <span>{sub.title}</span>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      {done ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle2 className="w-4 h-4" /> Selesai
                        </span>
                      ) : (
                        <span className="text-slate-400">Belum</span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono-num font-bold">
                      {q ? `${q.score}/${q.total}` : '—'}
                    </td>
                    <td className="px-4 py-3">
                      {drillDone ? (
                        <span className="text-emerald-700 font-bold">Lulus</span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono-num font-bold">
                      {kbat ? `${kbat.score}/${kbat.maxMarks}` : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
