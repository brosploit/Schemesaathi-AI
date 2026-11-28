import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';
import { SCHEMES_DATA } from '../data/schemes';
import { speechService } from '../services/speechService';

const AppContext = createContext();

const LOCAL_STORAGE_KEYS = {
  LANG: 'schemesaathi_lang',
  SAVED: 'schemesaathi_saved_schemes',
  PROFILE: 'schemesaathi_user_profile'
};

const DEFAULT_PROFILE = {
  name: 'ज्ञानेश्वर पाटील (Dnyaneshwar Patil)',
  state: 'महाराष्ट्र (Maharashtra)',
  district: 'पुणे (Pune)',
  occupation: 'अल्पभूधारक शेतकरी (Small Farmer)',
  income: '₹ १ लाख ते ₹ २.५ लाख',
  landSize: '१ ते २.५ एकर (अल्पभूधारक)',
  farmingNeed: 'खत आणि बियाणे खरेदी (आर्थिक सहाय्य)',
  autoAudio: true,
  speechRate: 0.95,
  speechPitch: 1.0
};

export function AppProvider({ children }) {
  // 1. Language - Default Marathi
  const [currentLang, setCurrentLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.LANG);
      return saved && TRANSLATIONS[saved] ? saved : 'mr';
    } catch {
      return 'mr';
    }
  });

  // 2. Active Screen
  // Screens: 'welcome', 'language', 'voice', 'transcription', 'eligibility', 'recommendations', 'saved', 'profile'
  const [activeScreen, setActiveScreen] = useState('welcome');

  // 3. Voice & Assistant State: 'idle' | 'listening' | 'processing' | 'speaking' | 'paused'
  const [voiceState, setVoiceState] = useState('idle');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [isInterim, setIsInterim] = useState(false);
  const [botResponse, setBotResponse] = useState('');
  const [selectedSchemeForModal, setSelectedSchemeForModal] = useState(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDemoRunning, setIsDemoRunning] = useState(false);

  // 4. Saved schemes in localStorage
  const [savedSchemeIds, setSavedSchemeIds] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.SAVED);
      return saved ? JSON.parse(saved) : ['pm-kisan'];
    } catch {
      return ['pm-kisan'];
    }
  });

  // 5. User Profile in localStorage
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.PROFILE);
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // Audio timer ref for simulation fallbacks
  const audioIntervalRef = useRef(null);
  const [audioPlaybackProgress, setAudioPlaybackProgress] = useState(0);

  // Translation helper
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.mr;
  const currentLangObj = LANGUAGES.find(l => l.id === currentLang) || LANGUAGES[0];

  // Save language to localStorage
  const setLanguage = useCallback((langId) => {
    if (TRANSLATIONS[langId]) {
      setCurrentLangState(langId);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEYS.LANG, langId);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save schemes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.SAVED, JSON.stringify(savedSchemeIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedSchemeIds]);

  // Save profile to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.PROFILE, JSON.stringify(userProfile));
    } catch (e) {
      console.error(e);
    }
  }, [userProfile]);

  const toggleSaveScheme = useCallback((id) => {
    setSavedSchemeIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }, []);

  const isSchemeSaved = useCallback((id) => {
    return savedSchemeIds.includes(id);
  }, [savedSchemeIds]);

  const updateUserProfile = useCallback((updates) => {
    setUserProfile(prev => ({ ...prev, ...updates }));
  }, []);

  // Stop / interrupt all audio
  const stopAudio = useCallback(() => {
    speechService.cancelSpeech();
    if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    setVoiceState('idle');
    setAudioPlaybackProgress(0);
  }, []);

  // Pause audio
  const pauseAudio = useCallback(() => {
    speechService.pauseSpeech();
    setVoiceState('paused');
  }, []);

  // Resume / Continue audio
  const resumeAudio = useCallback(() => {
    speechService.resumeSpeech();
    setVoiceState('speaking');
  }, []);

  // Repeat speech
  const repeatAudio = useCallback(() => {
    const textToSpeak = botResponse || t.demoFarmerAudioResponse;
    speakCustomText(textToSpeak);
  }, [botResponse, t]);

  // Speak custom text with comprehensive fallback
  const speakCustomText = useCallback((text) => {
    if (!text) return;
    stopAudio();
    setVoiceState('speaking');
    setAudioPlaybackProgress(0);

    const langCode = currentLangObj.code || 'mr-IN';

    // Start progress simulation timer
    let progress = 0;
    const estimatedDurationMs = Math.max(3000, text.length * 60);
    audioIntervalRef.current = setInterval(() => {
      progress += 100 / (estimatedDurationMs / 100);
      if (progress >= 100) {
        clearInterval(audioIntervalRef.current);
        setAudioPlaybackProgress(100);
        setTimeout(() => {
          setVoiceState('idle');
          setAudioPlaybackProgress(0);
        }, 500);
      } else {
        setAudioPlaybackProgress(Math.min(100, Math.round(progress)));
      }
    }, 100);

    speechService.speak({
      text,
      langCode,
      rate: userProfile.speechRate || 0.95,
      pitch: userProfile.speechPitch || 1.0,
      onStart: () => {
        setVoiceState('speaking');
      },
      onEnd: () => {
        clearInterval(audioIntervalRef.current);
        setVoiceState('idle');
        setAudioPlaybackProgress(0);
      },
      onPause: () => {
        setVoiceState('paused');
      },
      onResume: () => {
        setVoiceState('speaking');
      },
      onError: () => {
        // Fallback simulation continues
      }
    });
  }, [currentLangObj, userProfile, stopAudio]);

  // Start real speech recognition
  const startListening = useCallback(() => {
    stopAudio();
    setVoiceState('listening');
    setLiveTranscript('');
    setIsInterim(true);

    const langCode = currentLangObj.code || 'mr-IN';

    const started = speechService.startListening({
      lang: langCode,
      onStart: () => {
        setVoiceState('listening');
      },
      onResult: ({ transcript, isFinal }) => {
        setLiveTranscript(transcript);
        setIsInterim(!isFinal);
        if (isFinal) {
          handleUserQuery(transcript);
        }
      },
      onError: () => {
        // If microphone fails or permission denied, prompt simulated farmer query
        setVoiceState('idle');
      },
      onEnd: () => {
        if (voiceState === 'listening') {
          setVoiceState('idle');
        }
      }
    });

    if (!started) {
      // SpeechRecognition not supported in browser, simulate fallback
      setTimeout(() => {
        const fallbackText = currentLang === 'mr' 
          ? 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?'
          : t.demoFarmerQuery;
        setLiveTranscript(fallbackText);
        setIsInterim(false);
        handleUserQuery(fallbackText);
      }, 1200);
    }
  }, [stopAudio, currentLangObj, voiceState, currentLang, t]);

  const stopListening = useCallback(() => {
    speechService.stopListening();
    if (voiceState === 'listening') {
      setVoiceState('idle');
    }
  }, [voiceState]);

  // Process question and generate recommendations
  const handleUserQuery = useCallback((query) => {
    setVoiceState('processing');
    setTimeout(() => {
      let replyText = '';
      if (currentLang === 'mr') {
        replyText = 'तुमच्या शेतीसाठी ३ प्रमुख योजना उपलब्ध आहेत: १) प्रधानमंत्री किसान सन्मान निधी (वार्षिक ₹६,०००), २) प्रधानमंत्री पीक विमा योजना (फक्त ₹१ रुपयात संपूर्ण विमा), आणि ३) किसान क्रेडिट कार्ड (४% सवलतीच्या दरात शेती कर्ज). तसेच नमो शेतकरी योजनेतून अतिरिक्त ₹६,००० चा लाभ मिळतो.';
      } else {
        replyText = t.demoFarmerAudioResponse;
      }
      setBotResponse(replyText);
      setVoiceState('speaking');

      if (userProfile.autoAudio) {
        speakCustomText(replyText);
      }
    }, 1100);
  }, [currentLang, t, userProfile, speakCustomText]);

  // DEMO SCENARIO: Farmer from Maharashtra selects Marathi and says:
  // “माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?”
  const runFarmerDemo = useCallback(() => {
    setIsDemoRunning(true);
    stopAudio();
    // 1. Force Marathi language as requested
    setLanguage('mr');
    // 2. Open Live Transcription or Voice Assistant screen
    setActiveScreen('transcription');
    setLiveTranscript('');
    setVoiceState('listening');

    // Simulate animated speech recognition typing
    const demoQuery = 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?';
    let charIndex = 0;
    const typeInterval = setInterval(() => {
      charIndex++;
      setLiveTranscript(demoQuery.slice(0, charIndex));
      if (charIndex >= demoQuery.length) {
        clearInterval(typeInterval);
        setIsInterim(false);

        // 3. Move to processing state
        setTimeout(() => {
          setVoiceState('processing');
          
          // Pre-fill profile with Maharashtra small farmer
          setUserProfile(prev => ({
            ...prev,
            district: 'पुणे (Pune)',
            occupation: 'अल्पभूधारक शेतकरी (Small Farmer)',
            income: '₹ १ लाख ते ₹ २.५ लाख',
            landSize: '१ ते २.५ एकर (अल्पभूधारक)',
            farmingNeed: 'खत आणि बियाणे खरेदी (आर्थिक सहाय्य)'
          }));

          // 4. Generate bot response & start speaking
          setTimeout(() => {
            const marathiResponse = 'नमस्कार शेतकरी बंधू! तुमच्या शेतीसाठी प्रधानमंत्री किसान सन्मान निधी, प्रधानमंत्री पीक विमा योजना, आणि किसान क्रेडिट कार्ड या ३ प्रमुख योजना उपलब्ध आहेत. महाराष्ट्रात नमो शेतकरी योजनेचे अतिरिक्त ₹६,००० देखील मिळतात.';
            setBotResponse(marathiResponse);
            setVoiceState('speaking');
            speakCustomText(marathiResponse);
            setIsDemoRunning(false);
          }, 1200);
        }, 800);
      }
    }, 45);
  }, [setLanguage, stopAudio, speakCustomText]);

  // Reset all application data
  const resetAllData = useCallback(() => {
    stopAudio();
    localStorage.removeItem(LOCAL_STORAGE_KEYS.LANG);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.SAVED);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.PROFILE);
    setCurrentLangState('mr');
    setUserProfile(DEFAULT_PROFILE);
    setSavedSchemeIds(['pm-kisan']);
    setLiveTranscript('');
    setBotResponse('');
    setActiveScreen('welcome');
  }, [stopAudio]);

  return (
    <AppContext.Provider
      value={{
        currentLang,
        currentLangObj,
        t,
        setLanguage,
        activeScreen,
        setActiveScreen,
        voiceState,
        setVoiceState,
        liveTranscript,
        setLiveTranscript,
        isInterim,
        botResponse,
        setBotResponse,
        isDemoRunning,
        startListening,
        stopListening,
        handleUserQuery,
        runFarmerDemo,
        speakCustomText,
        pauseAudio,
        resumeAudio,
        repeatAudio,
        stopAudio,
        audioPlaybackProgress,
        savedSchemeIds,
        toggleSaveScheme,
        isSchemeSaved,
        userProfile,
        updateUserProfile,
        selectedSchemeForModal,
        setSelectedSchemeForModal,
        activeCategoryFilter,
        setActiveCategoryFilter,
        searchQuery,
        setSearchQuery,
        resetAllData,
        schemes: SCHEMES_DATA
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
