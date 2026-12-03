import React, { useEffect, useRef, useState } from 'react';
import { Compass, Download, Pause, Play, RotateCcw, TrendingUp, Volume2 } from 'lucide-react';
import { ALL_SUBTOPICS } from '../data/curriculum';

const SIMULATION_AUDIO_FILES: Record<string, { file: string; summary: string }> = {
  '1.1': {
    file: 'simulation-1.1-peranan-kerajaan.mp3',
    summary: 'Penerangan dasar kawalan harga maksimum (siling) & harga minimum (lantai) kerajaan.',
  },
  '1.2.1': {
    file: 'simulation-1.2.1-ihp-inflasi.mp3',
    summary: 'Penerangan pengiraan IHP komposit, wajaran perbelanjaan & kadar inflasi.',
  },
  '1.2.2': {
    file: 'simulation-1.2.2-pengangguran-kdnk.mp3',
    summary: 'Penerangan hubungan tenaga buruh, kadar pengangguran & guna tenaga penuh.',
  },
  '1.3.1': {
    file: 'simulation-1.3.1-dasar-fiskal-belanjawan.mp3',
    summary: 'Penerangan dasar fiskal mengembang/menguncup & jenis belanjawan negara.',
  },
  '1.3.2': {
    file: 'simulation-1.3.2-dasar-kewangan-bnm.mp3',
    summary: 'Penerangan instrumen dasar kewangan BNM (OPR & rizab berkanun).',
  },
  '2.1': {
    file: 'simulation-2.1-globalisasi-mnc-fdi.mp3',
    summary: 'Penerangan kesan pelaburan langsung asing (FDI) terhadap keluk KKP Malaysia.',
  },
  '2.2': {
    file: 'simulation-2.2-perdagangan-sekatan-blok.mp3',
    summary: 'Penerangan kesan tarif import terhadap harga domestik, pengeluaran & hasil cukai.',
  },
  '2.3': {
    file: 'simulation-2.3-imbangan-pembayaran.mp3',
    summary: 'Penerangan 4 komponen Akaun Semasa dalam Imbangan Pembayaran Malaysia.',
  },
  '2.4': {
    file: 'simulation-2.4-kadar-pertukaran-asing.mp3',
    summary: 'Penerangan penentuan kadar pertukaran RM/USD melalui DD & SS mata wang.',
  },
};

function SimulationAudioPlayer({ simulatorKey }: { simulatorKey: string }) {
  const info = SIMULATION_AUDIO_FILES[simulatorKey] || SIMULATION_AUDIO_FILES['1.1'];
  const src = `/audio/simulations/${info.file}`;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [currentSec, setCurrentSec] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setProgressPct(0);
    setCurrentSec(0);
    setDurationSec(0);
  }, [src]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }

  function formatSec(sec: number) {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  return (
    <div className="border-2 border-slate-900 rounded-2xl bg-[#EFF6FF] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => setDurationSec(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => {
          const cur = e.currentTarget.currentTime || 0;
          const dur = e.currentTarget.duration || 0;
          setCurrentSec(cur);
          setProgressPct(dur > 0 ? Math.min(100, (cur / dur) * 100) : 0);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setProgressPct(0);
          setCurrentSec(0);
        }}
      />

      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={togglePlay}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-slate-900 text-xs font-extrabold whitespace-nowrap shrink-0 transition-all shadow-[0_2px_0_#0f172a] ${
            isPlaying
              ? 'bg-[#FACC15] text-slate-950'
              : 'bg-[#0B3D91] hover:bg-[#082f73] text-white'
          }`}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{isPlaying ? 'Henti Audio' : 'Dengar Penerangan (BM)'}</span>
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
            <Volume2 className="w-3.5 h-3.5 text-blue-700 shrink-0" />
            <span className="truncate">{info.summary}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono-num text-[11px] font-bold text-blue-800 bg-white border border-slate-300 rounded px-1.5 py-0.5 truncate">
              {info.file}
            </span>
            <span className="font-mono-num text-[11px] font-semibold text-slate-600 shrink-0">
              {formatSec(currentSec)} / {formatSec(durationSec)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:w-44 shrink-0">
        <div className="flex-1 h-2 rounded-full bg-white border border-slate-900 overflow-hidden">
          <div
            className="h-full bg-[#0B3D91] transition-all duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <a
          href={src}
          download={info.file}
          title={`Muat turun ${info.file}`}
          aria-label={`Muat turun ${info.file}`}
          className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border-2 border-slate-900 text-slate-900 shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

/* 1.1: Dasar Kawalan Harga (Harga Maksimum vs Minimum) */
function SimulatorPriceControl() {
  const [regulatedPrice, setRegulatedPrice] = useState<number>(20);
  const eqPrice = 20;
  const qd = Math.max(0, 100 - 2 * regulatedPrice);
  const qs = Math.max(0, 20 + 2 * regulatedPrice);
  const diff = qd - qs;

  const observation =
    diff > 0
      ? `Harga siling RM${regulatedPrice} berada di bawah harga keseimbangan RM20. Berlaku lebihan permintaan (kekurangan bekalan) sebanyak ${diff} unit.`
      : diff < 0
      ? `Harga lantai RM${regulatedPrice} berada di atas harga keseimbangan RM20. Berlaku lebihan penawaran (lambakan) sebanyak ${Math.abs(diff)} unit.`
      : 'Titik berada pada KESEIMBANGAN PASARAN (E₀). Kuantiti diminta sama dengan kuantiti ditawar pada RM20.';

  const pY = (p: number) => 170 - (p / 36) * 140;
  const qX = (q: number) => 45 + (q / 100) * 230;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 320 200" className="w-full max-w-md mx-auto">
          <line x1="45" y1="20" x2="45" y2="170" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="45" y1="170" x2="295" y2="170" stroke="#0f172a" strokeWidth="2.5" />
          <text x="16" y="26" fontSize="10" fontWeight="800" fill="#0f172a">Harga (RM)</text>
          <text x="242" y="188" fontSize="10" fontWeight="800" fill="#0f172a">Kuantiti</text>

          <line x1={qX(28)} y1={pY(36)} x2={qX(92)} y2={pY(4)} stroke="#2563eb" strokeWidth="3.5" />
          <text x={qX(92) + 4} y={pY(4)} fontSize="11" fontWeight="800" fill="#2563eb">DD</text>

          <line x1={qX(28)} y1={pY(4)} x2={qX(92)} y2={pY(36)} stroke="#ea580c" strokeWidth="3.5" />
          <text x={qX(92) + 4} y={pY(36) + 4} fontSize="11" fontWeight="800" fill="#ea580c">SS</text>

          <line x1="45" y1={pY(eqPrice)} x2={qX(60)} y2={pY(eqPrice)} stroke="#94a3b8" strokeDasharray="4 3" />
          <circle cx={qX(60)} cy={pY(eqPrice)} r="5.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <text x={qX(60) + 8} y={pY(eqPrice) - 6} fontSize="10" fontWeight="800" fill="#0f172a">E₀ (RM20, 60)</text>

          <line x1="45" y1={pY(regulatedPrice)} x2="280" y2={pY(regulatedPrice)} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx={qX(qs)} cy={pY(regulatedPrice)} r="4" fill="#ea580c" stroke="#0f172a" strokeWidth="1.2" />
          <circle cx={qX(qd)} cy={pY(regulatedPrice)} r="4" fill="#2563eb" stroke="#0f172a" strokeWidth="1.2" />
          <text x="50" y={pY(regulatedPrice) - 5} fontSize="9.5" fontWeight="800" fill="#b91c1c">
            Harga Kawalan: RM{regulatedPrice}
          </text>
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5">
          <div className="flex items-center justify-between">
            <label htmlFor="sim-price-ctrl" className="text-xs sm:text-sm font-extrabold text-slate-900">
              Harga Kawalan Kerajaan:
            </label>
            <span className="font-mono-num text-sm font-extrabold text-blue-700">RM{regulatedPrice}.00</span>
          </div>
          <input
            id="sim-price-ctrl"
            type="range"
            min={8}
            max={32}
            step={2}
            value={regulatedPrice}
            onChange={(e) => setRegulatedPrice(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>RM8 (Harga Maksimum)</span>
            <button
              type="button"
              onClick={() => setRegulatedPrice(20)}
              className="inline-flex items-center gap-1 font-bold text-blue-700 hover:underline"
            >
              <RotateCcw className="w-3 h-3" /> Set Semula E₀
            </button>
            <span>RM32 (Harga Minimum)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kuantiti Diminta (Qd)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{qd} unit</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kuantiti Ditawar (Qs)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{qs} unit</div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {observation}
        </div>
      </div>
    </div>
  );
}

/* 1.2.1: Kalkulator IHP & Kadar Inflasi */
function SimulatorIhpInflation() {
  const [foodIdx, setFoodIdx] = useState<number>(134);
  const [housingIdx, setHousingIdx] = useState<number>(126);
  const [transportIdx, setTransportIdx] = useState<number>(124);
  const ihpPrev = 126.0;

  const compositeIhp = Number(
    (foodIdx * 0.302 + housingIdx * 0.238 + transportIdx * 0.137 + 125 * 0.323).toFixed(2)
  );
  const inflationRate = Number((((compositeIhp - ihpPrev) / ihpPrev) * 100).toFixed(2));

  const observation =
    inflationRate <= 3
      ? `Kadar inflasi ${inflationRate}% berada pada tahap sederhana (0%–3%) yang merangsang pertumbuhan ekonomi tanpa menjejaskan kuasa beli secara ketara.`
      : inflationRate <= 5
      ? `Kadar inflasi merangkak (${inflationRate}%). Kos sara hidup isi rumah mula terasa terutamanya bagi kumpulan Makanan (30.2%).`
      : `Kadar inflasi tinggi (${inflationRate}%). Kuasa beli pendapatan benar merosot dan BNM cenderung menaikkan OPR.`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-4">
        <svg viewBox="0 0 320 155" className="w-full max-w-md mx-auto">
          <line x1="40" y1="18" x2="40" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="128" x2="295" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="65" y={128 - (foodIdx - 100) * 1.8} width="45" height={(foodIdx - 100) * 1.8} rx="4" fill="#3b82f6" stroke="#0f172a" strokeWidth="1.5" />
          <text x="87" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Makanan</text>
          <rect x="145" y={128 - (housingIdx - 100) * 1.8} width="45" height={(housingIdx - 100) * 1.8} rx="4" fill="#8b5cf6" stroke="#0f172a" strokeWidth="1.5" />
          <text x="167" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Perumahan</text>
          <rect x="225" y={128 - (transportIdx - 100) * 1.8} width="45" height={(transportIdx - 100) * 1.8} rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <text x="247" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Angkut</text>
        </svg>
        <p className="font-mono-num text-xs text-center text-slate-600">
          Rumus: [({compositeIhp.toFixed(2)} − {ihpPrev.toFixed(1)}) ÷ {ihpPrev.toFixed(1)}] × 100%
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Indeks Makanan (Wajaran 30.2%):</span>
              <span className="font-mono-num text-blue-700">{foodIdx}</span>
            </div>
            <input type="range" min={118} max={155} value={foodIdx} onChange={(e) => setFoodIdx(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Indeks Perumahan &amp; Utiliti (23.8%):</span>
              <span className="font-mono-num text-blue-700">{housingIdx}</span>
            </div>
            <input type="range" min={115} max={145} value={housingIdx} onChange={(e) => setHousingIdx(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Indeks Pengangkutan (13.7%):</span>
              <span className="font-mono-num text-blue-700">{transportIdx}</span>
            </div>
            <input type="range" min={110} max={150} value={transportIdx} onChange={(e) => setTransportIdx(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">IHP Semasa (IHP₁)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{compositeIhp.toFixed(2)}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kadar Inflasi</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">
              {inflationRate > 0 ? `+${inflationRate}%` : `${inflationRate}%`}
            </div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {observation}
        </div>
      </div>
    </div>
  );
}

/* 1.2.2: Pasaran Buruh, Kadar Pengangguran & KDNK */
function SimulatorLabourGdp() {
  const [employed, setEmployed] = useState<number>(15.8);
  const [unemployed, setUnemployed] = useState<number>(0.54);
  const [techBoost, setTechBoost] = useState<number>(10);

  const labourForce = Number((employed + unemployed).toFixed(2));
  const unempRate = Number(((unemployed / labourForce) * 100).toFixed(2));
  const fullEmp = unempRate < 4.0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 300 185" className="w-full max-w-sm mx-auto">
          <line x1="40" y1="20" x2="40" y2="155" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="155" x2="275" y2="155" stroke="#0f172a" strokeWidth="2.5" />
          <text x="10" y="24" fontSize="9.5" fontWeight="800" fill="#0f172a">Barang Modal</text>
          <text x="195" y="172" fontSize="9.5" fontWeight="800" fill="#0f172a">Barang Pengguna</text>
          <path d="M40 50 Q155 50 180 155" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="150" y="148" fontSize="9.5" fontWeight="800" fill="#475569">KKP₀</text>
          <path
            d={`M40 ${50 - techBoost * 0.8} Q${155 + techBoost * 2.2} ${50 - techBoost * 0.4} ${180 + techBoost * 2.4} 155`}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3.5"
          />
          <text x={182 + techBoost * 2.2} y="146" fontSize="10" fontWeight="800" fill="#1d4ed8">KKP₁</text>
          <circle
            cx={120 + techBoost - (unempRate > 4 ? (unempRate - 4) * 8 : 0)}
            cy={95 + (unempRate > 4 ? (unempRate - 4) * 5 : 0)}
            r="5.5"
            fill={fullEmp ? '#facc15' : '#e11d48'}
            stroke="#0f172a"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Guna Tenaga (Penduduk Bekerja):</span>
              <span className="font-mono-num text-blue-700">{employed.toFixed(1)} juta</span>
            </div>
            <input type="range" min={12} max={18} step={0.2} value={employed} onChange={(e) => setEmployed(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Bilangan Penganggur:</span>
              <span className="font-mono-num text-rose-700">{unemployed.toFixed(2)} juta</span>
            </div>
            <input type="range" min={0.3} max={1.5} step={0.05} value={unemployed} onChange={(e) => setUnemployed(Number(e.target.value))} className="w-full accent-rose-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Kemajuan Teknologi &amp; Pelaburan:</span>
              <span className="font-mono-num text-emerald-700">+{techBoost}%</span>
            </div>
            <input type="range" min={0} max={25} step={1} value={techBoost} onChange={(e) => setTechBoost(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Tenaga Buruh</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{labourForce} juta</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kadar Pengangguran</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{unempRate}%</div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {fullEmp
            ? `Kadar pengangguran ${unempRate}% berada di bawah 4%, menandakan ekonomi mencapai guna tenaga penuh dan beroperasi cekap di sepanjang KKP₁.`
            : `Kadar pengangguran ${unempRate}% melebihi 4%. Berlaku pembaziran sumber buruh dan titik pengeluaran jatuh ke dalam kawasan KKP.`}
        </div>
      </div>
    </div>
  );
}

/* 1.3.1: Dasar Fiskal, Cukai & Belanjawan Negara */
function SimulatorFiscalBudget() {
  const [revenue, setRevenue] = useState<number>(307);
  const [opex, setOpex] = useState<number>(290);
  const [devex, setDevex] = useState<number>(90);

  const totalExp = opex + devex;
  const balance = revenue - totalExp;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-4">
        <svg viewBox="0 0 320 155" className="w-full max-w-md mx-auto">
          <line x1="40" y1="18" x2="40" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="128" x2="295" y2="128" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="65" y={128 - (revenue / 450) * 100} width="56" height={(revenue / 450) * 100} rx="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="93" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Hasil (T)</text>
          <rect x="145" y={128 - (opex / 450) * 100} width="56" height={(opex / 450) * 100} rx="4" fill="#6366f1" stroke="#0f172a" strokeWidth="1.5" />
          <text x="173" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Mengurus</text>
          <rect x="225" y={128 - (devex / 450) * 100} width="56" height={(devex / 450) * 100} rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <text x="253" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">Pembangunan</text>
        </svg>
        <p className="font-mono-num text-xs text-center text-slate-600">
          Baki Belanjawan = Hasil (RM{revenue}B) − Jumlah Perbelanjaan (RM{totalExp}B)
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Hasil Cukai &amp; Bukan Cukai (T):</span>
              <span className="font-mono-num text-emerald-700">RM{revenue} bilion</span>
            </div>
            <input type="range" min={200} max={420} step={5} value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Perbelanjaan Mengurus:</span>
              <span className="font-mono-num text-indigo-700">RM{opex} bilion</span>
            </div>
            <input type="range" min={180} max={340} step={5} value={opex} onChange={(e) => setOpex(Number(e.target.value))} className="w-full accent-indigo-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Perbelanjaan Pembangunan:</span>
              <span className="font-mono-num text-amber-700">RM{devex} bilion</span>
            </div>
            <input type="range" min={40} max={140} step={5} value={devex} onChange={(e) => setDevex(Number(e.target.value))} className="w-full accent-amber-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Jumlah Perbelanjaan (G)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{totalExp} bilion</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Baki Belanjawan</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">
              {balance >= 0 ? `+RM${balance}B` : `−RM${Math.abs(balance)}B`}
            </div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {balance < 0
            ? `Belanjawan Defisit sebanyak RM${Math.abs(balance)} bilion (T < G). Sesuai dilaksanakan sebagai dasar fiskal mengembang untuk mengatasi kemelesetan.`
            : balance > 0
            ? `Belanjawan Lebihan sebanyak RM${balance} bilion (T > G). Sesuai dilaksanakan sebagai dasar fiskal menguncup bagi membendung inflasi.`
            : 'Belanjawan Seimbang (T = G).'}
        </div>
      </div>
    </div>
  );
}

/* 1.3.2: Dasar Kewangan BNM (OPR & Nisbah Rizab) */
function SimulatorMonetaryPolicy() {
  const [opr, setOpr] = useState<number>(3.0);
  const [srr, setSrr] = useState<number>(2.0);
  const loanPrincipal = 300000;
  const effectiveRate = Number((opr + 1.35).toFixed(2));
  const monthlyApprox = Math.round((loanPrincipal * (effectiveRate / 100)) / 12 + loanPrincipal / 360);
  const loanableFunds = Math.round(100000 * (1 - srr / 100));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 320 175" className="w-full max-w-md mx-auto">
          <line x1="42" y1="20" x2="42" y2="145" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="42" y1="145" x2="295" y2="145" stroke="#0f172a" strokeWidth="2.5" />
          <text x="12" y="24" fontSize="9.5" fontWeight="800" fill="#0f172a">Faedah (%)</text>
          <text x="215" y="162" fontSize="9.5" fontWeight="800" fill="#0f172a">Pinjaman &amp; Belanja</text>
          <line x1="65" y1="40" x2="265" y2="132" stroke="#2563eb" strokeWidth="3.5" />
          <text x="268" y="134" fontSize="10" fontWeight="800" fill="#2563eb">DD Modal</text>
          <line x1="42" y1={145 - opr * 24} x2="275" y2={145 - opr * 24} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx={265 - opr * 35} cy={145 - opr * 24} r="5.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <text x="50" y={139 - opr * 24} fontSize="9.5" fontWeight="800" fill="#b91c1c">
            OPR = {opr.toFixed(2)}% (Efektif {effectiveRate}%)
          </text>
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Kadar Dasar Semalaman (OPR BNM):</span>
              <span className="font-mono-num text-blue-700">{opr.toFixed(2)}%</span>
            </div>
            <input type="range" min={1.75} max={4.5} step={0.25} value={opr} onChange={(e) => setOpr(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>Nisbah Rizab Berkanun (SRR):</span>
              <span className="font-mono-num text-amber-700">{srr.toFixed(1)}%</span>
            </div>
            <input type="range" min={1.0} max={6.0} step={0.5} value={srr} onChange={(e) => setSrr(Number(e.target.value))} className="w-full accent-amber-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Ansuran Rumah RM300k</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{monthlyApprox}/bln</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Dana Pinjaman (per RM100k)</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{loanableFunds.toLocaleString('ms-MY')}</div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {opr >= 3.5 || srr >= 4
            ? 'Dasar kewangan menguncup: kos pinjaman tinggi dan rizab bank ketat mengurangkan penawaran wang untuk meredakan inflasi.'
            : 'Dasar kewangan menyokong kecairan pasaran: ansuran pinjaman lebih rendah merangsang perbelanjaan isi rumah dan pelaburan firma.'}
        </div>
      </div>
    </div>
  );
}

/* 2.1: Impak Pelaburan Langsung Asing (FDI) ke atas KKP */
function SimulatorFdiKkp() {
  const [fdiBillion, setFdiBillion] = useState<number>(40);
  const shiftPx = Math.round((fdiBillion / 100) * 42);
  const newJobs = Math.round(fdiBillion * 1150);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 300 185" className="w-full max-w-sm mx-auto">
          <line x1="40" y1="20" x2="40" y2="155" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="155" x2="275" y2="155" stroke="#0f172a" strokeWidth="2.5" />
          <text x="10" y="24" fontSize="9.5" fontWeight="800" fill="#0f172a">Sektor Pembuatan</text>
          <text x="195" y="172" fontSize="9.5" fontWeight="800" fill="#0f172a">Sektor Digital</text>
          <path d="M40 62 Q155 62 175 155" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="150" y="148" fontSize="9.5" fontWeight="800" fill="#475569">KKP₀</text>
          <path
            d={`M40 ${62 - shiftPx * 0.75} Q${155 + shiftPx * 1.3} ${62 - shiftPx * 0.55} ${175 + shiftPx * 1.4} 155`}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3.5"
          />
          <text x={178 + shiftPx * 1.35} y="146" fontSize="10" fontWeight="800" fill="#1d4ed8">KKP₁</text>
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2">
          <div className="flex justify-between text-xs font-extrabold text-slate-900">
            <span>Aliran Masuk FDI Tahunan:</span>
            <span className="font-mono-num text-blue-700">RM{fdiBillion} bilion</span>
          </div>
          <input type="range" min={10} max={100} step={5} value={fdiBillion} onChange={(e) => setFdiBillion(Number(e.target.value))} className="w-full accent-blue-700" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Anggaran Pekerjaan</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{newJobs.toLocaleString('ms-MY')}</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Anjakan Keluk KKP</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">+{Math.round(fdiBillion * 0.12)}%</div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          Kemasukan FDI bernilai RM{fdiBillion} bilion membawa teknologi moden dan modal fizikal, menganjak keluk KKP ke kanan daripada KKP₀ kepada KKP₁.
        </div>
      </div>
    </div>
  );
}

/* 2.2: Sekatan Perdagangan Antarabangsa (Tarif, Subsidi, Kuota) */
function SimulatorTradeProtection() {
  const [mode, setMode] = useState<'tarif' | 'subsidi' | 'kuota'>('tarif');
  const [tariffAmount, setTariffAmount] = useState<number>(6);
  const pw = 20;
  const pt = mode === 'tarif' ? pw + tariffAmount : mode === 'kuota' ? pw + Math.round(tariffAmount * 0.8) : pw;
  const subsidyShift = mode === 'subsidi' ? tariffAmount * 3 : 0;
  const qd = Math.max(0, 120 - 2 * pt);
  const qs = Math.max(0, 10 + 2 * pt + subsidyShift);
  const importQty = Math.max(0, qd - qs);
  const govRev = mode === 'tarif' ? tariffAmount * importQty : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 320 195" className="w-full max-w-md mx-auto">
          <line x1="42" y1="18" x2="42" y2="165" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="42" y1="165" x2="295" y2="165" stroke="#0f172a" strokeWidth="2.5" />
          <text x="10" y="24" fontSize="9.5" fontWeight="800" fill="#0f172a">Harga (RM)</text>
          <text x="245" y="182" fontSize="9.5" fontWeight="800" fill="#0f172a">Kuantiti</text>
          <line x1="65" y1="30" x2="270" y2="150" stroke="#2563eb" strokeWidth="3.5" />
          <text x="272" y="152" fontSize="10" fontWeight="800" fill="#2563eb">DD</text>
          <line x1="65" y1="150" x2="245" y2="30" stroke="#ea580c" strokeWidth="2.5" strokeDasharray={mode === 'subsidi' ? '4 3' : undefined} />
          <text x="247" y="34" fontSize="10" fontWeight="800" fill="#ea580c">SS₀</text>
          {mode === 'subsidi' && (
            <>
              <line x1={65 + subsidyShift * 1.4} y1="150" x2={245 + subsidyShift * 1.4} y2="30" stroke="#059669" strokeWidth="3.5" />
              <text x={247 + subsidyShift * 1.4} y="44" fontSize="10" fontWeight="800" fill="#059669">SS₁</text>
            </>
          )}
          <line x1="42" y1="126" x2="275" y2="126" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="46" y="138" fontSize="9.5" fontWeight="800" fill="#475569">Pw = RM20</text>
          {mode !== 'subsidi' && (
            <>
              <line x1="42" y1={126 - (pt - pw) * 3.5} x2="275" y2={126 - (pt - pw) * 3.5} stroke="#e11d48" strokeWidth="2.5" />
              <text x="46" y={121 - (pt - pw) * 3.5} fontSize="9.5" fontWeight="800" fill="#be123c">
                {mode === 'tarif' ? `Pt = RM${pt}` : `Harga Kuota = RM${pt}`}
              </text>
            </>
          )}
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
          <div className="flex gap-2">
            {(['tarif', 'subsidi', 'kuota'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold capitalize border-2 transition-colors ${
                  mode === m
                    ? 'bg-[#0B2E6B] text-white border-slate-900'
                    : 'bg-slate-50 text-slate-800 border-slate-300'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
              <span>{mode === 'tarif' ? 'Kadar Tarif Seunit:' : mode === 'subsidi' ? 'Kadar Subsidi Domestik:' : 'Kekangan Kuota Import:'}</span>
              <span className="font-mono-num text-blue-700">RM{tariffAmount}</span>
            </div>
            <input type="range" min={2} max={12} step={1} value={tariffAmount} onChange={(e) => setTariffAmount(Number(e.target.value))} className="w-full accent-blue-700" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kuantiti Import</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">{importQty} unit</div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Hasil Cukai Kerajaan</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">RM{govRev}</div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {mode === 'tarif'
            ? `Tarif menaikkan harga daripada RM20 kepada RM${pt}, mengecilkan import kepada ${importQty} unit serta menjana hasil kerajaan RM${govRev}.`
            : mode === 'subsidi'
            ? 'Subsidi menganjak keluk penawaran domestik SS₀ ke kanan (SS₁) tanpa menaikkan harga pasaran Pw.'
            : `Kuota mengehadkan kemasukan import secara fizikal sehingga harga domestik meningkat kepada RM${pt}.`}
        </div>
      </div>
    </div>
  );
}

/* 2.3: Imbangan Pembayaran & Akaun Semasa */
function SimulatorCurrentAccount() {
  const [goods, setGoods] = useState<number>(125);
  const [services, setServices] = useState<number>(-18);
  const [primary, setPrimary] = useState<number>(-45);
  const [secondary, setSecondary] = useState<number>(-12);

  const caBalance = goods + services + primary + secondary;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white">
        <svg viewBox="0 0 320 175" className="w-full max-w-md mx-auto">
          <line x1="35" y1="88" x2="295" y2="88" stroke="#0f172a" strokeWidth="2" />
          <line x1="35" y1="15" x2="35" y2="160" stroke="#0f172a" strokeWidth="2" />
          {[
            { label: 'Barang', val: goods, x: 55, color: '#10b981' },
            { label: 'Servis', val: services, x: 118, color: '#6366f1' },
            { label: 'Primer', val: primary, x: 181, color: '#f43f5e' },
            { label: 'Sekunder', val: secondary, x: 244, color: '#f59e0b' },
          ].map((b) => {
            const h = Math.min(68, Math.abs(b.val) * 0.4);
            const y = b.val >= 0 ? 88 - h : 88;
            return (
              <g key={b.label}>
                <rect x={b.x} y={y} width="38" height={Math.max(4, h)} rx="3" fill={b.color} stroke="#0f172a" strokeWidth="1.5" />
                <text x={b.x + 19} y="168" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">{b.label}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Akaun Barangan:</span>
              <span className="font-mono-num text-emerald-700">{goods >= 0 ? `+${goods}` : goods}B</span>
            </div>
            <input type="range" min={-20} max={180} value={goods} onChange={(e) => setGoods(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Akaun Perkhidmatan:</span>
              <span className="font-mono-num text-indigo-700">{services >= 0 ? `+${services}` : services}B</span>
            </div>
            <input type="range" min={-50} max={40} value={services} onChange={(e) => setServices(Number(e.target.value))} className="w-full accent-indigo-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-900">
              <span>Pendapatan Primer &amp; Sekunder:</span>
              <span className="font-mono-num text-rose-700">{primary + secondary}B</span>
            </div>
            <input type="range" min={-80} max={20} value={primary} onChange={(e) => setPrimary(Number(e.target.value))} className="w-full accent-rose-600" />
            <input type="range" min={-40} max={15} value={secondary} onChange={(e) => setSecondary(Number(e.target.value))} className="w-full accent-amber-600 mt-1" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Imbangan Akaun Semasa</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">
              {caBalance >= 0 ? `+RM${caBalance}B` : `−RM${Math.abs(caBalance)}B`}
            </div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Status Akaun</div>
            <div className="font-display font-extrabold text-slate-950 text-lg mt-0.5">
              {caBalance >= 0 ? 'Lebihan' : 'Defisit'}
            </div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {caBalance >= 0
            ? `Penerimaan luar negara melebihi pembayaran sebanyak RM${caBalance} bilion. Malaysia lazimnya menikmati lebihan besar Akaun Barangan.`
            : `Pembayaran melebihi penerimaan sebanyak RM${Math.abs(caBalance)} bilion, memberi tekanan kepada rizab pertukaran asing BNM.`}
        </div>
      </div>
    </div>
  );
}

/* 2.4: Kadar Pertukaran Asing DD-SS & Kalkulator Harga Belian/Jualan */
function SimulatorForex() {
  const [exportDemand, setExportDemand] = useState<number>(50);
  const [amountInput, setAmountInput] = useState<number>(1000);
  const [direction, setDirection] = useState<'rm_to_usd' | 'usd_to_rm'>('rm_to_usd');

  const buyRate = 4.35;
  const sellRate = 4.45;
  const converted =
    direction === 'rm_to_usd'
      ? (amountInput / sellRate).toFixed(2)
      : (amountInput * buyRate).toFixed(2);
  const shiftX = (exportDemand - 50) * 0.7;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-3">
        <svg viewBox="0 0 300 175" className="w-full max-w-sm mx-auto">
          <line x1="42" y1="18" x2="42" y2="148" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="42" y1="148" x2="275" y2="148" stroke="#0f172a" strokeWidth="2.5" />
          <text x="10" y="24" fontSize="9" fontWeight="800" fill="#0f172a">Nilai RM</text>
          <text x="195" y="165" fontSize="9" fontWeight="800" fill="#0f172a">Kuantiti RM</text>
          <line x1="70" y1="138" x2="235" y2="35" stroke="#ea580c" strokeWidth="3" />
          <text x="238" y="38" fontSize="10" fontWeight="800" fill="#ea580c">SS</text>
          <line x1="70" y1="35" x2="235" y2="138" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
          <line x1={70 + shiftX} y1="35" x2={235 + shiftX} y2="138" stroke="#2563eb" strokeWidth="3.5" />
          <text x={238 + shiftX} y="138" fontSize="10" fontWeight="800" fill="#2563eb">DD₁</text>
        </svg>
        <div>
          <div className="flex justify-between text-xs font-extrabold text-slate-900 mb-1">
            <span>Permintaan Eksport Malaysia:</span>
            <span className="font-mono-num text-blue-700">{exportDemand}%</span>
          </div>
          <input type="range" min={10} max={90} value={exportDemand} onChange={(e) => setExportDemand(Number(e.target.value))} className="w-full accent-blue-700" />
        </div>
      </div>

      <div className="lg:col-span-6 space-y-3.5">
        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5">
          <div className="text-xs font-extrabold text-slate-900">
            Kaunter Bank (USD1: Belian RM4.35 | Jualan RM4.45)
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDirection('rm_to_usd')}
              className={`flex-1 py-2 px-2.5 rounded-xl text-xs font-extrabold border-2 ${direction === 'rm_to_usd' ? 'bg-[#0B2E6B] text-white border-slate-900' : 'bg-slate-50 text-slate-800 border-slate-300'}`}
            >
              RM → USD (Jualan)
            </button>
            <button
              type="button"
              onClick={() => setDirection('usd_to_rm')}
              className={`flex-1 py-2 px-2.5 rounded-xl text-xs font-extrabold border-2 ${direction === 'usd_to_rm' ? 'bg-emerald-600 text-white border-slate-900' : 'bg-slate-50 text-slate-800 border-slate-300'}`}
            >
              USD → RM (Belian)
            </button>
          </div>
          <input
            type="number"
            min={1}
            value={amountInput}
            onChange={(e) => setAmountInput(Math.max(0, Number(e.target.value)))}
            className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-900 font-mono-num text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Kadar Digunakan</div>
            <div className="font-mono-num font-extrabold text-slate-950 text-xl mt-0.5">
              RM{direction === 'rm_to_usd' ? sellRate : buyRate}
            </div>
          </div>
          <div className="border-2 border-slate-900 rounded-2xl p-3.5 bg-white">
            <div className="text-xs text-slate-500">Nilai Tukaran</div>
            <div className="font-mono-num font-extrabold text-blue-700 text-xl mt-0.5">
              {direction === 'rm_to_usd' ? `USD ${converted}` : `RM ${converted}`}
            </div>
          </div>
        </div>

        <div className="border-2 border-slate-900 rounded-2xl p-4 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-950">Pemerhatian: </strong>
          {shiftX > 4
            ? 'Permintaan eksport tinggi menganjak keluk DD ke kanan dan mengukuhkan nilai RM (eksport mahal, import murah).'
            : shiftX < -4
            ? 'Permintaan eksport merosot menganjak DD ke kiri lalu melemahkan nilai RM (eksport murah, import mahal).'
            : 'Tukaran RM ke mata wang asing guna Harga Jualan bank; tukaran mata wang asing ke RM guna Harga Belian bank.'}
        </div>
      </div>
    </div>
  );
}

export function SubtopicSimulator({ simulatorKey }: { simulatorKey: string }) {
  let simulatorBody: React.ReactNode;
  switch (simulatorKey) {
    case '1.1':
      simulatorBody = <SimulatorPriceControl />;
      break;
    case '1.2.1':
      simulatorBody = <SimulatorIhpInflation />;
      break;
    case '1.2.2':
      simulatorBody = <SimulatorLabourGdp />;
      break;
    case '1.3.1':
      simulatorBody = <SimulatorFiscalBudget />;
      break;
    case '1.3.2':
      simulatorBody = <SimulatorMonetaryPolicy />;
      break;
    case '2.1':
      simulatorBody = <SimulatorFdiKkp />;
      break;
    case '2.2':
      simulatorBody = <SimulatorTradeProtection />;
      break;
    case '2.3':
      simulatorBody = <SimulatorCurrentAccount />;
      break;
    case '2.4':
    default:
      simulatorBody = <SimulatorForex />;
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
    <div className="space-y-6">
      <div className="comic-card-lg bg-white rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-sky-100 border-2 border-slate-900 text-sky-700 flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              Makmal Simulasi Ekonomi Tingkatan 5
            </h1>
            <p className="text-sm text-slate-600">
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
                className={`px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                  active
                    ? 'bg-[#0B2E6B] text-white border-slate-900 shadow-[0_2px_0_#0f172a]'
                    : 'bg-slate-50 text-slate-800 border-slate-300 hover:border-slate-900'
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
        <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-3">
          <TrendingUp className="w-5 h-5 text-blue-700" />
          <h2 className="font-display text-lg font-extrabold text-slate-950">
            Simulator {currentSub.code}: {currentSub.title}
          </h2>
        </div>
        <SubtopicSimulator simulatorKey={currentSub.simulatorKey} />
      </div>
    </div>
  );
}
