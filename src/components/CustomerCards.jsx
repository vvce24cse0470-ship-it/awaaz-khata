import React from 'react';
import { MessageSquare, Phone, QrCode } from 'lucide-react';

export default function CustomerCards({ customers, onSelectCustomer, onOpenBill, selectedLang = 'hi-IN' }) {
  const getWhatsAppLink = (customer) => {
    const langPrefix = selectedLang.split("-")[0];
    let msg = "";

    switch (langPrefix) {
      case "ta": // Tamil
        msg = `வணக்கம் ${customer.name} அவர்களே,\nஅப்னா கிரானா ஸ்டோரில் உங்கள் மொத்த பாக்கி கணக்கு ₹${customer.balance} ஆகும்.\n\nதயவுசெய்து UPI மூலம் செலுத்தவும்:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nநன்றி!`;
        break;
      case "te": // Telugu
        msg = `నమస్కారం ${customer.name} గారు,\nఅప్నా కిరాణా స్టోర్ లో మీ మొత్తం బాకీ ₹${customer.balance}.\n\nదయచేసి UPI ద్వారా చెల్లించండి:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nధన్యవాదాలు!`;
        break;
      case "kn": // Kannada
        msg = `ನಮಸ್ಕಾರ ${customer.name} ಅವರೇ,\nಅಪ್ನಾ ಕಿರಾಣಾ ಸ್ಟೋರ್ ನಿಂದ ನಿಮ್ಮ ಒಟ್ಟು ಬಾಕಿ ₹${customer.balance} ಆಗಿದೆ.\n\nದಯವಿಟ್ಟು UPI ಮೂಲಕ ಪಾವತಿಸಿ:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nಧನ್ಯವಾದಗಳು!`;
        break;
      case "ml": // Malayalam
        msg = `നമസ്കാരം ${customer.name},\nഅപ്ന കിരാന സ്റ്റോറിൽ നിന്നുള്ള നിങ്ങളുടെ ആകെ ബാക്കി ₹${customer.balance} ആണ്.\n\nUPI വഴി പണമടയ്ക്കുക:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nനന്ദി!`;
        break;
      case "mr": // Marathi
        msg = `नमस्कार ${customer.name} जी,\nआपला किराणा स्टोअरकडून तुमचा एकूण हिशोब ₹${customer.balance} आहे.\n\nकृपया UPI द्वारे भरा:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nधन्यवाद!`;
        break;
      case "bn": // Bengali
        msg = `নমস্কার ${customer.name} বাবু,\nআপনা কিরানা স্টোর থেকে আপনার মোট বাকি ₹${customer.balance}.\n\nদয়া করে UPI দ্বারা প্রদান করুন:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nধন্যবাদ!`;
        break;
      case "gu": // Gujarati
        msg = `નમસ્તે ${customer.name} જી,\nઅપના કિરાણા સ્ટોરમાંથી તમારો કુલ બાકી હિસાબ ₹${customer.balance} છે.\n\nકૃપા કરીને UPI દ્વારા ચૂકવણી કરો:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nઆભાર!`;
        break;
      case "pa": // Punjabi
        msg = `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${customer.name} ਜੀ,\nਆਪਣਾ ਕਿਰਾਨਾ ਸਟੋਰ ਤੋਂ ਤੁਹਾਡਾ ਕੁੱਲ ਬਾਕੀ ਹਿਸਾਬ ₹${customer.balance} ਹੈ।\n\nਕਿਰਪਾ ਕਰਕੇ UPI ਰਾਹੀਂ ਭੁਗਤਾਨ ਕਰੋ:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nਧੰਨਵਾਦ!`;
        break;
      case "en": // English
        msg = `Hello ${customer.name},\nYour total outstanding balance with Apna Kirana Store is ₹${customer.balance}.\n\nPlease settle via UPI:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nThank you!`;
        break;
      case "hi": // Hindi
      default:
        msg = `नमस्ते ${customer.name} जी,\nअपना किराना स्टोर से आपका कुल बाकी हिसाब ₹${customer.balance} है।\n\nकृपया UPI द्वारा भुगतान करें:\nupi://pay?pa=merchant@upi&pn=ApnaKirana&am=${customer.balance}&cu=INR\n\nधन्यवाद!`;
        break;
    }

    return `https://wa.me/${customer.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-stone-900">ग्राहक खाते (Customer Ledgers)</h2>
          <p className="text-xs text-stone-500">Live balance & multilingual WhatsApp settlement</p>
        </div>
        <span className="text-xs font-semibold bg-stone-100 text-stone-700 px-3 py-1 rounded-full">
          {customers.length} Active Accounts
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((cust) => (
          <div
            key={cust.id}
            className="border border-stone-200 hover:border-orange-200 rounded-2xl p-4 transition-all hover:shadow-md bg-stone-50/50 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-full ${cust.avatarColor || 'bg-orange-500'} text-white flex items-center justify-center font-bold text-sm shadow-xs`}>
                    {cust.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 text-sm">{cust.name}</h3>
                    <p className="text-[11px] text-stone-500 flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {cust.phone}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onOpenBill(cust)}
                  className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
                  title="View Bill & QR"
                >
                  <QrCode className="w-4 h-4" />
                </button>
              </div>

              {/* Outstanding Balance */}
              <div className="my-3 bg-white p-2.5 rounded-xl border border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-medium">कुल बाकी (Due):</span>
                <span className={`text-base font-bold ${
                  cust.balance > 0 ? 'text-red-600' : 'text-emerald-600'
                }`}>
                  ₹{cust.balance}
                </span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 pt-2 border-t border-stone-100 mt-2">
              <a
                href={getWhatsAppLink(cust)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-emerald-200/60"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                WhatsApp Hisaab
              </a>

              <button
                onClick={() => onOpenBill(cust)}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium py-2 px-3 rounded-xl transition-colors"
              >
                रसीद (Bill)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
