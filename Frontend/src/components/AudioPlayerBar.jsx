import React from 'react';
import { Play, Pause, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AudioPlayerBar() {
  const {
    voiceState,
    botResponse,
    t,
    pauseAudio,
    resumeAudio,
    repeatAudio,
    stopAudio,
    audioPlaybackProgress
  } = useApp();

  if (voiceState !== 'speaking' && voiceState !== 'paused') {
    return null;
  }

  const isPaused = voiceState === 'paused';

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-2xl bg-slate-900 text-white rounded-lg shadow-xl border border-slate-700 p-3 sm:p-4">
      {/* Solid Civic Progress bar (no gradients) */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full mb-2.5 overflow-hidden">
        <div
          className="bg-emerald-500 h-full transition-all duration-200 ease-out"
          style={{ width: `${audioPlaybackProgress}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        {/* Left: Speaker icon & Status */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded bg-slate-800 text-emerald-400 flex items-center justify-center shrink-0 border border-slate-700">
            {isPaused ? (
              <Pause className="w-4 h-4 text-slate-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            )}
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wide block">
              {isPaused ? 'ध्वनी वाचन थांबवले आहे' : 'ध्वनी वाचन सुरू आहे'}
            </span>
            <p className="text-xs text-slate-200 truncate max-w-xs sm:max-w-md">
              {botResponse || t.demoFarmerAudioResponse}
            </p>
          </div>
        </div>

        {/* Right: Controls (Pause, Continue, Repeat, Interrupt) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Pause / Continue Button */}
          {isPaused ? (
            <button
              onClick={resumeAudio}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#14532d] hover:bg-[#166534] text-white rounded text-xs font-semibold"
              title={t.controls.continue}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{t.controls.continue}</span>
            </button>
          ) : (
            <button
              onClick={pauseAudio}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-semibold"
              title={t.controls.pause}
            >
              <Pause className="w-3.5 h-3.5" />
              <span>{t.controls.pause}</span>
            </button>
          )}

          {/* Repeat Button */}
          <button
            onClick={repeatAudio}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-medium border border-slate-700"
            title={t.controls.repeat}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.controls.repeat}</span>
          </button>

          {/* Interrupt / Stop Button */}
          <button
            onClick={stopAudio}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded text-xs font-semibold"
            title={t.controls.interrupt}
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">{t.controls.interrupt}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
