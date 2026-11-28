/**
 * Awaaz Khata - Voice Audio Output Engine
 * Uses Web Speech API (speechSynthesis) to reply back in Indian voice
 * Works with zero keys on any modern browser.
 */

export function speakConfirmation(text, language = 'hi-IN') {
  if (!('speechSynthesis' in window)) {
    console.warn("Speech synthesis not supported in this browser.");
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95; // Slightly slower for crisp clarity
  utterance.pitch = 1.05;

  const voices = window.speechSynthesis.getVoices();
  
  // Prefer Indian voices: hi-IN (Hindi) or en-IN (English India)
  const indianVoice = voices.find(v => 
    v.lang === 'hi-IN' || 
    v.lang.includes('hi') || 
    v.lang === 'en-IN' || 
    v.name.toLowerCase().includes('india') ||
    v.name.toLowerCase().includes('hindi')
  );

  if (indianVoice) {
    utterance.voice = indianVoice;
    utterance.lang = indianVoice.lang;
  } else {
    utterance.lang = language;
  }

  window.speechSynthesis.speak(utterance);
}
