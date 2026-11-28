import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Navigation from './components/Navigation';
import DisclaimerBanner from './components/DisclaimerBanner';
import AudioPlayerBar from './components/AudioPlayerBar';
import WelcomeScreen from './screens/WelcomeScreen';
import LanguageScreen from './screens/LanguageScreen';
import VoiceAssistantScreen from './screens/VoiceAssistantScreen';
import TranscriptionScreen from './screens/TranscriptionScreen';
import EligibilityScreen from './screens/EligibilityScreen';
import RecommendationsScreen from './screens/RecommendationsScreen';
import SavedSchemesScreen from './screens/SavedSchemesScreen';
import ProfileSettingsScreen from './screens/ProfileSettingsScreen';
import SchemeDetailModal from './screens/SchemeDetailModal';

function MainLayout() {
  const { activeScreen, t } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased pb-20 md:pb-10">
      {/* 1. Header */}
      <Header />

      {/* 2. Mandatory Citizen Notice Banner */}
      <DisclaimerBanner />

      {/* 3. Navigation Bar */}
      <Navigation />

      {/* 4. Active Screen Display */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeScreen === 'welcome' && <WelcomeScreen />}
        {activeScreen === 'language' && <LanguageScreen />}
        {activeScreen === 'voice' && <VoiceAssistantScreen />}
        {activeScreen === 'transcription' && <TranscriptionScreen />}
        {activeScreen === 'eligibility' && <EligibilityScreen />}
        {activeScreen === 'recommendations' && <RecommendationsScreen />}
        {activeScreen === 'saved' && <SavedSchemesScreen />}
        {activeScreen === 'profile' && <ProfileSettingsScreen />}
      </main>

      {/* 5. Persistent Scheme Detail Modal */}
      <SchemeDetailModal />

      {/* 6. Persistent Audio Control Bar */}
      <AudioPlayerBar />

      {/* 7. Government Civic Portal Footer */}
      <footer className="mt-auto border-t border-slate-300 bg-white py-6 text-center text-xs text-slate-600 space-y-2 px-4">
        <p className="font-bold text-slate-800">
          © २०२६ स्कीमसाथी – शासकीय योजना व सेवा सहाय्यक केंद्र
        </p>
        <p className="text-slate-500 text-[11px]">
          सार्वजनिक नागरिक सेवा कक्ष | महाराष्ट्र शासन व भारत सरकारच्या योजनांची मार्गदर्शक माहिती
        </p>
        <p className="max-w-2xl mx-auto text-[11px] text-slate-500 leading-relaxed">
          {t.disclaimer}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[11px] text-emerald-900 font-semibold pt-2">
          <a
            href="https://www.myscheme.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            myScheme.gov.in
          </a>
          <span>•</span>
          <a
            href="https://pmkisan.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            PM-KISAN पोर्टल
          </a>
          <span>•</span>
          <a
            href="https://pmfby.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            PMFBY पीक विमा पोर्टल
          </a>
          <span>•</span>
          <a
            href="https://mahadbt.maharashtra.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            महाडीबीटी पोर्टल (महाराष्ट्र)
          </a>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
