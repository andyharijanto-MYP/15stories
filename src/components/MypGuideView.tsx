import React from 'react';
import { ArrowRight } from 'lucide-react';

interface MypGuideViewProps {
  onStartReading: () => void;
}

export const MypGuideView: React.FC<MypGuideViewProps> = ({ onStartReading }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="space-y-3">
        <div className="text-xs font-medium text-slate-500">
          Curriculum Alignment · IB MYP Language Acquisition
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900">
          Guide for Phase 1–2 (CEFR A2–B1) Learners
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Folio & Fable bridges classic English literature and accessible language acquisition through graded reading passages, calibrated audio speed, and scaffolded post-reading tasks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            01. MYP Phase & CEFR Progression
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Stories 01–06 and 10 are crafted for <strong className="text-slate-900">MYP Phase 1 (CEFR A2 to A2+)</strong> using clear sentence structures, high-frequency everyday verbs, and concrete fables.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Stories 07–09 and 11–15 transition smoothly into <strong className="text-slate-900">MYP Phase 2 (CEFR A2+ to B1)</strong>, introducing richer descriptive adverbs, dialogue, and inference questions.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            02. Recommended WPM Audio Pacing
          </h2>
          <ul className="text-sm text-slate-600 space-y-2 leading-relaxed">
            <li>
              <span className="font-mono text-slate-900 font-medium">90–115 WPM:</span>{' '}
              Ideal for first-time listening, phonetic clarity, and reading aloud alongside the narrator.
            </li>
            <li>
              <span className="font-mono text-slate-900 font-medium">130–145 WPM:</span>{' '}
              Natural conversational English pace for Phase 2 comprehension.
            </li>
            <li>
              <span className="font-mono text-slate-900 font-medium">160–175 WPM:</span>{' '}
              Fluency challenge for second readings and scanning practice.
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            03. Comprehension Check Structure
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Each story concludes with 4 structured comprehension items: literal detail recall, True/False evidence checking, and MYP-aligned reading inference—with immediate written explanations for every answer.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            04. Vocabulary Discovery Cycle
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every story highlights 6 target words directly inside the narrative. Learners click words in context for instant glosses, complete a Context Detective matching task with optional story clues, and apply each word in a Sentence Builder task.
          </p>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onStartReading}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          <span>Return to Story Library</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
