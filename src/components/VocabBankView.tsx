import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Search,
  Volume2,
} from 'lucide-react';
import { Story, UserProgress, VocabItem } from '../types/story';
import { speakSingleWord } from '../hooks/useSpeechNarration';

interface VocabBankViewProps {
  stories: Story[];
  progress: UserProgress;
  onToggleSaveWord: (word: string) => void;
  onOpenStory: (storyId: number) => void;
}

interface IndexedVocab extends VocabItem {
  storyId: number;
  storyNumber: string;
  storyTitle: string;
  mypPhase: string;
}

type VocabFilter = 'all' | 'saved' | 'discovered' | 'phase1' | 'phase2';

export const VocabBankView: React.FC<VocabBankViewProps> = ({
  stories,
  progress,
  onToggleSaveWord,
  onOpenStory,
}) => {
  const [filter, setFilter] = useState<VocabFilter>('all');
  const [query, setQuery] = useState('');

  const allVocab = useMemo<IndexedVocab[]>(() => {
    return stories.flatMap((story) =>
      story.vocabulary.map((v) => ({
        ...v,
        storyId: story.id,
        storyNumber: story.number,
        storyTitle: story.title,
        mypPhase: story.mypPhase,
      }))
    );
  }, [stories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allVocab.filter((item) => {
      if (filter === 'saved' && !progress.savedWords.includes(item.word)) {
        return false;
      }
      if (
        filter === 'discovered' &&
        !progress.discoveredWords.includes(item.word)
      ) {
        return false;
      }
      if (filter === 'phase1' && item.mypPhase !== 'Phase 1') return false;
      if (filter === 'phase2' && item.mypPhase !== 'Phase 2') return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.storyTitle.toLowerCase().includes(q)
      );
    });
  }, [allVocab, filter, progress.discoveredWords, progress.savedWords, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          CEFR A2–B1 Lexicon · {allVocab.length} Target Words
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900">
          Vocabulary Bank
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Review every new word introduced across the 15 classic stories, hear clear pronunciation, and bookmark words you want to practice again.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'all', label: `All (${allVocab.length})` },
              { id: 'saved', label: `Saved (${progress.savedWords.length})` },
              {
                id: 'discovered',
                label: `Discovered (${progress.discoveredWords.length})`,
              },
              { id: 'phase1', label: 'Phase 1' },
              { id: 'phase2', label: 'Phase 2' },
            ] as { id: VocabFilter; label: string }[]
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
            placeholder="Search word or meaning..."
            aria-label="Search vocabulary bank"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <p className="text-base font-medium text-slate-900">
            No words match this filter yet.
          </p>
          <p className="text-sm text-slate-600">
            Open any story and click underlined words or complete the Vocab Discovery Task to build your collection.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isSaved = progress.savedWords.includes(item.word);
            const isDiscovered = progress.discoveredWords.includes(item.word);

            return (
              <div
                key={`${item.storyId}-${item.word}`}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs text-slate-500">
                        {item.partOfSpeech} · CEFR {item.cefr}
                        {isDiscovered ? ' · Discovered' : ''}
                      </div>
                      <h2 className="font-display text-xl font-semibold text-slate-900 mt-0.5">
                        {item.word}
                      </h2>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speakSingleWord(item.word)}
                        aria-label={`Pronounce ${item.word}`}
                        className="p-1.5 rounded-md text-slate-500 hover:text-blue-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSaveWord(item.word)}
                        aria-label={
                          isSaved
                            ? `Remove ${item.word} from saved words`
                            : `Save ${item.word}`
                        }
                        className={`p-1.5 rounded-md cursor-pointer ${
                          isSaved
                            ? 'text-blue-700 bg-blue-50'
                            : 'text-slate-500 hover:text-blue-700 hover:bg-slate-50'
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {item.definition}
                  </p>

                  <p className="text-xs text-slate-500 italic leading-relaxed">
                    "{item.storySentence}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 truncate">
                    Story {item.storyNumber}: {item.storyTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenStory(item.storyId)}
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Open</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
