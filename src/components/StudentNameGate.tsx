import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface StudentNameGateProps {
  onSubmitName: (name: string) => void;
}

export const StudentNameGate: React.FC<StudentNameGateProps> = ({
  onSubmitName,
}) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError('Please enter your name (at least 2 characters) to continue.');
      return;
    }
    setError('');
    onSubmitName(trimmed);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl p-8 sm:p-10 space-y-6">
        <div className="space-y-2">
          <div className="font-display text-xl font-semibold tracking-tight text-slate-900">
            Folio &amp; Fable
          </div>
          <p className="text-xs font-medium text-slate-500">
            MYP Language Acquisition · Phase 1–2 · CEFR A2–B1
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-100 pt-5">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
            Enter Your Name to Begin Reading
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Access 15 classic English stories with adjustable WPM audio narration, comprehension checks, and vocabulary tasks. Your name will appear on your progress report and any story packets you save as PDF.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="student-name-input"
              className="block text-xs font-semibold text-slate-700"
            >
              Student Name
            </label>
            <input
              id="student-name-input"
              type="text"
              autoFocus
              required
              maxLength={80}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter your full name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
            />
            {error && (
              <p className="text-xs font-medium text-rose-700" role="alert">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <span>Continue to Storybook</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
};
