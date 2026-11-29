export const LANGUAGES = [
  { id: 'mr', name: 'मराठी', label: 'मराठी (मुख्य भाषा)', native: 'मराठी', code: 'mr-IN', flag: '🚩', greeting: 'नमस्कार! मी स्कीमसाथी आहे.' },
  { id: 'hi', name: 'हिंदी', label: 'हिन्दी', native: 'हिन्दी', code: 'hi-IN', flag: '🇮🇳', greeting: 'नमस्ते! मैं स्कीमसाथी हूँ।' },
  { id: 'en', name: 'English', label: 'English', native: 'English', code: 'en-IN', flag: '🌐', greeting: 'Welcome to SchemeSaathi.' },
  { id: 'gu', name: 'ગુજરાતી', label: 'ગુજરાતી', native: 'ગુજરાતી', code: 'gu-IN', flag: '🌾', greeting: 'નમસ્તે! હું સ્કીમસાથી છું.' },
  { id: 'ta', name: 'தமிழ்', label: 'தமிழ்', native: 'தமிழ்', code: 'ta-IN', flag: '🏛️', greeting: 'வணக்கம்! நான் ஸ்கீம்சாதி.' },
  { id: 'te', name: 'తెలుగు', label: 'తెలుగు', native: 'తెలుగు', code: 'te-IN', flag: '🌿', greeting: 'నమస్కారం! నేను స్కీమ్‌సాథి.' }
];

export const TRANSLATIONS = {
  mr: {
    appName: 'स्कीमसाथी',
    appSubname: 'शासकीय योजना सहाय्यक कक्ष',
    appTagline: 'महाराष्ट्र शासन व केंद्र सरकारच्या कल्याणकारी योजनांचे अधिकृत माहिती केंद्र',
    disclaimer: 'सदर संकेतस्थळावरील माहिती नागरिकांच्या प्राथमिक माहिती व मार्गदर्शनासाठी आहे. अंतिम पात्रता, मंजुरी आणि लाभ वितरण संबंधित शासकीय विभाग किंवा बँकेच्या नियमांनुसार लागू राहतील.',
    demoFarmerQuery: 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
    demoFarmerAudioResponse: 'नमस्कार शेतकरी बंधू! आपल्या शेतीसाठी केंद्र व महाराष्ट्र शासनाच्या महत्त्वाच्या योजना उपलब्ध आहेत. यामध्ये प्रधानमंत्री किसान सन्मान निधी, प्रधानमंत्री पीक विमा योजना, आणि किसान क्रेडिट कार्ड या प्रमुख योजनांचा समावेश आहे. नमो शेतकरी महासन्मान निधीतूनही लाभ मिळतो.',
    nav: {
      welcome: 'मुख्य पृष्ठ',
      schemes: 'शासकीय योजना',
      eligibility: 'पात्रता चाचणी',
      voice: 'ध्वनी सहाय्यक',
      transcription: 'थेट संवाद',
      saved: 'जतन केलेल्या योजना',
      profile: 'माहिती व प्राधान्ये',
      language: 'भाषा निवडा',
      details: 'योजना तपशील'
    },
    voiceStates: {
      idle: 'प्रश्न विचारण्यासाठी येथे क्लिक करा',
      listening: 'आपले म्हणणे ऐकत आहे, कृपया बोला...',
      processing: 'माहिती तपासली जात आहे...',
      speaking: 'माहिती वाचून दाखवली जात आहे...'
    },
    controls: {
      pause: 'थांबवा',
      continue: 'पुढे ऐका',
      repeat: 'पुन्हा ऐका',
      interrupt: 'बंद करा',
      startDemo: 'शेतकरी प्रात्यक्षिक पहा',
      micTap: 'माइक सुरू करा',
      applyNow: 'अधिकृत पोर्टलवर अर्ज करा',
      saveScheme: 'योजना जतन करा',
      saved: 'जतन केली आहे',
      viewDetails: 'संपूर्ण तपशील पहा',
      checkEligibility: 'पात्रता तपासा',
      back: 'मागे जा',
      next: 'पुढे जा',
      submit: 'योजनांची यादी पहा',
      reset: 'माहिती पूर्ववत करा'
    },
    screens: {
      welcome: {
        portalNotice: 'महाराष्ट्र शासन व भारत सरकार यांच्या लोककल्याणकारी योजनांचा अधिकृत सहाय्यक कक्ष',
        title: 'शासकीय योजनांची खात्रीशीर माहिती, थेट आपल्या भाषेत',
        description: 'शेतकरी बांधव, महिला, कामगार, ज्येष्ठ नागरिक आणि विद्यार्थ्यांसाठी केंद्र व राज्य शासनाच्या सर्व कल्याणकारी योजनांची अचूक माहिती, आवश्यक कागदपत्रे व अर्ज प्रक्रिया एकाच ठिकाणी.',
        farmerScenarioTitle: 'शेतकरी बांधवांसाठी प्रात्यक्षिक',
        farmerScenarioDesc: 'शेतकरी विचारतात: "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"',
        exploreBtn: 'पात्रता तपासा',
        viewSchemesBtn: 'सर्व योजना पहा',
        voiceBtn: 'आवाज सहाय्य सुरू करा',
        selectLangBtn: 'भाषा निवडा'
      },
      language: {
        title: 'आपली भाषा निवडा',
        subtitle: 'पोर्टलवरील सर्व माहिती पाहण्यासाठी आपली प्राधान्य भाषा निवडा',
        defaultNotice: 'डीफॉल्ट भाषा मराठी निवडलेली आहे.',
        confirmBtn: 'ही भाषा निश्चित करा'
      },
      voice: {
        title: 'ध्वनी सहाय्यक कक्ष',
        subtitle: 'टायपिंग न करता थेट बोलून आपल्या शेतीसाठी किंवा कुटुंबासाठी योजना शोधा',
        tapToSpeak: 'खालील माइक बटणावर क्लिक करा आणि आपला प्रश्न विचारा',
        sampleQueriesTitle: 'वारंवार विचारले जाणारे प्रश्न',
        samples: [
          'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
          'खते आणि बियाण्यांवर अनुदान कसे मिळेल?',
          'पीक नुकसान भरपाईसाठी अर्ज कसा करावा?',
          'सोलर कृषी पंपासाठी कोणती योजना आहे?'
        ]
      },
      transcription: {
        title: 'थेट आवाज नोंदणी',
        subtitle: 'आपण बोललेले शब्द येथे थेट मराठीत नोंदवले जात आहेत',
        waveformStatus: 'मायक्रोफोन सक्रिय आहे',
        clearBtn: 'मजकूर पुसा',
        speakThis: 'मजकूर ऐका',
        confidence: 'नोंदणी अचूकता'
      },
      eligibility: {
        title: 'पात्रता निकष प्रश्नावली',
        subtitle: 'आपल्या शेती, व्यवसाय व कौटुंबिक गरजेनुसार अचूक योजना शोधण्यासाठी खालील तपशील भरा',
        qDistrict: '१. आपला जिल्हा निवडा',
        qDistrictPlaceholder: 'जिल्हा निवडा (उदा. पुणे, नाशिक, अहमदनगर...)',
        qOccupation: '२. मुख्य व्यवसाय किंवा शेतकरी प्रकार',
        qIncome: '३. कुटुंबाचे एकूण वार्षिक उत्पन्न',
        qLand: '४. आपल्याकडील शेतजमिनीचे क्षेत्र',
        qNeeds: '५. सध्या कोणत्या प्रकारच्या मदतीची आवश्यकता आहे?',
        options: {
          occupations: ['अल्पभूधारक शेतकरी (१ ते २ हेक्टर)', 'सीमांत शेतकरी (१ हेक्टरपर्यंत)', 'कोरडवाहू शेतकरी', 'बागायतदार शेतकरी', 'शेतमजूर', 'इतर कृषी व्यवसाय'],
          incomes: ['₹ १ लाखापेक्षा कमी', '₹ १ लाख ते ₹ २.५ लाख', '₹ २.५ लाख ते ₹ ५ लाख', '₹ ५ लाखांपेक्षा जास्त'],
          lands: ['१ एकरापेक्षा कमी', '१ ते २.५ एकर (अल्पभूधारक)', '२.५ ते ५ एकर', '५ एकरांपेक्षा जास्त', 'स्वतःची जमीन नाही (कुळ किंवा शेतमजूर)'],
          needs: ['खत आणि बियाणे खरेदीसाठी अर्थसहाय्य', 'नैसर्गिक आपत्ती व पीक विमा नुकसान भरपाई', 'कमी व्याजदरात पीक कर्ज (KCC)', 'सोलर कृषी पंप अनुदान (कुसुम योजना)', 'ठिबक व तुषार सिंचन अनुदान', 'कृषी यांत्रिकीकरण व अवजारे अनुदान']
        }
      },
      recommendations: {
        title: 'उपलब्ध कल्याणकारी योजना',
        subtitle: 'आपल्या पात्रतेनुसार व गरजेनुसार उपलब्ध असलेल्या शासकीय योजनांची सूची',
        filterAll: 'सर्व योजना',
        filterAgriculture: 'शेती व कृषी',
        filterEducation: 'शिक्षण व शिष्यवृत्ती',
        filterFinance: 'कर्ज व वित्त पुरवठा',
        filterInsurance: 'पीक विमा',
        filterSubsidy: 'अनुदान व उपकरणे',
        foundCount: 'योजना उपलब्ध',
        verifiedOn: 'पडताळणी तारीख',
        sourceGov: 'अधिकृत शासकीय पोर्टल'
      },
      details: {
        title: 'योजनेचा संपूर्ण अधिकृत तपशील',
        ministryDept: 'मंत्रालय किंवा शासकीय विभाग',
        benefits: 'मिळणारे लाभ व आर्थिक मदत',
        eligibilityCriteria: 'पात्रतेचे निकष व अटी',
        requiredDocs: 'आवश्यक कागदपत्रांची यादी',
        applicationProcess: 'अर्ज करण्याची टप्प्याटप्प्याने पद्धत',
        officialLink: 'अधिकृत शासकीय संकेतस्थळ',
        lastUpdated: 'शेवटची शासकीय पडताळणी तारीख'
      },
      saved: {
        title: 'जतन केलेल्या योजना',
        subtitle: 'आपण नंतर पाहण्यासाठी जतन करून ठेवलेल्या शासकीय योजनांची यादी',
        empty: 'सध्या कोणतीही योजना जतन केलेली नाही. योजनांच्या सूचीमध्ये जाऊन जतन करा बटणावर क्लिक करा.',
        clearAll: 'सर्व काढून टाका'
      },
      profile: {
        title: 'नागरिक माहिती व प्राधान्ये',
        subtitle: 'आपली मूलभूत माहिती व ध्वनी वाचन गती व्यवस्थापित करा',
        userSection: 'नागरिक / शेतकरी माहिती',
        audioSection: 'ध्वनी वाचन प्राधान्ये',
        speed: 'बोलण्याचा वेग (Speed)',
        pitch: 'आवाज पट्टी (Pitch)',
        ttsToggle: 'माहितीचे स्वयंचलित ध्वनी वाचन चालू ठेवा',
        resetBtn: 'सर्व स्थानिक माहिती पूर्ववत करा',
        savedSuccess: 'माहिती सुरक्षितपणे जतन झाली आहे.'
      }
    }
  },
  hi: {
    appName: 'स्कीमसाथी',
    appSubname: 'सरकारी योजना सहायता केंद्र',
    appTagline: 'केंद्र व राज्य सरकार की कल्याणकारी योजनाओं का अधिकृत सेवा पोर्टल',
    disclaimer: 'यह जानकारी नागरिकों के प्राथमिक मार्गदर्शन हेतु है। अंतिम पात्रता, स्वीकृति एवं लाभ वितरण संबंधित सरकारी विभाग या बैंक के नियमानुसार मान्य होगी।',
    demoFarmerQuery: 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
    demoFarmerAudioResponse: 'नमस्ते किसान भाई! आपकी खेती के लिए केंद्र और महाराष्ट्र सरकार की प्रमुख कल्याणकारी योजनाएं उपलब्ध हैं। इनमें पीएम किसान सम्मान निधि, प्रधानमंत्री फसल बीमा योजना और किसान क्रेडिट कार्ड शामिल हैं।',
    nav: {
      welcome: 'मुख्य पृष्ठ',
      schemes: 'सरकारी योजनाएं',
      eligibility: 'पात्रता जांच',
      voice: 'ध्वनि सहायक',
      transcription: 'सीधा संवाद',
      saved: 'सहेजी गई योजनाएं',
      profile: 'विवरण व सेटिंग्स',
      language: 'भाषा चुनें',
      details: 'योजना विवरण'
    },
    voiceStates: {
      idle: 'प्रश्न पूछने के लिए यहाँ क्लिक करें',
      listening: 'आपकी बात सुन रहे हैं, कृपया बोलें...',
      processing: 'जानकारी जाँची जा रही है...',
      speaking: 'जानकारी पढ़कर सुनाई जा रही है...'
    },
    controls: {
      pause: 'रोकें',
      continue: 'आगे सुनें',
      repeat: 'दोबारा सुनें',
      interrupt: 'बंद करें',
      startDemo: 'किसान मार्गदर्शन डेमो',
      micTap: 'माइक चालू करें',
      applyNow: 'आधिकारिक पोर्टल पर आवेदन करें',
      saveScheme: 'योजना सहेजें',
      saved: 'सहेजी गई',
      viewDetails: 'पूरा विवरण देखें',
      checkEligibility: 'पात्रता जांचें',
      back: 'पीछे जाएं',
      next: 'आगे जाएं',
      submit: 'योजनाएं देखें',
      reset: 'रीसेट करें'
    },
    screens: {
      welcome: {
        portalNotice: 'भारत सरकार एवं राज्य शासन की जनहितैषी योजनाओं का अधिकृत नागरिक केंद्र',
        title: 'सरकारी योजनाओं की प्रमाणिक जानकारी, सीधे आपकी भाषा में',
        description: 'किसान, महिला, मजदूर व ग्रामीण परिवारों के लिए सभी केंद्रीय व राज्य योजनाओं की आधिकारिक जानकारी, आवश्यक दस्तावेज एवं आवेदन प्रक्रिया एक ही स्थान पर।',
        farmerScenarioTitle: 'किसान भाइयों हेतु मार्गदर्शन उदाहरण',
        farmerScenarioDesc: 'किसान का प्रश्न: "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"',
        exploreBtn: 'पात्रता जांचें',
        viewSchemesBtn: 'सभी योजनाएं देखें',
        voiceBtn: 'ध्वनि सहायक शुरू करें',
        selectLangBtn: 'भाषा चुनें'
      },
      language: {
        title: 'अपनी भाषा चुनें',
        subtitle: 'पोर्टल की जानकारी देखने के लिए अपनी पसंदीदा भाषा चुनें',
        defaultNotice: 'डिफ़ॉल्ट भाषा मराठी चुनी गई है।',
        confirmBtn: 'यह भाषा चुनें'
      },
      voice: {
        title: 'ध्वनि सहायता केंद्र',
        subtitle: 'बिना टाइप किए बोलकर अपनी खेती व परिवार हेतु सरकारी योजनाएं खोजें',
        tapToSpeak: 'नीचे दिए गए माइक बटन पर क्लिक करके अपना प्रश्न पूछें',
        sampleQueriesTitle: 'अक्सर पूछे जाने वाले प्रश्न',
        samples: [
          'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
          'मेरी खेती के लिए कौन सी सरकारी योजनाएं उपलब्ध हैं?',
          'फसल बीमा योजना के लिए क्या जरूरी है?',
          'किसान क्रेडिट कार्ड कैसे बनवाएं?'
        ]
      },
      transcription: {
        title: 'सीधा वाणी रूपांतरण',
        subtitle: 'आपके बोले गए शब्द यहाँ लिखे जा रहे हैं',
        waveformStatus: 'माइक्रोफ़ोन सक्रिय है',
        clearBtn: 'साफ करें',
        speakThis: 'मजकूर सुनें',
        confidence: 'गुणवत्ता'
      },
      eligibility: {
        title: 'पात्रता प्रश्नावली',
        subtitle: 'अपनी खेती और परिवार के अनुसार सही योजना खोजने हेतु जानकारी भरें',
        qDistrict: '१. अपना जिला चुनें',
        qDistrictPlaceholder: 'जिला चुनें (उदा. पुणे, नासिक, अहमदनगर...)',
        qOccupation: '२. मुख्य व्यवसाय या किसान श्रेणी',
        qIncome: '३. परिवार की वार्षिक आय',
        qLand: '४. आपके पास कितनी कृषि भूमि है?',
        qNeeds: '५. वर्तमान में किस सहायता की आवश्यकता है?',
        options: {
          occupations: ['लघु किसान (Small Farmer)', 'सीमांत किसान (Marginal Farmer)', 'बटाईदार किसान', 'कृषि मजदूर', 'अन्य कृषि कार्य'],
          incomes: ['₹ 1 लाख से कम', '₹ 1 लाख से ₹ 2.5 लाख', '₹ 2.5 लाख से ₹ 5 लाख', '₹ 5 लाख से अधिक'],
          lands: ['1 एकड़ से कम', '1 से 2.5 एकड़', '2.5 से 5 एकड़', '5 एकड़ से अधिक', 'भूमिहीन किसान'],
          needs: ['खाद एवं बीज सहायता', 'फसल बीमा और सुरक्षा', 'कम ब्याज पर ऋण (KCC)', 'सोलर कृषि पंप', 'ड्रिप/स्प्रिंकलर सिंचाई']
        }
      },
      recommendations: {
        title: 'उपयुक्त सरकारी योजनाएं',
        subtitle: 'आपकी पात्रता के आधार पर पहचानी गई कल्याणकारी योजनाएं',
        filterAll: 'सभी योजनाएं',
        filterAgriculture: 'कृषि एवं खेती',
        filterEducation: 'शिक्षा एवं छात्रवृत्ति',
        filterFinance: 'ऋण एवं वित्त',
        filterInsurance: 'फसल बीमा',
        filterSubsidy: 'सब्सिडी व उपकरण',
        foundCount: 'योजनाएं उपलब्ध',
        verifiedOn: 'सत्यापन तिथि',
        sourceGov: 'आधिकारिक पोर्टल'
      },
      details: {
        title: 'योजना का अधिकृत विवरण',
        ministryDept: 'मंत्रालय / विभाग',
        benefits: 'लाभ एवं वित्तीय सहायता',
        eligibilityCriteria: 'पात्रता मानदंड',
        requiredDocs: 'आवश्यक दस्तावेज',
        applicationProcess: 'आवेदन प्रक्रिया',
        officialLink: 'आधिकारिक सरकारी वेबसाइट',
        lastUpdated: 'अंतिम सत्यापन'
      },
      saved: {
        title: 'सहेजी गई योजनाएं',
        subtitle: 'आपकी बुकमार्क की गई योजनाएं',
        empty: 'कोई योजना अभी सहेजी नहीं गई है।',
        clearAll: 'सब हटाएं'
      },
      profile: {
        title: 'नागरिक विवरण व सेटिंग्स',
        subtitle: 'अपनी जानकारी और ध्वनि सेटिंग्स प्रबंधित करें',
        userSection: 'नागरिक विवरण',
        audioSection: 'ध्वनि सेटिंग्स',
        speed: 'बोलने की गति',
        pitch: 'ध्वनि पिच',
        ttsToggle: 'स्वचालित वॉइस प्रतिक्रिया',
        resetBtn: 'डेटा रीसेट करें',
        savedSuccess: 'जानकारी सुरक्षित रूप से सहेज ली गई है।'
      }
    }
  },
  en: {
    appName: 'SchemeSaathi',
    appSubname: 'Citizen Scheme Assistance Desk',
    appTagline: 'Official Public Information Portal for Central & State Welfare Schemes',
    disclaimer: 'Information provided is for preliminary public guidance only. Final eligibility, approval and benefit disbursal depend on the concerned government department or bank.',
    demoFarmerQuery: 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
    demoFarmerAudioResponse: 'Hello farmer friend! For your agriculture, key central and Maharashtra state schemes are available, including PM-KISAN, PM Fasal Bima Yojana, and Kisan Credit Card.',
    nav: {
      welcome: 'Home',
      schemes: 'Schemes',
      eligibility: 'Eligibility Check',
      voice: 'Voice Help',
      transcription: 'Live Speech',
      saved: 'Saved Schemes',
      profile: 'Settings',
      language: 'Language',
      details: 'Scheme Details'
    },
    voiceStates: {
      idle: 'Click to ask your question',
      listening: 'Listening, please speak now...',
      processing: 'Verifying details...',
      speaking: 'Reading details aloud...'
    },
    controls: {
      pause: 'Pause',
      continue: 'Continue',
      repeat: 'Repeat',
      interrupt: 'Stop',
      startDemo: 'View Farmer Demonstration',
      micTap: 'Turn on Mic',
      applyNow: 'Apply on Official Portal',
      saveScheme: 'Save Scheme',
      saved: 'Saved',
      viewDetails: 'View Details',
      checkEligibility: 'Check Eligibility',
      back: 'Back',
      next: 'Next',
      submit: 'View Schemes',
      reset: 'Reset'
    },
    screens: {
      welcome: {
        portalNotice: 'Public Assistance Center for Government of India & Government of Maharashtra Welfare Schemes',
        title: 'Verified government scheme guidance, in your own language',
        description: 'Centralized public access for farmers, rural families, women, and workers to discover eligible government benefits, required documents, and official application portals.',
        farmerScenarioTitle: 'Farmer Guidance Demonstration',
        farmerScenarioDesc: 'Farmer query: "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"',
        exploreBtn: 'Check Eligibility',
        viewSchemesBtn: 'View All Schemes',
        voiceBtn: 'Use Voice Assistant',
        selectLangBtn: 'Select Language'
      },
      language: {
        title: 'Select Language',
        subtitle: 'Choose your preferred language for navigating the portal',
        defaultNotice: 'Default language is set to Marathi (मराठी).',
        confirmBtn: 'Confirm Selection'
      },
      voice: {
        title: 'Voice Assistance Desk',
        subtitle: 'Ask your queries by voice without typing to find relevant welfare schemes',
        tapToSpeak: 'Click the microphone button below and ask your question',
        sampleQueriesTitle: 'Frequently Asked Questions',
        samples: [
          'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
          'What schemes are available for small farmers?',
          'How to apply for crop insurance subsidy?',
          'How to get Kisan Credit Card?'
        ]
      },
      transcription: {
        title: 'Live Speech Registration',
        subtitle: 'Your spoken query is being registered in text in real time',
        waveformStatus: 'Microphone is active',
        clearBtn: 'Clear',
        speakThis: 'Read Aloud',
        confidence: 'Registration Quality'
      },
      eligibility: {
        title: 'Eligibility Assessment Form',
        subtitle: 'Fill in your farming and family details to find exact matching government schemes',
        qDistrict: '1. Select your district',
        qDistrictPlaceholder: 'Select district (e.g. Pune, Nashik, Ahmednagar...)',
        qOccupation: '2. Primary occupation or farmer category',
        qIncome: '3. Total annual household income',
        qLand: '4. Agricultural landholding size',
        qNeeds: '5. What type of assistance is required currently?',
        options: {
          occupations: ['Small Farmer (1-2 Ha)', 'Marginal Farmer (<1 Ha)', 'Dryland Farmer', 'Irrigated Farmer', 'Agricultural Laborer', 'Allied Agri Business'],
          incomes: ['Under ₹ 1,00,000', '₹ 1,00,000 to ₹ 2,50,000', '₹ 2,50,000 to ₹ 5,00,000', 'Above ₹ 5,00,000'],
          lands: ['Under 1 Acre', '1 to 2.5 Acres (Marginal)', '2.5 to 5 Acres (Small)', 'Above 5 Acres', 'Landless / Tenant Farmer'],
          needs: ['Seeds & Fertilizer financial assistance', 'Natural calamity crop insurance compensation', 'Low-interest crop credit (KCC)', 'Solar agricultural pump subsidy (KUSUM)', 'Micro-irrigation & Drip subsidy', 'Farm mechanization & implement subsidy']
        }
      },
      recommendations: {
        title: 'Available Government Schemes',
        subtitle: 'Schemes matched according to your profile and eligibility criteria',
        filterAll: 'All Schemes',
        filterAgriculture: 'Agriculture',
        filterEducation: 'Education & Scholarships',
        filterFinance: 'Finance & Banking',
        filterInsurance: 'Crop Insurance',
        filterSubsidy: 'Subsidies & Equipment',
        foundCount: 'schemes available',
        verifiedOn: 'Verified On',
        sourceGov: 'Official Portal'
      },
      details: {
        title: 'Official Scheme Information',
        ministryDept: 'Ministry or Government Department',
        benefits: 'Key Benefits & Financial Assistance',
        eligibilityCriteria: 'Eligibility Criteria & Conditions',
        requiredDocs: 'Required Documents List',
        applicationProcess: 'Step-by-step Application Procedure',
        officialLink: 'Official Government Portal',
        lastUpdated: 'Last Verification Date'
      },
      saved: {
        title: 'Saved Schemes',
        subtitle: 'List of welfare schemes bookmarked for later reference',
        empty: 'No schemes saved yet. Click the bookmark button on any scheme card.',
        clearAll: 'Clear All'
      },
      profile: {
        title: 'Citizen Profile & Preferences',
        subtitle: 'Manage your basic details and speech audio preferences',
        userSection: 'Citizen / Farmer Information',
        audioSection: 'Audio Reading Preferences',
        speed: 'Speech Speed (Rate)',
        pitch: 'Voice Pitch',
        ttsToggle: 'Keep automatic audio reading enabled',
        resetBtn: 'Reset all stored local data',
        savedSuccess: 'Information saved securely.'
      }
    }
  },
  gu: {
    appName: 'સ્કીમસાથી',
    appSubname: 'સરકારી યોજના સેવા કેન્દ્ર',
    appTagline: 'કેન્દ્ર અને રાજ્ય સરકારની કલ્યાણકારી યોજનાઓનું સત્તાવાર માહિતી કેન્દ્ર',
    disclaimer: 'આ માહિતી ફક્ત નાગરિકોના પ્રાથમિક માર્ગદર્શન માટે છે. અંતિમ પાત્રતા, મંજૂરી અને લાભ વિતરણ સંબંધિત સરકારી વિભાગ અથવા બેંકના નિયમો અનુસાર રહેશે.',
    demoFarmerQuery: 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
    demoFarmerAudioResponse: 'નમસ્તે ખેડૂત મિત્ર! તમારી ખેતી માટે પીએમ કિસાન, પાક વીમા યોજના અને કિસાન ક્રેડિટ કાર્ડ મુખ્ય યોજનાઓ ઉપલબ્ધ છે.',
    nav: {
      welcome: 'મુખ્ય પૃષ્ઠ',
      schemes: 'યોજનાઓ',
      eligibility: 'પાત્રતા તપાસ',
      voice: 'અવાજ સહાય',
      transcription: 'સીધો સંવાદ',
      saved: 'સાચવેલ યોજનાઓ',
      profile: 'પ્રોફાઇલ',
      language: 'ભાષા',
      details: 'વિગત'
    },
    voiceStates: {
      idle: 'બોલવા માટે ક્લિક કરો',
      listening: 'સાંભળી રહ્યા છીએ…',
      processing: 'ચકાસી રહ્યા છીએ…',
      speaking: 'જવાબ બોલી રહ્યા છીએ…'
    },
    controls: {
      pause: 'અટકાવો',
      continue: 'ચાલુ રાખો',
      repeat: 'ફરી સાંભળો',
      interrupt: 'બંધ કરો',
      startDemo: 'ખેડૂત ડેમો જુઓ',
      micTap: 'માઈક શરૂ કરો',
      applyNow: 'સત્તાવાર પોર્ટલ પર અરજી કરો',
      saveScheme: 'સાચવો',
      saved: 'સાચવેલ છે',
      viewDetails: 'સંપૂર્ણ વિગતો જુઓ',
      checkEligibility: 'પાત્રતા જુઓ',
      back: 'પાછળ',
      next: 'આગળ',
      submit: 'યોજનાઓ બતાવો',
      reset: 'રીસેટ'
    },
    screens: {
      welcome: {
        portalNotice: 'સરકારી કલ્યાણકારી યોજનાઓનું જાહેર માહિતી કેન્દ્ર',
        title: 'સરકારી યોજનાઓની સત્તાવાર માહિતી, તમારી પોતાની ભાષામાં',
        description: 'ખેડૂતો અને નાગરિકો માટે તમામ યોજનાઓની માહિતી, જરૂરી દસ્તાવેજો અને અરજી પ્રક્રિયા એક જ સ્થળે.',
        farmerScenarioTitle: 'ખેડૂત માર્ગદર્શન ઉદાહરણ',
        farmerScenarioDesc: 'પ્રશ્ન: "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"',
        exploreBtn: 'પાત્રતા તપાસો',
        viewSchemesBtn: 'બધી યોજનાઓ',
        voiceBtn: 'અવાજ સહાય',
        selectLangBtn: 'ભાષા પસંદ કરો'
      },
      language: {
        title: 'તમારી ભાષા પસંદ કરો',
        subtitle: 'માહિતી જોવા માટે તમારી ભાષા પસંદ કરો',
        defaultNotice: 'મૂળભૂત ભાષા મરાઠી પસંદ કરેલ છે.',
        confirmBtn: 'ભાષા પસંદ કરો'
      },
      voice: {
        title: 'અવાજ સહાયતા ડેસ્ક',
        subtitle: 'ટાઈપ કર્યા વગર બોલીને સરકારી યોજનાઓ શોધો',
        tapToSpeak: 'માઈક પર ક્લિક કરો અને પૂછો',
        sampleQueriesTitle: 'ઉદાહરણ પ્રશ્નો',
        samples: [
          'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
          'મારી ખેતી માટે કઈ યોજનાઓ છે?',
          'પાક વીમા યોજના માટે કયા દસ્તાવેજો જોઈએ?'
        ]
      },
      transcription: {
        title: 'લાઈવ સંવાદ નોંધણી',
        subtitle: 'તમારો અવાજ લખાણમાં રૂપાંતરિત થઈ રહ્યો છે',
        waveformStatus: 'માઈક્રોફોન ચાલુ છે',
        clearBtn: 'સાફ કરો',
        speakThis: 'સાંભળો',
        confidence: 'ચોકસાઈ'
      },
      eligibility: {
        title: 'પાત્રતા પ્રશ્નાવલી',
        subtitle: 'યોગ્ય યોજનાઓ શોધવા વિગતો ભરો',
        qDistrict: '૧. તમારો જિલ્લો પસંદ કરો',
        qDistrictPlaceholder: 'જિલ્લો પસંદ કરો...',
        qOccupation: '૨. તમારો વ્યવસાય / ખેડૂત વર્ગ',
        qIncome: '૩. કુટુંબની વાર્ષિક આવક',
        qLand: '૪. જમીન વિસ્તાર',
        qNeeds: '૫. કઈ મદદની જરૂર છે?',
        options: {
          occupations: ['નાના ખેડૂત (Small)', 'સીમાંત ખેડૂત (Marginal)', 'ભાગીદાર ખેડૂત', 'ખેતમજૂર'],
          incomes: ['₹ 1 લાખથી ઓછી', '₹ 1 લાખ થી ₹ 2.5 લાખ', '₹ 2.5 લાખ થી ₹ 5 લાખ', '₹ 5 લાખથી વધુ'],
          lands: ['1 એકરથી ઓછી', '1 થી 2.5 એકર', '2.5 થી 5 એકર', '5 એકરથી વધુ'],
          needs: ['ખાતર અને બિયારણ સહાય', 'પાક વીમો', 'કિસાન ક્રેડિટ કાર્ડ લોન', 'સોલાર પંપ સબસિડી']
        }
      },
      recommendations: {
        title: 'તમારા માટે ઉપલબ્ધ યોજનાઓ',
        subtitle: 'પાત્રતા અનુસાર સરકારી યોજનાઓની યાદી',
        filterAll: 'બધી યોજનાઓ',
        filterAgriculture: 'ખેતીવાડી',
        filterEducation: 'શિક્ષણ અને શિષ્યવૃત્તિ',
        filterFinance: 'ધિરાણ અને નાણાકીય સેવાઓ',
        filterInsurance: 'પાક વીમો',
        filterSubsidy: 'સબસિડી',
        foundCount: 'યોજનાઓ ઉપલબ્ધ',
        verifiedOn: 'ચકાસણી તારીખ',
        sourceGov: 'સત્તાવાર પોર્ટલ'
      },
      details: {
        title: 'યોજનાની વિગતો',
        ministryDept: 'મંત્રાલય / વિભાગ',
        benefits: 'લાભ અને આર્થિક સહાય',
        eligibilityCriteria: 'પાત્રતા માપદંડ',
        requiredDocs: 'જરૂરી દસ્તાવેજો',
        applicationProcess: 'અરજી પ્રક્રિયા',
        officialLink: 'સત્તાવાર વેબસાઇટ',
        lastUpdated: 'છેલ્લી ચકાસણી'
      },
      saved: {
        title: 'સાચવેલ યોજનાઓ',
        subtitle: 'બુકમાર્ક કરેલી યોજનાઓ',
        empty: 'હજુ સુધી કોઈ યોજના સાચવી નથી.',
        clearAll: 'બધું કાઢી નાખો'
      },
      profile: {
        title: 'પ્રોફાઇલ અને સેટિંગ્સ',
        subtitle: 'તમારી માહિતી અને અવાજ સેટિંગ્સ',
        userSection: 'નાગરિક વિગત',
        audioSection: 'ઓડિયો સેટિંગ્સ',
        speed: 'ઝડપ',
        pitch: 'પિચ',
        ttsToggle: 'સ્વચાલિત અવાજ વાચન',
        resetBtn: 'ડેટા રીસેટ કરો',
        savedSuccess: 'વિગતો સચવાઈ ગઈ છે.'
      }
    }
  },
  ta: {
    appName: 'ஸ்கீம்சாதி',
    appSubname: 'அரசு திட்டங்கள் உதவி மையம்',
    appTagline: 'அரசு நலத்திட்டங்களின் நம்பகமான பொது தகவல் தளம்',
    disclaimer: 'இந்தத் தகவல் குடிமக்களின் முதற்கட்ட வழிகாட்டுதலுக்கு மட்டுமே. இறுதி தகுதி, ஒப்புதல் மற்றும் பலன் வழங்கல் ஆகியவை சம்பந்தப்பட்ட அரசுத் துறை அல்லது வங்கியின் விதிகளுக்கு உட்பட்டவை.',
    demoFarmerQuery: 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
    demoFarmerAudioResponse: 'வணக்கம் விவசாய நண்பரே! உங்கள் விவசாயத்திற்கு பிஎம் கிசான், பயிர் காப்பீட்டு திட்டம் போன்ற அரசு திட்டங்கள் உள்ளன.',
    nav: {
      welcome: 'முகப்பு',
      schemes: 'திட்டங்கள்',
      eligibility: 'தகுதி சோதனை',
      voice: 'குரல் உதவி',
      transcription: 'நேரடி உரை',
      saved: 'சேமிக்கப்பட்டவை',
      profile: 'சுயவிவரம்',
      language: 'மொழி',
      details: 'விவரங்கள்'
    },
    voiceStates: {
      idle: 'கேள்வி கேட்க கிளிக் செய்யவும்',
      listening: 'கேட்கிறது… பேசுங்கள்',
      processing: 'ஆராய்கிறது…',
      speaking: 'பதிலளிக்கிறது…'
    },
    controls: {
      pause: 'நிறுத்து',
      continue: 'தொடரவும்',
      repeat: 'மீண்டும் கேள்',
      interrupt: 'நிறுத்து',
      startDemo: 'விவசாயி மாதிரி காண்க',
      micTap: 'மைக் ஆன் செய்',
      applyNow: 'அதிகாரப்பூர்வ தளத்தில் விண்ணப்பிக்கவும்',
      saveScheme: 'சேமிக்க',
      saved: 'சேமிக்கப்பட்டது',
      viewDetails: 'முழு விவரம்',
      checkEligibility: 'தகுதியை சரிபார்க்கவும்',
      back: 'பின்செல்',
      next: 'அடுத்து',
      submit: 'திட்டங்களை பார்க்க',
      reset: 'மீட்டமை'
    },
    screens: {
      welcome: {
        portalNotice: 'அரசு நலத்திட்டங்களுக்கான பொது சேவை மையம்',
        title: 'அரசு நலத்திட்டங்கள், உங்கள் தாய்மொழியில்',
        description: 'விவசாயிகள் மற்றும் பொதுமக்களுக்கான அனைத்து நலத்திட்டங்கள், ஆவணங்கள் மற்றும் விண்ணப்ப வழிகாட்டி.',
        farmerScenarioTitle: 'விவசாயி வழிகாட்டுதல் உதாரணம்',
        farmerScenarioDesc: 'கேள்வி: "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"',
        exploreBtn: 'தகுதி பார்க்க',
        viewSchemesBtn: 'அனைத்து திட்டங்கள்',
        voiceBtn: 'குரல் உதவி',
        selectLangBtn: 'மொழி தேர்வு'
      },
      language: {
        title: 'மொழியை தேர்வு செய்யவும்',
        subtitle: 'விருப்பமான மொழியை தேர்வு செய்க',
        defaultNotice: 'இயல்புநிலை மொழியாக மராத்தி தேர்ந்தெடுக்கப்பட்டுள்ளது.',
        confirmBtn: 'மொழியை உறுதிசெய்'
      },
      voice: {
        title: 'குரல் உதவி மையம்',
        subtitle: 'தட்டச்சு செய்யாமல் பேசி திட்டங்களை அறியவும்',
        tapToSpeak: 'மைக்கை கிளிக் செய்து பேசவும்',
        sampleQueriesTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
        samples: [
          'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
          'விவசாயிகளுக்கு என்ன அரசு திட்டங்கள் உள்ளன?',
          'பயிர் காப்பீடு பெறுவது எப்படி?'
        ]
      },
      transcription: {
        title: 'நேரடி குரல் பதிவு',
        subtitle: 'நீங்கள் பேசியது உரையாக மாறுகிறது',
        waveformStatus: 'மைக் இயங்குகிறது',
        clearBtn: 'அழி',
        speakThis: 'கேளுங்கள்',
        confidence: 'துல்லியம்'
      },
      eligibility: {
        title: 'தகுதி மதிப்பீடு படிவம்',
        subtitle: 'சரியான திட்டங்களை பெற விவரங்களை உள்ளிடவும்',
        qDistrict: '1. உங்கள் மாவட்டம் தேர்வு செய்க',
        qDistrictPlaceholder: 'மாவட்டம் தேர்வு செய்க...',
        qOccupation: '2. உங்கள் தொழில் / விவசாய வகை',
        qIncome: '3. குடும்ப ஆண்டு வருமானம்',
        qLand: '4. சாகுபடி நில அளவு',
        qNeeds: '5. தற்போதைய விவசாய தேவை என்ன?',
        options: {
          occupations: ['சிறு விவசாயி', 'குறு விவசாயி', 'குத்தகை விவசாயி', 'விவசாய கூலி'],
          incomes: ['₹ 1 லட்சத்திற்கும் கீழ்', '₹ 1 லட்சம் முதல் ₹ 2.5 லட்சம்', '₹ 2.5 லட்சம் முதல் ₹ 5 லட்சம்', '₹ 5 லட்சத்திற்கும் மேல்'],
          lands: ['1 ஏக்கருக்கும் குறைவு', '1 முதல் 2.5 ஏக்கர்', '2.5 முதல் 5 ஏக்கர்', '5 ஏக்கருக்கு மேல்'],
          needs: ['உரம் & விதை மானியம்', 'பயிர் காப்பீடு', 'குறைந்த வட்டி கடன் (KCC)', 'சோலார் பம்ப் மானியம்']
        }
      },
      recommendations: {
        title: 'பரிந்துரைக்கப்பட்ட திட்டங்கள்',
        subtitle: 'உங்கள் தகுதியின் அடிப்படையில் கண்டறியப்பட்டவை',
        filterAll: 'அனைத்து திட்டங்கள்',
        filterAgriculture: 'விவசாயம்',
        filterEducation: 'கல்வி & உதவித்தொகை',
        filterFinance: 'கடன் & நிதி சேவைகள்',
        filterInsurance: 'பயிர் காப்பீடு',
        filterSubsidy: 'மானியம்',
        foundCount: 'திட்டங்கள் உள்ளன',
        verifiedOn: 'சரிபார்க்கப்பட்ட தேதி',
        sourceGov: 'அரசு தளம்'
      },
      details: {
        title: 'திட்டத்தின் முழு விவரம்',
        ministryDept: 'அமைச்சகம் / துறை',
        benefits: 'பலன்கள் மற்றும் நிதி உதவி',
        eligibilityCriteria: 'தகுதி வரம்புகள்',
        requiredDocs: 'தேவையான ஆவணங்கள்',
        applicationProcess: 'விண்ணப்பிக்கும் முறை',
        officialLink: 'அதிகாரப்பூர்வ தளம்',
        lastUpdated: 'கடைசி சரிபார்ப்பு'
      },
      saved: {
        title: 'சேமிக்கப்பட்ட திட்டங்கள்',
        subtitle: 'நீங்கள் குறித்து வைத்த திட்டங்கள்',
        empty: 'திட்டங்கள் எதுவும் இன்னும் சேமிக்கப்படவில்லை.',
        clearAll: 'அனைத்தும் நீக்கு'
      },
      profile: {
        title: 'சுயவிவரம் மற்றும் அமைப்புகள்',
        subtitle: 'உங்கள் விவரங்கள் மற்றும் குரல் அமைப்புகள்',
        userSection: 'பயனர் விவரம்',
        audioSection: 'ஆடியோ அமைப்புகள்',
        speed: 'பேசும் வேகம்',
        pitch: 'குரல் சுருதி',
        ttsToggle: 'தானியங்கி குரல் வாசிப்பு',
        resetBtn: 'தரவை மீட்டமை',
        savedSuccess: 'விவரங்கள் சேமிக்கப்பட்டன.'
      }
    }
  },
  te: {
    appName: 'స్కీమ్‌సాథి',
    appSubname: 'ప్రభుత్వ పథకాల సేవా కేంద్రం',
    appTagline: 'ప్రభుత్వ సంక్షేమ పథకాల అధికారిక ప్రజా సమాచార పోర్టల్',
    disclaimer: 'ఈ పోర్టల్‌లోని సమాచారం పౌరుల ప్రాథమిక మార్గదర్శకత్వం కొరకు మాత్రమే. తుది అర్హత, ఆమోదం మరియు లబ్ధి పంపిణీ సంబంధిత ప్రభుత్వ శాఖ లేదా బ్యాంక్ నిబంధనలపై ఆధారపడి ఉంటుంది.',
    demoFarmerQuery: 'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
    demoFarmerAudioResponse: 'నమస్కారం రైతు సోదరుడా! మీ వ్యవసాయం కోసం పీఎం కిసాన్, ఫసల్ బీమా యోజన వంటి ప్రముఖ ప్రభుత్వ పథకాలు అందుబాటులో ఉన్నాయి.',
    nav: {
      welcome: 'ప్రధాన పేజీ',
      schemes: 'పథకాలు',
      eligibility: 'అర్హత పరీక్ష',
      voice: 'వాయిస్ సహాయం',
      transcription: 'నేరుగా సంభాషణ',
      saved: 'భద్రపరిచినవి',
      profile: 'ప్రొఫైల్',
      language: 'భాష',
      details: 'వివరాలు'
    },
    voiceStates: {
      idle: 'ప్రశ్న అడగడానికి క్లిక్ చేయండి',
      listening: 'వింటోంది… మాట్లాడండి',
      processing: 'పరిశీలిస్తోంది…',
      speaking: 'సమాధానం చదువుతోంది…'
    },
    controls: {
      pause: 'నిలపండి',
      continue: 'కొనసాగించండి',
      repeat: 'మళ్లీ వినండి',
      interrupt: 'ఆపివేయండి',
      startDemo: 'రైతు డెమో చూడండి',
      micTap: 'మైక్ ప్రారంభించండి',
      applyNow: 'అధికారిక పోర్టల్‌లో దరఖాస్తు చేయండి',
      saveScheme: 'సేవ్ చేయండి',
      saved: 'సేవ్ చేయబడింది',
      viewDetails: 'పూర్తి వివరాలు చూడండి',
      checkEligibility: 'అర్హతను తనిఖీ చేయండి',
      back: 'వెనుకకు',
      next: 'తరువాత',
      submit: 'పథకాలు చూడండి',
      reset: 'రీసెట్'
    },
    screens: {
      welcome: {
        portalNotice: 'ప్రభుత్వ సంక్షేమ పథకాల సహాయక కేంద్రం',
        title: 'ప్రభుత్వ పథకాల సరైన సమాచారం, మీ స్వంత భాషలోనే',
        description: 'రైతులు మరియు సామాన్య పౌరుల కోసం ప్రభుత్వ సంక్షేమ పథకాలు, అవసరమైన పత్రాలు మరియు దరఖాస్తు విధానం ఒకే చోట.',
        farmerScenarioTitle: 'రైతు మార్గదర్శక ఉదాహరణ',
        farmerScenarioDesc: 'రైతు ప్రశ్న: "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"',
        exploreBtn: 'అర్హత తనిఖీ',
        viewSchemesBtn: 'అన్ని పథకాలు',
        voiceBtn: 'వాయిస్ సహాయం',
        selectLangBtn: 'భాష ఎంచుకోండి'
      },
      language: {
        title: 'మీ భాషను ఎంచుకోండి',
        subtitle: 'పోర్టల్ సమాచారం కోసం భాషను ఎంచుకోండి',
        defaultNotice: 'డిఫాల్ట్ భాషగా మరాఠీ ఎంపిక చేయబడింది.',
        confirmBtn: 'భాషను నిర్ధారించండి'
      },
      voice: {
        title: 'వాయిస్ సహాయక కేంద్రం',
        subtitle: 'టైప్ చేయకుండా మాట్లాడి సంక్షేమ పథకాలను తెలుసుకోండి',
        tapToSpeak: 'మైక్ నొక్కి మీ ప్రశ్న అడగండి',
        sampleQueriesTitle: 'తరచుగా అడిగే ప్రశ్నలు',
        samples: [
          'माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?',
          'రైతులకు ఉన్న ముఖ్యమైన ప్రభుత్వ పథకాలు ఏవి?',
          'పంట బీమా ఎలా దరఖాస్తు చేసుకోవాలి?'
        ]
      },
      transcription: {
        title: 'ప్రత్యక్ష వాయిస్ నమోదు',
        subtitle: 'మీరు మాట్లాడిన పదాలు ఇక్కడ నమోదవుతున్నాయి',
        waveformStatus: 'మైక్రోఫోన్ ఆన్‌లో ఉంది',
        clearBtn: 'క్లియర్ చేయండి',
        speakThis: 'వినండి',
        confidence: 'నాణ్యత'
      },
      eligibility: {
        title: 'అర్హత తనిఖీ ఫారమ్',
        subtitle: 'మీకు సరిపోయే పథకాల కోసం వివరాలు నమోదు చేయండి',
        qDistrict: '1. మీ జిల్లాను ఎంచుకోండి',
        qDistrictPlaceholder: 'జిల్లాను ఎంచుకోండి...',
        qOccupation: '2. మీ వృత్తి / రైతు వర్గం',
        qIncome: '3. కుటుంబ వార్షిక ఆదాయం',
        qLand: '4. సాగుభూమి విస్తీర్ణం',
        qNeeds: '5. ప్రస్తుత సహాయం ఏమిటి?',
        options: {
          occupations: ['చిన్న రైతు (Small Farmer)', 'సన్నకారు రైతు (Marginal)', 'కౌలు రైతు', 'వ్యవసాయ కూలీ'],
          incomes: ['₹ 1 లక్ష కంటే తక్కువ', '₹ 1 లక్ష నుండి ₹ 2.5 లక్షలు', '₹ 2.5 లక్షల నుండి ₹ 5 లక్షలు', '₹ 5 లక్షల కంటే ఎక్కువ'],
          lands: ['1 ఎకరం కంటే తక్కువ', '1 నుండి 2.5 ఎకరాలు', '2.5 నుండి 5 ఎకరాలు', '5 ఎకరాల కంటే ఎక్కువ'],
          needs: ['ఎరువులు & విత్తనాల సాయం', 'పంట బీమా భద్రత', 'తక్కువ వడ్డీ రుణం (KCC)', 'సోలార్ పంప్ సబ్సిడీ']
        }
      },
      recommendations: {
        title: 'లభ్యమయ్యే సంక్షేమ పథకాలు',
        subtitle: 'మీ అర్హత మరియు ప్రశ్న ఆధారంగా ఎంపిక చేయబడినవి',
        filterAll: 'అన్ని పథకాలు',
        filterAgriculture: 'వ్యవసాయం',
        filterEducation: 'విద్య & స్కాలర్‌షిప్‌లు',
        filterFinance: 'రుణాలు & ఫైనాన్స్',
        filterInsurance: 'పంట బీమా',
        filterSubsidy: 'సబ్సిడీ',
        foundCount: 'పథకాలు అందుబాటులో ఉన్నాయి',
        verifiedOn: 'ధృవీకరించబడిన తేదీ',
        sourceGov: 'అధికారిక పోర్టల్'
      },
      details: {
        title: 'పథకం పూర్తి వివరాలు',
        ministryDept: 'మంత్రిత్వ శాఖ / విభాగం',
        benefits: 'ప్రయోజనాలు మరియు ఆర్థిక సహాయం',
        eligibilityCriteria: 'అర్హత నిబంధనలు',
        requiredDocs: 'కావలసిన పత్రాలు',
        applicationProcess: 'దరఖాస్తు విధానం',
        officialLink: 'అధికారిక వెబ్‌సైట్',
        lastUpdated: 'చివరిసారి ధృవీకరించిన తేదీ'
      },
      saved: {
        title: 'భద్రపరచిన పథకాలు',
        subtitle: 'మీరు బుక్‌మార్క్ చేసుకున్న పథకాలు',
        empty: 'ఇంకా ఎటువంటి పథకాలు సేవ్ చేయబడలేదు.',
        clearAll: 'అన్నీ తొలగించు'
      },
      profile: {
        title: 'ప్రొఫైల్ మరియు సెట్టింగ్‌లు',
        subtitle: 'మీ వివరాలు మరియు ఆడియో సెట్టింగ్‌లు',
        userSection: 'వినియోగదారు సమాచారం',
        audioSection: 'ఆడియో సెట్టింగ్‌లు',
        speed: 'మాట్లాడే వేగం',
        pitch: 'స్వర స్థాయి',
        ttsToggle: 'ఆటోమేటిక్ వాయిస్ రీడింగ్',
        resetBtn: 'డేటా రీసెట్ చేయండి',
        savedSuccess: 'వివరాలు విజయవంతంగా సేవ్ చేయబడ్డాయి.'
      }
    }
  }
};
