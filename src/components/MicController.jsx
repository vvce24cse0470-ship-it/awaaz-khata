import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import AudioVisualizer from './AudioVisualizer';
import { VOICE_SAMPLE_PRESETS } from '../data/mockData';

export default function MicController({ onVoiceCommand, isProcessing, lastAction }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lang, setLang] = useState('hi-IN'); // Default Hindi/Hinglish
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
    recognition.lang = lang;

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
  }, [lang]);

  // When speech recognition ends and we have a transcript, submit it
  useEffect(() => {
    if (!isListening && transcript.trim().length > 0) {
      onVoiceCommand(transcript);
    }
  }, [isListening]);

  const toggleListening = () => {
    if (!micSupported) {
      alert("Browser speech recognition is not supported on this browser. You can click any of the preset voice buttons below to test!");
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
    setTranscript(preset.prompt);
    onVoiceCommand(preset.prompt);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-orange-100 flex flex-col items-center relative overflow-hidden">
      {/* Background subtle radial glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-orange-100/50 via-amber-50/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Language & Voice Selector */}
      <div className="flex items-center justify-between w-full mb-4 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Voice-First Flow
          </span>
        </div>

        <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl text-xs font-medium">
          <button
            onClick={() => setLang('hi-IN')}
            className={`px-3 py-1 rounded-lg transition-all ${
              lang === 'hi-IN' 
                ? 'bg-white text-orange-600 shadow-sm font-semibold' 
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            हिंदी / Hinglish
          </button>
          <button
            onClick={() => setLang('en-IN')}
            className={`px-3 py-1 rounded-lg transition-all ${
              lang === 'en-IN' 
                ? 'bg-white text-orange-600 shadow-sm font-semibold' 
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            English (IN)
          </button>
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
          {isListening ? (
            <Mic className="w-10 h-10 animate-bounce" />
          ) : (
            <Mic className="w-10 h-10" />
          )}
        </button>
      </div>

      {/* Prompt / Live Transcription Display */}
      <div className="text-center min-h-[48px] max-w-lg px-4 z-10">
        {isListening ? (
          <p className="text-stone-700 font-medium text-base animate-pulse">
            {transcript || "Listening... बोलिए (उदा: 'रमेश ने 120 रुपये का आटा लिया')"}
          </p>
        ) : isProcessing ? (
          <p className="text-orange-600 font-medium text-sm flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-ping" />
            आवाज़ से खाता अपडेट हो रहा है (Parsing voice transaction)...
          </p>
        ) : (
          <p className="text-stone-600 font-medium text-sm">
            माइक्रोफ़ोन दबाकर बोलें या नीचे दिए गए सैम्पल पर क्लिक करें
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

      {/* Judge One-Click Test Presets */}
      <div className="w-full mt-6 pt-5 border-t border-stone-100 z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            One-Click Voice Simulator (Instant Test For Judges)
          </span>
          <span className="text-[11px] text-stone-400">Zero keys needed</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {VOICE_SAMPLE_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handlePresetClick(preset)}
              className="text-xs bg-stone-50 hover:bg-orange-50 hover:border-orange-200 border border-stone-200 text-stone-700 hover:text-orange-800 px-3 py-1.5 rounded-lg transition-all text-left flex items-center gap-1.5 group"
              title={preset.explanation}
            >
              <span>{preset.label}</span>
              <span className="text-[10px] text-stone-400 group-hover:text-orange-600">
                "{preset.prompt.slice(0, 24)}..."
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
