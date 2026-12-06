import React from 'react';
import { BookOpen, Compass, HelpCircle, Home, Layers, LineChart, Trophy } from 'lucide-react';
import type { NavSection } from '../types';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  xp: number;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'utama', label: 'Utama', icon: Home },
  { id: 'kandungan', label: 'Kandungan', icon: Layers },
  { id: 'penerokaan', label: 'Penerokaan', icon: Compass },
  { id: 'kemajuan', label: 'Kemajuan', icon: LineChart },
  { id: 'bantuan', label: 'Bantuan', icon: HelpCircle },
];

export function Header({ activeSection, onNavigate, xp }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#064E3B] via-[#065F46] to-[#047857] text-white shadow-md border-b-2 border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand + Official Developer Credit */}
        <button
          type="button"
          onClick={() => onNavigate('utama')}
          className="flex items-center gap-3 text-left group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-900/70 border border-emerald-400/50 flex items-center justify-center shadow-inner group-hover:bg-emerald-800 transition-colors">
            <BookOpen className="w-5 h-5 text-amber-300" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white">
              Ekonomi Tingkatan 4
            </div>
            <div className="text-[10px] font-bold tracking-widest uppercase text-emerald-200">
              KSSM INTERAKTIF
            </div>
            <div className="text-[11px] font-bold text-[#FACC15] tracking-wide">
              Pembangun App: Dr. Zukeri Ibrahim
            </div>
          </div>
        </button>

        {/* Primary Navigation Links */}
        <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-[#FACC15] text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_#0f172a]'
                    : 'text-white/95 hover:bg-white/10 border-2 border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Student XP Counter */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('kemajuan')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-400/50 text-amber-300 hover:bg-emerald-900/70 transition-colors whitespace-nowrap shrink-0"
            title="Lihat Rekod Kemajuan & XP"
          >
            <Trophy className="w-4 h-4 text-[#FACC15]" />
            <span className="font-mono-num text-sm font-extrabold text-white">{xp} XP</span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Row */}
      <nav
        aria-label="Navigasi Mudah Alih"
        className="lg:hidden flex items-center gap-1.5 overflow-x-auto px-4 pb-2.5 pt-1 border-t border-emerald-900/60"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                isActive
                  ? 'bg-[#FACC15] text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_#0f172a]'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
