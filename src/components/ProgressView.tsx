import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileDown, RotateCcw } from 'lucide-react';
import { Story, UserProgress } from '../types/story';
import { exportStoryAsPdf } from '../utils/exportStoryPdf';

interface ProgressViewProps {
  stories: Story[];
  progress: UserProgress;
  onOpenStory: (storyId: number) => void;
  onResetProgress: () => void;
  onUpdateStudentName: (name: string) => void;
  onReturnToFirstPage: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  stories,
  progress,
  onOpenStory,
  onResetProgress,
  onUpdateStudentName,
  onReturnToFirstPage,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [exportingId, setExportingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.studentName);

  const completedCount = progress.completedStories.length;
  const quizCount = Object.keys(progress.quizResults).length;
  const vocabTaskCount = progress.vocabCompletedStories.length;
  const rewriteSubmittedCount = Object.values(
    progress.storyRewrites || {}
  ).filter((r) => r.submitted).length;
  const totalVocabCount = stories.reduce(
    (sum, s) => sum + s.vocabulary.length,
    0
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Student Portfolio · MYP Phase 1–2</span>
            <span aria-hidden="true">·</span>
            {!editingName ? (
              <>
                <span className="text-slate-800 font-semibold">
                  {progress.studentName}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(progress.studentName);
                    setEditingName(true);
                  }}
                  className="text-blue-700 hover:underline cursor-pointer"
                >
                  Edit Name
                </button>
              </>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (draftName.trim().length >= 2) {
                    onUpdateStudentName(draftName.trim());
                    setEditingName(false);
                  }
                }}
                className="inline-flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  aria-label="Edit student name"
                  className="px-2 py-1 rounded border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
                <button
                  type="submit"
                  disabled={draftName.trim().length < 2}
                  className="px-2.5 py-1 rounded bg-blue-700 text-white text-xs font-medium disabled:opacity-50 cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingName(false)}
                  className="px-2 py-1 rounded border border-slate-200 bg-white text-xs text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900">
            Reading & Learning Progress
          </h1>
          <p className="text-base text-slate-600">
            Track your progress across all 15 classic stories, comprehension checks, and vocabulary discovery tasks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onReturnToFirstPage}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to First Page</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-600 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overview Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Stories Read</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {completedCount} / {stories.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Comprehension Quizzes</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {quizCount} / {stories.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Vocab Tasks Finished</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {vocabTaskCount} / {stories.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Rewrites Submitted</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {rewriteSubmittedCount} / {stories.length}
          </div>
        </div>
      </div>

      {/* 15-Story Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                <th className="py-3 px-4">No.</th>
                <th className="py-3 px-4">Story Title</th>
                <th className="py-3 px-4">Level</th>
                <th className="py-3 px-4">Reading</th>
                <th className="py-3 px-4">Comprehension</th>
                <th className="py-3 px-4">Vocab Task</th>
                <th className="py-3 px-4">Rewrite (150–200w)</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {stories.map((story) => {
                const isRead = progress.completedStories.includes(story.id);
                const quiz = progress.quizResults[story.id];
                const vocabDone = progress.vocabCompletedStories.includes(
                  story.id
                );
                const rewrite = progress.storyRewrites?.[story.id];

                return (
                  <tr key={story.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-slate-500">
                      {story.number}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      {story.title}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {story.mypPhase} · {story.cefrLevel}
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      {isRead ? (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Completed</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">Not read</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-xs whitespace-nowrap">
                      {quiz ? (
                        <span className="font-semibold text-slate-900">
                          {quiz.score}/{quiz.total}
                        </span>
                      ) : (
                        <span className="text-slate-400 font-sans">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      {vocabDone ? (
                        <span className="font-medium text-emerald-700">
                          Completed
                        </span>
                      ) : (
                        <span className="text-slate-400">Pending</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      {rewrite?.submitted ? (
                        <span className="font-medium text-emerald-700">
                          Submitted ({rewrite.wordCount}w)
                        </span>
                      ) : rewrite && rewrite.wordCount > 0 ? (
                        <span className="text-amber-700">
                          Draft ({rewrite.wordCount}w)
                        </span>
                      ) : (
                        <span className="text-slate-400">Pending</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          disabled={exportingId === story.id}
                          onClick={async () => {
                            setExportingId(story.id);
                            try {
                              await exportStoryAsPdf(
                                story,
                                progress,
                                stories.length,
                                totalVocabCount
                              );
                            } finally {
                              setExportingId(null);
                            }
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer disabled:opacity-50"
                          title={`Save ${story.title} as PDF`}
                        >
                          <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {exportingId === story.id ? 'Saving...' : 'Save PDF'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenStory(story.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                        >
                          <span>Open</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
