import React from 'react';

const SCENE_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  market: {
    src: '/src/assets/images/scene_market_trade_1796137751288.jpg',
    alt: 'Ilustrasi kartun pasaran tempatan dan perdagangan pelabuhan Malaysia',
  },
  bank_factory: {
    src: '/src/assets/images/scene_bank_factory_1796137753716.jpg',
    alt: 'Ilustrasi kartun Bank Negara Malaysia dan sektor industri moden',
  },
  props: {
    src: '/src/assets/images/scene_budget_infra_1796137752436.jpg',
    alt: 'Ilustrasi kartun infrastruktur, belanjawan dan pembangunan negara',
  },
  daily: {
    src: '/src/assets/images/scene_daily_budget_1796137752744.jpg',
    alt: 'Ilustrasi kartun kehidupan harian ekonomi dan bajet remaja',
  },
};

export function SceneArtwork({
  sceneKey,
  className = 'w-full h-44',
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

export function ChapterMiniSvg({ svgKey }: { svgKey: 'bab1' | 'bab2' }) {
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
          <path d="M18 22 Q78 22 98 64" fill="none" stroke="#1e3a8a" strokeWidth="4.5" strokeLinecap="round" opacity="0.2" />
          <path d="M18 22 Q78 22 98 64" fill="none" stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="64" cy="30" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="1.8" />
          <circle cx="62.5" cy="28.5" r="1.4" fill="#fef9c3" />
          <circle cx="84" cy="46" r="5" fill="#fb7185" stroke="#0f172a" strokeWidth="1.8" />
          <circle cx="82.5" cy="44.5" r="1.4" fill="#ffe4e6" />
          <rect x="65" y="13" width="52" height="13" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="1.2" />
          <text x="91" y="22.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#0f172a">KKP / KDNK</text>
        </svg>
      </div>
    );
  }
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
        <circle cx="64.5" cy="34.5" r="1.5" fill="#fef9c3" />
        <rect x="103" y="10" width="13" height="13" rx="3" fill="#bbf7d0" stroke="#0f172a" strokeWidth="1.2" />
        <text x="109.5" y="19.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#065f46">S</text>
        <rect x="103" y="46" width="13" height="13" rx="3" fill="#ffe4e6" stroke="#0f172a" strokeWidth="1.2" />
        <text x="109.5" y="55.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#9f1239">D</text>
      </svg>
    </div>
  );
}

export function StudentMascotSvg({ compact = false }: { compact?: boolean }) {
  return (
    <img
      src="/src/assets/images/student_mascot_cartoon_1796137750495.jpg"
      alt="Maskot Pelajar KSSM Ekonomi Tingkatan 5"
      referrerPolicy="no-referrer"
      className={
        compact
          ? 'w-36 h-36 mx-auto rounded-xl object-cover'
          : 'w-full h-auto max-w-[230px] mx-auto block rounded-xl object-cover'
      }
    />
  );
}

const CLASSROOM_HOTSPOTS: Array<{
  key: string;
  label: string;
  posClass: string;
}> = [
  {
    key: 'ihp',
    label: 'Pilih topik Dasar Fiskal, Kewangan & Perdagangan Global',
    posClass: 'left-[7%] top-[4%] w-[35%] h-[50%]',
  },
  {
    key: 'bnm',
    label: 'Pilih topik Dasar Kewangan & Kadar Dasar Semalaman (OPR)',
    posClass: 'left-[41%] top-[6%] w-[29%] h-[44%]',
  },
  {
    key: 'tarif',
    label: 'Pilih topik Globalisasi, Tarif & Perdagangan Antarabangsa',
    posClass: 'left-[70%] top-[8%] w-[24%] h-[44%]',
  },
  {
    key: 'forex',
    label: 'Pilih topik Imbangan Pembayaran & Kadar Pertukaran Asing',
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
        src="/src/assets/images/hero_economics_scene_1796138041841.jpg"
        alt="Ilustrasi Papan Putih Ekonomi, Tabung & Neraca"
        referrerPolicy="no-referrer"
        className="w-full h-auto block object-cover"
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
