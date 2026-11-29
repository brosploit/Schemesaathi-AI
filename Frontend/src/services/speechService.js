/**
 * Web Speech Recognition & Speech Synthesis Service
 * Provides reliable speech-to-text and text-to-speech with full controls:
 * Pause, Continue, Repeat, Interrupt, and simulated fallback.
 */

class SpeechService {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.currentUtterance = null;
    this.isPaused = false;
    this.lastSpokenText = '';
    this.lastSpokenLang = 'mr-IN';
    this.currentVoiceRate = 0.95;
    this.currentVoicePitch = 1.0;
  }

  get isRecognitionSupported() {
    if (typeof window === 'undefined') return false;
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  get isSynthesisSupported() {
    if (typeof window === 'undefined') return false;
    return !!window.speechSynthesis;
  }

  /**
   * Start Speech Recognition
   */
  startListening({
    lang = 'mr-IN',
    onStart,
    onResult,
    onError,
    onEnd
  }) {
    if (this.isListening) {
      this.stopListening();
    }

    if (!this.isRecognitionSupported) {
      if (onError) onError(new Error('Browser does not support SpeechRecognition'));
      return false;
    }

    try {
      const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognitionClass();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = lang;

      this.recognition.onstart = () => {
        this.isListening = true;
        if (onStart) onStart();
      };

      this.recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        if (onResult) {
          onResult({
            transcript: finalTranscript || interimTranscript,
            isFinal: !!finalTranscript
          });
        }
      };

      this.recognition.onerror = (event) => {
        this.isListening = false;
        if (onError) onError(event);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (onEnd) onEnd();
      };

      this.recognition.start();
      return true;
    } catch (err) {
      this.isListening = false;
      if (onError) onError(err);
      return false;
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
    }
    this.isListening = false;
  }

  /**
   * Speak Text via SpeechSynthesis
   */
  speak({
    text,
    langCode = 'mr-IN',
    rate = 0.95,
    pitch = 1.0,
    onStart,
    onEnd,
    onPause,
    onResume,
    onError
  }) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    // Cancel any ongoing speech first
    this.cancelSpeech();

    this.lastSpokenText = text;
    this.lastSpokenLang = langCode;
    this.currentVoiceRate = rate;
    this.currentVoicePitch = pitch;
    this.isPaused = false;

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      utterance.rate = rate;
      utterance.pitch = pitch;

      // Select matching voice if available
      const voices = this.synth.getVoices ? this.synth.getVoices() : [];
      if (voices.length > 0) {
        const langPrefix = langCode.split('-')[0];
        const matchVoice = voices.find(v => v.lang === langCode || v.lang.startsWith(langPrefix));
        if (matchVoice) {
          utterance.voice = matchVoice;
        }
      }

      utterance.onstart = () => {
        this.isPaused = false;
        if (onStart) onStart();
      };

      utterance.onend = () => {
        this.isPaused = false;
        this.currentUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onpause = () => {
        this.isPaused = true;
        if (onPause) onPause();
      };

      utterance.onresume = () => {
        this.isPaused = false;
        if (onResume) onResume();
      };

      utterance.onerror = (err) => {
        this.isPaused = false;
        this.currentUtterance = null;
        if (onError) onError(err);
      };

      this.currentUtterance = utterance;
      this.synth.speak(utterance);
    } catch (err) {
      if (onError) onError(err);
    }
  }

  /**
   * Pause Speaking
   */
  pauseSpeech() {
    if (this.synth && this.synth.speaking && !this.isPaused) {
      try {
        this.synth.pause();
        this.isPaused = true;
        return true;
      } catch (e) {
        console.error(e);
      }
    }
    return false;
  }

  /**
   * Continue / Resume Speaking
   */
  resumeSpeech() {
    if (this.synth && this.synth.paused) {
      try {
        this.synth.resume();
        this.isPaused = false;
        return true;
      } catch (e) {
        console.error(e);
      }
    }
    return false;
  }

  /**
   * Repeat Last Spoken Text
   */
  repeatSpeech(callbacks = {}) {
    if (this.lastSpokenText) {
      this.speak({
        text: this.lastSpokenText,
        langCode: this.lastSpokenLang,
        rate: this.currentVoiceRate,
        pitch: this.currentVoicePitch,
        ...callbacks
      });
      return true;
    }
    return false;
  }

  /**
   * Interrupt / Stop Speaking Immediately
   */
  cancelSpeech() {
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {
        // ignore
      }
    }
    this.isPaused = false;
    this.currentUtterance = null;
  }
}

export const speechService = new SpeechService();
