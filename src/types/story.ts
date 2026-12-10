export type MypPhase = 'Phase 1' | 'Phase 2';
export type CefrLevel = 'A2' | 'A2+' | 'B1';

export interface VocabItem {
  word: string;
  partOfSpeech: string;
  cefr: CefrLevel;
  definition: string;
  contextClue: string;
  storySentence: string;
  clozeSentence: string;
  clozeAnswer: string;
}

export interface ComprehensionQuestion {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'inference';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Story {
  id: number;
  number: string;
  slug: string;
  title: string;
  origin: string;
  theme: string;
  mypPhase: MypPhase;
  cefrLevel: CefrLevel;
  wordCount: number;
  illustrationPath?: string;
  illustrationKey: string;
  illustrationCaption: string;
  summary: string;
  paragraphs: string[];
  moralOrTakeaway: string;
  vocabulary: VocabItem[];
  questions: ComprehensionQuestion[];
}

export interface QuizResult {
  score: number;
  total: number;
  answers: Record<string, number>;
}

export interface RewriteSubmission {
  text: string;
  wordCount: number;
  submitted: boolean;
  updatedAt: string;
}

export interface UserProgress {
  studentName: string;
  completedStories: number[];
  quizResults: Record<number, QuizResult>;
  vocabCompletedStories: number[];
  storyRewrites: Record<number, RewriteSubmission>;
  discoveredWords: string[];
  savedWords: string[];
  lastStoryId: number | null;
  preferredWpm: number;
}
