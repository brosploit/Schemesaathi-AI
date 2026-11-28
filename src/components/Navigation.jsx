import React, { useState } from 'react';
import {
  Menu,
  X,
  Bookmark
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navigation() {
  const { activeScreen, setActiveScreen, t, savedSchemeIds } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NAV_ITEMS = [
    { id: 'welcome', label: t.nav.welcome },
    { id: 'recommendations', label: t.nav.schemes },
    { id: 'eligibility', label: t.nav.eligibility },
    { id: 'voice', label: t.nav.voice },
    { id: 'transcription', label: t.nav.transcription },
    { id: 'saved', label: t.nav.saved, badge: savedSchemeIds.length },
    { id: 'profile', label: t.nav.profile }
  ];

  const handleNavClick = (id) => {
    setActiveScreen(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-[#14532d] text-white border-b border-[#0f3d21] shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-between">
          <div className="flex items-center space-x-1 py-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2.5 text-xs font-bold rounded-md whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-white text-[#14532d] shadow-sm font-extrabold'
                      : 'text-emerald-50 hover:bg-[#166534] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                        isActive
                          ? 'bg-amber-600 text-white'
                          : 'bg-emerald-800 text-amber-200'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="text-[11px] text-emerald-100 font-medium hidden lg:block">
            अधिकृत नागरिक सहाय्य कक्ष
          </div>
        </div>

        {/* Mobile Navigation Header */}
        <div className="md:hidden flex items-center justify-between py-2.5">
          <span className="text-xs font-bold text-white flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            {NAV_ITEMS.find((n) => n.id === activeScreen)?.label || t.nav.welcome}
          </span>

          <div className="flex items-center gap-2">
            {/* Quick Saved link for mobile */}
            <button
              onClick={() => handleNavClick('saved')}
              className="p-1.5 text-emerald-100 hover:text-white rounded border border-emerald-700 bg-emerald-900/50 text-xs flex items-center gap-1"
              aria-label="जतन केलेल्या योजना"
            >
              <Bookmark className="w-3.5 h-3.5" />
              {savedSchemeIds.length > 0 && (
                <span className="text-[10px] font-bold text-amber-300">
                  {savedSchemeIds.length}
                </span>
              )}
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-white hover:bg-emerald-800 rounded border border-emerald-700 transition-colors flex items-center gap-1 text-xs font-semibold"
              aria-label="मेनू उघडा"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>मेनू</span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-emerald-800 py-2 space-y-1 bg-[#124425]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded text-xs font-bold flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-white text-[#14532d]'
                      : 'text-emerald-50 hover:bg-emerald-800'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                        isActive ? 'bg-amber-600 text-white' : 'bg-emerald-900 text-amber-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
