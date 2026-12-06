import React, { useEffect, useRef, useState } from 'react';
import { Compass, Image as ImageIcon, Loader2, Pause, Play, RotateCcw, TrendingUp, Volume2 } from 'lucide-react';
import { ALL_SUBTOPICS } from '../data/curriculum';
import { getLessonPictureSpecs } from '../data/lessonPictures';
import { SIMULATION_SUMMARIES } from '../data/simulationScripts';
import { LessonPictureModal } from './LessonPictureModal';

function SimulationAudioPlayer({ simulatorKey }: { simulatorKey: string }) {
  const info = SIMULATION_SUMMARIES[simulatorKey] || SIMULATION_SUMMARIES['1.1'];
  const subtopic = ALL_SUBTOPICS.find((s) => s.id === simulatorKey) || ALL_SUBTOPICS[0];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pictureOpen, setPictureOpen] = useState(false);

  useEffect(() => {
    stopPlayback();
    setPictureOpen(false);
  }, [simulatorKey]);

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, []);

  function stopPlayback() {
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsPlaying(false);
    setIsLoading(false);
  }

  async function togglePlay() {
    if (isPlaying || isLoading) {
      stopPlayback();
      return;
    }

    stopPlayback();
    setIsLoading(true);
    const mp3Url = `/audio/simulations/simulation-${simulatorKey}.mp3`;
    const audio = new Audio(mp3Url);
    audio.preload = 'auto';
    audioRef.current = audio;

    audio.onended = () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setIsPlaying(false);
      }
    };
    audio.onerror = () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setIsLoading(false);
        setIsPlaying(false);
      }
    };

    try {
      await audio.play();
      if (audioRef.current === audio) {
        setIsLoading(false);
        setIsPlaying(true);
      }
    } catch {
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
      setIsLoading(false);
      setIsPlaying(false);
    }
  }

  return (
    <>
      <div className="border-2 border-slate-900 rounded-2xl bg-[#ECFDF5] shadow-[0_3px_0_#0f172a] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap min-w-0">
          <button
            type="button"
            onClick={() => setPictureOpen(true)}
            aria-label={`Lihat gambar simulasi ${subtopic.code}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-slate-900 shadow-[0_2px_0_#0f172a] bg-[#FEF9C3] hover:bg-[#FEF08A] text-slate-950 text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#065F46]" />
            <span>Gambar</span>
          </button>

          <button
            type="button"
            onClick={() => void togglePlay()}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors ${
              isPlaying
                ? 'bg-[#FACC15] text-slate-950'
                : 'bg-[#065F46] hover:bg-[#047857] text-white'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>
              {isLoading
                ? 'Memuatkan...'
                : isPlaying
                ? 'Henti Audio'
                : 'Dengar Penerangan (BM)'}
            </span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <Volume2 className="w-3.5 h-3.5 text-[#065F46] shrink-0" />
              <span className="truncate">{info.title}</span>
            </div>
            <p className="text-[11px] text-slate-600 truncate mt-0.5">{info.script}</p>
          </div>
        </div>
      </div>

      {pictureOpen && (
        <LessonPictureModal
          isOpen={true}
          cacheKey={`${simulatorKey}:simulator`}
          sectionTitle={`Simulasi ${subtopic.code}: ${subtopic.title}`}
          subtitle={info.title}
          specs={getLessonPictureSpecs(subtopic, 'simulator')}
          onClose={() => setPictureOpen(false)}
        />
      )}
    </>
  );
}

/* 1.1: Keluk Kemungkinan Pengeluaran (KKP) & Kos Lepas */
function SimulatorKkpOpportunityCost() {
  const [consumerGoods, setConsumerGoods] = useState<number>(60);
  const [techBoost, setTechBoost] = useState<number>(0);
  const [efficiencyPct, setEfficiencyPct] = useState<number>(100);

  const maxConsumer = 100 + techBoost;
  const maxCapital = 80 + Math.round(techBoost * 0.8);
  const ratio = Math.min(1, consumerGoods / maxConsumer);
  const fullCapital = Math.round(maxCapital * Math.sqrt(Math.max(0, 1 - ratio * ratio)));
  const actualConsumer = Math.round((consumerGoods * efficiencyPct) / 100);
  const actualCapital = Math.round((fullCapital * efficiencyPct) / 100);

  // Opportunity cost of moving +10 consumer goods from current point
  const nextRatio = Math.min(1, (consumerGoods + 10) / maxConsumer);
  const nextCapital = Math.round(maxCapital * Math.sqrt(Math.max(0, 1 - nextRatio * nextRatio)));
  const oppCostCapital = Math.max(0, fullCapital - nextCapital);

  const cX = (x: number) => 45 + (x / 130) * 235;
  const cY = (y: number) => 165 - (y / 110) * 135;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 320 195" className="w-full max-w-md mx-auto">
          <line x1="45" y1="18" x2="45" y2="165" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="45" y1="165" x2="295" y2="165" stroke="#0f172a" strokeWidth="2.5" />
          <text x="10" y="22" fontSize="9.5" fontWeight="800" fill="#0f172a">Barang Modal</text>
          <text x="200" y="182" fontSize="9.5" fontWeight="800" fill="#0f172a">Barang Pengguna</text>

          {/* Base KKP0 */}
          <path
            d={`M ${cX(0)} ${cY(80)} Q ${cX(82)} ${cY(74)} ${cX(100)} ${cY(0)}`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2.2"
            strokeDasharray="4 3"
          />
          <text x={cX(100) + 3} y={cY(0) - 4} fontSize="9.5" fontWeight="800" fill="#64748b">KKP₀</text>

          {/* Shifted KKP1 */}
          <path
            d={`M ${cX(0)} ${cY(maxCapital)} Q ${cX(maxConsumer * 0.82)} ${cY(maxCapital * 0.92)} ${cX(maxConsumer)} ${cY(0)}`}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3.5"
          />
          {techBoost > 0 && (
            <text x={cX(maxConsumer) + 3} y={cY(0) - 4} fontSize="10" fontWeight="800" fill="#1d4ed8">KKP₁</text>
          )}

          {/* Unattainable outside point Z */}
          <circle cx={cX(118)} cy={cY(88)} r="4.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <text x={cX(118) + 6} y={cY(88) + 3} fontSize="9" fontWeight="800" fill="#475569">Z (Luar)</text>

          {/* Active production point */}
          <line x1="45" y1={cY(actualCapital)} x2={cX(actualConsumer)} y2={cY(actualCapital)} stroke="#cbd5e1" strokeDasharray="3 2" />
          <line x1={cX(actualConsumer)} y1={cY(actualCapital)} x2={cX(actualConsumer)} y2="165" stroke="#cbd5e1" strokeDasharray="3 2" />
          <circle
            cx={cX(actualConsumer)}
            cy={cY(actualCapital)}
            r="6"
            fill={efficiencyPct === 100 ? '#facc15' : '#e11d48'}
            stroke="#0f172a"
            strokeWidth="2"
          />
          <text x={cX(actualConsumer) + 8} y={cY(actualCapital) - 6} fontSize="9.5" fontWeight="800" fill="#0f172a">
            A ({actualConsumer}, {actualCapital})
          </text>
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Sasaran Barang Pengguna:</span>
              <span className="font-mono-num text-blue-700">{consumerGoods} unit</span>
            </div>
            <input
              type="range"
              min={10}
              max={maxConsumer - 10}
              step={5}
              value={Math.min(consumerGoods, maxConsumer - 10)}
              onChange={(e) => setConsumerGoods(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Penggunaan Sumber (Kecekapan):</span>
              <span className="font-mono-num text-rose-700">{efficiencyPct}%</span>
            </div>
            <input
              type="range"
              min={60}
              max={100}
              step={5}
              value={efficiencyPct}
              onChange={(e) => setEfficiencyPct(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Pertumbuhan Teknologi / Sumber:</span>
              <span className="font-mono-num text-emerald-700">+{techBoost}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={25}
              step={5}
              value={techBoost}
              onChange={(e) => setTechBoost(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Output Semasa (A)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-lg mt-0.5">
              {actualConsumer} Pengguna, {actualCapital} Modal
            </div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kos Lepas (+10 Pengguna)</div>
            <div className="font-mono-num font-extrabold text-blue-700 text-lg mt-0.5">
              {oppCostCapital} unit Modal
            </div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {efficiencyPct < 100
            ? `Titik A berada di DALAM keluk KKP (penggunaan sumber ${efficiencyPct}%). Berlaku pembaziran dan pengangguran.`
            : techBoost > 0
            ? `Kemajuan teknologi (+${techBoost}%) menganjakkan KKP₀ ke kanan (KKP₁), membolehkan pengeluaran kedua-dua barang meningkat!`
            : `Titik A di atas KKP menunjukkan guna tenaga penuh. Menambah 10 unit barang pengguna melepaskan ${oppCostCapital} unit barang modal.`}
        </div>
      </div>
    </div>
  );
}

/* 1.2: Sistem Ekonomi & Penyelesaian 4 Masalah Asas */
function SimulatorEconomicSystems() {
  const [sys, setSys] = useState<'bebas' | 'pusat' | 'campuran' | 'islam'>('campuran');

  const data: Record<
    typeof sys,
    {
      name: string;
      owner: string;
      apa: string;
      berapa: string;
      bagaimana: string;
      untukSiapa: string;
      note: string;
    }
  > = {
    bebas: {
      name: 'Pasaran Bebas (Kapitalis)',
      owner: 'Individu & firma swasta bebas memiliki semua faktor pengeluaran.',
      apa: 'Ditentukan oleh kuasa permintaan pengguna melalui mekanisme harga.',
      berapa: 'Mengikut jumlah permintaan pasaran dan keupayaan firma.',
      bagaimana: 'Teknik kos paling minimum (intensif modal atau buruh) demi untung maksimum.',
      untukSiapa: 'Individu yang mempunyai kuasa beli dan pendapatan tinggi.',
      note: 'Cekap dan inovatif tetapi boleh menyebabkan kegagalan pasaran, jurang pendapatan dan eksternaliti negatif.',
    },
    pusat: {
      name: 'Perancangan Pusat (Sosialis)',
      owner: 'Kerajaan memiliki semua sumber ekonomi negara.',
      apa: 'Ditentukan sepenuhnya oleh kerajaan melalui badan perancang pusat.',
      berapa: 'Mengikut keperluan masyarakat yang ditetapkan oleh kerajaan.',
      bagaimana: 'Mengutamakan kebajikan rakyat (cth: intensif buruh untuk atasi pengangguran).',
      untukSiapa: 'Diagihkan secara saksama melalui sistem catuan kerajaan.',
      note: 'Menjamin agihan adil dan barang awam, tetapi kurang kecekapan, inovasi rendah dan tiada kebebasan memilih.',
    },
    campuran: {
      name: 'Ekonomi Campuran (Malaysia)',
      owner: 'Swasta memiliki sumber persendirian; kerajaan memiliki aset awam strategik.',
      apa: 'Mekanisme harga untuk barang swasta; kerajaan menyediakan barang awam & sosial.',
      berapa: 'Kuasa pasaran serta kawalan subsidi, kuota dan cukai kerajaan.',
      bagaimana: 'Firma pilih kos terendah dengan pematuhan undang-undang alam sekitar & buruh.',
      untukSiapa: 'Mengikut kuasa beli, dibantu bantuan subsidi, pendidikan & kesihatan awam.',
      note: 'Menggabungkan kecekapan pasaran swasta dengan campur tangan kerajaan bagi mengatasi kegagalan pasaran.',
    },
    islam: {
      name: 'Sistem Ekonomi Islam',
      owner: 'Allah SWT pemilik mutlak; manusia sebagai pemegang amanah.',
      apa: 'Barang halal yang bermanfaat dan tidak bercanggah dengan syariat Islam.',
      berapa: 'Mekanisme harga berpandukan keutamaan keperluan (maslahah) dan bebas pembaziran.',
      bagaimana: 'Teknik cekap yang mematuhi prinsip halal, adil serta menjaga alam sekitar.',
      untukSiapa: 'Berdasarkan usaha serta agihan adil melalui kewajipan zakat dan sedekah.',
      note: 'Menyeimbangkan keuntungan duniawi dan keberkatan ukhrawi tanpa riba, gharar dan penindasan.',
    },
  };

  const active = data[sys];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {(
          [
            { id: 'bebas', label: 'Pasaran Bebas' },
            { id: 'pusat', label: 'Perancangan Pusat' },
            { id: 'campuran', label: 'Campuran' },
            { id: 'islam', label: 'Ekonomi Islam' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSys(item.id)}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors ${
              sys === item.id
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#065F46]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wide text-blue-700">
            {active.name}
          </div>
          <p className="text-xs sm:text-sm text-slate-800">
            <strong>Pemilikan Sumber: </strong>
            {active.owner}
          </p>
          <p className="text-xs sm:text-sm text-slate-800">
            <strong>1. Apa dikeluarkan: </strong>
            {active.apa}
          </p>
          <p className="text-xs sm:text-sm text-slate-800">
            <strong>2. Berapa banyak: </strong>
            {active.berapa}
          </p>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2">
          <p className="text-xs sm:text-sm text-slate-800">
            <strong>3. Bagaimana dikeluarkan: </strong>
            {active.bagaimana}
          </p>
          <p className="text-xs sm:text-sm text-slate-800">
            <strong>4. Untuk siapa dikeluarkan: </strong>
            {active.untukSiapa}
          </p>
          <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-xs text-amber-950 font-medium">
            <strong>Penilaian Ekonomi: </strong>
            {active.note}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2.1: Keseimbangan Pasaran (DD & SS) */
function SimulatorMarketEquilibrium() {
  const [ddShift, setDdShift] = useState<number>(0);
  const [ssShift, setSsShift] = useState<number>(0);

  // Qd = 60 + ddShift - 2P, Qs = 20 + ssShift + 2P => 4P = 40 + ddShift - ssShift
  const eqP = Number(((40 + ddShift - ssShift) / 4).toFixed(2));
  const eqQ = Number((20 + ssShift + 2 * eqP).toFixed(1));

  const pY = (p: number) => 165 - (p / 24) * 135;
  const qX = (q: number) => 45 + (q / 90) * 235;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 320 195" className="w-full max-w-md mx-auto">
          <line x1="45" y1="18" x2="45" y2="165" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="45" y1="165" x2="295" y2="165" stroke="#0f172a" strokeWidth="2.5" />
          <text x="14" y="22" fontSize="9.5" fontWeight="800" fill="#0f172a">Harga (RM)</text>
          <text x="242" y="182" fontSize="9.5" fontWeight="800" fill="#0f172a">Kuantiti</text>

          {/* Base D0 & S0 */}
          <line x1={qX(12)} y1={pY(24)} x2={qX(60)} y2={pY(0)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="4 3" />
          <line x1={qX(20)} y1={pY(0)} x2={qX(68)} y2={pY(24)} stroke="#fdba74" strokeWidth="2" strokeDasharray="4 3" />

          {/* Active D1 & S1 */}
          <line
            x1={qX(Math.max(4, 12 + ddShift))}
            y1={pY(24)}
            x2={qX(Math.min(86, 60 + ddShift))}
            y2={pY(0)}
            stroke="#2563eb"
            strokeWidth="3.5"
          />
          <text x={qX(Math.min(86, 60 + ddShift)) + 2} y={pY(0) - 4} fontSize="10" fontWeight="800" fill="#2563eb">
            {ddShift === 0 ? 'D₀' : 'D₁'}
          </text>

          <line
            x1={qX(Math.max(4, 20 + ssShift))}
            y1={pY(0)}
            x2={qX(Math.min(86, 68 + ssShift))}
            y2={pY(24)}
            stroke="#ea580c"
            strokeWidth="3.5"
          />
          <text x={qX(Math.min(86, 68 + ssShift)) + 2} y={pY(24) + 8} fontSize="10" fontWeight="800" fill="#ea580c">
            {ssShift === 0 ? 'S₀' : 'S₁'}
          </text>

          <line x1="45" y1={pY(eqP)} x2={qX(eqQ)} y2={pY(eqP)} stroke="#64748b" strokeDasharray="3 2" />
          <line x1={qX(eqQ)} y1={pY(eqP)} x2={qX(eqQ)} y2="165" stroke="#64748b" strokeDasharray="3 2" />
          <circle cx={qX(eqQ)} cy={pY(eqP)} r="5.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <text x={qX(eqQ) + 7} y={pY(eqP) - 6} fontSize="9.5" fontWeight="800" fill="#0f172a">
            E (RM{eqP}, {eqQ})
          </text>
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Anjakan Permintaan (Pendapatan / Cita Rasa):</span>
              <span className="font-mono-num text-blue-700">{ddShift >= 0 ? `+${ddShift}` : ddShift}</span>
            </div>
            <input type="range" min={-16} max={16} step={4} value={ddShift} onChange={(e) => setDdShift(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Anjakan Penawaran (Teknologi / Subsidi / Kos):</span>
              <span className="font-mono-num text-orange-700">{ssShift >= 0 ? `+${ssShift}` : ssShift}</span>
            </div>
            <input type="range" min={-16} max={16} step={4} value={ssShift} onChange={(e) => setSsShift(Number(e.target.value))} className="w-full accent-orange-600" />
          </div>
          <button
            type="button"
            onClick={() => {
              setDdShift(0);
              setSsShift(0);
            }}
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
          >
            <RotateCcw className="w-3 h-3" /> Set Semula E₀ (RM10, 40 unit)
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Harga Keseimbangan</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{eqP.toFixed(2)}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kuantiti Keseimbangan</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{eqQ} unit</div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {ddShift === 0 && ssShift === 0
            ? 'Pasaran berada pada keseimbangan asal E₀ (RM10.00, 40 unit) di mana Qd = Qs.'
            : `Keseimbangan baharu tercapai pada RM${eqP.toFixed(2)} dan ${eqQ} unit. Bandingkan kesan anjakan DD (kanan menaikkan harga) vs SS (kanan menurunkan harga).`}
        </div>
      </div>
    </div>
  );
}

/* 2.2: Keanjalan Harga Permintaan (Ed) & Jumlah Hasil (TR) */
function SimulatorPriceElasticity() {
  const [elasticityType, setElasticityType] = useState<'anjal' | 'tak_anjal'>('anjal');
  const [newPrice, setNewPrice] = useState<number>(8);

  const p0 = 10;
  const q0 = 100;
  const edCoeff = elasticityType === 'anjal' ? 2.0 : 0.4;
  const pctChangeP = (newPrice - p0) / p0;
  const pctChangeQ = -edCoeff * pctChangeP;
  const q1 = Math.max(10, Math.round(q0 * (1 + pctChangeQ)));
  const tr0 = p0 * q0;
  const tr1 = newPrice * q1;
  const trDiff = tr1 - tr0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2">
        <svg viewBox="0 0 320 185" className="w-full max-w-md mx-auto">
          <line x1="45" y1="18" x2="45" y2="155" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="45" y1="155" x2="295" y2="155" stroke="#0f172a" strokeWidth="2.5" />
          <text x="12" y="22" fontSize="9.5" fontWeight="800" fill="#0f172a">Harga (RM)</text>
          <text x="235" y="172" fontSize="9.5" fontWeight="800" fill="#0f172a">Kuantiti</text>

          {elasticityType === 'anjal' ? (
            <>
              <line x1="65" y1="62" x2="275" y2="122" stroke="#2563eb" strokeWidth="3.5" />
              <text x="215" y="96" fontSize="10" fontWeight="800" fill="#1d4ed8">Keluk Landai (Ed = 2.0)</text>
            </>
          ) : (
            <>
              <line x1="130" y1="25" x2="195" y2="148" stroke="#e11d48" strokeWidth="3.5" />
              <text x="180" y="75" fontSize="10" fontWeight="800" fill="#be123c">Keluk Curam (Ed = 0.4)</text>
            </>
          )}
        </svg>
        <p className="font-mono-num text-xs text-center text-slate-600">
          TR₀ = RM{tr0.toLocaleString('ms-MY')} → TR₁ = RM{tr1.toLocaleString('ms-MY')} ({trDiff >= 0 ? `+RM${trDiff}` : `−RM${Math.abs(trDiff)}`})
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setElasticityType('anjal')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${
                elasticityType === 'anjal' ? 'bg-[#065F46] text-white border-[#065F46]' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Anjal (Ed = 2.0)
            </button>
            <button
              type="button"
              onClick={() => setElasticityType('tak_anjal')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${
                elasticityType === 'tak_anjal' ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Tak Anjal (Ed = 0.4)
            </button>
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Ubah Harga Baharu (P₀ = RM10):</span>
              <span className="font-mono-num text-blue-700">RM{newPrice}.00</span>
            </div>
            <input type="range" min={6} max={14} step={1} value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kuantiti Baharu (Q₁)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{q1} unit</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Jumlah Hasil (TR₁)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{tr1.toLocaleString('ms-MY')}</div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {newPrice === p0
            ? 'Harga berada pada P₀ = RM10 (Q₀ = 100, TR₀ = RM1,000). Gerakkan peluncur harga untuk melihat kesan ke atas TR.'
            : trDiff > 0
            ? `Strategi BERJAYA! Jumlah hasil meningkat sebanyak RM${trDiff}.`
            : `Jumlah hasil berkurang sebanyak RM${Math.abs(trDiff)}. Cuba tukar arah harga bertentangan untuk ${elasticityType === 'anjal' ? 'barang anjal (turun harga)' : 'barang tak anjal (naik harga)'}.`}
        </div>
      </div>
    </div>
  );
}

/* 3.1: Wang, Bank Perdagangan & Perbankan Islam */
function SimulatorMoneyAndBank() {
  const [deposit, setDeposit] = useState<number>(10000);
  const [years, setYears] = useState<number>(3);
  const [accountType, setAccountType] = useState<'simpanan' | 'tetap' | 'mudharabah'>('tetap');

  const rate = accountType === 'simpanan' ? 1.2 : accountType === 'tetap' ? 3.5 : 3.8;
  const totalReturn = Math.round(deposit * (rate / 100) * years);
  const totalFinal = deposit + totalReturn;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
        <svg viewBox="0 0 320 155" className="w-full max-w-md mx-auto">
          <line x1="42" y1="18" x2="42" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="42" y1="128" x2="295" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="70" y={128 - (deposit / 60000) * 95} width="65" height={Math.max(8, (deposit / 60000) * 95)} rx="5" fill="#6366f1" stroke="#0f172a" strokeWidth="1.5" />
          <text x="102" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Prinsipal</text>
          <rect x="180" y={128 - (totalFinal / 60000) * 95} width="65" height={Math.max(8, (totalFinal / 60000) * 95)} rx="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="212" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Jumlah Akhir</text>
        </svg>
        <p className="text-xs text-center text-slate-600 font-medium">
          {accountType === 'mudharabah'
            ? 'Skim Perbankan Islam (Mudharabah): Pulangan dikongsi mengikut nisbah untung tanpa riba.'
            : accountType === 'tetap'
            ? 'Akaun Tetap: Kadar faedah lebih tinggi dengan tempoh matang ditetapkan.'
            : 'Akaun Simpanan: Kecairan tinggi (pengeluaran bila-bila masa melalui ATM), faedah rendah.'}
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div className="flex gap-2">
            {(
              [
                { id: 'simpanan', label: 'Akaun Simpanan' },
                { id: 'tetap', label: 'Simpanan Tetap' },
                { id: 'mudharabah', label: 'Mudharabah (Islam)' },
              ] as const
            ).map((acc) => (
              <button
                key={acc.id}
                type="button"
                onClick={() => setAccountType(acc.id)}
                className={`flex-1 py-2 px-2 rounded-xl text-[11px] font-bold border transition-colors ${
                  accountType === acc.id ? 'bg-[#065F46] text-white border-[#065F46]' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {acc.label}
              </button>
            ))}
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Jumlah Deposit Prinsipal:</span>
              <span className="font-mono-num text-blue-700">RM{deposit.toLocaleString('ms-MY')}</span>
            </div>
            <input type="range" min={2000} max={50000} step={2000} value={deposit} onChange={(e) => setDeposit(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Tempoh Simpanan:</span>
              <span className="font-mono-num text-emerald-700">{years} tahun ({rate}% p.a.)</span>
            </div>
            <input type="range" min={1} max={10} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Faedah / Pulangan</div>
            <div className="font-mono-num font-extrabold text-emerald-700 text-xl mt-0.5">+RM{totalReturn.toLocaleString('ms-MY')}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Baki Akhir</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{totalFinal.toLocaleString('ms-MY')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3.2: Pendapatan Individu & Upah Benar */
function SimulatorIndividualIncome() {
  const [wage, setWage] = useState<number>(3500);
  const [rentDiv, setRentDiv] = useState<number>(600);
  const [transferPay, setTransferPay] = useState<number>(300);
  const [avgPrice, setAvgPrice] = useState<number>(10);

  const productiveIncome = wage + rentDiv;
  const totalIncome = productiveIncome + transferPay;
  const realWageUnits = Math.round(wage / avgPrice);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
        <svg viewBox="0 0 320 155" className="w-full max-w-md mx-auto">
          <line x1="40" y1="18" x2="40" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="128" x2="295" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="65" y={128 - (wage / 8000) * 100} width="55" height={(wage / 8000) * 100} rx="4" fill="#2563eb" stroke="#0f172a" strokeWidth="1.5" />
          <text x="92" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Upah</text>
          <rect x="145" y={128 - (rentDiv / 8000) * 100} width="55" height={Math.max(4, (rentDiv / 8000) * 100)} rx="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="172" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Sewa/Div</text>
          <rect x="225" y={128 - (transferPay / 8000) * 100} width="55" height={Math.max(4, (transferPay / 8000) * 100)} rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <text x="252" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Pindahan</text>
        </svg>
        <p className="font-mono-num text-xs text-center text-slate-600">
          Kuasa Beli (Upah Benar) = RM{wage} ÷ RM{avgPrice} = {realWageUnits} unit barang
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Upah / Gaji Bulanan:</span>
              <span className="font-mono-num text-blue-700">RM{wage}</span>
            </div>
            <input type="range" min={1500} max={7000} step={250} value={wage} onChange={(e) => setWage(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Sewa, Faedah &amp; Dividen:</span>
              <span className="font-mono-num text-emerald-700">RM{rentDiv}</span>
            </div>
            <input type="range" min={0} max={2500} step={100} value={rentDiv} onChange={(e) => setRentDiv(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Bayaran Pindahan (Biasiswa / Bantuan):</span>
              <span className="font-mono-num text-amber-700">RM{transferPay}</span>
            </div>
            <input type="range" min={0} max={1500} step={100} value={transferPay} onChange={(e) => setTransferPay(Number(e.target.value))} className="w-full accent-amber-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Harga Purata Barang:</span>
              <span className="font-mono-num text-rose-700">RM{avgPrice}</span>
            </div>
            <input type="range" min={5} max={25} step={1} value={avgPrice} onChange={(e) => setAvgPrice(Number(e.target.value))} className="w-full accent-rose-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Pendapatan Individu</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{totalIncome.toLocaleString('ms-MY')}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Upah Benar (Kuasa Beli)</div>
            <div className="font-mono-num font-extrabold text-blue-700 text-xl mt-0.5">{realWageUnits} unit</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3.3: Pendapatan Boleh Guna & Belanjawan Peribadi */
function SimulatorPersonalBudget() {
  const [grossSalary, setGrossSalary] = useState<number>(4000);
  const [needsPct, setNeedsPct] = useState<number>(55);
  const [savingsPct, setSavingsPct] = useState<number>(20);

  const kwsp = Math.round(grossSalary * 0.11);
  const perkeso = 20;
  const taxZakat = grossSalary >= 3500 ? Math.round((grossSalary - 3000) * 0.08) : 0;
  const mandatoryTotal = kwsp + perkeso + taxZakat;
  const yd = grossSalary - mandatoryTotal;

  const savingsAmt = Math.round((yd * savingsPct) / 100);
  const needsAmt = Math.round((yd * needsPct) / 100);
  const wantsAmt = yd - savingsAmt - needsAmt;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
        <svg viewBox="0 0 320 155" className="w-full max-w-md mx-auto">
          <line x1="40" y1="18" x2="40" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="128" x2="295" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="65" y={128 - (needsAmt / grossSalary) * 100} width="55" height={Math.max(4, (needsAmt / grossSalary) * 100)} rx="4" fill="#3b82f6" stroke="#0f172a" strokeWidth="1.5" />
          <text x="92" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Keperluan</text>
          <rect x="145" y={128 - (savingsAmt / grossSalary) * 100} width="55" height={Math.max(4, (savingsAmt / grossSalary) * 100)} rx="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="172" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Simpanan</text>
          <rect x="225" y={128 - (Math.max(0, wantsAmt) / grossSalary) * 100} width="55" height={Math.max(4, (Math.max(0, wantsAmt) / grossSalary) * 100)} rx="4" fill="#f43f5e" stroke="#0f172a" strokeWidth="1.5" />
          <text x="252" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Kehendak</text>
        </svg>
        <p className="font-mono-num text-xs text-center text-slate-600">
          Potongan Wajib: KWSP RM{kwsp} + PERKESO RM{perkeso} + Cukai/Zakat RM{taxZakat} = RM{mandatoryTotal}
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Pendapatan Kasar Bulanan:</span>
              <span className="font-mono-num text-blue-700">RM{grossSalary.toLocaleString('ms-MY')}</span>
            </div>
            <input type="range" min={2000} max={8000} step={250} value={grossSalary} onChange={(e) => setGrossSalary(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Peruntukan Keperluan (% daripada Yd):</span>
              <span className="font-mono-num text-indigo-700">{needsPct}% (RM{needsAmt})</span>
            </div>
            <input type="range" min={40} max={75} step={5} value={needsPct} onChange={(e) => setNeedsPct(Number(e.target.value))} className="w-full accent-indigo-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Peruntukan Tabungan (% daripada Yd):</span>
              <span className="font-mono-num text-emerald-700">{savingsPct}% (RM{savingsAmt})</span>
            </div>
            <input type="range" min={5} max={35} step={5} value={savingsPct} onChange={(e) => setSavingsPct(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Pendapatan Boleh Guna (Yd)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{yd.toLocaleString('ms-MY')}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Baki untuk Kehendak</div>
            <div className={`font-mono-num font-extrabold text-xl mt-0.5 ${wantsAmt < 0 ? 'text-rose-600' : 'text-slate-950'}`}>
              RM{wantsAmt.toLocaleString('ms-MY')}
            </div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {wantsAmt < 0
            ? 'Amaran Defisit! Jumlah keperluan dan simpanan melebihi Pendapatan Boleh Guna. Kurangkan perbelanjaan atau semak semula bajet.'
            : `Belanjawan seimbang! Anda menabung RM${savingsAmt} setiap bulan sambil memastikan baki RM${wantsAmt} untuk kehendak tanpa berhutang.`}
        </div>
      </div>
    </div>
  );
}

/* 4.1: Pengeluaran, Kos (FC, VC, TC, AC) & Untung Firma */
function SimulatorProductionCost() {
  const [outputQ, setOutputQ] = useState<number>(40);
  const [price, setPrice] = useState<number>(35);

  const fc = 400;
  // U-shaped AC behavior: VC = 10Q + 0.25Q^2
  const vc = Math.round(10 * outputQ + 0.25 * outputQ * outputQ);
  const tc = fc + vc;
  const ac = outputQ > 0 ? Number((tc / outputQ).toFixed(2)) : 0;
  const tr = price * outputQ;
  const profit = tr - tc;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2">
        <svg viewBox="0 0 320 175" className="w-full max-w-md mx-auto">
          <line x1="45" y1="18" x2="45" y2="148" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="45" y1="148" x2="295" y2="148" stroke="#0f172a" strokeWidth="2.5" />
          <text x="10" y="22" fontSize="9.5" fontWeight="800" fill="#0f172a">Kos / Hasil</text>
          <text x="235" y="165" fontSize="9.5" fontWeight="800" fill="#0f172a">Output (Q)</text>

          {/* Fixed Cost flat line */}
          <line x1="45" y1="128" x2="285" y2="128" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <text x="245" y="122" fontSize="9" fontWeight="800" fill="#475569">FC (RM400)</text>

          {/* TC curve */}
          <path d="M 45 128 Q 165 110 285 26" fill="none" stroke="#e11d48" strokeWidth="3" />
          <text x="260" y="34" fontSize="9.5" fontWeight="800" fill="#be123c">TC</text>

          {/* TR line */}
          <line
            x1="45"
            y1="148"
            x2="285"
            y2={Math.max(16, 148 - (price * 80) / 30)}
            stroke="#10b981"
            strokeWidth="3"
          />
          <text x="260" y={Math.max(24, 142 - (price * 80) / 30)} fontSize="9.5" fontWeight="800" fill="#047857">TR</text>

          <circle
            cx={45 + (outputQ / 80) * 240}
            cy={Math.max(18, 148 - (tc / 3200) * 125)}
            r="5"
            fill="#facc15"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
        </svg>
        <p className="font-mono-num text-xs text-center text-slate-600">
          FC = RM{fc} | VC = RM{vc} | TC = RM{tc} | Kos Purata (AC) = RM{ac.toFixed(2)}/unit
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Kuantiti Output Firma (Q):</span>
              <span className="font-mono-num text-blue-700">{outputQ} unit</span>
            </div>
            <input type="range" min={10} max={80} step={5} value={outputQ} onChange={(e) => setOutputQ(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Harga Jualan Seunit (P):</span>
              <span className="font-mono-num text-emerald-700">RM{price}.00</span>
            </div>
            <input type="range" min={20} max={55} step={5} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="border-2 border-slate-900 rounded-2xl p-3 bg-white">
            <div className="text-[11px] text-slate-500">Jumlah Hasil</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-base mt-0.5">RM{tr}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3 bg-white">
            <div className="text-[11px] text-slate-500">Kos Purata</div>
            <div className="font-mono-num font-extrabold text-blue-700 text-base mt-0.5">RM{ac}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3 bg-white">
            <div className="text-[11px] text-slate-500">Untung Firma</div>
            <div className={`font-mono-num font-extrabold text-base mt-0.5 ${profit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
              {profit >= 0 ? `+RM${profit}` : `−RM${Math.abs(profit)}`}
            </div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {outputQ === 40
            ? `Pada Q = 40 unit, Kos Purata mencapai paras paling minimum (RM30.00) — inilah tahap pengeluaran paling cekap!`
            : profit > 0
            ? `Firma memperoleh untung RM${profit} (TR > TC). Cuba cari Q di mana AC paling minimum (Q = 40).`
            : `Firma mengalami kerugian kerana Jumlah Kos melebihi Jumlah Hasil.`}
        </div>
      </div>
    </div>
  );
}

/* 4.2: Produktiviti & Eksternaliti (Kos Sosial vs Faedah Sosial) */
function SimulatorProductivityExternality() {
  const [workers, setWorkers] = useState<number>(10);
  const [techLevel, setTechLevel] = useState<number>(2);
  const [scenario, setScenario] = useState<'negatif' | 'positif'>('negatif');

  const totalOutput = workers * (40 + techLevel * 20);
  const productivity = Math.round(totalOutput / workers);

  const privateCost = 100;
  const externalCost = scenario === 'negatif' ? 45 : 0;
  const socialCost = privateCost + externalCost;

  const privateBenefit = 115;
  const externalBenefit = scenario === 'positif' ? 50 : 0;
  const socialBenefit = privateBenefit + externalBenefit;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
        <svg viewBox="0 0 320 155" className="w-full max-w-md mx-auto">
          <line x1="40" y1="18" x2="40" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="128" x2="295" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="65" y={128 - (privateCost / 180) * 100} width="46" height={(privateCost / 180) * 100} rx="4" fill="#6366f1" stroke="#0f172a" strokeWidth="1.5" />
          <text x="88" y="144" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">Kos Firma</text>
          <rect x="130" y={128 - (socialCost / 180) * 100} width="46" height={(socialCost / 180) * 100} rx="4" fill="#e11d48" stroke="#0f172a" strokeWidth="1.5" />
          <text x="153" y="144" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">Kos Sosial</text>
          <rect x="195" y={128 - (privateBenefit / 180) * 100} width="46" height={(privateBenefit / 180) * 100} rx="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="218" y="144" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">Faedah</text>
          <rect x="260" y={128 - (socialBenefit / 180) * 100} width="46" height={(socialBenefit / 180) * 100} rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <text x="283" y="144" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">F. Sosial</text>
        </svg>
        <p className="font-mono-num text-xs text-center text-slate-600">
          Output = {totalOutput} unit | Produktiviti = {productivity} unit/pekerja
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setScenario('negatif')}
              className={`flex-1 py-2 rounded-xl text-xs font-extrabold border-2 ${
                scenario === 'negatif' ? 'bg-rose-600 text-white border-slate-900' : 'bg-slate-50 text-slate-800 border-slate-300'
              }`}
            >
              Eksternaliti Negatif
            </button>
            <button
              type="button"
              onClick={() => setScenario('positif')}
              className={`flex-1 py-2 rounded-xl text-xs font-extrabold border-2 ${
                scenario === 'positif' ? 'bg-emerald-600 text-white border-slate-900' : 'bg-slate-50 text-slate-800 border-slate-300'
              }`}
            >
              Eksternaliti Positif
            </button>
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Bilangan Pekerja:</span>
              <span className="font-mono-num text-blue-700">{workers} orang</span>
            </div>
            <input type="range" min={5} max={25} step={1} value={workers} onChange={(e) => setWorkers(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Tahap Teknologi &amp; Latihan:</span>
              <span className="font-mono-num text-emerald-700">Tahap {techLevel}</span>
            </div>
            <input type="range" min={1} max={5} step={1} value={techLevel} onChange={(e) => setTechLevel(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {scenario === 'negatif'
            ? `Pencemaran kilang menambah kos luaran RM${externalCost}j, menjadikan Kos Sosial (RM${socialCost}j) lebih besar daripada Kos Persendirian (RM${privateCost}j).`
            : `Projek infrastruktur/vaksinasi menambah faedah luaran RM${externalBenefit}j, menjadikan Faedah Sosial (RM${socialBenefit}j) lebih besar daripada Faedah Persendirian (RM${privateBenefit}j).`}
        </div>
      </div>
    </div>
  );
}

export function SubtopicSimulator({ simulatorKey }: { simulatorKey: string }) {
  let simulatorBody: React.ReactNode;
  switch (simulatorKey) {
    case '1.1':
      simulatorBody = <SimulatorKkpOpportunityCost />;
      break;
    case '1.2':
      simulatorBody = <SimulatorEconomicSystems />;
      break;
    case '2.1':
      simulatorBody = <SimulatorMarketEquilibrium />;
      break;
    case '2.2':
      simulatorBody = <SimulatorPriceElasticity />;
      break;
    case '3.1':
      simulatorBody = <SimulatorMoneyAndBank />;
      break;
    case '3.2':
      simulatorBody = <SimulatorIndividualIncome />;
      break;
    case '3.3':
      simulatorBody = <SimulatorPersonalBudget />;
      break;
    case '4.1':
      simulatorBody = <SimulatorProductionCost />;
      break;
    case '4.2':
    default:
      simulatorBody = <SimulatorProductivityExternality />;
      break;
  }

  return (
    <div className="space-y-4">
      <SimulationAudioPlayer simulatorKey={simulatorKey} />
      {simulatorBody}
    </div>
  );
}

export function PenerokaanLabView() {
  const [selectedKey, setSelectedKey] = useState<string>('1.1');
  const currentSub = ALL_SUBTOPICS.find((s) => s.id === selectedKey) || ALL_SUBTOPICS[0];

  return (
    <div className="space-y-6 pt-2 pb-10">
      <div className="comic-card-lg bg-white rounded-3xl p-6">
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#D1FAE5] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-[#065F46] flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-950">
              Makmal Simulasi Ekonomi Tingkatan 4
            </h1>
            <p className="text-sm font-medium text-slate-600">
              Pilih mana-mana 9 simulator interaktif untuk menguji kesan perubahan pemboleh ubah secara langsung.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {ALL_SUBTOPICS.map((sub) => {
            const active = sub.id === selectedKey;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedKey(sub.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 border-slate-900 transition-colors ${
                  active
                    ? 'bg-[#065F46] text-white shadow-[0_2px_0_#0f172a]'
                    : 'bg-[#ECFDF5]/60 text-slate-900 hover:bg-[#D1FAE5]'
                }`}
              >
                <span className="font-mono-num mr-1.5">{sub.code}</span>
                <span>{sub.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 border-b-2 border-slate-900/10 pb-3">
          <TrendingUp className="w-5 h-5 text-[#065F46]" />
          <h2 className="font-display text-lg font-extrabold text-slate-950">
            Simulator {currentSub.code}: {currentSub.title}
          </h2>
        </div>
        <SubtopicSimulator simulatorKey={currentSub.simulatorKey} />
      </div>
    </div>
  );
}
