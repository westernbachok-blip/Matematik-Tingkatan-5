import React, { useEffect, useState } from 'react';
import type {
  LessonTabId,
  NavSection,
  ProgressState,
  TutorApiResponse,
  WhiteboardPayload,
} from './types';
import { ALL_SUBTOPICS, findSubtopicById } from './data/curriculum';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ContentListView } from './components/ContentListView';
import { PenerokaanLabView } from './components/Simulators';
import { LessonView } from './components/LessonView';
import { ProgressView } from './components/ProgressView';
import { HelpView } from './components/HelpView';
import { CentralWhiteboard } from './components/CentralWhiteboard';
import { FloatingGuruAI } from './components/FloatingGuruAI';

const STORAGE_KEY = 'ekonomi_t5_kssm_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  xp: 0,
  completedSubtopics: [],
  quizScores: {},
  completedDrills: [],
  completedKbats: {},
  lastSubtopicId: '1.1',
};

const DEFAULT_WHITEBOARD: WhiteboardPayload = {
  title: 'Keseimbangan Pasaran & Dasar Kerajaan',
  summaryPoints: [
    'Titik keseimbangan E₀ berlaku apabila kuantiti diminta (DD) sama dengan kuantiti ditawar (SS).',
    'Anjakan keluk DD atau SS ke kanan meningkatkan kuantiti keseimbangan.',
    'Gunakan simulasi atau minta Cikgu Digital menerangkan keluk KKP, tarif atau pertukaran asing.',
  ],
  formula: 'Kadar Inflasi = [(IHP₁ − IHP₀) / IHP₀] × 100%',
  visualType: 'equilibrium',
  visualConfig: {
    curveTarget: 'demand',
    shiftDirection: 'right',
  },
};

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      completedSubtopics: Array.isArray(parsed.completedSubtopics) ? parsed.completedSubtopics : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      completedDrills: Array.isArray(parsed.completedDrills) ? parsed.completedDrills : [],
      completedKbats: parsed.completedKbats && typeof parsed.completedKbats === 'object' ? parsed.completedKbats : {},
      lastSubtopicId: typeof parsed.lastSubtopicId === 'string' ? parsed.lastSubtopicId : '1.1',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('utama');
  const [activeSubtopicId, setActiveSubtopicId] = useState<string>('1.1');
  const [activeTab, setActiveTab] = useState<LessonTabId>('kefahaman');
  const [inLesson, setInLesson] = useState<boolean>(false);

  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [whiteboardOpen, setWhiteboardOpen] = useState<boolean>(false);
  const [whiteboardPayload, setWhiteboardPayload] = useState<WhiteboardPayload>(DEFAULT_WHITEBOARD);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota failures
    }
  }, [progress]);

  const currentSubtopic =
    findSubtopicById(activeSubtopicId) || ALL_SUBTOPICS[0];

  function handleNavigateSection(section: NavSection) {
    setActiveSection(section);
    setInLesson(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenSubtopic(subtopicId: string, tab: LessonTabId = 'kefahaman') {
    const target = findSubtopicById(subtopicId);
    if (!target) return;
    setActiveSubtopicId(target.id);
    setActiveTab(tab);
    setActiveSection('kandungan');
    setInLesson(true);
    setProgress((prev) => ({ ...prev, lastSubtopicId: target.id }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleToggleCompleteSubtopic(subtopicId: string) {
    setProgress((prev) => {
      const exists = prev.completedSubtopics.includes(subtopicId);
      if (exists) {
        return {
          ...prev,
          completedSubtopics: prev.completedSubtopics.filter((id) => id !== subtopicId),
          xp: Math.max(0, prev.xp - 50),
        };
      }
      return {
        ...prev,
        completedSubtopics: [...prev.completedSubtopics, subtopicId],
        xp: prev.xp + 50,
      };
    });
  }

  function handleRecordQuiz(subtopicId: string, score: number, total: number) {
    setProgress((prev) => {
      const prevRecord = prev.quizScores[subtopicId];
      const prevScore = prevRecord ? prevRecord.score : 0;
      const gained = Math.max(0, score - prevScore) * 10;
      const autoComplete =
        score >= Math.ceil(total / 2) && !prev.completedSubtopics.includes(subtopicId);

      return {
        ...prev,
        xp: prev.xp + gained + (autoComplete ? 50 : 0),
        completedSubtopics: autoComplete
          ? [...prev.completedSubtopics, subtopicId]
          : prev.completedSubtopics,
        quizScores: {
          ...prev.quizScores,
          [subtopicId]: {
            score: Math.max(score, prevScore),
            total,
            completedAt: new Date().toISOString(),
          },
        },
      };
    });
  }

  function handleCompleteDrill(subtopicId: string) {
    setProgress((prev) => {
      if (prev.completedDrills.includes(subtopicId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 25,
        completedDrills: [...prev.completedDrills, subtopicId],
      };
    });
  }

  function handleCompleteKbat(subtopicId: string, score: number, maxMarks: number) {
    setProgress((prev) => {
      const alreadyDone = Boolean(prev.completedKbats[subtopicId]);
      return {
        ...prev,
        xp: prev.xp + (alreadyDone ? 0 : 35),
        completedKbats: {
          ...prev.completedKbats,
          [subtopicId]: { score, maxMarks },
        },
      };
    });
  }

  function handleResetProgress() {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  function handleTutorActions(res: TutorApiResponse) {
    // 1. Subtopic & Tab Navigation
    if (res.navigateSubtopicId) {
      const targetTab: LessonTabId = res.navigateTab || 'kefahaman';
      handleOpenSubtopic(res.navigateSubtopicId, targetTab);
    } else if (res.navigateTab) {
      handleOpenSubtopic(activeSubtopicId || '1.1', res.navigateTab);
    } else if (res.navigateSection) {
      handleNavigateSection(res.navigateSection);
    }

    // 2. Explicit Whiteboard Control ONLY
    if (res.whiteboardAction === 'open') {
      if (res.whiteboard && res.whiteboard.title) {
        setWhiteboardPayload(res.whiteboard);
      }
      setWhiteboardOpen(true);
    } else if (res.whiteboardAction === 'close') {
      setWhiteboardOpen(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col text-slate-900">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigateSection}
        xp={progress.xp}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-28">
        {inLesson ? (
          <LessonView
            subtopic={currentSubtopic}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            onSelectSubtopic={(id) => handleOpenSubtopic(id, 'kefahaman')}
            onBackToContents={() => handleNavigateSection('kandungan')}
            progress={progress}
            onRecordQuiz={handleRecordQuiz}
            onCompleteDrill={handleCompleteDrill}
            onCompleteKbat={handleCompleteKbat}
            onToggleCompleteSubtopic={handleToggleCompleteSubtopic}
          />
        ) : activeSection === 'utama' ? (
          <HomeView
            progress={progress}
            onStartLearning={() => handleOpenSubtopic(progress.lastSubtopicId || '1.1', 'kefahaman')}
            onNavigate={handleNavigateSection}
            onOpenSubtopicTab={(id, tab) => handleOpenSubtopic(id, tab)}
          />
        ) : activeSection === 'kandungan' ? (
          <ContentListView
            completedSubtopics={progress.completedSubtopics}
            onSelectSubtopic={(id) => handleOpenSubtopic(id, 'kefahaman')}
          />
        ) : activeSection === 'penerokaan' ? (
          <PenerokaanLabView />
        ) : activeSection === 'kemajuan' ? (
          <ProgressView
            progress={progress}
            onResetProgress={handleResetProgress}
            onOpenSubtopic={(id) => handleOpenSubtopic(id, 'kefahaman')}
          />
        ) : (
          <HelpView />
        )}
      </main>

      <CentralWhiteboard
        isOpen={whiteboardOpen}
        payload={whiteboardPayload}
        onClose={() => setWhiteboardOpen(false)}
      />

      <FloatingGuruAI
        currentSection={activeSection}
        currentSubtopicId={activeSubtopicId}
        currentTab={activeTab}
        inLesson={inLesson}
        onTutorActions={handleTutorActions}
        onToggleWhiteboard={() => setWhiteboardOpen((v) => !v)}
        whiteboardOpen={whiteboardOpen}
      />
    </div>
  );
}
