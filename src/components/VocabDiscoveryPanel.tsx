import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Story } from '../types/story';
import { speakSingleWord } from '../hooks/useSpeechNarration';

interface VocabDiscoveryPanelProps {
  story: Story;
  savedWords: string[];
  isCompleted: boolean;
  onToggleSaveWord: (word: string) => void;
  onDiscoverWords: (words: string[]) => void;
  onCompleteVocabTask: (storyId: number) => void;
  onGoToRewrite?: () => void;
}

export const VocabDiscoveryPanel: React.FC<VocabDiscoveryPanelProps> = ({
  story,
  savedWords,
  isCompleted,
  onToggleSaveWord,
  onDiscoverWords,
  onCompleteVocabTask,
  onGoToRewrite,
}) => {
  // Deterministic shuffle of definitions per story so order differs from word bank
  const shuffledDefinitions = useMemo(() => {
    const items = [...story.vocabulary];
    // Simple deterministic rotation + swap based on story.id
    return items.sort((a, b) => {
      const hashA = (a.word.charCodeAt(0) * 7 + story.id * 13) % 97;
      const hashB = (b.word.charCodeAt(0) * 7 + story.id * 13) % 97;
      return hashA - hashB;
    });
  }, [story.id, story.vocabulary]);

  // Task 1: Context Match state (maps definition word -> chosen word string)
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  // Task 2: Cloze sentence state (maps target word -> selected answer)
  const [clozeAnswers, setClozeAnswers] = useState<Record<string, string>>({});
  const [clozeChecked, setClozeChecked] = useState(false);

  useEffect(() => {
    setSelectedWord(null);
    setMatchAnswers({});
    setMatchChecked(false);
    setShowHints({});
    setClozeAnswers({});
    setClozeChecked(false);
  }, [story.id]);

  const wordList = useMemo(
    () => story.vocabulary.map((v) => v.word),
    [story.vocabulary]
  );

  const usedMatchWords = new Set(Object.values(matchAnswers));
  const allMatchesFilled =
    Object.keys(matchAnswers).length === story.vocabulary.length;
  const matchScore = shuffledDefinitions.reduce(
    (sum, item) => sum + (matchAnswers[item.word] === item.word ? 1 : 0),
    0
  );

  const allClozeFilled =
    Object.keys(clozeAnswers).length === story.vocabulary.length;
  const clozeScore = story.vocabulary.reduce(
    (sum, item) => sum + (clozeAnswers[item.word] === item.clozeAnswer ? 1 : 0),
    0
  );

  const handleAssignMatch = (defWordKey: string) => {
    if (matchChecked) return;
    if (selectedWord) {
      setMatchAnswers((prev) => {
        const next = { ...prev };
        // Remove selectedWord if previously placed elsewhere
        for (const key of Object.keys(next)) {
          if (next[key] === selectedWord) {
            delete next[key];
          }
        }
        next[defWordKey] = selectedWord;
        return next;
      });
      setSelectedWord(null);
    } else if (matchAnswers[defWordKey]) {
      // Clicking an already placed definition clears it for easy editing
      setMatchAnswers((prev) => {
        const next = { ...prev };
        delete next[defWordKey];
        return next;
      });
    }
  };

  const handleCheckMatches = () => {
    if (!allMatchesFilled) return;
    setMatchChecked(true);
    onDiscoverWords(wordList);
    if (clozeChecked) {
      onCompleteVocabTask(story.id);
    }
  };

  const handleCheckCloze = () => {
    if (!allClozeFilled) return;
    setClozeChecked(true);
    onDiscoverWords(wordList);
    onCompleteVocabTask(story.id);
  };

  const handleResetAll = () => {
    setSelectedWord(null);
    setMatchAnswers({});
    setMatchChecked(false);
    setClozeAnswers({});
    setClozeChecked(false);
  };

  return (
    <section
      aria-label="New vocabulary discovery tasks"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            New Vocabulary Discovery
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Explore the 6 key words from {story.title}, match each meaning using context clues, and use them in new sentences.
          </p>
        </div>

        {isCompleted && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Task Completed</span>
          </span>
        )}
      </div>

      {/* Stage 1: Target Word Bank & Context Matching */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              01. Context Detective — Match Words to Meanings
            </h3>
            <p className="text-sm text-slate-600">
              Select a word below, then click the matching definition card. Use the story context clue if you need help.
            </p>
          </div>
          {matchChecked && (
            <span className="font-mono tabular-nums text-sm font-semibold text-slate-900">
              Matched: {matchScore}/{story.vocabulary.length}
            </span>
          )}
        </div>

        {/* Selectable Word Bank */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {story.vocabulary.map((item) => {
            const isSelected = selectedWord === item.word;
            const isUsed = usedMatchWords.has(item.word);
            const isSaved = savedWords.includes(item.word);

            return (
              <div
                key={item.word}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border transition-colors ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50 ring-1 ring-blue-700'
                    : isUsed
                      ? 'border-slate-200 bg-slate-100/80 text-slate-500'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  disabled={matchChecked}
                  onClick={() =>
                    setSelectedWord(isSelected ? null : item.word)
                  }
                  className="flex-1 text-left cursor-pointer disabled:cursor-default"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold text-sm text-slate-900">
                      {item.word}
                    </span>
                    <span className="text-xs text-slate-500 italic">
                      {item.partOfSpeech}
                    </span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs font-mono text-slate-500">
                      {item.cefr}
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakSingleWord(item.word)}
                    aria-label={`Hear pronunciation of ${item.word}`}
                    title="Hear pronunciation"
                    className="p-1.5 rounded-md text-slate-500 hover:text-blue-700 hover:bg-white transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSaveWord(item.word)}
                    aria-label={
                      isSaved
                        ? `Remove ${item.word} from Word Bank`
                        : `Save ${item.word} to Word Bank`
                    }
                    title={isSaved ? 'Saved in Word Bank' : 'Save to Word Bank'}
                    className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                      isSaved
                        ? 'text-blue-700 bg-white'
                        : 'text-slate-500 hover:text-blue-700 hover:bg-white'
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
            );
          })}
        </div>

        {/* Definition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shuffledDefinitions.map((item) => {
            const assigned = matchAnswers[item.word];
            const isCorrect = assigned === item.word;
            const hintVisible = Boolean(showHints[item.word]);

            return (
              <div
                key={item.word}
                className={`border rounded-xl p-4 space-y-3 transition-colors ${
                  matchChecked
                    ? isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                    : selectedWord
                      ? 'border-blue-200 bg-white hover:border-blue-500'
                      : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {item.definition}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setShowHints((prev) => ({
                        ...prev,
                        [item.word]: !prev[item.word],
                      }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {hintVisible ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Hide Clue</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Story Clue</span>
                      </>
                    )}
                  </button>
                </div>

                {hintVisible && (
                  <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 space-y-1">
                    <p>
                      <span className="font-semibold text-slate-700">Clue: </span>
                      {item.contextClue}
                    </p>
                    <p className="italic text-slate-600">
                      "{item.storySentence}"
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    disabled={matchChecked}
                    onClick={() => handleAssignMatch(item.word)}
                    className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${
                      assigned
                        ? 'border-slate-300 bg-slate-100 text-slate-900'
                        : selectedWord
                          ? 'border-dashed border-blue-500 bg-blue-50 text-blue-800'
                          : 'border-dashed border-slate-300 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {assigned
                      ? `Selected: ${assigned}`
                      : selectedWord
                        ? `Place "${selectedWord}" here`
                        : 'Select a word above first'}
                  </button>

                  {matchChecked && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Correct</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Answer: {item.word}</span>
                        </>
                      )}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={!allMatchesFilled || matchChecked}
            onClick={handleCheckMatches}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              allMatchesFilled && !matchChecked
                ? 'bg-blue-700 hover:bg-blue-800 text-white cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {matchChecked ? 'Matches Checked' : 'Check Word Matches'}
          </button>
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* Stage 2: Sentence Builder (Cloze) */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              02. Sentence Builder — Use New Words in Context
            </h3>
            <p className="text-sm text-slate-600">
              Choose the word that completes each new sentence accurately.
            </p>
          </div>
          {clozeChecked && (
            <span className="font-mono tabular-nums text-sm font-semibold text-slate-900">
              Score: {clozeScore}/{story.vocabulary.length}
            </span>
          )}
        </div>

        <div className="space-y-3">
          {story.vocabulary.map((item, idx) => {
            const chosen = clozeAnswers[item.word] || '';
            const isCorrect = chosen === item.clozeAnswer;
            const parts = item.clozeSentence.split('____');

            return (
              <div
                key={item.word}
                className={`border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  clozeChecked
                    ? isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <p className="text-sm text-slate-800 leading-relaxed">
                  <span className="font-mono text-xs text-slate-500 mr-2">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  {parts[0]}
                  <select
                    disabled={clozeChecked}
                    value={chosen}
                    onChange={(e) =>
                      setClozeAnswers((prev) => ({
                        ...prev,
                        [item.word]: e.target.value,
                      }))
                    }
                    aria-label={`Choose word for sentence ${idx + 1}`}
                    className="mx-1.5 px-2.5 py-1 rounded-md border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">— choose word —</option>
                    {wordList.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                  {parts[1]}
                </p>

                {clozeChecked && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Use: {item.clozeAnswer}</span>
                      </>
                    )}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          {(matchChecked || clozeChecked) && (
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Vocabulary Tasks</span>
            </button>
          )}

          <div className="ml-auto flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!allClozeFilled || clozeChecked}
              onClick={handleCheckCloze}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                allClozeFilled && !clozeChecked
                  ? 'bg-blue-700 hover:bg-blue-800 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              {clozeChecked ? 'Sentences Checked' : 'Check Sentences'}
            </button>

            {onGoToRewrite && (
              <button
                type="button"
                onClick={onGoToRewrite}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Next: Story Rewrite (150–200 Words)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
