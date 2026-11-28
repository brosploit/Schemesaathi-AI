import React from 'react';
import {
  Bookmark,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SchemeCard from '../components/SchemeCard';

export default function SavedSchemesScreen() {
  const {
    schemes,
    savedSchemeIds,
    setActiveScreen,
    t
  } = useApp();

  const savedSchemes = schemes.filter((s) => savedSchemeIds.includes(s.id));

  return (
    <div className="space-y-5">
      {/* Title */}
      <div className="bg-white rounded-lg p-5 sm:p-6 border border-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-700 fill-current" />
            <span>{t.screens.saved.title}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {t.screens.saved.subtitle} ({savedSchemes.length} योजना जतन केलेल्या आहेत)
          </p>
        </div>

        {savedSchemes.length > 0 && (
          <button
            onClick={() => setActiveScreen('recommendations')}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#14532d] hover:bg-[#166534] text-white rounded text-xs font-bold transition-colors"
          >
            <span>इतर योजना शोधा</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Saved Cards Grid */}
      {savedSchemes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedSchemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg p-10 text-center border border-slate-300 max-w-lg mx-auto space-y-4">
          <h3 className="font-bold text-slate-900 text-base">
            सध्या कोणतीही योजना जतन केलेली नाही
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.screens.saved.empty}
          </p>
          <button
            onClick={() => setActiveScreen('recommendations')}
            className="px-5 py-2.5 bg-[#14532d] hover:bg-[#166534] text-white rounded text-xs font-bold transition-colors"
          >
            सर्व योजनांची सूची पहा
          </button>
        </div>
      )}
    </div>
  );
}
