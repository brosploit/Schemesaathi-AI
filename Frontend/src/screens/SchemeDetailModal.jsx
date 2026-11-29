import React from 'react';
import {
  X,
  Building,
  Bookmark,
  Volume2,
  ExternalLink,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SchemeDetailModal() {
  const {
    selectedSchemeForModal,
    setSelectedSchemeForModal,
    currentLang,
    toggleSaveScheme,
    isSchemeSaved,
    speakCustomText,
    t
  } = useApp();

  if (!selectedSchemeForModal) return null;

  const scheme = selectedSchemeForModal;
  const isSaved = isSchemeSaved(scheme.id);

  const name = scheme.names[currentLang] || scheme.names.mr;
  const dept = scheme.dept[currentLang] || scheme.dept.mr;
  const benefit = scheme.benefits[currentLang] || scheme.benefits.mr;
  const eligibility = scheme.eligibility[currentLang] || scheme.eligibility.mr;
  const docs = scheme.documents[currentLang] || scheme.documents.mr || [];
  const procedure = scheme.procedure[currentLang] || scheme.procedure.mr;
  const verifiedDate = currentLang === 'en' ? scheme.verifiedDateEn : scheme.verifiedDate;

  // Speak full details
  const handleSpeakAll = () => {
    const fullText = `${name}. ${dept}. ${t.screens.details.benefits}: ${benefit}. ${t.screens.details.eligibilityCriteria}: ${eligibility}. ${t.screens.details.applicationProcess}: ${procedure}`;
    speakCustomText(fullText);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-xl border border-slate-300 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-bold uppercase bg-slate-200 text-slate-800 px-2 py-0.5 rounded">
                {scheme.category}
              </span>
              <span className="text-xs font-semibold text-emerald-800">
                {scheme.matchScore}% सुसंगत
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
              {name}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1 font-medium">
              <Building className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{dept}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleSpeakAll}
              className="p-1.5 text-slate-600 hover:text-emerald-800 hover:bg-white rounded border border-slate-300 transition-colors"
              title="संपूर्ण माहिती ऐका"
              aria-label="संपूर्ण माहिती ऐका"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleSaveScheme(scheme.id)}
              className={`p-1.5 rounded border transition-colors ${
                isSaved
                  ? 'text-amber-700 bg-amber-50 border-amber-300'
                  : 'text-slate-600 hover:bg-white border-slate-300'
              }`}
              title={isSaved ? t.controls.saved : t.controls.saveScheme}
              aria-label="योजना जतन करा"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => setSelectedSchemeForModal(null)}
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded transition-colors ml-1"
              aria-label="तपशील बंद करा"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-slate-800">
          {/* 1. Benefits */}
          <div className="bg-slate-50 p-4 rounded border border-slate-200">
            <h4 className="font-bold text-emerald-950 text-sm mb-1.5">
              {t.screens.details.benefits}
            </h4>
            <p className="text-slate-800 leading-relaxed font-medium">
              {benefit}
            </p>
          </div>

          {/* 2. Eligibility Criteria */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-1.5">
              {t.screens.details.eligibilityCriteria}
            </h4>
            <div className="bg-slate-50 p-3.5 rounded border border-slate-200 leading-relaxed text-slate-700">
              {eligibility}
            </div>
          </div>

          {/* 3. Required Documents */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-1.5">
              {t.screens.details.requiredDocs}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {docs.map((doc, i) => (
                <li
                  key={i}
                  className="bg-slate-50 p-2.5 rounded border border-slate-200 flex items-start gap-2"
                >
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Application Procedure */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-1.5">
              {t.screens.details.applicationProcess}
            </h4>
            <div className="bg-slate-50 p-4 rounded border border-slate-200 whitespace-pre-line leading-relaxed text-slate-700">
              {procedure}
            </div>
          </div>

          {/* Official Disclaimer */}
          <div className="bg-amber-50 p-3.5 rounded border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="font-bold">महत्त्वाची सूचना / Disclaimer: </strong>
              <span className="text-amber-900">{t.disclaimer}</span>
            </p>
          </div>

          {/* Verification Date */}
          <div className="text-xs text-slate-500 pt-2 border-t border-slate-200">
            <span>
              {t.screens.details.lastUpdated}: <strong>{verifiedDate}</strong>
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <button
            onClick={() => setSelectedSchemeForModal(null)}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900"
          >
            बंद करा
          </button>

          {/* Orange Primary Action CTA */}
          <a
            href={scheme.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-orange-700 hover:bg-orange-800 text-white rounded text-xs sm:text-sm font-bold shadow-sm transition-colors"
          >
            <span>{t.controls.applyNow}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
