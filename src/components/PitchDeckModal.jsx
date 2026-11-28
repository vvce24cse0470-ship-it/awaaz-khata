import React from 'react';
import { X, Printer, Download, Sparkles, Target, Users, Cpu, Rocket } from 'lucide-react';

export default function PitchDeckModal({ onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-y-auto border border-stone-200 flex flex-col">
        {/* Sticky Header */}
        <div className="bg-stone-900 text-white p-6 sticky top-0 z-20 flex items-center justify-between border-b border-stone-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500 font-extrabold tracking-wider text-xs uppercase bg-orange-950/80 px-2.5 py-1 rounded-full border border-orange-800">
                Official Hackathon Submission Pitch Deck
              </span>
              <span className="text-stone-400 text-xs">PDF Ready</span>
            </div>
            <h2 className="text-xl font-black mt-1">Awaaz Khata (आवाज़ खाता)</h2>
            <p className="text-xs text-stone-400">Voice-First Micro-Ledger & Invoice Engine for 13M+ Indian Kiranas</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-orange-600 hover:bg-orange-500 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
              title="Print to PDF"
            >
              <Printer className="w-4 h-4" />
              Save as PDF
            </button>
            <button 
              onClick={onClose}
              className="text-stone-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pitch Deck Core Content */}
        <div className="p-8 space-y-8 text-stone-800 print:p-0">
          {/* Section 1: Problem & Solution */}
          <section className="bg-orange-50/50 p-6 rounded-2xl border border-orange-100">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center font-bold">
                <Target className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-stone-900">1. Problem & Solution</h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-stone-700">
              <p>
                <strong className="text-stone-900">The Problem:</strong> Over 13 Million Kirana (micro-retail) store owners across India extend informal credit (<em>udhar</em>) daily. Existing digital bookkeeping apps (KhataBook, OkCredit) fail because they require typing item names, selecting numbers, and switching keyboards between Hindi and English while managing crowded counters with dusty, busy hands. Consequently, 65% of merchants abandon apps for paper diaries (<em>Bahi-Khata</em>), losing up to ₹1.2 Lakh annually in forgotten, disputed, or illegible debts.
              </p>
              <p>
                <strong className="text-stone-900">The Solution:</strong> <em>Awaaz Khata</em> eliminates the screen barrier entirely. A shopkeeper simply taps the microphone and speaks naturally in native Hindi, Hinglish, or regional dialect: <em>"Ramesh bhai ne 2 kilo aata aur namak udhar liya 140 rupaye"</em>. The system instantly transcribes, parses customer identity, items, and credit value, updates the ledger in milliseconds, confirms back via spoken audio, and provides a 1-tap WhatsApp bill with embedded UPI dynamic settlement.
              </p>
            </div>
          </section>

          {/* Section 2: Who It Is For & Market Size */}
          <section className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-stone-900">2. Target Users & Total Addressable Market</h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-stone-700">
              <p>
                <strong className="text-stone-900">Target User Persona:</strong> Small neighborhood kirana merchants, vegetable/fruit vendors (<em>thele wale</em>), dairy booth owners, and micro-retailers in Tier-2, Tier-3 cities, and rural Bharat who speak Hindi or regional tongues and possess low English literacy.
              </p>
              <p>
                <strong className="text-stone-900">Market Size in India:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>13+ Million</strong> neighborhood Kirana grocery stores driving 85% of India's retail grocery ecosystem.</li>
                <li><strong>63 Million+</strong> Micro, Small, and Medium Enterprises (MSMEs) in India relying on unorganized credit.</li>
                <li><strong>\$600+ Billion</strong> annual trade volume flowing through unorganized retail in India.</li>
              </ul>
            </div>
          </section>

          {/* Section 3: Dependencies & Cost/Failure Resilience */}
          <section className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-stone-900">3. Technical Dependencies & Resilience Strategy</h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-stone-700">
              <p>
                <strong className="text-stone-900">Core Architecture:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Voice Capture & Transcription:</strong> Standard W3C Web Speech API (runs client-side natively in Chrome/Edge on Android and desktop with zero server costs).</li>
                <li><strong>Parsing & Extraction Engine:</strong> Hybrid architecture combining a 100% offline rule-based Indian retail tokenizer with an optional Gemini 1.5 Flash LLM adapter for ambiguous multi-turn requests.</li>
                <li><strong>Auditory Feedback:</strong> Web Speech Synthesis API tuned to Indian intonation (hi-IN / en-IN).</li>
              </ul>
              <p>
                <strong className="text-stone-900">What Happens If AI Models Get Costly or Stop Working?</strong><br />
                Awaaz Khata is designed with <strong>Zero-SaaS Failure Resilience</strong>:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>100% Offline Rule Engine:</strong> The app does <em>not</em> mandate external paid cloud APIs for its core loop. All credit, debit, item, and customer extraction executes locally on-device.</li>
                <li><strong>Zero API Cost:</strong> Even with 10 million transactions, standard operations cost ₹0 in cloud LLM inference fees.</li>
                <li><strong>Graceful Degradation:</strong> If network latency spikes or connectivity drops, transactions are stored in local browser IndexedDB / localStorage and queued for instant sync upon reconnect.</li>
              </ul>
            </div>
          </section>

          {/* Section 4: Launch Plan & Growth */}
          <section className="bg-purple-50/50 p-6 rounded-2xl border border-purple-100">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold">
                <Rocket className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-stone-900">4. Launch Plan & Go-To-Market</h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-stone-700">
              <p>
                <strong className="text-stone-900">Phase 1: Grassroots Mandi Onboarding (Month 1-3):</strong><br />
                Deploy student community ambassadors at wholesale agricultural mandis and APMC distribution hubs in Lucknow, Indore, and Jaipur. Onboard 1,000 anchor kirana owners by demonstrating a 10-second voice ledger entry on their existing Android phone.
              </p>
              <p>
                <strong className="text-stone-900">Phase 2: FMCG Brand Distribution Partnerships (Month 4-6):</strong><br />
                Partner with major FMCG distributor field agents (Hindustan Unilever, ITC, Parle) who visit every kirana store weekly. Agents introduce Awaaz Khata as a value-add tool, receiving small referral incentives.
              </p>
              <p>
                <strong className="text-stone-900">Phase 3: Viral WhatsApp Network Loops (Month 6-12):</strong><br />
                Every time a shopkeeper clicks "WhatsApp Hisaab", the customer receives an itemized bill with a UPI payment link and a footer: <em>"Powered by Awaaz Khata - Bolkar Hisaab Rakhein"</em>. This turns every retail customer into a potential merchant referrer.
              </p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-100 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
          <span>Submission Theme: <strong>Livelihoods & Small Business</strong></span>
          <span>Awaaz Khata Prototype • Built for India Hackathon</span>
        </div>
      </div>
    </div>
  );
}
