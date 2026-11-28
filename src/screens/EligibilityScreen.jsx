import React from 'react';
import {
  ArrowRight,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MAHARASHTRA_DISTRICTS } from '../data/schemes';

export default function EligibilityScreen() {
  const {
    userProfile,
    updateUserProfile,
    setActiveScreen,
    t,
    speakCustomText
  } = useApp();

  const eq = t.screens.eligibility;

  // Read out the questions aloud for farmers who prefer audio guidance
  const handleReadQuestions = () => {
    const text = `${eq.title}. ${eq.qDistrict} ${eq.qOccupation} ${eq.qIncome} ${eq.qLand} ${eq.qNeeds}`;
    speakCustomText(text);
  };

  // Quick fill Maharashtra farmer demo profile
  const handleDemoFarmerFill = () => {
    updateUserProfile({
      district: 'पुणे (Pune)',
      occupation: eq.options.occupations[0] || 'अल्पभूधारक शेतकरी (Small Farmer)',
      income: eq.options.incomes[1] || '₹ १ लाख ते ₹ २.५ लाख',
      landSize: eq.options.lands[1] || '१ ते २.५ एकर (अल्पभूधारक)',
      farmingNeed: eq.options.needs[0] || 'खत आणि बियाणे खरेदी (आर्थिक सहाय्य)'
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setActiveScreen('recommendations');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-lg p-6 sm:p-8 border border-slate-300">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {eq.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {eq.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDemoFarmerFill}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded text-xs font-semibold transition-colors"
              title="शेतकरी प्रात्यक्षिक माहिती त्वरित भरा"
            >
              शेतकरी प्रात्यक्षिक माहिती भरा
            </button>

            <button
              type="button"
              onClick={handleReadQuestions}
              className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded text-xs font-semibold transition-colors"
            >
              प्रश्न ऐका
            </button>
          </div>
        </div>

        {/* Questions Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Question 1: District */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold text-slate-900 block">
              {eq.qDistrict}
            </label>
            <select
              value={userProfile.district}
              onChange={(e) => updateUserProfile({ district: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            >
              <option value="">{eq.qDistrictPlaceholder}</option>
              {MAHARASHTRA_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          {/* Question 2: Occupation */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold text-slate-900 block">
              {eq.qOccupation}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {eq.options.occupations.map((occ, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => updateUserProfile({ occupation: occ })}
                  className={`text-left px-3.5 py-2.5 rounded border text-xs font-medium transition-colors ${
                    userProfile.occupation === occ
                      ? 'border-[#14532d] bg-emerald-50 text-[#14532d] font-bold'
                      : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* Question 3: Income */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold text-slate-900 block">
              {eq.qIncome}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {eq.options.incomes.map((inc, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => updateUserProfile({ income: inc })}
                  className={`px-3 py-2.5 rounded border text-xs font-medium text-center transition-colors ${
                    userProfile.income === inc
                      ? 'border-[#14532d] bg-emerald-50 text-[#14532d] font-bold'
                      : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  {inc}
                </button>
              ))}
            </div>
          </div>

          {/* Question 4: Land Size */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold text-slate-900 block">
              {eq.qLand}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {eq.options.lands.map((land, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => updateUserProfile({ landSize: land })}
                  className={`text-left px-3.5 py-2.5 rounded border text-xs font-medium transition-colors ${
                    userProfile.landSize === land
                      ? 'border-[#14532d] bg-emerald-50 text-[#14532d] font-bold'
                      : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  {land}
                </button>
              ))}
            </div>
          </div>

          {/* Question 5: Farming Needs */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold text-slate-900 block">
              {eq.qNeeds}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {eq.options.needs.map((need, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => updateUserProfile({ farmingNeed: need })}
                  className={`text-left px-3.5 py-2.5 rounded border text-xs font-medium transition-colors ${
                    userProfile.farmingNeed === need
                      ? 'border-[#14532d] bg-emerald-50 text-[#14532d] font-bold'
                      : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  {need}
                </button>
              ))}
            </div>
          </div>

          {/* Form Actions: Primary Submit in Orange, Secondary in Slate */}
          <div className="pt-4 flex items-center justify-between gap-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setActiveScreen('welcome')}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900"
            >
              {t.controls.back}
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-orange-700 hover:bg-orange-800 text-white rounded text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <span>{t.controls.submit}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
