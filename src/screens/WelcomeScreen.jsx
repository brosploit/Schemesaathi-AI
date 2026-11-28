import React from 'react';
import {
  Mic,
  ArrowRight,
  Play,
  CheckCircle2,
  FileText,
  Search
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function WelcomeScreen() {
  const {
    t,
    setActiveScreen,
    runFarmerDemo,
    isDemoRunning
  } = useApp();

  return (
    <div className="space-y-6">
      {/* 1. Main Civic Hero Card */}
      <div className="bg-white rounded-lg border border-slate-300 p-6 sm:p-8 shadow-sm">
        <div className="max-w-3xl">
          <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide mb-2">
            {t.screens.welcome.portalNotice}
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
            {t.screens.welcome.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
            {t.screens.welcome.description}
          </p>

          {/* Primary Action Buttons: Orange for primary CTA, Dark Green for secondary */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveScreen('eligibility')}
              className="flex items-center gap-2 px-5 py-3 bg-orange-700 hover:bg-orange-800 text-white font-bold rounded-md shadow-sm transition-colors text-sm"
            >
              <span>{t.screens.welcome.exploreBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveScreen('recommendations')}
              className="flex items-center gap-2 px-5 py-3 bg-[#14532d] hover:bg-[#166534] text-white font-semibold rounded-md border border-[#0f3d21] transition-colors text-sm"
            >
              <Search className="w-4 h-4" />
              <span>{t.screens.welcome.viewSchemesBtn}</span>
            </button>

            <button
              onClick={() => setActiveScreen('voice')}
              className="flex items-center gap-2 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-md border border-slate-300 transition-colors text-sm"
            >
              <Mic className="w-4 h-4 text-emerald-800" />
              <span>{t.screens.welcome.voiceBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Official Demonstration Section for Rural Farmers */}
      <div className="bg-slate-100 rounded-lg p-5 sm:p-6 border border-slate-300">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">
              {t.screens.welcome.farmerScenarioTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              {t.screens.welcome.farmerScenarioDesc}
            </p>
          </div>

          <button
            onClick={runFarmerDemo}
            disabled={isDemoRunning}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-md shadow-sm transition-colors text-xs sm:text-sm whitespace-nowrap border border-emerald-950"
          >
            <Play className="w-4 h-4 fill-current text-amber-300" />
            <span>{isDemoRunning ? 'प्रात्यक्षिक लोड होत आहे…' : t.controls.startDemo}</span>
          </button>
        </div>
      </div>

      {/* 3. Civic Portal Guidelines & Workflow (How to use portal) */}
      <div className="bg-white rounded-lg p-6 border border-slate-300">
        <h3 className="font-bold text-slate-900 text-base mb-4 pb-2 border-b border-slate-200">
          नागरिकांसाठी पोर्टल वापराचे टप्पे
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
            <div className="text-xs font-bold text-emerald-800 mb-1">टप्पा १: माहिती नोंदणी</div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">पात्रता तपासा किंवा बोला</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              आपला जिल्हा, शेतीचे क्षेत्र व व्यवसाय निवडा अथवा थेट आवाजाद्वारे आपला प्रश्न विचारा.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
            <div className="text-xs font-bold text-emerald-800 mb-1">टप्पा २: योजनांची निवड</div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">पात्र योजनांची यादी पहा</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              आपल्या निकषांनुसार उपलब्ध केंद्र व महाराष्ट्र शासनाच्या योजनांची माहिती व लाभ जाणून घ्या.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
            <div className="text-xs font-bold text-emerald-800 mb-1">टप्पा ३: थेट अर्ज</div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">कागदपत्रे व अधिकृत अर्ज</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              आवश्यक कागदपत्रांची यादी तपासा आणि शासनाच्या अधिकृत पोर्टलवर थेट अर्ज करा.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
