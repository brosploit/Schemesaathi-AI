import React from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Pause,
  Play,
  RotateCcw,
  Square,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function VoiceAssistantScreen() {
  const {
    voiceState,
    startListening,
    stopListening,
    liveTranscript,
    botResponse,
    t,
    speakCustomText,
    pauseAudio,
    resumeAudio,
    repeatAudio,
    stopAudio,
    setActiveScreen,
    handleUserQuery
  } = useApp();

  const isListening = voiceState === 'listening';
  const isProcessing = voiceState === 'processing';
  const isSpeaking = voiceState === 'speaking';
  const isPaused = voiceState === 'paused';

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleSampleClick = (query) => {
    stopAudio();
    setActiveScreen('transcription');
    handleUserQuery(query);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Title & Introduction */}
      <div className="bg-white rounded-lg p-5 sm:p-6 border border-slate-300">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {t.screens.voice.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {t.screens.voice.subtitle}
        </p>
      </div>

      {/* Voice Assistant Interactive Box */}
      <div className="bg-white rounded-lg border border-slate-300 p-6 sm:p-8 flex flex-col items-center justify-center text-center">
        {/* Status indicator */}
        <div className="mb-6">
          {isListening && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-red-50 text-red-800 border border-red-200 text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
              {t.voiceStates.listening}
            </span>
          )}
          {isProcessing && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
              {t.voiceStates.processing}
            </span>
          )}
          {isSpeaking && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold">
              <Volume2 className="w-4 h-4 text-emerald-700" />
              {t.voiceStates.speaking}
            </span>
          )}
          {isPaused && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold">
              <Pause className="w-4 h-4 text-slate-600" />
              ध्वनी वाचन थांबवले आहे
            </span>
          )}
          {!isListening && !isProcessing && !isSpeaking && !isPaused && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold">
              मायक्रोफोन तयार आहे
            </span>
          )}
        </div>

        {/* Natural, Civic Microphone Button (Clear and Accessible) */}
        <div className="my-2">
          <button
            onClick={handleMicClick}
            className={`w-24 h-24 rounded-full flex flex-col items-center justify-center text-white transition-colors shadow-sm focus:outline-none focus:ring-4 ${
              isListening
                ? 'bg-red-700 hover:bg-red-800 focus:ring-red-200'
                : isProcessing
                ? 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-200'
                : isSpeaking
                ? 'bg-emerald-800 hover:bg-emerald-900 focus:ring-emerald-200'
                : 'bg-[#14532d] hover:bg-[#166534] focus:ring-emerald-200'
            }`}
            aria-label={isListening ? 'ऐकणे थांबवा' : 'बोलण्यासाठी क्लिक करा'}
          >
            {isListening ? (
              <MicOff className="w-8 h-8" />
            ) : (
              <Mic className="w-8 h-8" />
            )}
            <span className="text-[11px] font-bold mt-1">
              {isListening ? 'थांबवा' : 'बोला'}
            </span>
          </button>
        </div>

        {/* Instructions under mic */}
        <p className="mt-3 text-xs sm:text-sm font-semibold text-slate-800">
          {isListening
            ? t.voiceStates.listening
            : isProcessing
            ? t.voiceStates.processing
            : isSpeaking
            ? t.voiceStates.speaking
            : t.screens.voice.tapToSpeak}
        </p>

        {/* Audio Player Controls */}
        {(isSpeaking || isPaused) && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 bg-slate-100 p-2.5 rounded-md border border-slate-300">
            {isPaused ? (
              <button
                onClick={resumeAudio}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#14532d] hover:bg-[#166534] text-white rounded text-xs font-semibold"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{t.controls.continue}</span>
              </button>
            ) : (
              <button
                onClick={pauseAudio}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white rounded text-xs font-semibold"
              >
                <Pause className="w-3.5 h-3.5" />
                <span>{t.controls.pause}</span>
              </button>
            )}

            <button
              onClick={repeatAudio}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.controls.repeat}</span>
            </button>

            <button
              onClick={stopAudio}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded text-xs font-semibold"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>{t.controls.interrupt}</span>
            </button>
          </div>
        )}

        {/* Spoken Text Display Box */}
        {(liveTranscript || botResponse) && (
          <div className="mt-6 w-full text-left bg-slate-50 rounded-md p-4 border border-slate-300 space-y-3">
            {liveTranscript && (
              <div>
                <span className="text-[11px] font-bold text-slate-600 block">
                  आपण विचारलेला प्रश्न:
                </span>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">
                  "{liveTranscript}"
                </p>
              </div>
            )}
            {botResponse && (
              <div className="pt-3 border-t border-slate-200">
                <span className="text-[11px] font-bold text-emerald-900 block">
                  शासकीय योजना सहाय्यक उत्तर:
                </span>
                <p className="text-xs sm:text-sm text-slate-800 mt-1 leading-relaxed">
                  {botResponse}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Suggested Questions in Plain Civic List */}
      <div className="bg-white rounded-lg p-5 border border-slate-300">
        <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-200">
          {t.screens.voice.sampleQueriesTitle}
        </h3>

        <div className="flex flex-col gap-2">
          {t.screens.voice.samples.map((query, index) => (
            <button
              key={index}
              onClick={() => handleSampleClick(query)}
              className="text-left text-xs font-medium text-slate-800 hover:text-emerald-900 bg-slate-50 hover:bg-slate-100 p-3 rounded-md border border-slate-200 transition-colors flex items-center justify-between"
            >
              <span>{query}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
