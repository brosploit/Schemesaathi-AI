import React from 'react';
import {
  Bookmark,
  Volume2,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SchemeCard({ scheme }) {
  const {
    currentLang,
    toggleSaveScheme,
    isSchemeSaved,
    speakCustomText,
    setSelectedSchemeForModal,
    t
  } = useApp();

  const isSaved = isSchemeSaved(scheme.id);

  // Language-aware field selection with Marathi fallback
  const name = scheme.names[currentLang] || scheme.names.mr;
  const dept = scheme.dept[currentLang] || scheme.dept.mr;
  const benefit = scheme.benefits[currentLang] || scheme.benefits.mr;
  const eligibility = scheme.eligibility[currentLang] || scheme.eligibility.mr;
  const docs = scheme.documents[currentLang] || scheme.documents.mr || [];
  const tag = scheme.tags[currentLang] || scheme.tags.mr;
  const verifiedDate = currentLang === 'en' ? scheme.verifiedDateEn : scheme.verifiedDate;

  // Speak scheme summary aloud
  const handleSpeak = (e) => {
    e.stopPropagation();
    const textToRead = `${name}. ${dept}. ${t.screens.details.benefits}: ${benefit}`;
    speakCustomText(textToRead);
  };

  return (
    <article className="bg-white rounded-lg border border-slate-300 shadow-sm hover:border-slate-400 transition-colors flex flex-col justify-between overflow-hidden">
      {/* Card Header & Classification */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-300">
              {tag}
            </span>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {scheme.matchScore}% सुसंगत
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleSpeak}
              className="p-1.5 text-slate-600 hover:text-emerald-800 hover:bg-slate-100 rounded border border-transparent hover:border-slate-300 transition-colors"
              title="माहिती ऐका"
              aria-label="योजनेची माहिती ऐका"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleSaveScheme(scheme.id)}
              className={`p-1.5 rounded border transition-colors ${
                isSaved
                  ? 'text-amber-700 bg-amber-50 border-amber-300'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100 border-transparent hover:border-slate-300'
              }`}
              title={isSaved ? t.controls.saved : t.controls.saveScheme}
              aria-label="योजना जतन करा"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Scheme Name */}
        <h3 className="font-bold text-slate-900 text-base leading-snug mt-2.5">
          {name}
        </h3>

        {/* Government Department */}
        <p className="text-xs text-slate-600 mt-1 font-medium">
          {dept}
        </p>

        {/* Benefits Section: Clean high-contrast box */}
        <div className="mt-3 bg-slate-50 rounded p-3 border border-slate-200">
          <span className="text-[11px] font-bold text-emerald-900 block mb-1">
            {t.screens.details.benefits}:
          </span>
          <p className="text-xs text-slate-800 leading-relaxed font-medium">
            {benefit}
          </p>
        </div>

        {/* Eligibility Criteria */}
        <div className="mt-3">
          <span className="text-[11px] font-bold text-slate-700 block mb-0.5">
            {t.screens.details.eligibilityCriteria}:
          </span>
          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
            {eligibility}
          </p>
        </div>

        {/* Required Documents */}
        <div className="mt-3">
          <span className="text-[11px] font-bold text-slate-700 block mb-1">
            {t.screens.details.requiredDocs}:
          </span>
          <div className="flex flex-wrap gap-1">
            {docs.slice(0, 3).map((d, i) => (
              <span
                key={i}
                className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200"
              >
                {d.split('(')[0]}
              </span>
            ))}
            {docs.length > 3 && (
              <span className="text-[11px] text-slate-500 self-center">
                +{docs.length - 3} आणखी
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="bg-slate-100/80 p-3 sm:px-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[11px] text-slate-600">
          {t.screens.recommendations.verifiedOn}: <strong>{verifiedDate}</strong>
        </span>

        <div className="flex items-center gap-2">
          {/* View Details Modal Button */}
          <button
            onClick={() => setSelectedSchemeForModal(scheme)}
            className="flex items-center gap-1 px-3 py-1.5 bg-[#14532d] hover:bg-[#166534] text-white rounded text-xs font-semibold shadow-sm transition-colors"
          >
            <span>{t.controls.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
