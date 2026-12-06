import React, { useState } from 'react';
import { Calculator, Globe2, Image as ImageIcon, Monitor, Sparkles, Volume2, X } from 'lucide-react';
import type { LiveSpeechState, WhiteboardPayload, WhiteboardPicture } from '../types';
import { SceneArtwork } from './SceneArtwork';

function WhiteboardPictureItemCard({ pic }: { pic: WhiteboardPicture }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="rounded-2xl bg-white p-2.5 shadow-[0_4px_16px_rgba(15,23,42,0.06)] border border-emerald-950/10 flex flex-col gap-2">
      <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-900/5">
        {failed || !pic.imageUrl ? (
          <SceneArtwork sceneKey={pic.fallbackSceneKey || 'props'} className="w-full h-full" />
        ) : (
          <img
            src={pic.imageUrl}
            alt={pic.title}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="px-0.5 pb-0.5 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div className="font-display font-extrabold text-xs text-slate-900 leading-snug">
            {pic.title}
          </div>
          <span
            className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border text-[10px] font-semibold shrink-0 ${
              pic.source === 'online'
                ? 'bg-[#FEF9C3] border-amber-200 text-slate-700'
                : 'bg-[#E6F7F0] border-emerald-200 text-emerald-800'
            }`}
          >
            {pic.source === 'online' ? (
              <Globe2 className="w-2.5 h-2.5" />
            ) : (
              <Sparkles className="w-2.5 h-2.5" />
            )}
            <span>{pic.source === 'online' ? 'Dalam Talian' : 'Aplikasi'}</span>
          </span>
        </div>
        {pic.caption && (
          <p className="text-[11px] text-slate-600 leading-snug line-clamp-2">{pic.caption}</p>
        )}
      </div>
    </div>
  );
}

function WhiteboardPicturesGrid({ pictures }: { pictures: WhiteboardPicture[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {pictures.map((pic, idx) => (
        <WhiteboardPictureItemCard key={`${pic.title}-${idx}`} pic={pic} />
      ))}
    </div>
  );
}

interface CentralWhiteboardProps {
  isOpen: boolean;
  payload: WhiteboardPayload;
  liveSpeech: LiveSpeechState;
  onClose: () => void;
}

const POINT_COLOR_THEMES = [
  {
    card: 'bg-emerald-50/90 border-emerald-200 text-emerald-950',
    activeRing: 'ring-2 ring-emerald-500/40 border-emerald-400',
    badge: 'bg-[#065F46] text-white',
    label: 'text-[#065F46]',
  },
  {
    card: 'bg-sky-50/90 border-sky-200 text-sky-950',
    activeRing: 'ring-2 ring-sky-500/40 border-sky-400',
    badge: 'bg-[#0284C7] text-white',
    label: 'text-[#0284C7]',
  },
  {
    card: 'bg-amber-50/90 border-amber-200 text-amber-950',
    activeRing: 'ring-2 ring-amber-500/40 border-amber-400',
    badge: 'bg-[#D97706] text-white',
    label: 'text-[#B45309]',
  },
  {
    card: 'bg-violet-50/90 border-violet-200 text-violet-950',
    activeRing: 'ring-2 ring-violet-500/40 border-violet-400',
    badge: 'bg-[#6D28D9] text-white',
    label: 'text-[#6D28D9]',
  },
];

export function WhiteboardVisualRenderer({ payload }: { payload: WhiteboardPayload }) {
  const cfg = payload.visualConfig || {};
  const shift = cfg.shiftDirection || 'right';

  switch (payload.visualType) {
    case 'kkp':
      return (
        <svg viewBox="0 0 380 225" className="w-full max-w-md mx-auto">
          <line x1="52" y1="22" x2="52" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="52" y1="188" x2="348" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <text x="14" y="26" fontSize="11.5" fontWeight="700" fill="#1e293b">Barang Modal</text>
          <text x="248" y="210" fontSize="11.5" fontWeight="700" fill="#1e293b">Barang Pengguna</text>
          <path d="M52 64 Q190 64 218 188" fill="none" stroke="#64748b" strokeWidth="3" />
          <text x="194" y="178" fontSize="11.5" fontWeight="800" fill="#475569">KKP₀</text>
          {shift !== 'none' && (
            <>
              <path
                d={shift === 'left' ? 'M52 88 Q155 88 178 188' : 'M52 38 Q245 38 278 188'}
                fill="none"
                stroke="#059669"
                strokeWidth="3.5"
              />
              <text x={shift === 'left' ? 148 : 278} y="178" fontSize="12" fontWeight="800" fill="#047857">
                KKP₁
              </text>
            </>
          )}
          <circle cx="152" cy="88" r="5.5" fill="#0284c7" />
          <text x="161" y="84" fontSize="10.5" fontWeight="700" fill="#0369a1">Cekap (A)</text>
          <circle cx="104" cy="145" r="5.5" fill="#dc2626" />
          <text x="113" y="148" fontSize="10.5" fontWeight="700" fill="#b91c1c">Tidak Cekap (B)</text>
          <circle cx="240" cy="60" r="5.5" fill="#d97706" />
          <text x="248" y="57" fontSize="10.5" fontWeight="700" fill="#b45309">Di Luar KKP (C)</text>
        </svg>
      );

    case 'equilibrium': {
      const target = cfg.curveTarget || 'demand';
      const dir = cfg.shiftDirection || 'none';
      const dx = dir === 'right' ? 48 : dir === 'left' ? -42 : 0;
      return (
        <svg viewBox="0 0 380 225" className="w-full max-w-md mx-auto">
          <line x1="52" y1="22" x2="52" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="52" y1="188" x2="348" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <text x="16" y="26" fontSize="11.5" fontWeight="700" fill="#1e293b">Harga (P)</text>
          <text x="274" y="210" fontSize="11.5" fontWeight="700" fill="#1e293b">Kuantiti (Q)</text>

          <line x1="85" y1="42" x2="275" y2="168" stroke="#0284c7" strokeWidth="3.2" />
          <text x="278" y="170" fontSize="11.5" fontWeight="800" fill="#0284c7">D₀D₀</text>
          <line x1="85" y1="168" x2="275" y2="42" stroke="#d97706" strokeWidth="3.2" />
          <text x="278" y="45" fontSize="11.5" fontWeight="800" fill="#d97706">S₀S₀</text>

          <line x1="52" y1="105" x2="180" y2="105" stroke="#94a3b8" strokeDasharray="4 3" />
          <line x1="180" y1="105" x2="180" y2="188" stroke="#94a3b8" strokeDasharray="4 3" />
          <circle cx="180" cy="105" r="5.5" fill="#0f172a" />
          <text x="187" y="101" fontSize="11" fontWeight="800" fill="#0f172a">E₀</text>
          <text x="30" y="109" fontSize="10.5" fontWeight="700" fill="#334155">P₀</text>
          <text x="175" y="203" fontSize="10.5" fontWeight="700" fill="#334155">Q₀</text>

          {dx !== 0 && (target === 'demand' || target === 'both') && (
            <>
              <line x1={85 + dx} y1="42" x2={275 + dx} y2="168" stroke="#065f46" strokeWidth="3.2" strokeDasharray="6 3" />
              <text x={278 + dx} y="162" fontSize="11.5" fontWeight="800" fill="#065f46">D₁D₁</text>
            </>
          )}
          {dx !== 0 && (target === 'supply' || target === 'both') && (
            <>
              <line x1={85 + dx} y1="168" x2={275 + dx} y2="42" stroke="#059669" strokeWidth="3.2" strokeDasharray="6 3" />
              <text x={278 + dx} y="56" fontSize="11.5" fontWeight="800" fill="#047857">S₁S₁</text>
            </>
          )}
        </svg>
      );
    }

    case 'elasticity': {
      const elType = cfg.elasticityType || 'elastic';
      return (
        <svg viewBox="0 0 380 225" className="w-full max-w-md mx-auto">
          <line x1="52" y1="22" x2="52" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="52" y1="188" x2="348" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <text x="16" y="26" fontSize="11.5" fontWeight="700" fill="#1e293b">Harga</text>
          <text x="275" y="210" fontSize="11.5" fontWeight="700" fill="#1e293b">Kuantiti</text>
          {elType === 'elastic' ? (
            <>
              <line x1="75" y1="75" x2="305" y2="128" stroke="#0284c7" strokeWidth="3.8" />
              <text x="195" y="78" fontSize="12" fontWeight="800" fill="#0369a1">Anjal (Keluk Landai, Ed &gt; 1)</text>
            </>
          ) : elType === 'inelastic' ? (
            <>
              <line x1="145" y1="35" x2="215" y2="172" stroke="#dc2626" strokeWidth="3.8" />
              <text x="200" y="92" fontSize="12" fontWeight="800" fill="#b91c1c">Tak Anjal (Keluk Curam, Ed &lt; 1)</text>
            </>
          ) : (
            <>
              <path d="M90 38 Q140 135 295 162" fill="none" stroke="#059669" strokeWidth="3.8" />
              <text x="190" y="95" fontSize="12" fontWeight="800" fill="#047857">Anjal Satu (Ed = 1)</text>
            </>
          )}
        </svg>
      );
    }

    case 'budget':
      return (
        <svg viewBox="0 0 380 225" className="w-full max-w-md mx-auto">
          <line x1="52" y1="22" x2="52" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="52" y1="188" x2="348" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="82" y="64" width="56" height="124" rx="6" fill="#065f46" />
          <rect x="164" y="102" width="56" height="86" rx="6" fill="#0284c7" />
          <rect x="246" y="124" width="56" height="64" rx="6" fill="#d97706" />
          <text x="110" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Keperluan</text>
          <text x="192" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Tabungan</text>
          <text x="274" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Kehendak</text>
        </svg>
      );

    case 'cost_output':
      return (
        <svg viewBox="0 0 380 225" className="w-full max-w-md mx-auto">
          <line x1="52" y1="22" x2="52" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="52" y1="188" x2="348" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="82" y="54" width="56" height="134" rx="6" fill="#059669" />
          <rect x="164" y="88" width="56" height="100" rx="6" fill="#dc2626" />
          <rect x="246" y="132" width="56" height="56" rx="6" fill="#d97706" />
          <text x="110" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Hasil (TR)</text>
          <text x="192" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Kos (TC)</text>
          <text x="274" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Untung</text>
        </svg>
      );

    case 'productivity':
      return (
        <svg viewBox="0 0 380 225" className="w-full max-w-md mx-auto">
          <line x1="52" y1="22" x2="52" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="52" y1="188" x2="348" y2="188" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="78" y="96" width="56" height="92" rx="6" fill="#0284c7" />
          <rect x="162" y="132" width="56" height="56" rx="6" fill="#d97706" />
          <rect x="246" y="48" width="56" height="140" rx="6" fill="#dc2626" />
          <text x="106" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Persendirian</text>
          <text x="190" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">+ Luaran</text>
          <text x="274" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991b1b">= Kos Sosial</text>
        </svg>
      );

    case 'bar_comparison': {
      const labels = cfg.labels && cfg.labels.length > 0 ? cfg.labels.slice(0, 4) : ['Item A', 'Item B', 'Item C'];
      const vals = cfg.values && cfg.values.length > 0 ? cfg.values.slice(0, labels.length) : labels.map((_, i) => 80 - i * 18);
      const maxVal = Math.max(1, ...vals);
      const barColors = ['#065F46', '#0284C7', '#D97706', '#6D28D9'];
      const slotW = 280 / labels.length;
      const barW = Math.min(54, slotW * 0.62);

      return (
        <svg viewBox="0 0 380 225" className="w-full max-w-md mx-auto">
          <line x1="50" y1="22" x2="50" y2="186" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="50" y1="186" x2="348" y2="186" stroke="#1e293b" strokeWidth="2.5" />
          {labels.map((lbl, idx) => {
            const v = vals[idx] ?? 50;
            const barH = Math.max(20, Math.round((v / maxVal) * 136));
            const cx = 62 + slotW * idx + slotW / 2;
            const y = 186 - barH;
            return (
              <g key={idx}>
                <rect x={cx - barW / 2} y={y} width={barW} height={barH} rx="6" fill={barColors[idx % barColors.length]} />
                <text x={cx} y={y - 6} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a">
                  {v}
                </text>
                <text x={cx} y="204" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
                  {lbl.slice(0, 14)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'concept_map': {
      const labels = cfg.labels && cfg.labels.length > 0 ? cfg.labels.slice(0, 4) : ['Fakta', 'Huraian', 'Contoh'];
      const count = labels.length;
      const xs =
        count === 2
          ? [120, 260]
          : count === 4
          ? [60, 146, 234, 320]
          : [78, 190, 302];
      const boxW = count === 4 ? 78 : 98;
      const nodeColors = ['#065F46', '#0284C7', '#D97706', '#6D28D9'];

      return (
        <svg viewBox="0 0 380 215" className="w-full max-w-md mx-auto">
          {labels.map((_, idx) => (
            <line key={idx} x1="190" y1="56" x2={xs[idx]} y2="122" stroke="#065f46" strokeWidth="2.5" />
          ))}
          <rect x="75" y="16" width="230" height="40" rx="10" fill="#065f46" />
          <text x="190" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
            {payload.title.slice(0, 28)}
          </text>
          {labels.map((lbl, idx) => (
            <g key={idx}>
              <rect
                x={xs[idx] - boxW / 2}
                y="122"
                width={boxW}
                height="56"
                rx="10"
                fill="#ffffff"
                stroke={nodeColors[idx % nodeColors.length]}
                strokeWidth="2.5"
              />
              <text x={xs[idx]} y="154" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">
                {lbl.slice(0, 13)}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'image_scene':
      return <SceneArtwork sceneKey={cfg.sceneKey || 'market'} className="w-full max-w-md h-48 mx-auto" />;

    case 'pictures':
      if (payload.pictures && payload.pictures.length > 0) {
        return <WhiteboardPicturesGrid pictures={payload.pictures} />;
      }
      return <SceneArtwork sceneKey={cfg.sceneKey || 'props'} className="w-full max-w-md h-48 mx-auto" />;

    case 'none':
    default:
      return null;
  }
}

export function CentralWhiteboard({
  isOpen,
  payload,
  liveSpeech,
  onClose,
}: CentralWhiteboardProps) {
  if (!isOpen) return null;

  const points = payload.summaryPoints || [];
  const pictures = payload.pictures || [];
  const hasPictures = pictures.length > 0;
  const hasVisual = (payload.visualType && payload.visualType !== 'none') || hasPictures;
  const hasFormula = Boolean(payload.formula && payload.formula.trim());
  const hasDiagramOrFormula = hasVisual || hasFormula;

  // Determine how many numbered points are revealed so far (1 by 1 while speaking, all once finished)
  const revealedCount = (() => {
    if (liveSpeech.isThinking) return 0;
    if (!liveSpeech.isSpeaking || liveSpeech.speechProgress >= 0.96) return points.length;
    if (points.length === 0) return 0;

    let count = 1;
    for (let i = 1; i < points.length; i++) {
      const threshold = (i / points.length) * 0.82;
      if (liveSpeech.speechProgress >= threshold) {
        count = i + 1;
      }
    }
    return count;
  })();

  const activePointIndex = liveSpeech.isSpeaking ? Math.max(0, revealedCount - 1) : -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Papan Pemuka Bacaan & Papan Putih Cikgu Digital"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto border-2 border-slate-900 shadow-[6px_6px_0_#0f172a] flex flex-col">
        {/* Dashboard Header */}
        <div className="sticky top-0 z-10 bg-[#064E3B] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b-2 border-slate-900 rounded-t-[22px]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FACC15] border-2 border-slate-900 text-slate-950 flex items-center justify-center shrink-0">
              {liveSpeech.isSpeaking ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <Monitor className="w-5 h-5" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#FDE047]">
                {liveSpeech.isThinking
                  ? 'Membersihkan Papan Putih & Menyediakan Idea Baharu...'
                  : liveSpeech.isSpeaking
                  ? 'Cikgu Digital Sedang Bercakap · Paparan Langsung'
                  : 'Papan Pemuka & Papan Putih Cikgu Digital'}
              </div>
              <h2 className="font-display font-extrabold text-lg sm:text-2xl truncate">
                {liveSpeech.isThinking ? 'Idea Baharu...' : payload.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Papan Pemuka"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-xs font-extrabold transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Tutup</span>
          </button>
        </div>

        {/* Fresh Canvas per Turn ID */}
        <div key={liveSpeech.turnId} className="p-5 sm:p-7 space-y-6">
          {liveSpeech.isThinking ? (
            <div className="rounded-2xl border-2 border-slate-900 bg-[#ECFDF5] p-8 sm:p-12 text-center space-y-2 shadow-[0_3px_0_#0f172a]">
              <div className="font-display font-extrabold text-xl sm:text-2xl text-[#065F46]">
                Papan putih dikosongkan untuk penerangan baharu...
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-700">
                Sila tunggu sebentar sementara Cikgu Digital menyusun isi utama dan rajah.
              </p>
            </div>
          ) : (
            <>
              {/* Large Easy-to-Read Spoken Text Dashboard Banner */}
              {liveSpeech.spokenText && (
                <div className="rounded-2xl border-2 border-slate-900 bg-[#ECFDF5] shadow-[0_3px_0_#0f172a] p-5 sm:p-6 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wider text-[#065F46]">
                    <span>Penerangan Lisan Cikgu Digital</span>
                    {liveSpeech.isSpeaking && (
                      <span className="font-mono-num px-2.5 py-0.5 rounded-full bg-[#FACC15] border border-slate-900 text-slate-950">
                        {Math.round(liveSpeech.speechProgress * 100)}%
                      </span>
                    )}
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-slate-950 leading-relaxed">
                    {liveSpeech.spokenText}
                  </p>
                </div>
              )}

              {/* Split or Full-Width Content Stage */}
              <div
                className={`grid grid-cols-1 gap-6 items-start ${
                  hasDiagramOrFormula && points.length > 0 ? 'lg:grid-cols-12' : ''
                }`}
              >
                {/* Numbered Main Points Revealed One by One */}
                {points.length > 0 && (
                  <div
                    className={`space-y-3.5 ${
                      hasDiagramOrFormula ? 'lg:col-span-7' : ''
                    }`}
                  >
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      Isi Utama ({revealedCount} / {points.length} Dipaparkan)
                    </div>

                    <ol className="space-y-3">
                      {points.slice(0, revealedCount).map((rawPoint, idx) => {
                        const cleanPoint = rawPoint.replace(/^\d+[.)]\s*/, '').trim();
                        const theme = POINT_COLOR_THEMES[idx % POINT_COLOR_THEMES.length];
                        const isCurrentlyHighlighted = idx === activePointIndex;

                        return (
                          <li
                            key={`${liveSpeech.turnId}-pt-${idx}`}
                            className={`rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_#0f172a] p-4 sm:p-5 flex items-start gap-4 transition-all duration-300 ${
                              theme.card
                            } ${isCurrentlyHighlighted ? theme.activeRing : ''}`}
                          >
                            <span
                              className={`font-mono-num font-extrabold text-base sm:text-lg w-9 h-9 rounded-xl border-2 border-slate-900 flex items-center justify-center shrink-0 mt-0.5 ${theme.badge}`}
                            >
                              {idx + 1}
                            </span>
                            <div className="space-y-1 min-w-0">
                              <div className={`text-[11px] font-extrabold uppercase tracking-wider ${theme.label}`}>
                                Isi {idx + 1}
                              </div>
                              <p className="text-base sm:text-xl font-bold leading-relaxed">
                                {cleanPoint}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}

                {/* Formula, Pictures & Chart / Diagram Panel */}
                {hasDiagramOrFormula && (
                  <div
                    className={`space-y-4 ${
                      points.length > 0 ? 'lg:col-span-5' : 'max-w-3xl mx-auto w-full'
                    }`}
                  >
                    {payload.visualType && payload.visualType !== 'none' && (
                      <div className="rounded-2xl border-2 border-slate-900 bg-white p-4 sm:p-5 shadow-[0_3px_0_#0f172a] space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#065F46]">
                          {payload.visualType === 'pictures' && <ImageIcon className="w-4 h-4" />}
                          <span>
                            {payload.visualType === 'pictures'
                              ? 'Gambar Rujukan (Carian Dalam Talian & Aplikasi)'
                              : 'Rajah & Graf Ekonomi'}
                          </span>
                        </div>
                        <div className="bg-[#ECFDF5]/60 rounded-xl p-3 border-2 border-slate-900">
                          <WhiteboardVisualRenderer payload={payload} />
                        </div>
                      </div>
                    )}

                    {hasPictures && payload.visualType !== 'pictures' && (
                      <div className="rounded-2xl border-2 border-slate-900 bg-white p-4 sm:p-5 shadow-[0_3px_0_#0f172a] space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#065F46]">
                          <ImageIcon className="w-4 h-4" />
                          <span>Gambar Berkaitan Perbincangan</span>
                        </div>
                        <div className="bg-[#ECFDF5]/60 rounded-xl p-3 border-2 border-slate-900">
                          <WhiteboardPicturesGrid pictures={pictures} />
                        </div>
                      </div>
                    )}

                    {hasFormula && (
                      <div className="rounded-2xl border-2 border-slate-900 bg-[#FEF9C3] shadow-[0_3px_0_#0f172a] p-4 sm:p-5 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                          <Calculator className="w-4 h-4" />
                          <span>Formula Utama</span>
                        </div>
                        <div className="font-mono-num text-base sm:text-xl font-extrabold text-slate-950 leading-snug">
                          {payload.formula}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
