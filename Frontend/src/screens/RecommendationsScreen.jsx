import React, { useMemo } from 'react';
import {
  Search,
  Volume2,
  HelpCircle,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SchemeCard from '../components/SchemeCard';

export default function RecommendationsScreen() {
  const {
    schemes,
    currentLang,
    activeCategoryFilter,
    setActiveCategoryFilter,
    searchQuery,
    setSearchQuery,
    setActiveScreen,
    speakCustomText,
    t
  } = useApp();

  const rec = t.screens.recommendations;

  const CATEGORY_TABS = [
    { id: 'all', label: rec.filterAll },
    { id: 'agriculture', label: rec.filterAgriculture },
    { id: 'education', label: rec.filterEducation },
    { id: 'finance', label: rec.filterFinance },
    { id: 'insurance', label: rec.filterInsurance },
    { id: 'subsidy', label: rec.filterSubsidy }
  ];

  // Filter and search schemes
  const filteredSchemes = useMemo(() => {
    return schemes.filter((s) => {
      // Category check
      if (activeCategoryFilter !== 'all' && s.category !== activeCategoryFilter) {
        return false;
      }

      // Search query check
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const name = (s.names[currentLang] || s.names.mr || '').toLowerCase();
        const dept = (s.dept[currentLang] || s.dept.mr || '').toLowerCase();
        const benefit = (s.benefits[currentLang] || s.benefits.mr || '').toLowerCase();
        const eligibility = (s.eligibility[currentLang] || s.eligibility.mr || '').toLowerCase();
        const allNames = Object.values(s.names || {}).join(' ').toLowerCase();
        const allTags = Object.values(s.tags || {}).join(' ').toLowerCase();
        const id = (s.id || '').toLowerCase();
        const cat = (s.category || '').toLowerCase();

        return (
          name.includes(query) ||
          dept.includes(query) ||
          benefit.includes(query) ||
          eligibility.includes(query) ||
          allNames.includes(query) ||
          allTags.includes(query) ||
          id.includes(query) ||
          cat.includes(query)
        );
      }

      return true;
    });
  }, [schemes, activeCategoryFilter, searchQuery, currentLang]);

  // Audio overview of recommendations
  const handleAudioOverview = () => {
    const count = filteredSchemes.length;
    const names = filteredSchemes.slice(0, 3).map((s) => s.names[currentLang] || s.names.mr).join(', ');
    let text = '';
    if (currentLang === 'en') {
      text = `There are ${count} schemes available${names ? `, including ${names}` : ''}.`;
    } else if (currentLang === 'hi') {
      text = `आपके लिए कुल ${count} योजनाएं उपलब्ध हैं${names ? `। इनमें ${names} शामिल हैं` : ''}।`;
    } else if (currentLang === 'gu') {
      text = `તમારા માટે કુલ ${count} યોજનાઓ ઉપલબ્ધ છે${names ? `, જેમાં ${names} સામેલ છે` : ''}.`;
    } else if (currentLang === 'ta') {
      text = `உங்களுக்காக மொத்தம் ${count} திட்டங்கள் உள்ளன${names ? `, இதில் ${names} அடங்கும்` : ''}.`;
    } else if (currentLang === 'te') {
      text = `మీ కోసం మొత్తం ${count} పథకాలు అందుబాటులో ఉన్నాయి${names ? `, వీటిలో ${names} ఉన్నాయి` : ''}.`;
    } else {
      text = `आपल्यासाठी एकूण ${count} योजना उपलब्ध आहेत${names ? `. यामध्ये ${names} यांचा समावेश आहे` : ''}.`;
    }
    speakCustomText(text);
  };

  return (
    <div className="space-y-5">
      {/* Top Banner */}
      <div className="bg-white rounded-lg p-5 sm:p-6 border border-slate-300">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {rec.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {rec.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAudioOverview}
              className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded text-xs font-bold transition-colors"
              title="उपलब्ध योजनांचा ध्वनी सारांश ऐका"
            >
              <Volume2 className="w-4 h-4" />
              <span>ध्वनी सारांश ऐका</span>
            </button>

            <button
              onClick={() => setActiveScreen('eligibility')}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded text-xs font-semibold transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              <span>निकष बदला</span>
            </button>
          </div>
        </div>

        {/* Search & Category Filter bar */}
        <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="योजनेचे नाव किंवा लाभ शोधा (उदा. किसान, पीक विमा, कर्ज)..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded text-xs sm:text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors border ${
                  activeCategoryFilter === cat.id
                    ? 'bg-[#14532d] text-white border-[#0f3d21]'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-600 font-medium">
        <span>
          उपलब्ध निकाल: <strong className="text-slate-900">{filteredSchemes.length} {rec.foundCount}</strong>
        </span>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-emerald-800 hover:underline flex items-center gap-1 font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>शोध रीसेट करा</span>
          </button>
        )}
      </div>

      {/* Scheme Cards Grid */}
      {filteredSchemes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSchemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg p-10 text-center border border-slate-300">
          <p className="text-slate-600 text-sm font-medium">
            या निकषानुसार कोणतीही योजना आढळली नाही. कृपया इतर शब्द किंवा वर्गवारी निवडा.
          </p>
          <button
            onClick={() => {
              setActiveCategoryFilter('all');
              setSearchQuery('');
            }}
            className="mt-3 px-4 py-2 bg-[#14532d] hover:bg-[#166534] text-white text-xs font-bold rounded"
          >
            सर्व योजना पहा
          </button>
        </div>
      )}
    </div>
  );
}
