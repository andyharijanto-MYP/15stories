import React from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerBarProps {
  wpm: number;
  onWpmChange: (newWpm: number) => void;
  totalWords: number;
  isPlaying: boolean;
  isPaused: boolean;
  pacerOnly: boolean;
  speechSupported: boolean;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  onVoiceChange: (uri: string) => void;
  onTogglePlayPause: () => void;
  onStop: () => void;
  onTogglePacerOnly: () => void;
  progressRatio: number;
}

const WPM_PRESETS = [
  { wpm: 90, label: '90 WPM', hint: 'Slow' },
  { wpm: 115, label: '115 WPM', hint: 'A2' },
  { wpm: 140, label: '140 WPM', hint: 'B1' },
  { wpm: 165, label: '165 WPM', hint: 'Fluent' },
];

function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  wpm,
  onWpmChange,
  totalWords,
  isPlaying,
  isPaused,
  pacerOnly,
  speechSupported,
  voices,
  selectedVoiceURI,
  onVoiceChange,
  onTogglePlayPause,
  onStop,
  onTogglePacerOnly,
  progressRatio,
}) => {
  const estimatedTotalSec = Math.max(10, Math.round((totalWords / wpm) * 60));
  const elapsedSec = Math.round(estimatedTotalSec * progressRatio);

  const paceCategory =
    wpm <= 100
      ? 'Slow · Phase 1'
      : wpm <= 128
        ? 'Steady · A2'
        : wpm <= 152
          ? 'Natural · B1'
          : 'Fluent Pace';

  return (
    <section
      aria-label="Audio narration and reading pace controls"
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
    >
      {/* Top Row: Playback, Progress Readout, and Audio Mode */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onTogglePlayPause}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Pause Audio</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>{isPaused ? 'Resume Audio' : 'Listen to Story'}</span>
              </>
            )}
          </button>

          {(isPlaying || isPaused) && (
            <button
              type="button"
              onClick={onStop}
              aria-label="Restart audio from beginning"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span className="font-mono tabular-nums text-slate-700">
            {formatDuration(elapsedSec)} / {formatDuration(estimatedTotalSec)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-slate-700">{paceCategory}</span>

          {speechSupported && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onTogglePacerOnly}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={
                  pacerOnly
                    ? 'Switch to voice narration + word highlight'
                    : 'Switch to silent WPM reading pacer'
                }
              >
                {pacerOnly ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    <span>Silent Pacer</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span>Voice + Highlight</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-700 transition-[width] duration-200"
          style={{ width: `${Math.round(progressRatio * 100)}%` }}
        />
      </div>

      {/* WPM Controls & Voice Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1 border-t border-slate-100">
        {/* Preset WPM Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">
            Reading Speed:
          </span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {WPM_PRESETS.map((preset) => {
              const active = Math.abs(wpm - preset.wpm) <= 4;
              return (
                <button
                  key={preset.wpm}
                  type="button"
                  onClick={() => onWpmChange(preset.wpm)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="font-mono tabular-nums">{preset.wpm}</span>{' '}
                  <span className="text-slate-500 font-sans">WPM</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fine-Grained WPM Slider & Voice Picker */}
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-3 text-xs text-slate-600">
            <span className="whitespace-nowrap font-medium text-slate-700 font-mono tabular-nums min-w-[74px]">
              Speed: {wpm} WPM
            </span>
            <input
              type="range"
              min={80}
              max={190}
              step={5}
              value={wpm}
              onChange={(e) => onWpmChange(Number(e.target.value))}
              aria-label="Adjust audio reading speed in words per minute"
              className="w-28 sm:w-36 accent-blue-700 cursor-pointer"
            />
          </label>

          {speechSupported && !pacerOnly && voices.length > 0 && (
            <label className="flex items-center gap-2 text-xs text-slate-600">
              <span className="whitespace-nowrap font-medium text-slate-500">
                Voice:
              </span>
              <select
                value={selectedVoiceURI}
                onChange={(e) => onVoiceChange(e.target.value)}
                aria-label="Select narrator voice"
                className="max-w-[180px] truncate rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>

      {!speechSupported && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          Audio speech synthesis is unavailable in this browser. Silent WPM Pacer mode is active so words highlight at your chosen {wpm} WPM speed.
        </p>
      )}
    </section>
  );
};
