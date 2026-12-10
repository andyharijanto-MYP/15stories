import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  FileDown,
  Save,
} from 'lucide-react';
import { RewriteSubmission, Story } from '../types/story';

interface StoryRewritePanelProps {
  story: Story;
  savedRewrite?: RewriteSubmission;
  onSaveRewrite: (storyId: number, submission: RewriteSubmission) => void;
  onExportPdf?: () => Promise<void>;
}

const MIN_WORDS = 150;
const MAX_WORDS = 200;

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export const StoryRewritePanel: React.FC<StoryRewritePanelProps> = ({
  story,
  savedRewrite,
  onSaveRewrite,
  onExportPdf,
}) => {
  const [text, setText] = useState(savedRewrite?.text || '');
  const [isEditing, setIsEditing] = useState(!savedRewrite?.submitted);
  const [draftNotice, setDraftNotice] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    setText(savedRewrite?.text || '');
    setIsEditing(!savedRewrite?.submitted);
    setDraftNotice('');
  }, [story.id, savedRewrite]);

  const wordCount = useMemo(() => countWords(text), [text]);
  const isWithinRange = wordCount >= MIN_WORDS && wordCount <= MAX_WORDS;
  const isTooShort = wordCount > 0 && wordCount < MIN_WORDS;
  const isTooLong = wordCount > MAX_WORDS;

  const usedTargetWords = useMemo(() => {
    const tokens = new Set(
      text
        .toLowerCase()
        .split(/\s+/)
        .map((w) => w.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, ''))
        .filter(Boolean)
    );
    return story.vocabulary.filter((v) => tokens.has(v.word.toLowerCase()));
  }, [story.vocabulary, text]);

  const progressPct = Math.min(100, Math.round((wordCount / MAX_WORDS) * 100));

  const handleSaveDraft = () => {
    onSaveRewrite(story.id, {
      text,
      wordCount,
      submitted: false,
      updatedAt: new Date().toISOString(),
    });
    setDraftNotice('Draft saved locally.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isWithinRange) return;
    onSaveRewrite(story.id, {
      text: text.trim(),
      wordCount,
      submitted: true,
      updatedAt: new Date().toISOString(),
    });
    setIsEditing(false);
    setDraftNotice('');
  };

  return (
    <section
      aria-label="Story rewrite task"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Story Rewrite in Your Own Words
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Retell <span className="font-medium text-slate-900">{story.title}</span> using your own English sentences in{' '}
            <span className="font-mono font-medium text-slate-900">
              150–200 words
            </span>
            .
          </p>
        </div>

        <div className="text-sm font-mono tabular-nums">
          {savedRewrite?.submitted && !isEditing ? (
            <span className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Submitted ({savedRewrite.wordCount} words)</span>
            </span>
          ) : (
            <span className="text-slate-700 font-semibold">
              {wordCount} / 150–200 words
            </span>
          )}
        </div>
      </div>

      {/* Writing Checklist & Target Vocab Hints */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-2">
          <h3 className="text-xs font-semibold text-slate-800">
            MYP Retelling Guide
          </h3>
          <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
            <li>01. Introduce the characters and setting in your own words.</li>
            <li>02. Explain the main problem and turning point clearly.</li>
            <li>03. Describe how the story ends and what lesson it teaches.</li>
            <li>04. Stay strictly between 150 and 200 words.</li>
          </ul>
        </div>

        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <h3 className="font-semibold text-slate-800">
              Optional Challenge: Use Story Vocabulary
            </h3>
            <span className="font-mono tabular-nums text-slate-600">
              {usedTargetWords.length}/{story.vocabulary.length} used
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            {story.vocabulary.map((v) => {
              const isUsed = usedTargetWords.some((u) => u.word === v.word);
              return (
                <div
                  key={v.word}
                  className={`px-2.5 py-1.5 rounded-md border flex items-center justify-between gap-1 ${
                    isUsed
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 font-medium'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <span className="truncate">{v.word}</span>
                  {isUsed && (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Editor or Submitted View */}
      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="story-rewrite-textarea"
              className="block text-xs font-semibold text-slate-700"
            >
              Your Retelling (150–200 words)
            </label>
            <textarea
              id="story-rewrite-textarea"
              rows={9}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (draftNotice) setDraftNotice('');
              }}
              placeholder={`Write your own version of "${story.title}" here...`}
              className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm sm:text-base text-slate-900 leading-relaxed placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
            />
          </div>

          {/* Word Count Progress Bar & Explicit Status */}
          <div className="space-y-2">
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden relative">
              <div
                className={`h-full transition-[width] duration-150 ${
                  isWithinRange
                    ? 'bg-emerald-600'
                    : isTooLong
                      ? 'bg-amber-600'
                      : 'bg-blue-700'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                {wordCount === 0 && (
                  <span className="text-slate-500">
                    Start writing — aim for 150 to 200 words.
                  </span>
                )}
                {isTooShort && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                    <AlertCircle className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span>
                      Add {MIN_WORDS - wordCount} more{' '}
                      {MIN_WORDS - wordCount === 1 ? 'word' : 'words'} to reach
                      the 150-word minimum.
                    </span>
                  </span>
                )}
                {isWithinRange && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      Word count is within the 150–200 word target ({wordCount}{' '}
                      words). Ready to submit.
                    </span>
                  </span>
                )}
                {isTooLong && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      Over the 200-word limit by {wordCount - MAX_WORDS}{' '}
                      {wordCount - MAX_WORDS === 1 ? 'word' : 'words'}. Trim
                      slightly to submit.
                    </span>
                  </span>
                )}
              </div>

              {draftNotice && (
                <span className="text-slate-600 font-medium">{draftNotice}</span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              disabled={wordCount === 0}
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Save Draft</span>
            </button>

            <button
              type="submit"
              disabled={!isWithinRange}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isWithinRange
                  ? 'bg-blue-700 hover:bg-blue-800 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              Submit Rewrite (150–200 Words)
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="border border-emerald-200 bg-emerald-50/40 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-800">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Rewrite Submitted</span>
              </span>
              <span className="font-mono tabular-nums">
                {savedRewrite?.wordCount} words
              </span>
            </div>
            <p className="text-base text-slate-800 leading-relaxed whitespace-pre-wrap">
              {savedRewrite?.text}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4" aria-hidden="true" />
              <span>Edit Rewrite</span>
            </button>

            {onExportPdf && (
              <button
                type="button"
                disabled={isExporting}
                onClick={async () => {
                  setIsExporting(true);
                  try {
                    await onExportPdf();
                  } finally {
                    setIsExporting(false);
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isExporting ? 'Saving PDF...' : 'Save Complete Packet as PDF'}
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
