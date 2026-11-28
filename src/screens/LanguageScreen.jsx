import React from 'react';
import { Check, Volume2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';

export default function LanguageScreen() {
  const { currentLang, setLanguage, speakCustomText, setActiveScreen, t } = useApp();

  const handleLanguageSelect = (langId) => {
    setLanguage(langId);
    const selected = LANGUAGES.find((l) => l.id === langId);
    if (selected) {
      speakCustomText(selected.greeting);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-lg p-5 sm:p-6 border border-slate-300 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">
          {t.screens.language.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-medium">
          {t.screens.language.subtitle}
        </p>
        <div className="mt-3 inline-block bg-slate-100 text-slate-800 text-xs px-3 py-1 rounded border border-slate-300 font-semibold">
          {t.screens.language.defaultNotice}
        </div>
      </div>

      {/* Language Cards Grid (6 languages) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {LANGUAGES.map((lang) => {
          const isSelected = currentLang === lang.id;
          return (
            <div
              key={lang.id}
              onClick={() => handleLanguageSelect(lang.id)}
              className={`p-4 rounded-lg border-2 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? 'border-[#14532d] bg-emerald-50'
                  : 'border-slate-300 bg-white hover:border-slate-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl select-none">{lang.flag}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-slate-900">
                      {lang.native}
                    </span>
                    {lang.id === 'mr' && (
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded border border-amber-300">
                        मुख्य भाषा
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-600 font-medium">
                    {lang.label}
                  </span>
                  <p className="text-[11px] text-slate-500 italic mt-0.5">
                    "{lang.greeting}"
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakCustomText(lang.greeting);
                  }}
                  className="p-1.5 text-slate-500 hover:text-emerald-800 hover:bg-white rounded border border-slate-300 transition-colors"
                  title="ध्वनी नमुना ऐका"
                  aria-label="ध्वनी नमुना ऐका"
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                    isSelected
                      ? 'bg-[#14532d] border-[#14532d] text-white'
                      : 'border-slate-400 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirm & Proceed Button */}
      <div className="flex justify-center pt-2">
        <button
          onClick={() => setActiveScreen('recommendations')}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#14532d] hover:bg-[#166534] text-white rounded font-bold shadow-sm transition-colors text-xs sm:text-sm"
        >
          <span>{t.screens.language.confirmBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
