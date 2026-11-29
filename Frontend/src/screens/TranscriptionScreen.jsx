import React from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Trash2,
  ArrowRight,
  Play
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function TranscriptionScreen() {
  const {
    liveTranscript,
    setLiveTranscript,
    isInterim,
    voiceState,
    startListening,
    stopListening,
    speakCustomText,
    setActiveScreen,
    handleUserQuery,
    t,
    runFarmerDemo
  } = useApp();

  const isListening = voiceState === 'listening';

  const handleClear = () => {
    setLiveTranscript('');
  };

  const handleSpeakAloud = () => {
    if (liveTranscript) {
      speakCustomText(liveTranscript);
    }
  };

  const handleQuerySubmit = () => {
    if (liveTranscript) {
      handleUserQuery(liveTranscript);
      setActiveScreen('recommendations');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Title */}
      <div className="bg-white rounded-lg p-5 border border-slate-300">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {t.screens.transcription.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {t.screens.transcription.subtitle}
        </p>
      </div>

      {/* Demo Scenario Guidance Card */}
      <div className="bg-slate-100 border border-slate-300 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-slate-900 block">
            शेतकरी प्रात्यक्षिक प्रश्न:
          </span>
          <p className="text-xs sm:text-sm text-slate-700 font-semibold mt-0.5">
            "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"
          </p>
        </div>

        <button
          onClick={runFarmerDemo}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#14532d] hover:bg-[#166534] text-white rounded text-xs font-bold transition-colors shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-current text-amber-300" />
          <span>प्रात्यक्षिक सुरू करा</span>
        </button>
      </div>

      {/* Main Transcription Display Card */}
      <div className="bg-white rounded-lg border border-slate-300 p-5 sm:p-6 space-y-4">
        {/* Status Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isListening ? 'bg-red-600 animate-pulse' : 'bg-emerald-700'
              }`}
            />
            <span className="text-xs font-semibold text-slate-700">
              {isListening
                ? t.screens.transcription.waveformStatus
                : 'मायक्रोफोन तयार स्थितीत आहे'}
            </span>
          </div>

          <span className="text-[11px] text-slate-500 font-medium">
            मराठी आवाज नोंदणी
          </span>
        </div>

        {/* Real-time transcribed text area */}
        <div className="min-h-[150px] p-4 bg-slate-50 rounded-md border border-slate-300 text-slate-900 flex flex-col justify-between">
          <div>
            {liveTranscript ? (
              <p className="text-base sm:text-lg font-medium leading-relaxed">
                {liveTranscript}
                {isInterim && (
                  <span className="inline-block w-2 h-4 ml-1 bg-emerald-700 align-middle" />
                )}
              </p>
            ) : (
              <p className="text-slate-500 text-sm">
                बोलण्यास सुरुवात करण्यासाठी खालील बटण दाबा. आपण बोललेले शब्द येथे स्पष्टपणे नोंदवले जातील.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 text-[11px] text-slate-500 border-t border-slate-200/60 mt-3">
            <span>
              {t.screens.transcription.confidence}:{' '}
              <strong className="text-slate-800">उत्कृष्ट (High)</strong>
            </span>
            <span>अक्षरांची संख्या: {liveTranscript.length}</span>
          </div>
        </div>

        {/* Action Controls for Transcription */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            {/* Mic Toggle Button */}
            <button
              onClick={isListening ? stopListening : startListening}
              className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-bold transition-colors ${
                isListening
                  ? 'bg-red-700 text-white hover:bg-red-800'
                  : 'bg-[#14532d] text-white hover:bg-[#166534]'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" />
                  <span>ऐकणे थांबवा</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  <span>बोलण्यास सुरुवात करा</span>
                </>
              )}
            </button>

            {/* Read text aloud */}
            <button
              onClick={handleSpeakAloud}
              disabled={!liveTranscript}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 border border-slate-300 rounded text-xs font-semibold transition-colors"
            >
              <Volume2 className="w-4 h-4 text-emerald-800" />
              <span>{t.screens.transcription.speakThis}</span>
            </button>

            {/* Clear transcript */}
            <button
              onClick={handleClear}
              disabled={!liveTranscript}
              className="p-2 text-slate-500 hover:text-red-700 hover:bg-red-50 disabled:opacity-30 border border-slate-300 rounded transition-colors"
              title={t.screens.transcription.clearBtn}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Proceed to Search Schemes: Orange for primary action */}
          <button
            onClick={handleQuerySubmit}
            disabled={!liveTranscript}
            className="flex items-center gap-1.5 px-5 py-2 bg-orange-700 hover:bg-orange-800 disabled:opacity-40 text-white rounded text-xs font-bold shadow-sm transition-colors"
          >
            <span>{t.controls.submit}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Next Step / Eligibility Banner */}
      <div className="bg-white border border-slate-300 rounded-lg p-4 flex items-center justify-between">
        <div>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
            पात्रता पडताळणी करायची आहे का?
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            आपला जिल्हा, जमीन क्षेत्र व शेतीच्या गरजा निवडून अचूक योजना तपासा.
          </p>
        </div>
        <button
          onClick={() => setActiveScreen('eligibility')}
          className="flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline px-3 py-1.5 bg-emerald-50 rounded border border-emerald-200"
        >
          <span>{t.nav.eligibility}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
