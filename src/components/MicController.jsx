import React, { useState, useEffect, useRef } from 'react';
import { Mic, Globe, Sparkles, CheckCircle2, ChevronDown } from 'lucide-react';
import AudioVisualizer from './AudioVisualizer';
import { SUPPORTED_LANGUAGES, PAN_INDIA_SAMPLE_PRESETS } from '../data/mockData';

export default function MicController({ 
  onVoiceCommand, 
  isProcessing, 
  lastAction,
  selectedLang,
  onLanguageChange 
}) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [micSupported, setMicSupported] = useState(true);
  const recognitionRef = useRef(null);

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
      console.warn("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [selectedLang]);

  useEffect(() => {
    if (!isListening && transcript.trim().length > 0) {
      onVoiceCommand(transcript, selectedLang);
    }
  }, [isListening]);

  const toggleListening = () => {
    if (!micSupported) {
      alert("Browser speech recognition is not supported on this browser. Click any language preset below to test!");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.error(err);
      }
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

      {/* Top Bar: Pan-India Language Selector */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 mb-4 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-orange-600" />
            Pan-India Multilingual Engine (10 Indian Languages)
          </span>
        </div>

        {/* Language Dropdown Selector */}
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

      {/* Waveform Visualizer */}
      <AudioVisualizer isListening={isListening} isProcessing={isProcessing} />

      {/* Main Microphone Button */}
      <div className="relative my-4">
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

      {/* Prompt / Live Transcription Display */}
      <div className="text-center min-h-[48px] max-w-lg px-4 z-10">
        {isListening ? (
          <p className="text-stone-700 font-medium text-base animate-pulse">
            {transcript || `Listening in ${currentLangObj.name} (${currentLangObj.native})... बोलिए`}
          </p>
        ) : isProcessing ? (
          <p className="text-orange-600 font-medium text-sm flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-ping" />
            Processing voice in {currentLangObj.name}...
          </p>
        ) : (
          <p className="text-stone-600 font-medium text-sm">
            माइक्रोफ़ोन दबाकर <strong>{currentLangObj.native}</strong> में बोलें या नीचे दिए गए सैम्पल पर क्लिक करें
          </p>
        )}
      </div>

      {/* Last Action Notification Badge */}
      {lastAction && (
        <div className="mt-3 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full flex items-center gap-2 text-xs text-emerald-800 font-semibold animate-fade-in shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{lastAction}</span>
        </div>
      )}

      {/* Pan-India 1-Click Simulator Bar */}
      <div className="w-full mt-6 pt-5 border-t border-stone-100 z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            All India Voice Presets (Test In Any Indian Language)
          </span>
          <span className="text-[11px] text-stone-400">Zero keys needed</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {PAN_INDIA_SAMPLE_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handlePresetClick(preset)}
              className={`text-xs p-2 rounded-xl border text-left transition-all group flex flex-col justify-between ${
                selectedLang === preset.langCode
                  ? 'bg-orange-50/80 border-orange-300 text-orange-950 font-semibold'
                  : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
              }`}
              title={preset.explanation}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold">{preset.label}</span>
                <span className="text-[9px] text-stone-400">{preset.langName.split(' ')[0]}</span>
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
