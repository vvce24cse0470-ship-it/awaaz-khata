import React from 'react';
import { ArrowDownLeft, ArrowUpRight, CheckCircle, Clock, Volume2 } from 'lucide-react';
import { speakConfirmation } from '../services/speechSynthesis';

export default function LedgerTable({ transactions, onSettleTransaction }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-stone-900">ताज़ा लेनदेन (Recent Voice Entries)</h2>
          <p className="text-xs text-stone-500">Live auditory bahi-khata records</p>
        </div>
        <span className="text-xs text-stone-400 font-medium">
          Auto-saved locally
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-100 text-[11px] font-bold uppercase tracking-wider text-stone-400">
              <th className="py-3 px-3">ग्राहक (Customer)</th>
              <th className="py-3 px-3">प्रकार (Type)</th>
              <th className="py-3 px-3">सामान (Items Parsed)</th>
              <th className="py-3 px-3">रकम (Amount)</th>
              <th className="py-3 px-3">आवाज़ इनपुट (Spoken Voice)</th>
              <th className="py-3 px-3 text-right">कार्रवाई (Action)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-sm">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-stone-50/60 transition-colors">
                <td className="py-3.5 px-3">
                  <div className="font-semibold text-stone-900">{tx.customerName}</div>
                  <div className="text-[11px] text-stone-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {tx.timestamp}
                  </div>
                </td>

                <td className="py-3.5 px-3">
                  {tx.type === 'credit' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                      <ArrowUpRight className="w-3 h-3 text-red-600" />
                      उधार (Credit)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <ArrowDownLeft className="w-3 h-3 text-emerald-600" />
                      जमा (Payment)
                    </span>
                  )}
                </td>

                <td className="py-3.5 px-3 text-stone-600 text-xs max-w-xs truncate">
                  {tx.items || "General Store"}
                </td>

                <td className="py-3.5 px-3">
                  <span className={`font-bold ${
                    tx.type === 'credit' ? 'text-red-600' : 'text-emerald-600'
                  }`}>
                    {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                  </span>
                </td>

                <td className="py-3.5 px-3 max-w-xs">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => speakConfirmation(tx.voiceInput || tx.customerName)}
                      className="p-1 hover:bg-stone-100 text-stone-400 hover:text-stone-700 rounded-md transition-colors shrink-0"
                      title="Listen audio"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs text-stone-500 italic truncate" title={tx.voiceInput}>
                      "{tx.voiceInput || 'Direct ledger update'}"
                    </span>
                  </div>
                </td>

                <td className="py-3.5 px-3 text-right">
                  {!tx.settled && tx.type === 'credit' ? (
                    <button
                      onClick={() => onSettleTransaction(tx)}
                      className="text-xs font-semibold bg-stone-100 hover:bg-emerald-50 hover:text-emerald-700 text-stone-700 px-3 py-1.5 rounded-lg border border-stone-200 hover:border-emerald-300 transition-all"
                    >
                      भुगतान दर्ज करें
                    </button>
                  ) : (
                    <span className="text-xs text-emerald-600 font-medium inline-flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Settled
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
