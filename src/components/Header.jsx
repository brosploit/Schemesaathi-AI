import React from 'react';
import {
  Languages,
  Bookmark,
  User,
  PhoneCall,
  Play
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';

export default function Header() {
  const {
    currentLang,
    setLanguage,
    activeScreen,
    setActiveScreen,
    savedSchemeIds,
    runFarmerDemo,
    isDemoRunning,
    t
  } = useApp();

  return (
    <header className="bg-white border-b border-slate-300">
      {/* 1. Official Government Utility Top Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-semibold tracking-wide text-slate-100">
              महाराष्ट्र शासन व भारत सरकार
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-slate-300 text-[11px]">
              सार्वजनिक नागरिक सेवा माहिती पोर्टल
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-300">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>हेल्पलाइन: १८००-१२०-८०४० (Toll Free)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Portal Branding & Action Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand: Government Civic Portal Logo & Identity */}
        <div
          onClick={() => setActiveScreen('welcome')}
          className="flex items-center gap-3 cursor-pointer select-none"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setActiveScreen('welcome');
          }}
          aria-label="मुख्य पृष्ठावर जा"
        >
          {/* Civic Seal Emblem */}
          <div className="w-12 h-12 rounded-lg bg-[#14532d] text-white flex flex-col items-center justify-center font-bold border border-[#0f3d21] shadow-sm shrink-0">
            <span className="text-[10px] tracking-widest text-amber-300 uppercase">शासन</span>
            <span className="text-base leading-none font-extrabold mt-0.5">योजना</span>
          </div>

          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                {t.appName}
              </h1>
              <span className="text-xs font-semibold text-emerald-800 hidden md:inline">
                ({t.appSubname || 'शासकीय योजना सहाय्यक कक्ष'})
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              {t.appTagline}
            </p>
          </div>
        </div>

        {/* Right Section: Farmer Demo, Language Switch, Bookmarks, Citizen Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Farmer Demonstration Button (Civic Guidance) */}
          <button
            onClick={runFarmerDemo}
            disabled={isDemoRunning}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-md text-xs font-semibold border border-emerald-900 transition-colors shadow-sm"
            title="शेतकरी बांधवांसाठी प्रात्यक्षिक पहा"
          >
            <Play className="w-3.5 h-3.5 fill-current text-amber-300" />
            <span className="font-bold whitespace-nowrap">
              {isDemoRunning ? 'प्रात्यक्षिक सुरू आहे…' : 'शेतकरी प्रात्यक्षिक (मराठी)'}
            </span>
          </button>

          {/* Regional Language Selector */}
          <div className="relative flex items-center">
            <Languages className="w-4 h-4 text-slate-600 absolute left-2 pointer-events-none" />
            <select
              value={currentLang}
              onChange={(e) => setLanguage(e.target.value)}
              className="pl-7 pr-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-md cursor-pointer hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              aria-label="भाषा निवडा (Select Language)"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.flag} {lang.native}
                </option>
              ))}
            </select>
          </div>

          {/* Saved Schemes Link */}
          <button
            onClick={() => setActiveScreen('saved')}
            className={`relative p-2 rounded-md border text-xs font-semibold transition-colors flex items-center gap-1 ${
              activeScreen === 'saved'
                ? 'bg-emerald-50 border-emerald-700 text-emerald-900'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
            title="जतन केलेल्या योजना पहा"
            aria-label="जतन केलेल्या योजना"
          >
            <Bookmark className="w-4 h-4" />
            <span className="hidden lg:inline text-xs">जतन</span>
            {savedSchemeIds.length > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 rounded bg-amber-600 text-white text-[10px] font-bold">
                {savedSchemeIds.length}
              </span>
            )}
          </button>

          {/* Profile / Settings */}
          <button
            onClick={() => setActiveScreen('profile')}
            className={`p-2 rounded-md border text-xs font-semibold transition-colors flex items-center gap-1 ${
              activeScreen === 'profile'
                ? 'bg-emerald-50 border-emerald-700 text-emerald-900'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
            title="माहिती व प्राधान्ये"
            aria-label="माहिती व प्राधान्ये"
          >
            <User className="w-4 h-4" />
            <span className="hidden lg:inline text-xs">नागरिक माहिती</span>
          </button>
        </div>
      </div>
    </header>
  );
}
