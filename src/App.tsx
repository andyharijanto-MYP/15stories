/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { STORIES } from './data/stories';
import { QuizResult, RewriteSubmission, UserProgress } from './types/story';
import { LibraryView } from './components/LibraryView';
import { StoryReader } from './components/StoryReader';
import { VocabBankView } from './components/VocabBankView';
import { ProgressView } from './components/ProgressView';
import { MypGuideView } from './components/MypGuideView';
import { StudentNameGate } from './components/StudentNameGate';

type AppView = 'library' | 'reader' | 'vocab' | 'progress' | 'guide';

const STORAGE_KEY = 'folio_fable_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  studentName: '',
  completedStories: [],
  quizResults: {},
  vocabCompletedStories: [],
  storyRewrites: {},
  discoveredWords: [],
  savedWords: [],
  lastStoryId: null,
  preferredWpm: 115,
};

function createFreshProgress(): UserProgress {
  return {
    ...DEFAULT_PROGRESS,
    completedStories: [],
    quizResults: {},
    vocabCompletedStories: [],
    storyRewrites: {},
    discoveredWords: [],
    savedWords: [],
  };
}

export default function App() {
  const [view, setView] = useState<AppView>('library');
  const [activeStoryId, setActiveStoryId] = useState<number>(1);
  const [progress, setProgress] = useState<UserProgress>(createFreshProgress);
  const [showNamePage, setShowNamePage] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const activeStory =
    STORIES.find((s) => s.id === activeStoryId) || STORIES[0];

  const handleOpenStory = (storyId: number) => {
    setActiveStoryId(storyId);
    setView('reader');
    setProgress((prev) => ({
      ...prev,
      lastStoryId: storyId,
    }));
  };

  const handleUpdateWpm = (wpm: number) => {
    setProgress((prev) => ({
      ...prev,
      preferredWpm: wpm,
    }));
  };

  const handleToggleCompleteStory = (storyId: number) => {
    setProgress((prev) => {
      const exists = prev.completedStories.includes(storyId);
      return {
        ...prev,
        completedStories: exists
          ? prev.completedStories.filter((id) => id !== storyId)
          : [...prev.completedStories, storyId],
      };
    });
  };

  const handleSubmitQuiz = (storyId: number, result: QuizResult) => {
    setProgress((prev) => ({
      ...prev,
      completedStories: prev.completedStories.includes(storyId)
        ? prev.completedStories
        : [...prev.completedStories, storyId],
      quizResults: {
        ...prev.quizResults,
        [storyId]: result,
      },
    }));
  };

  const handleToggleSaveWord = (word: string) => {
    setProgress((prev) => {
      const exists = prev.savedWords.includes(word);
      return {
        ...prev,
        savedWords: exists
          ? prev.savedWords.filter((w) => w !== word)
          : [...prev.savedWords, word],
        discoveredWords: prev.discoveredWords.includes(word)
          ? prev.discoveredWords
          : [...prev.discoveredWords, word],
      };
    });
  };

  const handleDiscoverWords = (words: string[]) => {
    setProgress((prev) => {
      const merged = Array.from(new Set([...prev.discoveredWords, ...words]));
      return {
        ...prev,
        discoveredWords: merged,
      };
    });
  };

  const handleCompleteVocabTask = (storyId: number) => {
    setProgress((prev) => ({
      ...prev,
      vocabCompletedStories: prev.vocabCompletedStories.includes(storyId)
        ? prev.vocabCompletedStories
        : [...prev.vocabCompletedStories, storyId],
    }));
  };

  const handleSaveRewrite = (storyId: number, submission: RewriteSubmission) => {
    setProgress((prev) => ({
      ...prev,
      storyRewrites: {
        ...prev.storyRewrites,
        [storyId]: submission,
      },
    }));
  };

  const handleResetProgress = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      studentName: prev.studentName,
    }));
  };

  const handleSetStudentName = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setProgress((prev) => ({
      ...prev,
      studentName: trimmed,
    }));
  };

  if (!progress.studentName.trim() || showNamePage) {
    return (
      <StudentNameGate
        initialName={progress.studentName}
        onSubmitName={(name) => {
          handleSetStudentName(name);
          setShowNamePage(false);
        }}
        onCancel={
          progress.studentName.trim() ? () => setShowNamePage(false) : undefined
        }
        onStartFresh={
          progress.studentName.trim()
            ? () => {
                setProgress(createFreshProgress());
                setView('library');
                setShowNamePage(true);
              }
            : undefined
        }
      />
    );
  }

  const ctaStoryId = progress.lastStoryId || 1;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Zone 1 Wordmark — Zone 2 Concise Nav Links — Zone 3 Primary CTA */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setView('library')}
            className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Folio &amp; Fable
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setView('library')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'library'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-blue-700'
                  : ''
              }`}
            >
              Library
            </button>
            <button
              type="button"
              onClick={() => setView('vocab')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'vocab'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-blue-700'
                  : ''
              }`}
            >
              Vocabulary
            </button>
            <button
              type="button"
              onClick={() => setView('progress')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'progress'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-blue-700'
                  : ''
              }`}
            >
              Progress
            </button>
            <button
              type="button"
              onClick={() => setView('guide')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'guide'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-blue-700'
                  : ''
              }`}
            >
              MYP Guide
            </button>
            <button
              type="button"
              onClick={() => setShowNamePage(true)}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Change Name
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleOpenStory(ctaStoryId)}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {progress.lastStoryId ? 'Continue Reading' : 'Start Reading'}
            </button>
          </div>
        </div>

        {/* Mobile compact nav row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto text-xs font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => setView('library')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              view === 'library' ? 'text-blue-700 font-semibold' : ''
            }`}
          >
            Library
          </button>
          <button
            type="button"
            onClick={() => setView('vocab')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              view === 'vocab' ? 'text-blue-700 font-semibold' : ''
            }`}
          >
            Vocabulary
          </button>
          <button
            type="button"
            onClick={() => setView('progress')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              view === 'progress' ? 'text-blue-700 font-semibold' : ''
            }`}
          >
            Progress
          </button>
          <button
            type="button"
            onClick={() => setView('guide')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              view === 'guide' ? 'text-blue-700 font-semibold' : ''
            }`}
          >
            MYP Guide
          </button>
          <button
            type="button"
            onClick={() => setShowNamePage(true)}
            className="px-2 py-1 whitespace-nowrap shrink-0"
          >
            Change Name
          </button>
        </nav>
      </header>

      <main className="flex-1">
        {view === 'library' && (
          <LibraryView
            stories={STORIES}
            progress={progress}
            onOpenStory={handleOpenStory}
            onOpenVocabBank={() => setView('vocab')}
            onChangeName={() => setShowNamePage(true)}
          />
        )}

        {view === 'reader' && (
          <StoryReader
            story={activeStory}
            totalStories={STORIES.length}
            totalVocabCount={STORIES.reduce(
              (sum, s) => sum + s.vocabulary.length,
              0
            )}
            progress={progress}
            onBackToLibrary={() => setView('library')}
            onSelectStory={handleOpenStory}
            onUpdateWpm={handleUpdateWpm}
            onToggleCompleteStory={handleToggleCompleteStory}
            onSubmitQuiz={handleSubmitQuiz}
            onToggleSaveWord={handleToggleSaveWord}
            onDiscoverWords={handleDiscoverWords}
            onCompleteVocabTask={handleCompleteVocabTask}
            onSaveRewrite={handleSaveRewrite}
          />
        )}

        {view === 'vocab' && (
          <VocabBankView
            stories={STORIES}
            progress={progress}
            onToggleSaveWord={handleToggleSaveWord}
            onOpenStory={handleOpenStory}
          />
        )}

        {view === 'progress' && (
          <ProgressView
            stories={STORIES}
            progress={progress}
            onOpenStory={handleOpenStory}
            onResetProgress={handleResetProgress}
            onUpdateStudentName={handleSetStudentName}
            onReturnToFirstPage={() => setShowNamePage(true)}
          />
        )}

        {view === 'guide' && (
          <MypGuideView onStartReading={() => setView('library')} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            Folio &amp; Fable · 15 Classic English Stories for MYP Language Acquisition (Phase 1–2 · CEFR A2–B1)
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setView('library')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Library
            </button>
            <button
              type="button"
              onClick={() => setView('vocab')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Vocabulary Bank
            </button>
            <button
              type="button"
              onClick={() => setView('guide')}
              className="hover:text-slate-900 cursor-pointer"
            >
              MYP Guide
            </button>
            <button
              type="button"
              onClick={() => setShowNamePage(true)}
              className="hover:text-slate-900 cursor-pointer"
            >
              First Page / Change Name
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
