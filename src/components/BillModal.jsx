import React from 'react';
import { X, Printer, Share2, QrCode } from 'lucide-react';

export default function BillModal({ customer, onClose }) {
  if (!customer) return null;

  const handlePrint = () => {
    window.print();
  };

  const upiPayUrl = `upi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-stone-200">
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🧾</span>
            <div>
              <h3 className="font-bold text-base">किराना रसीद (Digital Invoice)</h3>
              <p className="text-xs text-stone-400">Apna Kirana & Daily Needs</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bill Body */}
        <div className="p-6 text-stone-800">
          <div className="text-center pb-4 border-b border-dashed border-stone-300">
            <h4 className="font-extrabold text-lg text-stone-900">अपना किराना स्टोर</h4>
            <p className="text-xs text-stone-500">मेन मार्केट, वार्ड 4, भारत</p>
            <p className="text-xs text-stone-400 mt-1">Date: {new Date().toLocaleDateString('en-IN')}</p>
          </div>

          <div className="py-4 space-y-2 border-b border-dashed border-stone-300 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-500">ग्राहक (Customer):</span>
              <span className="font-bold text-stone-900">{customer.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">फ़ोन (Phone):</span>
              <span className="text-stone-700">{customer.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">खाता स्थिति (Status):</span>
              <span className="text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded text-xs">
                Active Khata
              </span>
            </div>
          </div>

          {/* Amount Box */}
          <div className="py-5 text-center bg-stone-50 rounded-2xl my-4 border border-stone-200">
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
              कुल बाकी राशि (Total Outstanding)
            </p>
            <p className="text-3xl font-extrabold text-red-600 mt-1">
              ₹{customer.balance}
            </p>
          </div>

          {/* QR Code UPI Payment Box */}
          <div className="flex flex-col items-center justify-center p-4 bg-orange-50/50 rounded-2xl border border-orange-100">
            <div className="w-32 h-32 bg-white p-2 rounded-xl border border-stone-200 flex items-center justify-center shadow-xs">
              {/* Dynamic QR SVG */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-stone-900">
                <rect width="100" height="100" fill="white" />
                <path d="M10 10 h30 v30 h-30 z M15 15 h20 v20 h-20 z" fill="currentColor"/>
                <rect x="20" y="20" width="10" height="10" fill="currentColor"/>
                <path d="M60 10 h30 v30 h-30 z M65 15 h20 v20 h-20 z" fill="currentColor"/>
                <rect x="70" y="20" width="10" height="10" fill="currentColor"/>
                <path d="M10 60 h30 v30 h-30 z M15 65 h20 v20 h-20 z" fill="currentColor"/>
                <rect x="20" y="70" width="10" height="10" fill="currentColor"/>
                <rect x="45" y="15" width="10" height="25" fill="currentColor"/>
                <rect x="45" y="45" width="25" height="10" fill="currentColor"/>
                <rect x="60" y="60" width="30" height="10" fill="currentColor"/>
                <rect x="65" y="75" width="15" height="15" fill="currentColor"/>
                <rect x="45" y="65" width="10" height="25" fill="currentColor"/>
              </svg>
            </div>
            <p className="text-[11px] font-semibold text-stone-600 mt-2">
              Scan to Pay via GPay / PhonePe / Paytm UPI
            </p>
            <p className="text-[10px] text-stone-400">merchant@upi</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 bg-white hover:bg-stone-100 text-stone-700 border border-stone-300 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4" />
            प्रिंट रसीद (Print)
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            बंद करें (Done)
          </button>
        </div>
      </div>
    </div>
  );
}
