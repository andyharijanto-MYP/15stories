import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QuizResult, Story } from '../types/story';

interface ComprehensionPanelProps {
  story: Story;
  savedResult?: QuizResult;
  onSubmitResult: (storyId: number, result: QuizResult) => void;
  onGoToVocab: () => void;
}

const TYPE_LABEL: Record<string, string> = {
  'multiple-choice': 'Multiple Choice',
  'true-false': 'True or False',
  inference: 'Reading Inference',
};

export const ComprehensionPanel: React.FC<ComprehensionPanelProps> = ({
  story,
  savedResult,
  onSubmitResult,
  onGoToVocab,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>(
    savedResult?.answers || {}
  );
  const [submitted, setSubmitted] = useState<boolean>(Boolean(savedResult));

  useEffect(() => {
    setAnswers(savedResult?.answers || {});
    setSubmitted(Boolean(savedResult));
  }, [story.id, savedResult]);

  const answeredCount = Object.keys(answers).length;
  const totalCount = story.questions.length;
  const allAnswered = answeredCount === totalCount;

  const score = story.questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleCheck = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    onSubmitResult(story.id, {
      score,
      total: totalCount,
      answers,
    });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section
      aria-label="Reading comprehension questions"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Comprehension Check
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Check your understanding of {story.title} across key details and ideas.
          </p>
        </div>

        <div className="text-sm font-mono tabular-nums text-slate-700">
          {submitted ? (
            <span className="font-semibold text-slate-900">
              Score: {score}/{totalCount} ({Math.round((score / totalCount) * 100)}%)
            </span>
          ) : (
            <span>
              Answered: {answeredCount}/{totalCount}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {story.questions.map((question, idx) => {
          const selected = answers[question.id];
          const isCorrect = selected === question.correctIndex;

          return (
            <div
              key={question.id}
              className="border border-slate-200 rounded-xl p-5 space-y-4 bg-slate-50/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">
                  Question {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{TYPE_LABEL[question.type] || 'Comprehension'}</span>
              </div>

              <p className="text-base font-medium text-slate-900 leading-relaxed">
                {question.prompt}
              </p>

              <div className="space-y-2">
                {question.options.map((option, optIdx) => {
                  const isSelected = selected === optIdx;
                  const isRightOption = optIdx === question.correctIndex;

                  let buttonStyle =
                    'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';
                  if (!submitted && isSelected) {
                    buttonStyle =
                      'border-blue-700 bg-blue-50 text-blue-950 ring-1 ring-blue-700';
                  } else if (submitted) {
                    if (isRightOption) {
                      buttonStyle =
                        'border-emerald-600 bg-emerald-50 text-emerald-950';
                    } else if (isSelected && !isRightOption) {
                      buttonStyle = 'border-rose-600 bg-rose-50 text-rose-950';
                    } else {
                      buttonStyle = 'border-slate-200 bg-white text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(question.id, optIdx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start justify-between gap-3 ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      } ${buttonStyle}`}
                    >
                      <span className="leading-relaxed">
                        <span className="font-mono text-xs mr-2.5 text-slate-500">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {option}
                      </span>

                      {submitted && isRightOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      )}

                      {submitted && isSelected && !isRightOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0 mt-0.5">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Your Choice</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`rounded-lg border px-4 py-3 text-sm ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                      : 'border-amber-200 bg-amber-50/80 text-amber-950'
                  }`}
                >
                  <span className="font-semibold mr-1.5">
                    {isCorrect ? 'Well done:' : 'Explanation:'}
                  </span>
                  {question.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
        {!submitted ? (
          <div className="flex flex-wrap items-center justify-between gap-4 w-full">
            <p className="text-xs text-slate-500">
              {allAnswered
                ? 'All questions answered. Ready to check your score.'
                : `Select an answer for all ${totalCount} questions to check your understanding.`}
            </p>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleCheck}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                allAnswered
                  ? 'bg-blue-700 hover:bg-blue-800 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              Check Understanding
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 w-full">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Try Quiz Again</span>
            </button>

            <button
              type="button"
              onClick={onGoToVocab}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Continue to Vocabulary Discovery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
