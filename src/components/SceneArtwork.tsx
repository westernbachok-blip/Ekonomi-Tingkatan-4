import React from 'react';

const SCENE_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  market: {
    src: '/src/assets/images/scene_market_v2_1796374608033.jpg',
    alt: 'Ilustrasi komik pasaran tempatan Malaysia, permintaan dan penawaran serta perdagangan pelabuhan',
  },
  bank_factory: {
    src: '/src/assets/images/scene_bank_v2_1796374606909.jpg',
    alt: 'Ilustrasi komik institusi perbankan dan kilang pengeluaran moden berteknologi hijau Malaysia',
  },
  props: {
    src: '/src/assets/images/scene_infra_v2_1796374607629.jpg',
    alt: 'Ilustrasi komik belanjawan negara, sekolah, hospital awam, lebuh raya dan kereta api laju Malaysia',
  },
  daily: {
    src: '/src/assets/images/scene_daily_v2_1796374611226.jpg',
    alt: 'Ilustrasi komik pelajar mengurus bajet peribadi, wang Ringgit dan tabungan harian',
  },
};

export function SceneArtwork({
  sceneKey,
  className = 'w-full aspect-video',
}: {
  sceneKey: string;
  className?: string;
}) {
  const asset = SCENE_IMAGE_MAP[sceneKey] ?? SCENE_IMAGE_MAP.daily;
  return (
    <img
      src={asset.src}
      alt={asset.alt}
      referrerPolicy="no-referrer"
      className={`${className} object-cover rounded-xl`}
    />
  );
}

export function ChapterMiniSvg({ svgKey }: { svgKey: 'bab1' | 'bab2' | 'bab3' | 'bab4' }) {
  if (svgKey === 'bab1') {
    return (
      <div className="bg-white border-2 border-slate-900 rounded-2xl p-2 shrink-0 shadow-[0_3px_0_#0f172a]">
        <svg viewBox="0 0 130 78" className="w-28 h-16" aria-hidden="true">
          <defs>
            <linearGradient id="bab1Area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect width="130" height="78" rx="8" fill="#f8fbff" />
          <path
            d="M18 22 H116 M18 36 H116 M18 50 H116 M38 10 V64 M58 10 V64 M78 10 V64 M98 10 V64"
            stroke="#dbeafe"
            strokeWidth="1"
          />
          <path d="M18 22 Q78 22 98 64 L18 64 Z" fill="url(#bab1Area)" />
          <line x1="18" y1="10" x2="18" y2="64" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="18" y1="64" x2="116" y2="64" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="18,6 14.5,12 21.5,12" fill="#0f172a" />
          <polygon points="120,64 114,60.5 114,67.5" fill="#0f172a" />
          <text x="6" y="14" fontSize="9" fontWeight="900" fill="#0f172a">Y</text>
          <text x="114" y="75" fontSize="9" fontWeight="900" fill="#0f172a">X</text>
          <path d="M18 22 Q78 22 98 64" fill="none" stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="64" cy="30" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="1.8" />
          <circle cx="84" cy="46" r="5" fill="#fb7185" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="76" y="11" width="40" height="14" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="1.2" />
          <text x="96" y="21" textAnchor="middle" fontSize="8" fontWeight="900" fill="#0f172a">KKP</text>
        </svg>
      </div>
    );
  }

  if (svgKey === 'bab2') {
    return (
      <div className="bg-white border-2 border-slate-900 rounded-2xl p-2 shrink-0 shadow-[0_3px_0_#0f172a]">
        <svg viewBox="0 0 130 78" className="w-28 h-16" aria-hidden="true">
          <rect width="130" height="78" rx="8" fill="#f0fdf4" />
          <path
            d="M18 22 H116 M18 36 H116 M18 50 H116 M38 10 V64 M58 10 V64 M78 10 V64 M98 10 V64"
            stroke="#dcfce7"
            strokeWidth="1"
          />
          <line x1="18" y1="10" x2="18" y2="64" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="18" y1="64" x2="116" y2="64" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="18,6 14.5,12 21.5,12" fill="#0f172a" />
          <polygon points="120,64 114,60.5 114,67.5" fill="#0f172a" />
          <line x1="28" y1="54" x2="104" y2="18" stroke="#059669" strokeWidth="3.4" strokeLinecap="round" />
          <line x1="28" y1="18" x2="104" y2="54" stroke="#e11d48" strokeWidth="3.4" strokeLinecap="round" />
          <line x1="18" y1="36" x2="66" y2="36" stroke="#475569" strokeWidth="1.6" strokeDasharray="3 2" />
          <line x1="66" y1="36" x2="66" y2="64" stroke="#475569" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="66" cy="36" r="5.5" fill="#facc15" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="103" y="10" width="13" height="13" rx="3" fill="#bbf7d0" stroke="#0f172a" strokeWidth="1.2" />
          <text x="109.5" y="19.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#065f46">S</text>
          <rect x="103" y="46" width="13" height="13" rx="3" fill="#ffe4e6" stroke="#0f172a" strokeWidth="1.2" />
          <text x="109.5" y="55.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#9f1239">D</text>
        </svg>
      </div>
    );
  }

  if (svgKey === 'bab3') {
    return (
      <div className="bg-white border-2 border-slate-900 rounded-2xl p-2 shrink-0 shadow-[0_3px_0_#0f172a]">
        <svg viewBox="0 0 130 78" className="w-28 h-16" aria-hidden="true">
          <rect width="130" height="78" rx="8" fill="#fefce8" />
          {/* Bank building + RM coin */}
          <polygon points="22,26 55,10 88,26" fill="#facc15" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <rect x="27" y="26" width="56" height="36" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <line x1="39" y1="26" x2="39" y2="62" stroke="#0f172a" strokeWidth="2" />
          <line x1="55" y1="26" x2="55" y2="62" stroke="#0f172a" strokeWidth="2" />
          <line x1="71" y1="26" x2="71" y2="62" stroke="#0f172a" strokeWidth="2" />
          <rect x="21" y="62" width="68" height="7" rx="2" fill="#0f172a" />
          <circle cx="98" cy="48" r="18" fill="#facc15" stroke="#0f172a" strokeWidth="2.2" />
          <text x="98" y="53" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">RM</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-slate-900 rounded-2xl p-2 shrink-0 shadow-[0_3px_0_#0f172a]">
      <svg viewBox="0 0 130 78" className="w-28 h-16" aria-hidden="true">
        <rect width="130" height="78" rx="8" fill="#f5f3ff" />
        <line x1="18" y1="10" x2="18" y2="64" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="18" y1="64" x2="116" y2="64" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M28 24 Q64 68 108 26" fill="none" stroke="#7c3aed" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M36 54 Q66 50 96 14" fill="none" stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="67" cy="45" r="4.5" fill="#facc15" stroke="#0f172a" strokeWidth="1.6" />
        <rect x="73" y="10" width="44" height="13" rx="4" fill="#ede9fe" stroke="#0f172a" strokeWidth="1.2" />
        <text x="95" y="19.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#4c1d95">AC / MC</text>
      </svg>
    </div>
  );
}

export function StudentMascotSvg({ compact = false }: { compact?: boolean }) {
  const [isFemale, setIsFemale] = React.useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFemale((prev) => !prev)}
      aria-pressed={isFemale}
      aria-label={
        isFemale
          ? 'Pelajar perempuan. Klik untuk tukar ke pelajar lelaki'
          : 'Pelajar lelaki. Klik untuk tukar ke pelajar perempuan'
      }
      title="Klik untuk pusing & tukar watak pelajar"
      className={`group relative block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46] rounded-xl cursor-pointer ${
        compact ? 'w-36 h-36 mx-auto' : 'w-full max-w-[230px] aspect-square mx-auto'
      }`}
    >
      <div className="flip-perspective w-full h-full">
        <div className={`flip-card-inner ${isFemale ? 'is-flipped' : ''}`}>
          {/* Front Face: Male Student */}
          <div className="flip-card-face absolute inset-0 rounded-xl overflow-hidden border border-slate-200 bg-white">
            <img
              src="/src/assets/images/student_mascot_cartoon_1796137750495.jpg"
              alt="Pelajar Lelaki KSSM Ekonomi Tingkatan 4"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Back Face: Female Student */}
          <div className="flip-card-face flip-card-back absolute inset-0 rounded-xl overflow-hidden border border-slate-200 bg-white">
            <img
              src="/src/assets/images/female_student_mascot_1796368994746.jpg"
              alt="Pelajar Perempuan KSSM Ekonomi Tingkatan 4"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-white/90 border border-slate-300 text-[10px] font-bold text-slate-700 shadow-xs opacity-90 group-hover:opacity-100 group-hover:border-[#065F46] group-hover:text-[#065F46] transition-all">
        ↻ Tukar
      </span>
    </button>
  );
}

const CLASSROOM_HOTSPOTS: Array<{
  key: string;
  label: string;
  posClass: string;
}> = [
  {
    key: 'kkp',
    label: 'Pilih topik Kekurangan, Pilihan & Keluk Kemungkinan Pengeluaran (KKP)',
    posClass: 'left-[7%] top-[4%] w-[35%] h-[50%]',
  },
  {
    key: 'pasaran',
    label: 'Pilih topik Keseimbangan Pasaran (DD-SS) & Keanjalan Harga',
    posClass: 'left-[41%] top-[6%] w-[29%] h-[44%]',
  },
  {
    key: 'wang_bank',
    label: 'Pilih topik Wang, Bank & Pengurusan Pendapatan Individu',
    posClass: 'left-[70%] top-[8%] w-[24%] h-[44%]',
  },
  {
    key: 'pengeluaran',
    label: 'Pilih topik Pengeluaran, Kos, Hasil, Produktiviti & Eksternaliti',
    posClass: 'left-[12%] top-[50%] w-[36%] h-[46%]',
  },
];

export function ClassroomEconomicsSvg({
  selectedProp,
  onSelectProp,
}: {
  selectedProp: string;
  onSelectProp: (key: string) => void;
}) {
  return (
    <div className="relative w-full">
      <img
        src="/src/assets/images/hero_economics_v2_1796374608966.jpg"
        alt="Ilustrasi Papan Putih Ekonomi, Tabung Ringgit, Buku Teks & Neraca"
        referrerPolicy="no-referrer"
        className="w-full aspect-[4/3] block object-cover"
      />
      {CLASSROOM_HOTSPOTS.map((spot) => {
        const isSelected = selectedProp === spot.key;
        return (
          <button
            key={spot.key}
            type="button"
            onClick={() => onSelectProp(spot.key)}
            aria-label={spot.label}
            aria-pressed={isSelected}
            className={`absolute ${spot.posClass} rounded-2xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
              isSelected
                ? 'ring-2 ring-indigo-600/80 bg-indigo-500/5 shadow-sm'
                : 'hover:bg-sky-400/10'
            }`}
          />
        );
      })}
    </div>
  );
}
