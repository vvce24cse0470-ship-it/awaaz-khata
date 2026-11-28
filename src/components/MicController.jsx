import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, Globe, Sparkles, CheckCircle2, ChevronDown, Volume2, VolumeX, Keyboard, Radio } from 'lucide-react';
import AudioVisualizer from './AudioVisualizer';
import { SUPPORTED_LANGUAGES, PAN_INDIA_SAMPLE_PRESETS } from '../data/mockData';

// Wake word variants (all languages)
const WAKE_WORDS = [
  'hey khata', 'हे खाता', 'सुनो खाता', 'hey kata', 'aye khata',
  'hey katha', 'अरे खाता', 'khata sun', 'खाता सुनो', 'listen khata',
  'khata wake', 'hey bahi', 'oi khata', 'ஏய் கட்டா', 'ఏయ్ ఖాతా',
  'ಹೇ ಖಾತ', 'ഹേ ഖാത', 'হে খাতা', 'ਹੇ ਖਾਤਾ', 'હે ખાતા'
];

function matchesWakeWord(text) {
  const lower = text.toLowerCase().trim();
  return WAKE_WORDS.some(w => lower.includes(w.toLowerCase()));
}

export default function MicController({
  onVoiceCommand,
  isProcessing,
  lastAction,
  selectedLang,
  onLanguageChange,
  soundboxActive,
  onToggleSoundbox
}) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [micSupported, setMicSupported] = useState(true);
  const [wakeWordActive, setWakeWordActive] = useState(false);
  const [wakeDetected, setWakeDetected] = useState(false);

  const recognitionRef = useRef(null);        // main command listener
  const wakeRecognitionRef = useRef(null);    // always-on wake word listener
  const isListeningRef = useRef(false);       // shadow ref for closure safety
  const isProcessingRef = useRef(isProcessing);

  useEffect(() => { isProcessingRef.current = isProcessing; }, [isProcessing]);

  // ── Main recognition instance (re-created on lang change) ────────────────
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = selectedLang;

    recognition.onstart = () => {
      setIsListening(true);
      isListeningRef.current = true;
      setTranscript('');
    };

    recognition.onresult = (event) => {
      let current = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        current += event.results[i][0].transcript;
      }
      setTranscript(current);
    };

    recognition.onerror = (event) => {
      console.warn('Speech recognition error:', event.error);
      setIsListening(false);
      isListeningRef.current = false;
    };

    recognition.onend = () => {
      setIsListening(false);
      isListeningRef.current = false;
    };

    recognitionRef.current = recognition;
    return () => { recognitionRef.current?.abort(); };
  }, [selectedLang]);

  // ── Fire command when listening ends ────────────────────────────────────
  useEffect(() => {
    if (!isListening && transcript.trim().length > 0) {
      onVoiceCommand(transcript, selectedLang);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening]);

  // ── Wake-word always-on listener ─────────────────────────────────────────
  const startWakeListener = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const wake = new SpeechRecognition();
    wake.continuous = true;
    wake.interimResults = true;
    wake.lang = selectedLang;
    wake.maxAlternatives = 3;

    wake.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const alt0 = event.results[i][0].transcript;
        if (matchesWakeWord(alt0)) {
          setWakeDetected(true);
          setTimeout(() => setWakeDetected(false), 2000);
          if (!isListeningRef.current && !isProcessingRef.current) {
            // Brief delay so wake-listener finishes its cycle
            setTimeout(() => {
              try {
                recognitionRef.current?.start();
              } catch (e) {
                console.warn('Wake-triggered start error:', e);
              }
            }, 350);
          }
          return;
        }
      }
    };

    wake.onerror = (e) => {
      if (e.error === 'not-allowed') {
        setWakeWordActive(false);
      }
    };

    // Restart on end so it stays continuous
    wake.onend = () => {
      if (wakeRecognitionRef.current === wake) {
        try { wake.start(); } catch (_) {}
      }
    };

    try {
      wake.start();
      wakeRecognitionRef.current = wake;
    } catch (e) {
      console.warn('Wake word listener start error:', e);
    }
  }, [selectedLang]);

  const stopWakeListener = useCallback(() => {
    const w = wakeRecognitionRef.current;
    if (w) {
      wakeRecognitionRef.current = null; // nullify before stop so onend doesn't restart
      try { w.stop(); } catch (_) {}
    }
  }, []);

  useEffect(() => {
    if (wakeWordActive) {
      startWakeListener();
    } else {
      stopWakeListener();
    }
    return () => { stopWakeListener(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wakeWordActive, selectedLang]);

  // ── Spacebar Push-To-Talk ────────────────────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.code === 'Space' &&
        e.target.tagName !== 'INPUT' &&
        e.target.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        if (!isListeningRef.current && !isProcessingRef.current) {
          toggleListening();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleListening = () => {
    if (!micSupported) {
      alert('Browser speech recognition not supported. Click any preset below to test!');
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      try { recognitionRef.current?.start(); } catch (err) { console.error(err); }
    }
  };

  const handlePresetClick = (preset) => {
    onLanguageChange(preset.langCode);
    setTranscript(preset.prompt);
    onVoiceCommand(preset.prompt, preset.langCode);
  };

  const currentLangObj = SUPPORTED_LANGUAGES.find(l => l.code === selectedLang) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-orange-100 flex flex-col items-center relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-orange-100/50 via-amber-50/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* ── Top Controls Bar ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 mb-4 z-10">
        <div className="flex items-center gap-2 flex-wrap">

          {/* Soundbox Mode Toggle */}
          <button
            onClick={onToggleSoundbox}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all shadow-xs ${
              soundboxActive
                ? 'bg-blue-600 text-white border-blue-700 shadow-blue-500/20'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 border-stone-200'
            }`}
            title="Digital Soundbox: plays chime and announces payment receipt"
          >
            {soundboxActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                <span>Soundbox ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Soundbox OFF</span>
              </>
            )}
          </button>

          {/* Wake Word Toggle */}
          <button
            onClick={() => setWakeWordActive(v => !v)}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all shadow-xs ${
              wakeWordActive
                ? wakeDetected
                  ? 'bg-green-500 text-white border-green-600 shadow-green-400/30 scale-105'
                  : 'bg-purple-600 text-white border-purple-700 shadow-purple-500/20'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 border-stone-200'
            }`}
            title='Say "Hey Khata" / "सुनो खाता" to trigger voice hands-free'
          >
            <Radio className={`w-3.5 h-3.5 ${wakeWordActive ? 'animate-pulse' : ''}`} />
            {wakeWordActive
              ? wakeDetected
                ? '🟢 Wake!'
                : 'Hey Khata ON'
              : 'Hey Khata OFF'}
          </button>

          {/* Spacebar hint */}
          <span className="text-[11px] font-semibold text-stone-500 hidden sm:flex items-center gap-1">
            <Keyboard className="w-3 h-3 text-stone-400" />
            Spacebar: PTT
          </span>
        </div>

        {/* Language Dropdown */}
        <div className="relative">
          <select
            value={selectedLang}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="appearance-none bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-800 text-xs font-semibold py-2 pl-3 pr-8 rounded-xl cursor-pointer transition-colors focus:outline-none focus:border-orange-500"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name} ({lang.native})
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-stone-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Wake-word hint banner */}
      {wakeWordActive && (
        <div className={`w-full mb-3 px-4 py-2 rounded-2xl text-center text-xs font-semibold transition-all ${
          wakeDetected
            ? 'bg-green-100 text-green-800 border border-green-300 scale-105'
            : 'bg-purple-50 text-purple-700 border border-purple-200'
        }`}>
          {wakeDetected
            ? '🎙️ Wake word detected! Listening for your command…'
            : '🔊 Say "Hey Khata" / "सुनो खाता" to start hands-free'}
        </div>
      )}

      {/* Waveform Visualizer */}
      <AudioVisualizer isListening={isListening} isProcessing={isProcessing} />

      {/* Main Microphone Button */}
      <div className="relative my-3">
        {isListening && (
          <>
            <div className="absolute inset-0 rounded-full bg-orange-500/20 animate-ping" />
            <div className="absolute -inset-3 rounded-full border-2 border-orange-400/40 animate-pulse" />
          </>
        )}

        <button
          onClick={toggleListening}
          disabled={isProcessing}
          aria-label="Toggle Microphone"
          className={`relative z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl ${
            isListening
              ? 'bg-gradient-to-tr from-red-600 to-orange-500 text-white scale-105 shadow-orange-500/30'
              : isProcessing
              ? 'bg-stone-300 text-stone-500 cursor-wait'
              : 'bg-gradient-to-tr from-orange-600 to-amber-500 text-white hover:scale-105 hover:shadow-orange-500/25 active:scale-95'
          }`}
        >
          <Mic className="w-10 h-10" />
        </button>
      </div>

      {/* Live Transcript Display */}
      <div className="text-center min-h-[44px] max-w-lg px-4 z-10">
        {isListening ? (
          <p className="text-stone-700 font-medium text-sm sm:text-base animate-pulse">
            {transcript || `Listening in ${currentLangObj.name} (${currentLangObj.native})… बोलिए`}
          </p>
        ) : isProcessing ? (
          <p className="text-orange-600 font-medium text-sm flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-ping" />
            Processing in {currentLangObj.name}…
          </p>
        ) : (
          <p className="text-stone-600 font-medium text-xs sm:text-sm">
            माइक्रोफ़ोन या <strong>Spacebar</strong> दबाकर बोलें · या{' '}
            <strong>"Hey Khata"</strong> कहें (उदा: <em>"रमेश 120 उधार"</em>, <em>"आज का हिसाब"</em>)
          </p>
        )}
      </div>

      {/* Last Action Badge */}
      {lastAction && (
        <div className="mt-3 px-4 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full flex items-center gap-2 text-xs text-emerald-800 font-semibold animate-fade-in shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{lastAction}</span>
        </div>
      )}

      {/* Voice Feature Presets */}
      <div className="w-full mt-5 pt-4 border-t border-stone-100 z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Voice Feature Presets (Instant 1-Click Testing)
          </span>
          <span className="text-[11px] text-stone-400">Zero keys needed</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {PAN_INDIA_SAMPLE_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handlePresetClick(preset)}
              className={`text-xs p-2 rounded-xl border text-left transition-all group flex flex-col justify-between ${
                selectedLang === preset.langCode && idx < 4
                  ? 'bg-amber-50/80 border-amber-300 text-stone-900 font-semibold'
                  : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
              }`}
              title={preset.explanation}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold">{preset.label}</span>
                <span className="text-[9px] text-stone-400">{preset.langName}</span>
              </div>
              <p className="text-[10px] text-stone-500 italic mt-1 line-clamp-1 group-hover:text-stone-900">
                "{preset.prompt}"
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
