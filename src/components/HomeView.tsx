import React, { useState } from 'react';
import { BookOpen, ChevronRight, LineChart, Play, PlaySquare, Target } from 'lucide-react';
import type { NavSection, ProgressState } from '../types';
import { ALL_SUBTOPICS } from '../data/curriculum';
import { ClassroomEconomicsSvg, StudentMascotSvg } from './SceneArtwork';

interface HomeViewProps {
  progress: ProgressState;
  onStartLearning: () => void;
  onNavigate: (section: NavSection) => void;
  onOpenSubtopicTab: (subtopicId: string, tab: 'kefahaman' | 'latihan') => void;
}

const PROP_LABELS: Record<string, string> = {
  ihp: 'Dasar Fiskal, Kewangan & Perdagangan Global',
  bnm: 'Dasar Kewangan & Kadar Dasar Semalaman (OPR)',
  tarif: 'Globalisasi, Tarif & Perdagangan Antarabangsa',
  forex: 'Imbangan Pembayaran & Kadar Pertukaran Asing',
};

export function HomeView({
  progress,
  onStartLearning,
  onNavigate,
  onOpenSubtopicTab,
}: HomeViewProps) {
  const [selectedProp, setSelectedProp] = useState<string>('ihp');
  const totalSubtopics = ALL_SUBTOPICS.length;
  const completedCount = progress.completedSubtopics.length;
  const pct = Math.round((completedCount / totalSubtopics) * 100);

  return (
    <div className="space-y-7 pt-2 pb-12">
      {/* 3-Column Hero matching exact screenshot geometry */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Rounded Speech Bubble + Sharp-Cornered Mascot & Caption Card */}
        <div className="lg:col-span-3 flex flex-col items-center space-y-3">
          <div className="comic-card bg-white rounded-full px-5 py-2 text-center font-display font-extrabold text-sm text-slate-900">
            Jom teroka dunia Ekonomi!
          </div>

          <div className="comic-card-lg bg-[#F0F7FF] rounded-none p-3 w-full max-w-[260px] space-y-2.5">
            <div className="rounded-2xl overflow-hidden bg-white border border-sky-200">
              <StudentMascotSvg />
            </div>
            <div className="border-2 border-slate-900 rounded-xl bg-white px-3 py-2 text-center font-display font-bold text-xs sm:text-sm text-slate-900 leading-snug">
              Fahami Konsep, Graf &amp; Keputusan Bijak
            </div>
          </div>
        </div>

        {/* Center Column: 3 Pastel Pills + Sharp Purple Banner + KSSM Pill + MULA CTA */}
        <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="animate-float-slow -rotate-2 px-3.5 py-1 rounded-full bg-sky-100 border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-mono-num text-xs font-extrabold text-slate-900 whitespace-nowrap">
              Dasar Fiskal
            </span>
            <span className="px-3.5 py-1 rounded-full bg-rose-100 border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-mono-num text-xs font-extrabold text-slate-900 whitespace-nowrap">
              KDNK &amp; Inflasi
            </span>
            <span className="rotate-2 px-3.5 py-1 rounded-full bg-amber-200 border-2 border-slate-900 shadow-[0_2px_0_#0f172a] font-mono-num text-xs font-extrabold text-slate-900 whitespace-nowrap">
              OPR &amp; Forex
            </span>
          </div>

          {/* Sharp-Cornered Vibrant Purple Gradient Banner */}
          <div className="comic-card-lg w-full bg-gradient-to-r from-[#8B2CF5] via-[#7C3AED] to-[#4F46E5] rounded-none py-8 px-6">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              <span className="text-white block">Ekonomi</span>
              <span className="text-[#FACC15] block mt-0.5">Tingkatan 5</span>
            </h1>
          </div>

          {/* KSSM Subtitle Pill */}
          <div className="px-6 py-2 rounded-full bg-white border-2 border-blue-600 text-blue-700 font-display font-bold text-xs sm:text-sm shadow-xs">
            Kurikulum Standard Sekolah Menengah (KSSM)
          </div>

          {/* Big MULA Button */}
          <button
            type="button"
            onClick={onStartLearning}
            className="comic-card-lg inline-flex items-center justify-center gap-2.5 px-12 py-3.5 rounded-2xl bg-gradient-to-b from-[#6D28D9] to-[#4338CA] hover:from-[#5B21B6] hover:to-[#3730A3] active:translate-y-0.5 text-white font-display font-extrabold text-xl transition-all"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>MULA</span>
          </button>

          <p className="text-xs sm:text-sm font-semibold text-slate-700">
            2 Bab Lengkap · {totalSubtopics} Subtopik Interaktif · Kemajuan{' '}
            <span className="font-mono-num">{completedCount}/{totalSubtopics}</span> Subtopik
          </p>
        </div>

        {/* Right Column: Sharp-Cornered Interactive Classroom Props Illustration */}
        <div className="lg:col-span-4">
          <div className="comic-card-lg bg-white rounded-none p-3.5 space-y-2.5">
            <div className="border-2 border-slate-900 rounded-xl overflow-hidden bg-slate-50">
              <ClassroomEconomicsSvg selectedProp={selectedProp} onSelectProp={setSelectedProp} />
            </div>
            <div className="flex items-center justify-between gap-3 px-0.5 pt-0.5">
              <span className="font-display font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                {PROP_LABELS[selectedProp] || PROP_LABELS.ihp}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('penerokaan')}
                className="text-xs font-extrabold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
              >
                Teroka →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 4 Sharp-Cornered Pastel Quick-Access Cards */}
      <section aria-label="Akses Pantas">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('kandungan')}
            className="comic-card group text-left bg-[#EFF6FF] hover:bg-blue-100/80 rounded-none p-4 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Senarai Kandungan
                </div>
                <div className="text-xs text-slate-600">
                  2 Bab KSSM ({totalSubtopics} Subtopik)
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('penerokaan')}
            className="comic-card group text-left bg-[#F5F3FF] hover:bg-violet-100/80 rounded-none p-4 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <PlaySquare className="w-5 h-5 text-violet-700" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Aktiviti Interaktif
                </div>
                <div className="text-xs text-slate-600">Simulasi &amp; Keluk Ekonomi</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenSubtopicTab(progress.lastSubtopicId || '1.1', 'latihan')}
            className="comic-card group text-left bg-[#FEFCE8] hover:bg-amber-100/80 rounded-none p-4 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Latihan &amp; Penilaian
                </div>
                <div className="text-xs text-slate-600">Kuiz, Kiraan &amp; KBAT</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('kemajuan')}
            className="comic-card group text-left bg-[#ECFDF5] hover:bg-emerald-100/80 rounded-none p-4 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                <LineChart className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-slate-900">
                  Rekod Kemajuan
                </div>
                <div className="text-xs text-slate-600 font-mono-num">
                  {pct}% Selesai · {progress.xp} XP
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
}
