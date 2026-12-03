import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Compass,
  Globe2,
  Loader2,
  Network,
  Pause,
  Send,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { KbatGradeResponse, LessonTabId, ProgressState, SubtopicData } from '../types';
import { ALL_SUBTOPICS, CURRICULUM_CHAPTERS } from '../data/curriculum';
import { SceneArtwork, StudentMascotSvg } from './SceneArtwork';
import { SubtopicSimulator } from './Simulators';

interface LessonViewProps {
  subtopic: SubtopicData;
  activeTab: LessonTabId;
  onChangeTab: (tab: LessonTabId) => void;
  onSelectSubtopic: (id: string) => void;
  onBackToContents: () => void;
  progress: ProgressState;
  onRecordQuiz: (subtopicId: string, score: number, total: number) => void;
  onCompleteDrill: (subtopicId: string) => void;
  onCompleteKbat: (subtopicId: string, score: number, maxMarks: number) => void;
  onToggleCompleteSubtopic: (subtopicId: string) => void;
}

type LessonCardAudioKey =
  | 'intro'
  | 'situation1'
  | 'situation2'
  | 'summary'
  | 'definition'
  | 'activity'
  | 'contoh-1'
  | 'contoh-2'
  | 'aplikasi-1'
  | 'aplikasi-2'
  | 'rumusan-branch1'
  | 'rumusan-branch2'
  | 'rumusan-branch3'
  | 'rumusan-formulas'
  | 'rumusan-glossary';

interface CardAudioButtonProps {
  cardKey: LessonCardAudioKey;
  subtopicId: string;
  playingCardKey: LessonCardAudioKey | null;
  onToggle: (key: LessonCardAudioKey) => void;
}

function getCardAudioSrc(subtopicId: string, cardKey: LessonCardAudioKey): string {
  if (cardKey === 'contoh-1') return `/audio/lessons/contoh-${subtopicId}-1.mp3`;
  if (cardKey === 'contoh-2') return `/audio/lessons/contoh-${subtopicId}-2.mp3`;
  if (cardKey === 'aplikasi-1') return `/audio/lessons/aplikasi-${subtopicId}-1.mp3`;
  if (cardKey === 'aplikasi-2') return `/audio/lessons/aplikasi-${subtopicId}-2.mp3`;
  if (cardKey.startsWith('rumusan-')) {
    return `/audio/lessons/rumusan-${subtopicId}-${cardKey.replace('rumusan-', '')}.mp3`;
  }
  return `/audio/lessons/lesson-${subtopicId}-${cardKey}.mp3`;
}

function getCardAudioFilename(subtopicId: string, cardKey: LessonCardAudioKey): string {
  if (cardKey === 'contoh-1') return `contoh-${subtopicId}-1.mp3`;
  if (cardKey === 'contoh-2') return `contoh-${subtopicId}-2.mp3`;
  if (cardKey === 'aplikasi-1') return `aplikasi-${subtopicId}-1.mp3`;
  if (cardKey === 'aplikasi-2') return `aplikasi-${subtopicId}-2.mp3`;
  if (cardKey.startsWith('rumusan-')) {
    return `rumusan-${subtopicId}-${cardKey.replace('rumusan-', '')}.mp3`;
  }
  return `lesson-${subtopicId}-${cardKey}.mp3`;
}

function CardAudioButton({
  cardKey,
  subtopicId,
  playingCardKey,
  onToggle,
}: CardAudioButtonProps) {
  const isPlaying = playingCardKey === cardKey;
  const filename = getCardAudioFilename(subtopicId, cardKey);
  return (
    <button
      type="button"
      onClick={() => onToggle(cardKey)}
      title={`Audio MP3: ${filename}`}
      aria-label={`Main audio penerangan ${filename}`}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-slate-900 text-[11px] font-extrabold transition-all shadow-[0_2px_0_#0f172a] active:translate-y-0.5 shrink-0 ${
        isPlaying
          ? 'bg-[#FACC15] text-slate-950'
          : 'bg-[#EFF6FF] hover:bg-amber-100 text-[#0B3D91]'
      }`}
    >
      {isPlaying ? (
        <Pause className="w-3.5 h-3.5 fill-current" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" />
      )}
      <span>{isPlaying ? 'Henti' : 'Dengar'}</span>
    </button>
  );
}

const LESSON_TABS: { id: LessonTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'kefahaman', label: 'Kefahaman', icon: BookOpen },
  { id: 'penerokaan', label: 'Penerokaan', icon: Compass },
  { id: 'contoh', label: 'Contoh', icon: Calculator },
  { id: 'aplikasi', label: 'Aplikasi', icon: Globe2 },
  { id: 'rumusan', label: 'Rumusan Visual', icon: Network },
  { id: 'latihan', label: 'Latihan', icon: ClipboardList },
];

export function LessonView({
  subtopic,
  activeTab,
  onChangeTab,
  onSelectSubtopic,
  onBackToContents,
  progress,
  onRecordQuiz,
  onCompleteDrill,
  onCompleteKbat,
  onToggleCompleteSubtopic,
}: LessonViewProps) {
  const [miniChoiceIdx, setMiniChoiceIdx] = useState<number | null>(null);
  const [hiddenSteps, setHiddenSteps] = useState<Record<number, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [drillInput, setDrillInput] = useState<string>('');
  const [drillStatus, setDrillStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showDrillHint, setShowDrillHint] = useState<boolean>(false);
  const [kbatText, setKbatText] = useState<string>('');
  const [kbatLoading, setKbatLoading] = useState<boolean>(false);
  const [kbatResult, setKbatResult] = useState<KbatGradeResponse | null>(null);
  const [showRubricFallback, setShowRubricFallback] = useState<boolean>(false);
  const [playingCardKey, setPlayingCardKey] = useState<LessonCardAudioKey | null>(null);
  const cardAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMiniChoiceIdx(null);
    setHiddenSteps({});
    setQuizAnswers({});
    setQuizSubmitted(false);
    setDrillInput('');
    setDrillStatus('idle');
    setShowDrillHint(false);
    setKbatText('');
    setKbatResult(null);
    setShowRubricFallback(false);
    if (cardAudioRef.current) {
      cardAudioRef.current.pause();
      cardAudioRef.current.currentTime = 0;
    }
    setPlayingCardKey(null);
  }, [subtopic.id]);

  useEffect(() => {
    if (cardAudioRef.current) {
      cardAudioRef.current.pause();
      cardAudioRef.current.currentTime = 0;
    }
    setPlayingCardKey(null);
  }, [activeTab]);

  function handleToggleCardAudio(cardKey: LessonCardAudioKey) {
    const audio = cardAudioRef.current;
    if (!audio) return;

    if (playingCardKey === cardKey) {
      audio.pause();
      audio.currentTime = 0;
      setPlayingCardKey(null);
      return;
    }

    const nextSrc = getCardAudioSrc(subtopic.id, cardKey);
    audio.pause();
    audio.src = nextSrc;
    audio.currentTime = 0;
    audio
      .play()
      .then(() => setPlayingCardKey(cardKey))
      .catch(() => setPlayingCardKey(null));
  }

  const currentChapter = CURRICULUM_CHAPTERS.find((c) => c.id === subtopic.babId);
  const chapterSubtopics = currentChapter?.subtopics || [];
  const currentIdx = ALL_SUBTOPICS.findIndex((s) => s.id === subtopic.id);
  const prevSub = currentIdx > 0 ? ALL_SUBTOPICS[currentIdx - 1] : null;
  const nextSub = currentIdx >= 0 && currentIdx < ALL_SUBTOPICS.length - 1 ? ALL_SUBTOPICS[currentIdx + 1] : null;
  const isCompleted = progress.completedSubtopics.includes(subtopic.id);

  function handleSubmitQuiz() {
    let score = 0;
    subtopic.quizzes.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) score += 1;
    });
    setQuizSubmitted(true);
    onRecordQuiz(subtopic.id, score, subtopic.quizzes.length);
  }

  function handleCheckDrill(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = drillInput.trim().toLowerCase().replace(/\s+/g, ' ');
    const matched = subtopic.calcDrill.acceptedAnswers.some(
      (a) => a.toLowerCase().replace(/\s+/g, ' ') === cleaned
    );
    if (matched) {
      setDrillStatus('correct');
      onCompleteDrill(subtopic.id);
    } else {
      setDrillStatus('wrong');
    }
  }

  async function handleSubmitKbat(e: React.FormEvent) {
    e.preventDefault();
    if (!kbatText.trim()) return;
    setKbatLoading(true);
    setShowRubricFallback(false);
    try {
      const res = await fetch('/api/tutor/kbat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subtopicTitle: `${subtopic.code} ${subtopic.title}`,
          scenario: subtopic.kbat.scenario,
          question: subtopic.kbat.question,
          marks: subtopic.kbat.marks,
          rubricPoints: subtopic.kbat.rubricPoints,
          studentAnswer: kbatText,
        }),
      });
      if (!res.ok) throw new Error('KBAT API error');
      const data = (await res.json()) as KbatGradeResponse;
      setKbatResult(data);
      onCompleteKbat(subtopic.id, data.score, data.maxMarks);
    } catch {
      setShowRubricFallback(true);
      onCompleteKbat(subtopic.id, Math.ceil(subtopic.kbat.marks * 0.7), subtopic.kbat.marks);
    } finally {
      setKbatLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Top Breadcrumb Control Bar matching Images 3–8 */}
      <div className="comic-card bg-white rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToContents}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B2E6B] hover:bg-[#082252] text-white text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Senarai Kandungan</span>
          </button>

          <span className="px-3.5 py-1.5 rounded-full bg-violet-600 text-white text-xs font-bold">
            Bab {subtopic.babId} · {currentChapter?.title || 'Ekonomi T5'}
          </span>

          <span className="px-3.5 py-1.5 rounded-full bg-white border-2 border-slate-900 text-xs font-bold text-slate-900">
            {subtopic.code} {subtopic.title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Subtopic code quick switcher inside chapter */}
          <div className="inline-flex items-center gap-1 bg-slate-100 border-2 border-slate-900 rounded-full p-0.5">
            {chapterSubtopics.map((cs) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => onSelectSubtopic(cs.id)}
                className={`px-2.5 py-1 rounded-full font-mono-num text-xs font-extrabold transition-colors ${
                  cs.id === subtopic.id
                    ? 'bg-[#0B2E6B] text-white'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {cs.code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onToggleCompleteSubtopic(subtopic.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 transition-colors ${
              isCompleted
                ? 'bg-emerald-500 text-white border-slate-900'
                : 'bg-white text-slate-900 border-slate-900 hover:bg-emerald-50'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Selesai ✓' : 'Tanda Selesai'}</span>
          </button>
        </div>
      </div>

      {/* 6 Pill Tabs Row matching Images 3–8 */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
        {LESSON_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap border-2 transition-all ${
                active
                  ? 'bg-[#0B2E6B] text-white border-slate-900 shadow-[0_2px_0_#0f172a]'
                  : 'bg-white text-slate-800 border-sky-200 hover:border-indigo-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <audio
        ref={cardAudioRef}
        preload="none"
        onEnded={() => setPlayingCardKey(null)}
        onError={() => setPlayingCardKey(null)}
      />

      {/* TAB 1: KEFAHAMAN (matching Image 3) */}
      {activeTab === 'kefahaman' && (
        <div className="space-y-5">
          {/* Top White Container: Left Mascot + Teacher Question, Right Yellow Pill + Situations */}
          <div className="comic-card-lg bg-white rounded-3xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-3 flex flex-col items-center gap-3">
              <div className="comic-card bg-white rounded-2xl p-3.5 text-center text-xs sm:text-sm font-bold text-slate-900 leading-relaxed space-y-2.5">
                <p>{subtopic.teacherIntro}</p>
                <div className="flex justify-center">
                  <CardAudioButton
                    cardKey="intro"
                    subtopicId={subtopic.id}
                    playingCardKey={playingCardKey}
                    onToggle={handleToggleCardAudio}
                  />
                </div>
              </div>
              <div className="border-2 border-slate-900 rounded-2xl p-2 bg-slate-50 w-full max-w-[175px]">
                <StudentMascotSvg compact />
              </div>
            </div>

            <div className="lg:col-span-9 space-y-4">
              <div className="inline-block bg-[#FACC15] border-2 border-slate-900 rounded-full px-5 py-1.5 font-display font-extrabold text-xs sm:text-sm text-slate-950">
                Situasi kehidupan harian berkaitan {subtopic.code} {subtopic.title}:
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subtopic.situations.map((sit, idx) => {
                  const sitKey: LessonCardAudioKey = idx === 0 ? 'situation1' : 'situation2';
                  return (
                    <div
                      key={idx}
                      className="comic-card bg-white rounded-2xl overflow-hidden flex flex-col"
                    >
                      <div className="p-2.5 bg-slate-50 border-b-2 border-slate-900">
                        <SceneArtwork sceneKey={sit.image} className="w-full h-40" />
                      </div>
                      <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display font-extrabold text-sm text-blue-800">
                              {sit.title}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-md bg-amber-100 border border-slate-900 text-[10px] font-bold text-slate-900 whitespace-nowrap shrink-0">
                              {sit.tag}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {sit.description}
                          </p>
                        </div>
                        <div className="pt-1 flex justify-end">
                          <CardAudioButton
                            cardKey={sitKey}
                            subtopicId={subtopic.id}
                            playingCardKey={playingCardKey}
                            onToggle={handleToggleCardAudio}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom 3-Card Row: Summary + Official Definition/Breakdown + Quick Interactive */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-3 comic-card bg-white rounded-3xl p-4 flex flex-col justify-between gap-3">
              <div className="border-2 border-slate-900 rounded-2xl p-3.5 text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed bg-slate-50">
                {subtopic.studentSummary}
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-bold text-indigo-700">
                  Ringkasan Teras {subtopic.code}
                </span>
                <CardAudioButton
                  cardKey="summary"
                  subtopicId={subtopic.id}
                  playingCardKey={playingCardKey}
                  onToggle={handleToggleCardAudio}
                />
              </div>
            </div>

            <div className="lg:col-span-5 comic-card bg-white rounded-3xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="inline-block px-4 py-1 rounded-full bg-violet-600 text-white font-display font-extrabold text-xs">
                  {subtopic.definitionTitle}
                </div>
                <CardAudioButton
                  cardKey="definition"
                  subtopicId={subtopic.id}
                  playingCardKey={playingCardKey}
                  onToggle={handleToggleCardAudio}
                />
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                {subtopic.definitionText}
              </p>
              <div className="space-y-2 pt-1">
                {subtopic.breakdownItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-3 border border-slate-300 text-xs ${
                      item.color === 'rose'
                        ? 'bg-rose-50'
                        : item.color === 'violet'
                        ? 'bg-violet-50'
                        : item.color === 'amber'
                        ? 'bg-amber-50'
                        : 'bg-sky-50'
                    }`}
                  >
                    <div className="font-display font-extrabold text-slate-900">{item.title}</div>
                    <p className="text-slate-700 mt-0.5 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 comic-card bg-white rounded-3xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="inline-block px-4 py-1 rounded-full bg-violet-600 text-white font-display font-extrabold text-xs">
                  Aktiviti Pantas: Klik &amp; Perhatikan Kesan
                </div>
                <CardAudioButton
                  cardKey="activity"
                  subtopicId={subtopic.id}
                  playingCardKey={playingCardKey}
                  onToggle={handleToggleCardAudio}
                />
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                {subtopic.miniInteractive.prompt}
              </p>
              <div className="space-y-2">
                {subtopic.miniInteractive.choices.map((ch, idx) => {
                  const chosen = miniChoiceIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMiniChoiceIdx(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs font-bold transition-all ${
                        chosen
                          ? 'bg-[#0B2E6B] text-white border-slate-900'
                          : 'bg-slate-50 text-slate-800 border-slate-300 hover:border-indigo-500'
                      }`}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </div>
              {miniChoiceIdx !== null && (
                <div className="bg-emerald-50 border-2 border-emerald-600 rounded-xl p-3 text-xs text-emerald-950 leading-relaxed font-medium">
                  {subtopic.miniInteractive.choices[miniChoiceIdx].result}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PENEROKAAN (matching Image 4) */}
      {activeTab === 'penerokaan' && (
        <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-block px-4 py-1 rounded-full bg-[#FACC15] border-2 border-slate-900 font-display font-extrabold text-xs text-slate-950">
              Makmal Penerokaan Interaktif · {subtopic.code}
            </span>
            <button
              type="button"
              onClick={() => onChangeTab('contoh')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2E6B] hover:bg-[#082252] text-white text-xs font-bold border-2 border-slate-900 shadow-[0_2px_0_#0f172a]"
            >
              <span>Lihat Contoh Pengiraan →</span>
            </button>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
            Simulasi {subtopic.title}
          </h2>

          <SubtopicSimulator simulatorKey={subtopic.simulatorKey} />
        </div>
      )}

      {/* TAB 3: CONTOH (matching Image 5) */}
      {activeTab === 'contoh' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {subtopic.examples.map((ex, idx) => {
            const isHidden = Boolean(hiddenSteps[idx]);
            const contohKey: LessonCardAudioKey = idx === 0 ? 'contoh-1' : 'contoh-2';
            return (
              <div key={idx} className="comic-card-lg bg-white rounded-3xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-slate-100 border-2 border-slate-900 font-display font-extrabold text-xs text-slate-900">
                      Contoh {idx + 1}
                    </span>
                    <CardAudioButton
                      cardKey={contohKey}
                      subtopicId={subtopic.id}
                      playingCardKey={playingCardKey}
                      onToggle={handleToggleCardAudio}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setHiddenSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className="text-xs font-bold text-blue-700 hover:underline"
                  >
                    {isHidden ? 'Tunjuk Langkah' : 'Sembunyikan Langkah'}
                  </button>
                </div>

                <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-950">
                  {ex.title}
                </h3>

                <div className="bg-slate-50 border border-slate-300 rounded-2xl p-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {ex.question}
                </div>

                {!isHidden && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      LANGKAH PENYELESAIAN:
                    </div>
                    {ex.steps.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-xl border border-sky-200 bg-sky-50/50 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 flex items-start gap-2.5"
                      >
                        <span className="font-mono-num font-extrabold text-blue-700 shrink-0">
                          {sIdx + 1}.
                        </span>
                        <span>{step.replace(/^Langkah\s*\d+:\s*/i, '')}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-xl border-2 border-slate-900 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950">
                  Jawapan: {ex.answer}
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs text-amber-950 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="mr-1">Tip SPM:</strong>
                    {ex.examTip}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: APLIKASI (matching Image 6) */}
      {activeTab === 'aplikasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {subtopic.applications.map((app, idx) => {
            const appKey: LessonCardAudioKey = idx === 0 ? 'aplikasi-1' : 'aplikasi-2';
            return (
              <div key={idx} className="comic-card-lg bg-white rounded-3xl overflow-hidden flex flex-col">
                <div className="border-b-2 border-slate-900 bg-slate-50 p-3">
                  <SceneArtwork sceneKey={app.image} className="w-full h-52" />
                </div>
                <div className="p-5 sm:p-6 space-y-3.5 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#FACC15] border-2 border-slate-900 font-display font-extrabold text-xs text-slate-950">
                      {app.contextTag}
                    </span>
                    <CardAudioButton
                      cardKey={appKey}
                      subtopicId={subtopic.id}
                      playingCardKey={playingCardKey}
                      onToggle={handleToggleCardAudio}
                    />
                  </div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-950">
                    {app.title}
                  </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {app.scenario}
                </p>
                <div className="rounded-2xl border-2 border-blue-200 bg-sky-50/40 p-4 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                    ANALISIS EKONOMI:
                  </div>
                  <ul className="space-y-1.5">
                    {app.analysisPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800">
                        <span className="text-blue-600 font-bold mt-0.5">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* TAB 5: RUMUSAN VISUAL (matching Image 7) */}
      {activeTab === 'rumusan' && (
        <div className="space-y-6">
          {/* Top Concept Map Container with Yellow Pill Header & 3 Boxed Branch Columns */}
          <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-7 space-y-5">
            <div className="flex justify-center">
              <div className="px-6 py-2 rounded-full bg-[#FACC15] border-2 border-slate-900 font-display font-extrabold text-sm sm:text-base text-slate-950">
                Peta Konsep: {subtopic.conceptMap.center} ({subtopic.code})
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {subtopic.conceptMap.branches.slice(0, 3).map((branch, idx) => {
                const branchKey: LessonCardAudioKey =
                  idx === 0
                    ? 'rumusan-branch1'
                    : idx === 1
                    ? 'rumusan-branch2'
                    : 'rumusan-branch3';
                return (
                  <div
                    key={idx}
                    className="border-2 border-slate-900 rounded-2xl p-4 bg-white space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-200">
                      <h3 className="font-display font-extrabold text-sm text-[#0B2E6B]">
                        {branch.title}
                      </h3>
                      <CardAudioButton
                        cardKey={branchKey}
                        subtopicId={subtopic.id}
                        playingCardKey={playingCardKey}
                        onToggle={handleToggleCardAudio}
                      />
                    </div>
                    <div className="space-y-2">
                      {branch.items.map((item, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-slate-400 bg-slate-50/60 px-3 py-2 text-xs font-medium text-slate-800"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom 2 Columns: Formula & Glosari matching Image 7 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-6 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="font-display font-extrabold text-base sm:text-lg text-slate-950">
                  Formula &amp; Prinsip Utama
                </h2>
                <CardAudioButton
                  cardKey="rumusan-formulas"
                  subtopicId={subtopic.id}
                  playingCardKey={playingCardKey}
                  onToggle={handleToggleCardAudio}
                />
              </div>
              <div className="space-y-3">
                {subtopic.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-300 bg-amber-50/60 p-4 space-y-1.5"
                  >
                    <div className="text-xs font-bold text-slate-600">{f.name}</div>
                    <div className="font-mono-num text-sm sm:text-base font-extrabold text-[#0B2E6B]">
                      {f.expr}
                    </div>
                    <p className="text-xs text-slate-600">{f.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-6 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="font-display font-extrabold text-base sm:text-lg text-slate-950">
                  Glosari Istilah (BM – BI)
                </h2>
                <CardAudioButton
                  cardKey="rumusan-glossary"
                  subtopicId={subtopic.id}
                  playingCardKey={playingCardKey}
                  onToggle={handleToggleCardAudio}
                />
              </div>
              <div className="space-y-2.5">
                {subtopic.glossary.map((g, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-300 bg-slate-50/50 p-3.5 space-y-1"
                  >
                    <div className="text-xs sm:text-sm font-extrabold text-slate-950">
                      {g.bm}{' '}
                      <span className="font-semibold text-violet-700">({g.bi})</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{g.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: LATIHAN (matching Image 8) */}
      {activeTab === 'latihan' && (
        <div className="space-y-6">
          {/* Tahap 1: Objective Quiz */}
          <section className="comic-card-lg bg-white rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="inline-block px-4 py-1 rounded-full bg-[#FACC15] border-2 border-slate-900 font-display font-extrabold text-xs text-slate-950">
                Tahap 1 · Kuis Kilat (Objektif)
              </span>
              {quizSubmitted && (
                <span className="font-mono-num text-xs font-extrabold px-3.5 py-1 rounded-full bg-emerald-100 border-2 border-slate-900 text-emerald-950">
                  Skor: {subtopic.quizzes.filter((q) => quizAnswers[q.id] === q.correctIndex).length}/{subtopic.quizzes.length}
                </span>
              )}
            </div>

            <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-950">
              Uji Kefahaman Pantas ({subtopic.quizzes.length} Soalan)
            </h2>

            <div className="space-y-4">
              {subtopic.quizzes.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="border-2 border-slate-900 rounded-2xl p-4 sm:p-5 bg-white space-y-3"
                  >
                    <p className="text-sm font-bold text-slate-950">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const selected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let btnStyle =
                          'bg-white border-slate-900 text-slate-800 hover:bg-sky-50';
                        if (quizSubmitted) {
                          if (isCorrect)
                            btnStyle = 'bg-emerald-100 border-emerald-700 text-emerald-950 font-bold';
                          else if (selected)
                            btnStyle = 'bg-rose-100 border-rose-600 text-rose-950';
                        } else if (selected) {
                          btnStyle = 'bg-[#0B2E6B] border-slate-900 text-white font-bold';
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`text-left px-4 py-3 rounded-xl border-2 text-xs sm:text-sm transition-all flex items-start gap-2 ${btnStyle}`}
                          >
                            <span className="font-mono-num font-extrabold shrink-0">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-xs text-slate-800 bg-slate-50 rounded-xl p-3 border border-slate-300 flex items-start gap-2">
                        {chosen === q.correctIndex ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(quizAnswers).length < subtopic.quizzes.length}
                  className="comic-card px-6 py-2.5 rounded-xl bg-[#0B2E6B] hover:bg-[#082252] disabled:opacity-45 text-white text-sm font-extrabold transition-colors"
                >
                  Semak Semua Jawapan Kuiz
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="comic-card px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-slate-900 text-xs font-extrabold"
                >
                  Cuba Semula Kuiz
                </button>
              )}
            </div>
          </section>

          {/* Tahap 2: Numerical Calculation Drill */}
          <section className="comic-card-lg bg-sky-50/70 rounded-3xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="inline-block px-4 py-1 rounded-full bg-white border-2 border-slate-900 font-display font-extrabold text-xs text-slate-950">
                Tahap 2 · Latihan Kiraan Berangka
              </span>
              <button
                type="button"
                onClick={() => setShowDrillHint((v) => !v)}
                className="text-xs font-extrabold text-blue-700 hover:underline"
              >
                {showDrillHint ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}
              </button>
            </div>
            <p className="text-sm font-medium text-slate-900">{subtopic.calcDrill.prompt}</p>
            {showDrillHint && (
              <div className="text-xs bg-white text-blue-950 rounded-xl p-3 border border-slate-300">
                Petunjuk: {subtopic.calcDrill.hint}
              </div>
            )}
            <form onSubmit={handleCheckDrill} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={drillInput}
                onChange={(e) => {
                  setDrillInput(e.target.value);
                  if (drillStatus !== 'idle') setDrillStatus('idle');
                }}
                placeholder={`Masukkan jawapan (cth: ${subtopic.calcDrill.expectedValue})`}
                className="flex-1 px-4 py-2.5 rounded-xl border-2 border-slate-900 bg-white font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="comic-card px-6 py-2.5 rounded-xl bg-[#0B2E6B] hover:bg-[#082252] text-white text-sm font-extrabold shrink-0"
              >
                Semak Kiraan
              </button>
            </form>
            {drillStatus === 'correct' && (
              <div className="rounded-xl p-3 bg-emerald-100 border-2 border-slate-900 text-xs sm:text-sm text-emerald-950">
                <strong>Betul! (+25 XP)</strong> {subtopic.calcDrill.explanation}
              </div>
            )}
            {drillStatus === 'wrong' && (
              <div className="rounded-xl p-3 bg-rose-100 border-2 border-slate-900 text-xs sm:text-sm text-rose-950">
                Jawapan belum tepat. Cuba semak semula formula atau klik "Lihat Petunjuk".
              </div>
            )}
          </section>

          {/* Tahap 3: KBAT SPM AI Grader */}
          <section className="comic-card-lg bg-violet-50/70 rounded-3xl p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="inline-block px-4 py-1 rounded-full bg-violet-600 border-2 border-slate-900 font-display font-extrabold text-xs text-white">
                Tahap 3 · Soalan KBAT SPM (Fakta + Huraian + Contoh)
              </span>
              <span className="font-mono-num text-xs font-extrabold px-3 py-1 rounded-full bg-white border-2 border-slate-900 text-slate-900">
                {subtopic.kbat.marks} Markah
              </span>
            </div>
            <div className="bg-white rounded-2xl p-4 border-2 border-slate-900 space-y-1.5">
              <p className="text-xs sm:text-sm text-slate-700 italic">{subtopic.kbat.scenario}</p>
              <p className="text-sm font-extrabold text-slate-950">{subtopic.kbat.question}</p>
            </div>

            <form onSubmit={handleSubmitKbat} className="space-y-3">
              <textarea
                rows={4}
                value={kbatText}
                onChange={(e) => setKbatText(e.target.value)}
                placeholder="Tulis jawapan anda mengikut teknik Fakta + Huraian + Contoh..."
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-900 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={kbatLoading || !kbatText.trim()}
                  className="comic-card inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 disabled:opacity-50 text-white text-sm font-extrabold"
                >
                  {kbatLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{kbatLoading ? 'Menyemak bersama Cikgu Digital...' : 'Hantar Semakan Guru AI'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowRubricFallback((v) => !v)}
                  className="text-xs font-extrabold text-violet-900 hover:underline"
                >
                  {showRubricFallback ? 'Tutup Skema Pemarkahan' : 'Lihat Skema Pemarkahan Rujukan'}
                </button>
              </div>
            </form>

            {kbatResult && (
              <div className="bg-white rounded-2xl p-4 border-2 border-slate-900 space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-display font-extrabold text-base text-violet-950">
                    Keputusan Semakan: {kbatResult.level}
                  </span>
                  <span className="font-mono-num text-sm font-extrabold px-3 py-1 rounded-full bg-violet-600 text-white border border-slate-900">
                    {kbatResult.score} / {kbatResult.maxMarks} Markah
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{kbatResult.feedback}</p>
                {kbatResult.matchedPoints.length > 0 && (
                  <div className="text-xs text-emerald-950 bg-emerald-50 rounded-xl p-3 border border-emerald-300">
                    <strong className="block mb-1">Isi Tepat Dikesan:</strong>
                    {kbatResult.matchedPoints.map((p, idx) => (
                      <div key={idx}>• {p}</div>
                    ))}
                  </div>
                )}
                {kbatResult.missingPoints.length > 0 && (
                  <div className="text-xs text-amber-950 bg-amber-50 rounded-xl p-3 border border-amber-300">
                    <strong className="block mb-1">Cadangan Isi Tambahan:</strong>
                    {kbatResult.missingPoints.map((p, idx) => (
                      <div key={idx}>• {p}</div>
                    ))}
                  </div>
                )}
                {kbatResult.modelAnswerTip && (
                  <p className="text-xs text-slate-700">
                    <strong>Tip Penulisan:</strong> {kbatResult.modelAnswerTip}
                  </p>
                )}
              </div>
            )}

            {showRubricFallback && (
              <div className="bg-white rounded-2xl p-4 border-2 border-slate-900 space-y-1.5">
                <div className="text-xs font-extrabold text-violet-950">Skema Rubrik Pemarkahan SPM:</div>
                {subtopic.kbat.rubricPoints.map((pt, idx) => (
                  <div key={idx} className="text-xs text-slate-800 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-700 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Previous / Next Subtopic Footer */}
      <div className="flex items-center justify-between gap-3">
        {prevSub ? (
          <button
            type="button"
            onClick={() => onSelectSubtopic(prevSub.id)}
            className="comic-card inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {prevSub.code} {prevSub.title}
            </span>
          </button>
        ) : (
          <div />
        )}
        {nextSub && (
          <button
            type="button"
            onClick={() => onSelectSubtopic(nextSub.id)}
            className="comic-card inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2E6B] hover:bg-[#082252] text-xs sm:text-sm font-bold text-white"
          >
            <span>
              Seterusnya: {nextSub.code} {nextSub.title}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
