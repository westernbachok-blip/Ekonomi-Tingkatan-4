import React from 'react';
import { HelpCircle, Mic, Monitor, Navigation, Volume2 } from 'lucide-react';

export function HelpView() {
  const voiceCommands = [
    { cmd: '"Buka halaman utama"', desc: 'Kembali terus ke skrin Utama 3-lajur.' },
    { cmd: '"Buka jadual kandungan"', desc: 'Memaparkan senarai penuh Bab 1 hingga Bab 4.' },
    { cmd: '"Buka pelajaran 2.2"', desc: 'Membuka terus pelajaran Keanjalan Harga.' },
    { cmd: '"Buka pelajaran 4.1"', desc: 'Membuka terus pelajaran Konsep Pengeluaran, Kos dan Hasil.' },
    { cmd: '"Buka bahagian latihan"', desc: 'Menukar tab pelajaran ke Kuiz, Kiraan & KBAT.' },
    { cmd: '"Explain opportunity cost in English"', desc: 'Cikgu Digital bertukar ke Bahasa Inggeris secara automatik!' },
  ];

  return (
    <div className="space-y-6">
      <div className="comic-card-lg bg-white rounded-3xl p-6 flex items-start gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-[#FACC15] border-2 border-slate-900 text-slate-950 flex items-center justify-center shrink-0">
          <HelpCircle className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-950">
            Panduan Penggunaan &amp; Arahan Suara Cikgu Digital
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Aplikasi Ekonomi Tingkatan 4 ini direka untuk pembelajaran kendiri interaktif dengan bimbingan suara semula jadi dua hala serta papan pemuka penerangan langsung.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="comic-card bg-[#FEFCE8] rounded-2xl p-5 space-y-2">
          <Mic className="w-6 h-6 text-amber-700" />
          <h2 className="font-display font-extrabold text-base text-slate-950">1. Perbualan Suara Dua Hala</h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Klik <strong>"Klik &amp; Bercakap"</strong> pada widget Cikgu Digital di penjuru kanan bawah. Apabila sempadan bertukar <strong>kuning</strong>, ajukan soalan atau arahan suara.
          </p>
        </div>

        <div className="comic-card bg-[#ECFDF5] rounded-2xl p-5 space-y-2">
          <Volume2 className="w-6 h-6 text-emerald-700" />
          <h2 className="font-display font-extrabold text-base text-slate-950">2. Papan Pemuka Suara Langsung</h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Apabila Cikgu Digital bercakap, papan pemuka besar akan memaparkan teks dan isi bernombor satu demi satu mengikut warna berserta graf atau formula berkaitan.
          </p>
        </div>

        <div className="comic-card bg-[#E0F2FE] rounded-2xl p-5 space-y-2">
          <Monitor className="w-6 h-6 text-sky-700" />
          <h2 className="font-display font-extrabold text-base text-slate-950">3. Idea Baharu, Papan Segar</h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Setiap kali anda mengajukan soalan atau topik baharu, papan putih dibersihkan secara automatik sebelum memaparkan poin dan rajah terbaharu.
          </p>
        </div>
      </div>

      <div className="comic-card-lg bg-white rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2 font-display font-extrabold text-lg text-slate-950">
          <Navigation className="w-5 h-5 text-[#065F46]" />
          <span>Contoh Arahan Suara &amp; Navigasi Automatik</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {voiceCommands.map((item, idx) => (
            <div key={idx} className="rounded-xl p-3.5 bg-slate-50 border-2 border-slate-900">
              <div className="font-mono-num text-xs sm:text-sm font-extrabold text-[#065F46]">{item.cmd}</div>
              <p className="text-xs text-slate-700 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
