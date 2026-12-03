import React from 'react';
import { HelpCircle, Mic, Monitor, Navigation, Volume2 } from 'lucide-react';

export function HelpView() {
  const voiceCommands = [
    { cmd: '"Buka halaman utama"', desc: 'Kembali terus ke skrin Utama 3-lajur.' },
    { cmd: '"Buka jadual kandungan"', desc: 'Memaparkan senarai penuh Bab 1 dan Bab 2.' },
    { cmd: '"Buka pelajaran 2.2"', desc: 'Membuka terus pelajaran Perdagangan Antarabangsa.' },
    { cmd: '"Buka bahagian latihan"', desc: 'Menukar tab pelajaran ke Kuiz, Kiraan & KBAT.' },
    { cmd: '"Buka papan putih"', desc: 'Memaparkan papan putih graf visual di tengah skrin.' },
    { cmd: '"Explain inflation in English"', desc: 'Cikgu Digital bertukar ke Bahasa Inggeris secara automatik!' },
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
            Aplikasi Ekonomi Tingkatan 5 ini direka untuk pembelajaran kendiri interaktif dengan bimbingan suara semula jadi dua hala.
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
          <h2 className="font-display font-extrabold text-base text-slate-950">2. Suara Guru Semula Jadi</h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Apabila sempadan bertukar <strong>hijau</strong>, Cikgu Digital sedang menerangkan jawapan. Selesai bercakap, mikrofon mendengar semula secara automatik sehingga anda menekan <strong>"Henti"</strong>.
          </p>
        </div>

        <div className="comic-card bg-[#EFF6FF] rounded-2xl p-5 space-y-2">
          <Monitor className="w-6 h-6 text-blue-700" />
          <h2 className="font-display font-extrabold text-base text-slate-950">3. Papan Putih Tengah Skrin</h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Papan putih memaparkan keluk KKP, keseimbangan DD-SS, belanjawan dan peta konsep. Ia hanya dibuka apabila anda menekan ikon monitor atau menyebut <em>"Buka papan putih"</em>.
          </p>
        </div>
      </div>

      <div className="comic-card-lg bg-white rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2 font-display font-extrabold text-lg text-slate-950">
          <Navigation className="w-5 h-5 text-blue-700" />
          <span>Contoh Arahan Suara &amp; Navigasi Automatik</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {voiceCommands.map((item, idx) => (
            <div key={idx} className="rounded-xl p-3.5 bg-slate-50 border-2 border-slate-900">
              <div className="font-mono-num text-xs sm:text-sm font-extrabold text-blue-800">{item.cmd}</div>
              <p className="text-xs text-slate-700 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
