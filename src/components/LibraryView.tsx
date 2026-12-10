import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, FileDown, Search } from 'lucide-react';
import { Story, UserProgress } from '../types/story';
import { StoryIllustration } from './StoryIllustration';
import { exportStoryAsPdf } from '../utils/exportStoryPdf';

interface LibraryViewProps {
  stories: Story[];
  progress: UserProgress;
  onOpenStory: (storyId: number) => void;
  onOpenVocabBank: () => void;
  onChangeName: () => void;
}

type FilterTab = 'all' | 'phase1' | 'phase2' | 'completed' | 'unread';

export const LibraryView: React.FC<LibraryViewProps> = ({
  stories,
  progress,
  onOpenStory,
  onOpenVocabBank,
  onChangeName,
}) => {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [exportingId, setExportingId] = useState<number | null>(null);

  const filteredStories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((story) => {
      if (filter === 'phase1' && story.mypPhase !== 'Phase 1') return false;
      if (filter === 'phase2' && story.mypPhase !== 'Phase 2') return false;
      if (
        filter === 'completed' &&
        !progress.completedStories.includes(story.id)
      ) {
        return false;
      }
      if (
        filter === 'unread' &&
        progress.completedStories.includes(story.id)
      ) {
        return false;
      }

      if (!q) return true;
      return (
        story.title.toLowerCase().includes(q) ||
        story.theme.toLowerCase().includes(q) ||
        story.origin.toLowerCase().includes(q)
      );
    });
  }, [stories, filter, query, progress.completedStories]);

  const quizEntries = Object.values(progress.quizResults);
  const avgQuizPct =
    quizEntries.length > 0
      ? Math.round(
          (quizEntries.reduce((sum, r) => sum + r.score / r.total, 0) /
            quizEntries.length) *
            100
        )
      : null;

  const totalVocabCount = stories.reduce(
    (sum, s) => sum + s.vocabulary.length,
    0
  );

  const featuredStory =
    stories.find((s) => s.id === progress.lastStoryId) || stories[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
              <span>MYP Language Acquisition · Phase 1–2 · CEFR A2–B1</span>
              <span className="inline-flex items-center gap-2">
                <span>
                  Reader: <strong className="text-slate-800">{progress.studentName}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onChangeName}
                  className="text-blue-700 hover:underline cursor-pointer"
                >
                  Change Name
                </button>
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.12]">
              Fifteen Classic English Stories for Guided Reading
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Read adapted literary classics from Aesop, Oscar Wilde, Dickens, and Arthur Conan Doyle. Every story includes adjustable WPM audio narration, interactive vocabulary discovery, and comprehension checks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenStory(featuredStory.id)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {progress.lastStoryId
                  ? `Continue Story ${featuredStory.number}`
                  : 'Start Story 01'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenVocabBank}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore 90-Word Bank</span>
            </button>
          </div>
        </div>

        {/* Featured Story Plate */}
        <div
          onClick={() => onOpenStory(featuredStory.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenStory(featuredStory.id);
            }
          }}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors cursor-pointer group"
        >
          <StoryIllustration
            story={featuredStory}
            className="rounded-lg w-full lg:flex-1"
            aspectClass="aspect-[4/3]"
          />
          <div className="px-1 pb-1 space-y-1">
            <div className="text-xs text-slate-500">
              {progress.lastStoryId ? 'Recently Opened' : 'Featured Opening Tale'} ·{' '}
              Story {featuredStory.number} · CEFR {featuredStory.cefrLevel}
            </div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                {featuredStory.title}
              </h2>
              <ArrowRight
                className="w-4 h-4 text-slate-400 group-hover:text-blue-700 shrink-0 transition-colors"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Summary Strip */}
      <section
        aria-label="Reading progress summary"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Stories Completed</div>
          <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {progress.completedStories.length} / {stories.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Comprehension Average</div>
          <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {avgQuizPct !== null ? `${avgQuizPct}%` : '—'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Words Discovered</div>
          <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {progress.discoveredWords.length} / {totalVocabCount}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Audio Reading Pace</div>
          <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {progress.preferredWpm} WPM
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: 'all', label: 'All 15 Stories' },
                { id: 'phase1', label: 'Phase 1 (A2)' },
                { id: 'phase2', label: 'Phase 2 (A2+–B1)' },
                { id: 'completed', label: 'Completed' },
                { id: 'unread', label: 'Unread' },
              ] as { id: FilterTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, theme, or author..."
              aria-label="Search stories"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* 15 Stories Catalog Grid */}
        {filteredStories.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
            <p className="text-base font-medium text-slate-900">
              No stories match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Show All 15 Stories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => {
              const isRead = progress.completedStories.includes(story.id);
              const quiz = progress.quizResults[story.id];
              const vocabDone = progress.vocabCompletedStories.includes(
                story.id
              );
              const rewriteDone = Boolean(
                progress.storyRewrites?.[story.id]?.submitted
              );

              return (
                <article
                  key={story.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onOpenStory(story.id)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <StoryIllustration
                      story={story}
                      className="border-0 border-b border-slate-200"
                      aspectClass="aspect-[4/3]"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span className="font-mono tabular-nums font-medium text-slate-700">
                          {story.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{story.origin}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.mypPhase}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.cefrLevel}</span>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-slate-900 leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenStory(story.id)}
                          className="text-left hover:text-blue-700 transition-colors cursor-pointer"
                        >
                          {story.title}
                        </button>
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {story.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="text-xs text-slate-500 flex items-center gap-2">
                        {isRead ? (
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                            <CheckCircle2
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                            <span>Read</span>
                          </span>
                        ) : (
                          <span>{story.theme}</span>
                        )}
                        {quiz && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums text-slate-700">
                              Quiz {quiz.score}/{quiz.total}
                            </span>
                          </>
                        )}
                        {vocabDone && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-700">Vocab Done</span>
                          </>
                        )}
                        {rewriteDone && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-700">Rewrite Done</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          disabled={exportingId === story.id}
                          onClick={async (e) => {
                            const cardEl = e.currentTarget.closest('article');
                            setExportingId(story.id);
                            try {
                              await exportStoryAsPdf(
                                story,
                                progress,
                                stories.length,
                                totalVocabCount,
                                cardEl
                              );
                            } finally {
                              setExportingId(null);
                            }
                          }}
                          aria-label={`Save ${story.title} as PDF`}
                          title="Save as PDF (Story, Quiz, Vocab & Progress)"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                        >
                          <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{exportingId === story.id ? 'Saving...' : 'PDF'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenStory(story.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Read</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
