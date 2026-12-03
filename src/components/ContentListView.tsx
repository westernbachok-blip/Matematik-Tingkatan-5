import React from 'react';
import { Check, CheckCircle2, ChevronRight } from 'lucide-react';
import { CURRICULUM_CHAPTERS } from '../data/curriculum';
import { ChapterMiniSvg, StudentMascotSvg } from './SceneArtwork';

interface ContentListViewProps {
  completedSubtopics: string[];
  onSelectSubtopic: (subtopicId: string) => void;
}

const LEARNING_CHECKLIST = [
  'Memahami konsep asas & situasi kehidupan harian',
  'Meneroka simulator graf dan data interaktif',
  'Melihat contoh pengiraan & keluk langkah demi langkah',
  'Mengaplikasi ilmu dalam isu ekonomi Malaysia',
  'Merumus peta konsep, formula & glosari visual',
  'Menyelesaikan latihan kuiz, kiraan & soalan KBAT',
];

export function ContentListView({
  completedSubtopics,
  onSelectSubtopic,
}: ContentListViewProps) {
  return (
    <div className="space-y-7 pt-1">
      {/* Top 3-Part Hero matching Image 2 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: Speech bubble + Mascot */}
        <div className="lg:col-span-3 flex flex-col items-center space-y-2.5">
          <div className="comic-card bg-white rounded-2xl px-4 py-2.5 text-center text-xs sm:text-sm font-bold text-slate-900">
            Jom teroka 2 bab Ekonomi Tingkatan 5! Pilih bab atau subtopik untuk mula belajar.
          </div>
          <div className="comic-card-lg bg-white rounded-2xl p-2 w-full max-w-[190px]">
            <StudentMascotSvg compact />
          </div>
        </div>

        {/* Center: Bright Yellow Tilted SENARAI KANDUNGAN Banner */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="comic-card-lg -rotate-1 bg-[#FACC15] rounded-2xl px-8 py-6 text-center space-y-2 w-full max-w-sm">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-tight uppercase">
              SENARAI
              <br />
              KANDUNGAN
            </h1>
            <div className="inline-block bg-white border-2 border-slate-900 rounded-full px-4 py-1 text-[11px] font-extrabold tracking-wide text-slate-900">
              EKONOMI TINGKATAN 5 (KSSM)
            </div>
          </div>
        </div>

        {/* Right: 6-Item Green Checkboxes Box */}
        <div className="lg:col-span-5">
          <div className="comic-card-lg bg-white rounded-lg p-5 space-y-2.5">
            <h2 className="font-display font-extrabold text-sm sm:text-base text-slate-900">
              Dalam setiap bab, kamu akan:
            </h2>
            <ul className="space-y-2">
              {LEARNING_CHECKLIST.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                  <span className="w-5 h-5 rounded-md bg-emerald-500 border-2 border-slate-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Pastel Chapter Cards matching reference Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {CURRICULUM_CHAPTERS.map((bab) => {
          const isIndigo = bab.accentTheme === 'indigo';
          const cardBg = isIndigo ? 'bg-[#E0F2FE]' : 'bg-[#DCFCE7]';
          const completedInBab = bab.subtopics.filter((s) =>
            completedSubtopics.includes(s.id)
          ).length;

          return (
            <section
              key={bab.id}
              className={`comic-card-lg rounded-lg p-5 sm:p-6 space-y-5 ${cardBg}`}
            >
              {/* Top Pill Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="px-3.5 py-1 rounded-full bg-white border-2 border-slate-900 font-display font-extrabold text-xs text-slate-900">
                  Bab {bab.id}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-white border border-slate-400 font-mono-num font-bold text-xs text-slate-700">
                  {completedInBab}/{bab.subtopics.length} Selesai
                </span>
              </div>

              {/* Chapter Title & Mini SVG */}
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 leading-tight">
                    {bab.title}
                  </h2>
                  <p className="text-xs text-slate-700 font-medium">
                    {bab.id === 1 ? 'Ekonomi & Kerajaan' : 'Malaysia & Ekonomi Global'} ·{' '}
                    {bab.subtopics.length} Subtopik
                  </p>
                </div>
                <ChapterMiniSvg svgKey={bab.svgKey} />
              </div>

              {/* Subtopic Rows */}
              <div className="space-y-2.5">
                {bab.subtopics.map((sub) => {
                  const done = completedSubtopics.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => onSelectSubtopic(sub.id)}
                      className="comic-card w-full text-left bg-white hover:bg-amber-50/70 rounded-2xl px-4 py-3 transition-colors flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="bg-[#0B2E6B] text-white font-mono-num text-xs font-extrabold px-2 py-0.5 rounded-lg shrink-0">
                            {sub.code}
                          </span>
                          <h3 className="font-display font-extrabold text-sm text-slate-950 truncate">
                            {sub.title}
                          </h3>
                          {done && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-600 truncate">
                          {sub.shortDesc}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-950 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
