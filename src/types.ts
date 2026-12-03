export type NavSection = 'utama' | 'kandungan' | 'penerokaan' | 'kemajuan' | 'bantuan';

export type LessonTabId =
  | 'kefahaman'
  | 'penerokaan'
  | 'contoh'
  | 'aplikasi'
  | 'rumusan'
  | 'latihan';

export type TutorLanguage = 'ms' | 'en';

export type WhiteboardVisualType =
  | 'none'
  | 'kkp'
  | 'equilibrium'
  | 'elasticity'
  | 'budget'
  | 'cost_output'
  | 'concept_map'
  | 'image_scene';

export interface WhiteboardPayload {
  title: string;
  summaryPoints: string[];
  formula?: string;
  visualType: WhiteboardVisualType;
  visualConfig?: {
    shiftDirection?: 'right' | 'left' | 'none';
    curveTarget?: 'demand' | 'supply' | 'both';
    elasticityType?: 'elastic' | 'inelastic' | 'unitary';
    sceneKey?: 'daily' | 'market' | 'bank_factory' | 'props';
    labels?: string[];
  };
}

export interface TutorApiResponse {
  reply: string;
  replyLanguage: TutorLanguage;
  navigateSection: NavSection | '';
  navigateSubtopicId: string;
  navigateTab: LessonTabId | '';
  whiteboardAction: 'keep' | 'open' | 'close';
  whiteboard?: WhiteboardPayload;
}

export interface KbatGradeResponse {
  score: number;
  maxMarks: number;
  level: 'Cemerlang' | 'Baik' | 'Sederhana' | 'Perlu Usaha';
  feedback: string;
  matchedPoints: string[];
  missingPoints: string[];
  modelAnswerTip: string;
}

export interface SubtopicData {
  id: string; // e.g., '1.1', '1.2.1', '2.1'
  babId: number;
  code: string;
  title: string;
  shortDesc: string;
  teacherIntro: string;
  studentSummary: string;
  definitionTitle: string;
  definitionText: string;
  breakdownItems: {
    title: string;
    detail: string;
    color: 'rose' | 'violet' | 'sky' | 'amber';
  }[];
  situations: {
    title: string;
    tag: string;
    description: string;
    image: string;
  }[];
  miniInteractive: {
    prompt: string;
    choices: { label: string; result: string }[];
  };
  simulatorKey: string;
  examples: {
    title: string;
    question: string;
    steps: string[];
    answer: string;
    examTip: string;
  }[];
  applications: {
    title: string;
    contextTag: string;
    scenario: string;
    analysisPoints: string[];
    image: string;
  }[];
  conceptMap: {
    center: string;
    branches: { title: string; items: string[] }[];
  };
  formulas: {
    name: string;
    expr: string;
    note: string;
  }[];
  glossary: {
    bm: string;
    bi: string;
    meaning: string;
  }[];
  quizzes: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  calcDrill: {
    prompt: string;
    hint: string;
    expectedValue: string;
    acceptedAnswers: string[];
    explanation: string;
  };
  kbat: {
    scenario: string;
    question: string;
    marks: number;
    rubricPoints: string[];
  };
}

export interface BabData {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  accentTheme: 'indigo' | 'emerald';
  svgKey: 'bab1' | 'bab2';
  subtopics: SubtopicData[];
}

export interface QuizScoreRecord {
  score: number;
  total: number;
  completedAt: string;
}

export interface ProgressState {
  xp: number;
  completedSubtopics: string[];
  quizScores: Record<string, QuizScoreRecord>;
  completedDrills: string[];
  completedKbats: Record<string, { score: number; maxMarks: number }>;
  lastSubtopicId: string;
}
