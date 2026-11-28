/**
 * Optional Gemini LLM Enhancer
 * 
 * In strict compliance with hackathon rules:
 * - App starts and functions 100% WITHOUT an API key using the local zero-key parser.
 * - If a user optionally supplies a key in .env or the UI, this module provides enhanced LLM reasoning.
 */

import { parseVoiceInput } from './voiceParser';

export async function processVoiceWithAI(transcript, existingCustomers, apiKey = null) {
  const activeKey = apiKey || import.meta.env.VITE_GEMINI_API_KEY;

  if (!activeKey || activeKey === "your_gemini_api_key_here") {
    // Graceful fallback to built-in zero-key local Indian NLP engine
    const localResult = parseVoiceInput(transcript, existingCustomers);
    return {
      ...localResult,
      engine: "Local Zero-Key NLP (No API Key Required)",
      isLLM: false
    };
  }

  try {
    const prompt = `You are Awaaz Khata, an AI billing assistant for Indian Kirana store owners.
Parse the following Indian voice command spoken in Hindi, Hinglish, or English:
"${transcript}"

Existing customers: ${existingCustomers.map(c => c.name).join(", ")}

Respond ONLY with a valid JSON object matching this schema:
{
  "intent": "credit" | "payment" | "inquiry",
  "customerName": "String",
  "amount": number,
  "items": "String description of items or goods",
  "audioResponse": "Spoken Hindi/Hinglish response to announce back to shopkeeper"
}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${activeKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    const parsedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    const aiResult = JSON.parse(parsedText);

    return {
      success: true,
      ...aiResult,
      rawText: transcript,
      engine: "Gemini 1.5 Flash (AI Enhanced)",
      isLLM: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  } catch (err) {
    console.warn("AI processing error, falling back to local NLP:", err);
    const fallback = parseVoiceInput(transcript, existingCustomers);
    return {
      ...fallback,
      engine: "Local Zero-Key NLP (AI Key Fallback)",
      isLLM: false,
      notice: "Gemini Key invalid or offline. Running via local zero-key parser."
    };
  }
}
