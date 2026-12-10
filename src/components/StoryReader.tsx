import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  FileDown,
  Volume2,
  X,
} from 'lucide-react';
import {
  QuizResult,
  RewriteSubmission,
  Story,
  UserProgress,
  VocabItem,
} from '../types/story';
import { StoryIllustration } from './StoryIllustration';
import { AudioPlayerBar } from './AudioPlayerBar';
import { ComprehensionPanel } from './ComprehensionPanel';
import { VocabDiscoveryPanel } from './VocabDiscoveryPanel';
import { StoryRewritePanel } from './StoryRewritePanel';
import { speakSingleWord, useSpeechNarration } from '../hooks/useSpeechNarration';
import { exportStoryAsPdf } from '../utils/exportStoryPdf';

interface StoryReaderProps {
  story: Story;
  totalStories: number;
  totalVocabCount: number;
  progress: UserProgress;
  onBackToLibrary: () => void;
  onSelectStory: (storyId: number) => void;
  onUpdateWpm: (wpm: number) => void;
  onToggleCompleteStory: (storyId: number) => void;
  onSubmitQuiz: (storyId: number, result: QuizResult) => void;
  onToggleSaveWord: (word: string) => void;
  onDiscoverWords: (words: string[]) => void;
  onCompleteVocabTask: (storyId: number) => void;
  onSaveRewrite: (storyId: number, submission: RewriteSubmission) => void;
}

type ReaderTab = 'story' | 'comprehension' | 'vocabulary' | 'rewrite';

export const StoryReader: React.FC<StoryReaderProps> = ({
  story,
  totalStories,
  totalVocabCount,
  progress,
  onBackToLibrary,
  onSelectStory,
  onUpdateWpm,
  onToggleCompleteStory,
  onSubmitQuiz,
  onToggleSaveWord,
  onDiscoverWords,
  onCompleteVocabTask,
  onSaveRewrite,
}) => {
  const [activeTab, setActiveTab] = useState<ReaderTab>('story');
  const [textSize, setTextSize] = useState<'standard' | 'large'>('standard');
  const [selectedVocab, setSelectedVocab] = useState<VocabItem | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const illustrationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveTab('story');
    setSelectedVocab(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [story.id]);

  const narration = useSpeechNarration({
    paragraphs: story.paragraphs,
    wpm: progress.preferredWpm,
  });

  const handleWpmChange = (newWpm: number) => {
    onUpdateWpm(newWpm);
    narration.applyWpmChange();
  };

  // Lookup map from lowercase target word -> VocabItem
  const vocabLookup = useMemo(() => {
    const map = new Map<string, VocabItem>();
    for (const item of story.vocabulary) {
      map.set(item.word.toLowerCase(), item);
    }
    return map;
  }, [story.vocabulary]);

  const isStoryCompleted = progress.completedStories.includes(story.id);
  const quizResult = progress.quizResults[story.id];
  const vocabDone = progress.vocabCompletedStories.includes(story.id);
  const rewriteSubmission = progress.storyRewrites[story.id];

  const handleInspectVocab = (item: VocabItem) => {
    setSelectedVocab(item);
    onDiscoverWords([item.word]);
  };

  const renderParagraphTokens = (paragraph: string, pIndex: number) => {
    const tokens = paragraph.trim().split(/\s+/);
    return tokens.map((token, wIndex) => {
      const cleaned = token.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, '').toLowerCase();
      const matchedVocab = vocabLookup.get(cleaned);
      const isSpokenWord =
        (narration.isPlaying || narration.isPaused) &&
        narration.activeParagraphIndex === pIndex &&
        narration.activeWordInParagraph === wIndex;

      if (matchedVocab) {
        return (
          <React.Fragment key={`${pIndex}-${wIndex}`}>
            <button
              type="button"
              onClick={() => handleInspectVocab(matchedVocab)}
              className={`inline font-inherit underline decoration-blue-600/70 decoration-dotted underline-offset-4 hover:bg-blue-50 hover:text-blue-900 rounded px-0.5 transition-colors cursor-pointer ${
                isSpokenWord ? 'bg-blue-100 text-blue-950' : ''
              }`}
              title={`Click to view meaning of "${matchedVocab.word}"`}
            >
              {token}
            </button>{' '}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={`${pIndex}-${wIndex}`}>
          <span
            className={
              isSpokenWord
                ? 'bg-blue-100 text-blue-950 rounded px-0.5 transition-colors'
                : undefined
            }
          >
            {token}
          </span>{' '}
        </React.Fragment>
      );
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Breadcrumb & Prev/Next */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            narration.stop();
            onBackToLibrary();
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All 15 Stories</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={story.id <= 1}
            onClick={() => {
              narration.stop();
              onSelectStory(story.id - 1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>
          <span className="text-xs font-mono tabular-nums text-slate-500 px-2">
            {story.number} / {String(totalStories).padStart(2, '0')}
          </span>
          <button
            type="button"
            disabled={story.id >= totalStories}
            onClick={() => {
              narration.stop();
              onSelectStory(story.id + 1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Story Title & Plate Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono tabular-nums font-medium text-slate-700">
                Story {story.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{story.origin}</span>
              <span aria-hidden="true">·</span>
              <span>MYP {story.mypPhase}</span>
              <span aria-hidden="true">·</span>
              <span>CEFR {story.cefrLevel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {story.wordCount} words
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              {story.title}
            </h1>

            <p className="text-base text-slate-600 leading-relaxed">
              {story.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="text-xs text-slate-500">
              Theme: <span className="font-medium text-slate-700">{story.theme}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isExportingPdf}
                onClick={async () => {
                  setIsExportingPdf(true);
                  try {
                    await exportStoryAsPdf(
                      story,
                      progress,
                      totalStories,
                      totalVocabCount,
                      illustrationRef.current
                    );
                  } finally {
                    setIsExportingPdf(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <FileDown className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>{isExportingPdf ? 'Saving PDF...' : 'Save as PDF'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleCompleteStory(story.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isStoryCompleted
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isStoryCompleted ? 'Marked as Read' : 'Mark Story Read'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div ref={illustrationRef} className="lg:col-span-6 flex flex-col">
          <StoryIllustration
            story={story}
            className="rounded-xl w-full lg:h-full"
            aspectClass="aspect-[4/3] lg:min-h-[270px]"
          />
          <p className="text-xs text-slate-500 italic mt-2.5">
            {story.illustrationCaption}
          </p>
        </div>
      </header>

      {/* Audio Narration & WPM Bar */}
      <AudioPlayerBar
        wpm={progress.preferredWpm}
        onWpmChange={handleWpmChange}
        totalWords={narration.totalWords}
        isPlaying={narration.isPlaying}
        isPaused={narration.isPaused}
        pacerOnly={narration.pacerOnly}
        speechSupported={narration.speechSupported}
        voices={narration.voices}
        selectedVoiceURI={narration.selectedVoiceURI}
        onVoiceChange={narration.setSelectedVoiceURI}
        onTogglePlayPause={narration.togglePlayPause}
        onStop={narration.stop}
        onTogglePacerOnly={() => {
          narration.stop();
          narration.setPacerOnly(!narration.pacerOnly);
        }}
        progressRatio={narration.progressRatio}
      />

      {/* Section Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div
          role="tablist"
          aria-label="Story activity sections"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'story'}
            onClick={() => setActiveTab('story')}
            className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'story'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            01. Read Story
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'comprehension'}
            onClick={() => setActiveTab('comprehension')}
            className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'comprehension'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            02. Comprehension Check
            {quizResult && (
              <span className="ml-1.5 font-mono text-xs text-emerald-700">
                ({quizResult.score}/{quizResult.total})
              </span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vocabulary'}
            onClick={() => setActiveTab('vocabulary')}
            className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'vocabulary'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            03. New Vocab Discovery
            {vocabDone && (
              <span className="ml-1.5 text-xs text-emerald-700">✓</span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rewrite'}
            onClick={() => setActiveTab('rewrite')}
            className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'rewrite'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            04. Story Rewrite
            {rewriteSubmission?.submitted && (
              <span className="ml-1.5 text-xs text-emerald-700">✓</span>
            )}
          </button>
        </div>

        {activeTab === 'story' && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Text Size:</span>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setTextSize('standard')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  textSize === 'standard'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => setTextSize('large')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  textSize === 'large'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Large
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tab 1: Story Reading Sheet */}
      {activeTab === 'story' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
            <p className="text-xs text-slate-500 border-b border-slate-100 pb-3">
              Tip: Click any dotted-underlined word to see its meaning and hear pronunciation, or press the speaker icon beside any paragraph to listen from there.
            </p>

            <div
              className={`space-y-6 text-slate-800 ${
                textSize === 'large'
                  ? 'text-lg sm:text-xl leading-[1.85]'
                  : 'text-base sm:text-[17px] leading-[1.8]'
              }`}
            >
              {story.paragraphs.map((paragraph, pIdx) => (
                <div key={pIdx} className="group flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => narration.playFrom(pIdx, 0)}
                    aria-label={`Listen starting from paragraph ${pIdx + 1}`}
                    title={`Listen from paragraph ${pIdx + 1}`}
                    className={`mt-1.5 p-1.5 rounded-md border transition-colors shrink-0 cursor-pointer ${
                      narration.isPlaying &&
                      narration.activeParagraphIndex === pIdx
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-transparent text-slate-400 hover:border-slate-200 hover:bg-slate-50 hover:text-blue-700'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="flex-1">{renderParagraphTokens(paragraph, pIdx)}</p>
                </div>
              ))}
            </div>

            {/* Takeaway Footer */}
            <div className="pt-6 border-t border-slate-200 space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-5 py-4">
                <div className="text-xs font-medium text-slate-500 mb-1">
                  Story Takeaway
                </div>
                <p className="text-sm sm:text-base font-medium text-slate-900">
                  {story.moralOrTakeaway}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!isStoryCompleted) onToggleCompleteStory(story.id);
                    setActiveTab('comprehension');
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Next: Comprehension Check</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('vocabulary');
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Explore New Vocabulary</span>
                </button>
              </div>
            </div>
          </article>

          {/* Right Sidebar: Inline Word Gloss & Story Target Words */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-6">
            {selectedVocab ? (
              <div className="bg-white border border-blue-200 rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-500">
                      Word Gloss · {selectedVocab.partOfSpeech} · CEFR{' '}
                      {selectedVocab.cefr}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
                      {selectedVocab.word}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedVocab(null)}
                    aria-label="Close word definition"
                    className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed">
                  {selectedVocab.definition}
                </p>

                <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 italic">
                  "{selectedVocab.storySentence}"
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      speakSingleWord(selectedVocab.word, narration.selectedVoice)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span>Hear Word</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSaveWord(selectedVocab.word)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      progress.savedWords.includes(selectedVocab.word)
                        ? 'border-blue-200 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {progress.savedWords.includes(selectedVocab.word) ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Saved</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Save Word</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Target Words in This Story
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Click any dotted-underlined word inside the text—or select a word below—to inspect its meaning and pronunciation.
                </p>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  6 Key Words ({story.cefrLevel})
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('vocabulary')}
                  className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                >
                  Open Task
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {story.vocabulary.map((item) => {
                  const isActive = selectedVocab?.word === item.word;
                  return (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => handleInspectVocab(item)}
                      className={`w-full py-2.5 px-2 text-left flex items-center justify-between gap-2 rounded-md transition-colors cursor-pointer ${
                        isActive ? 'bg-blue-50 text-blue-950' : 'hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-sm font-medium text-slate-900">
                        {item.word}
                      </span>
                      <span className="text-xs text-slate-500">
                        {item.partOfSpeech} · {item.cefr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Tab 2: Comprehension Check */}
      {activeTab === 'comprehension' && (
        <ComprehensionPanel
          story={story}
          savedResult={quizResult}
          onSubmitResult={onSubmitQuiz}
          onGoToVocab={() => {
            setActiveTab('vocabulary');
            window.scrollTo({ top: 320, behavior: 'smooth' });
          }}
        />
      )}

      {/* Tab 3: New Vocab Discovery */}
      {activeTab === 'vocabulary' && (
        <VocabDiscoveryPanel
          story={story}
          savedWords={progress.savedWords}
          isCompleted={vocabDone}
          onToggleSaveWord={onToggleSaveWord}
          onDiscoverWords={onDiscoverWords}
          onCompleteVocabTask={onCompleteVocabTask}
          onGoToRewrite={() => {
            setActiveTab('rewrite');
            window.scrollTo({ top: 320, behavior: 'smooth' });
          }}
        />
      )}

      {/* Tab 4: Story Rewrite (150-200 Words) */}
      {activeTab === 'rewrite' && (
        <StoryRewritePanel
          story={story}
          savedRewrite={rewriteSubmission}
          onSaveRewrite={onSaveRewrite}
          onExportPdf={() =>
            exportStoryAsPdf(
              story,
              progress,
              totalStories,
              totalVocabCount,
              illustrationRef.current
            )
          }
        />
      )}
    </div>
  );
};
