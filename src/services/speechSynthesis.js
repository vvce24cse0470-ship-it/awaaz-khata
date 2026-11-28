/**
 * Awaaz Khata - Pan-India Voice Audio Output Engine
 * Uses Web Speech API (speechSynthesis) to speak in any chosen Indian language:
 * Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi, and English.
 */

export function speakConfirmation(text, language = 'hi-IN') {
  if (!('speechSynthesis' in window)) {
    console.warn("Speech synthesis not supported in this browser.");
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.0;
  utterance.lang = language;

  const voices = window.speechSynthesis.getVoices();
  const langPrefix = language.split("-")[0].toLowerCase();
  
  // Find matching voice for the target Indian language
  const matchingVoice = voices.find(v => 
    v.lang.toLowerCase().startsWith(langPrefix) || 
    v.lang.toLowerCase() === language.toLowerCase() ||
    v.name.toLowerCase().includes(langPrefix)
  );

  if (matchingVoice) {
    utterance.voice = matchingVoice;
    utterance.lang = matchingVoice.lang;
  }

  window.speechSynthesis.speak(utterance);
}
