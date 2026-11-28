import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Store, 
  TrendingUp, 
  Users, 
  FileText, 
  Sparkles, 
  RefreshCw, 
  Search,
  Globe
} from 'lucide-react';

import MicController from './components/MicController';
import CustomerCards from './components/CustomerCards';
import LedgerTable from './components/LedgerTable';
import BillModal from './components/BillModal';
import PitchDeckModal from './components/PitchDeckModal';

import { INITIAL_CUSTOMERS, INITIAL_TRANSACTIONS, SUPPORTED_LANGUAGES } from './data/mockData';
import { processVoiceWithAI } from './services/geminiService';
import { speakConfirmation } from './services/speechSynthesis';

export default function App() {
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('awaaz_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('awaaz_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [selectedLang, setSelectedLang] = useState('hi-IN');
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastAction, setLastAction] = useState(null);
  const [selectedBillCustomer, setSelectedBillCustomer] = useState(null);
  const [showPitchDeck, setShowPitchDeck] = useState(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [customApiKey, setCustomApiKey] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Persist state in localStorage
  useEffect(() => {
    localStorage.setItem('awaaz_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('awaaz_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Aggregate metrics
  const totalUdharDue = customers.reduce((sum, c) => sum + (c.balance > 0 ? c.balance : 0), 0);
  const todayTransactionsCount = transactions.length;

  /**
   * Main multilingual voice handler
   */
  const handleVoiceCommand = async (transcript, langOverride = null) => {
    const activeLang = langOverride || selectedLang;
    setIsProcessing(true);
    try {
      const parsed = await processVoiceWithAI(transcript, customers, customApiKey, activeLang);

      if (!parsed || !parsed.success) {
        speakConfirmation("माफ़ कीजिए, आवाज़ समझ नहीं आई। कृपया दोबारा बोलें।", activeLang);
        setLastAction("Voice not recognized. Please speak again.");
        setIsProcessing(false);
        return;
      }

      const { intent, customerName, amount, items, audioResponse } = parsed;

      // Find or create customer
      let targetCustomer = customers.find(
        (c) => c.name.toLowerCase() === customerName.toLowerCase()
      );

      let updatedCustomers = [...customers];

      if (!targetCustomer) {
        targetCustomer = {
          id: `cust-${Date.now()}`,
          name: customerName,
          phone: "+91 98000 00000",
          balance: intent === 'credit' ? amount : 0,
          lastUpdated: "Just now",
          avatarColor: "bg-indigo-500",
        };
        updatedCustomers.unshift(targetCustomer);
      } else {
        const balanceDelta = intent === 'credit' ? amount : -amount;
        targetCustomer.balance = Math.max(0, targetCustomer.balance + balanceDelta);
        targetCustomer.lastUpdated = "Just now";
        updatedCustomers = updatedCustomers.map((c) =>
          c.id === targetCustomer.id ? { ...targetCustomer } : c
        );
      }

      setCustomers(updatedCustomers);

      // Add to Ledger
      const newTx = {
        id: `tx-${Date.now()}`,
        customerId: targetCustomer.id,
        customerName: targetCustomer.name,
        type: intent === 'credit' ? 'credit' : 'payment',
        amount: amount,
        items: items,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        voiceInput: transcript,
        settled: intent === 'payment',
      };

      setTransactions([newTx, ...transactions]);

      // Trigger Confetti on payment settlement
      if (intent === 'payment') {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      }

      // Spoken voice feedback in the selected Indian language
      speakConfirmation(audioResponse, activeLang);

      setLastAction(
        intent === 'credit'
          ? `₹${amount} recorded for ${customerName} (${activeLang.split('-')[0].toUpperCase()})`
          : `₹${amount} payment received from ${customerName} (${activeLang.split('-')[0].toUpperCase()})`
      );
    } catch (err) {
      console.error(err);
      setLastAction("Error processing voice command.");
    } finally {
      setIsProcessing(false);
    }
  };

  /**
   * Settle an outstanding credit line
   */
  const handleSettleTransaction = (tx) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.name.toLowerCase() === tx.customerName.toLowerCase()) {
          return {
            ...c,
            balance: Math.max(0, c.balance - tx.amount),
            lastUpdated: "Just now",
          };
        }
        return c;
      })
    );

    setTransactions((prev) =>
      prev.map((t) => (t.id === tx.id ? { ...t, settled: true } : t))
    );

    speakConfirmation(`${tx.customerName} ₹${tx.amount} payment settled.`, selectedLang);
    
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.8 },
    });

    setLastAction(`Payment settled for ${tx.customerName} (₹${tx.amount})`);
  };

  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset sample data to default?")) {
      setCustomers(INITIAL_CUSTOMERS);
      setTransactions(INITIAL_TRANSACTIONS);
      localStorage.removeItem('awaaz_customers');
      localStorage.removeItem('awaaz_transactions');
      setLastAction("Ledger reset to defaults.");
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  const activeLangName = SUPPORTED_LANGUAGES.find(l => l.code === selectedLang)?.native || "हिंदी";

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-stone-900 pb-16">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 text-white flex items-center justify-center font-black text-xl shadow-md shadow-orange-500/20">
              🎙️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg sm:text-xl text-stone-900 tracking-tight">
                  आवाज़ खाता <span className="text-orange-600 font-semibold text-sm">Awaaz Khata</span>
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-800 px-2 py-0.5 rounded-md">
                  Pan-India Voice
                </span>
              </div>
              <p className="text-[11px] text-stone-500">
                Works in 10 Indian Languages • Zero-Key Local Voice Ledger
              </p>
            </div>
          </div>

          {/* Action Header Nav */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Zero Key Status Indicator */}
            <div 
              onClick={() => setShowApiKeyModal(true)}
              className="cursor-pointer text-xs bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-semibold px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors"
              title="Click to configure optional Gemini API Key"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="hidden md:inline">Zero-Key Pan-India Active</span>
              <span className="md:hidden">Zero-Key</span>
            </div>

            {/* Pitch Deck (PDF) Button */}
            <button
              onClick={() => setShowPitchDeck(true)}
              className="bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all shadow-xs"
            >
              <FileText className="w-3.5 h-3.5 text-orange-400" />
              <span>Pitch Deck (PDF)</span>
            </button>

            {/* Reset Data */}
            <button
              onClick={handleResetData}
              className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-xl transition-colors"
              title="Reset sample data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Quick Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-stone-500 font-medium">कुल बाकी उधारी (Total Outstanding)</p>
              <p className="text-2xl font-black text-red-600 mt-0.5">₹{totalUdharDue}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-stone-500 font-medium">सक्रिय ग्राहक (Active Ledgers)</p>
              <p className="text-2xl font-black text-stone-900 mt-0.5">{customers.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-stone-500 font-medium">चुनी हुई भाषा (Active Language)</p>
              <p className="text-xl font-black text-orange-600 mt-0.5 flex items-center gap-1.5">
                <Globe className="w-5 h-5 text-orange-500" />
                {activeLangName}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Central Voice Interface */}
        <section aria-label="Voice Interface">
          <MicController
            onVoiceCommand={handleVoiceCommand}
            isProcessing={isProcessing}
            lastAction={lastAction}
            selectedLang={selectedLang}
            onLanguageChange={setSelectedLang}
          />
        </section>

        {/* Customer Directory & Quick Search */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="ग्राहक खोजें (Search customer or phone)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <CustomerCards
            customers={filteredCustomers}
            onSelectCustomer={(c) => speakConfirmation(`${c.name} total balance ₹${c.balance}`, selectedLang)}
            onOpenBill={(c) => setSelectedBillCustomer(c)}
            selectedLang={selectedLang}
          />
        </section>

        {/* Live Voice Transactions Ledger Table */}
        <section>
          <LedgerTable
            transactions={transactions}
            onSettleTransaction={handleSettleTransaction}
          />
        </section>
      </main>

      {/* Bill & UPI QR Modal */}
      {selectedBillCustomer && (
        <BillModal
          customer={selectedBillCustomer}
          onClose={() => setSelectedBillCustomer(null)}
        />
      )}

      {/* Pitch Deck PDF Modal */}
      {showPitchDeck && (
        <PitchDeckModal onClose={() => setShowPitchDeck(false)} />
      )}

      {/* Optional API Key Modal */}
      {showApiKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-stone-200">
            <h3 className="font-bold text-base text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Pan-India Multilingual AI Configuration
            </h3>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              Awaaz Khata works <strong>100% without secret keys across 10 Indian languages</strong> using our built-in Indian retail tokenizer. You may optionally enter a Gemini API key below for extended reasoning.
            </p>

            <div className="my-4">
              <label className="text-xs font-semibold text-stone-700 block mb-1">
                Google Gemini API Key (Optional)
              </label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={customApiKey}
                onChange={(e) => setCustomApiKey(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-mono text-stone-800 focus:outline-none focus:border-orange-500"
              />
              <p className="text-[11px] text-stone-400 mt-1">
                Keys remain strictly in your browser session memory.
              </p>
            </div>

            <div className="flex items-center gap-2 justify-end">
              <button
                onClick={() => setShowApiKeyModal(false)}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowApiKeyModal(false);
                  setLastAction(customApiKey ? "Gemini LLM Key configured." : "Zero-key pan-India mode active.");
                }}
                className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
