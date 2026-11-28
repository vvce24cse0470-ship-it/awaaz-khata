export const INITIAL_CUSTOMERS = [
  {
    id: "cust-1",
    name: "Ramesh Sharma",
    phone: "+91 98765 43210",
    balance: 450, // Positive means customer owes shopkeeper (udhar)
    lastUpdated: "Today, 10:15 AM",
    avatarColor: "bg-amber-500",
  },
  {
    id: "cust-2",
    name: "Suresh Gupta",
    phone: "+91 98234 56789",
    balance: 1280,
    lastUpdated: "Yesterday",
    avatarColor: "bg-blue-500",
  },
  {
    id: "cust-3",
    name: "Sunita Aunty",
    phone: "+91 97112 34567",
    balance: 0,
    lastUpdated: "3 days ago",
    avatarColor: "bg-emerald-500",
  },
  {
    id: "cust-4",
    name: "Amit Verma",
    phone: "+91 99887 76655",
    balance: 85,
    lastUpdated: "25 Nov",
    avatarColor: "bg-purple-500",
  },
  {
    id: "cust-5",
    name: "Pooja Patel",
    phone: "+91 96543 21098",
    balance: 320,
    lastUpdated: "24 Nov",
    avatarColor: "bg-pink-500",
  }
];

export const INITIAL_TRANSACTIONS = [
  {
    id: "tx-1",
    customerId: "cust-1",
    customerName: "Ramesh Sharma",
    type: "credit", // udhar (customer took goods)
    amount: 150,
    items: "2x Atta 1kg, 1x Tata Salt",
    timestamp: "28 Nov 2026, 10:15 AM",
    voiceInput: "Ramesh Sharma do kilo aata aur ek namak udhar 150 rupaye",
    settled: false,
  },
  {
    id: "tx-2",
    customerId: "cust-2",
    customerName: "Suresh Gupta",
    type: "credit",
    amount: 500,
    items: "Mustard Oil 1L, Fortune Rice 5kg",
    timestamp: "27 Nov 2026, 06:40 PM",
    voiceInput: "Suresh Gupta tel aur chawal 500 udhar likho",
    settled: false,
  },
  {
    id: "tx-3",
    customerId: "cust-3",
    customerName: "Sunita Aunty",
    type: "payment", // jama (customer paid cash/UPI)
    amount: 600,
    items: "Cash settlement",
    timestamp: "25 Nov 2026, 04:12 PM",
    voiceInput: "Sunita aunty ne 600 rupaye jama kiye",
    settled: true,
  }
];

// Presets for one-click testing (ideal for hackathon judges testing without microphone permissions)
export const VOICE_SAMPLE_PRESETS = [
  {
    label: "🛒 Udhar (Credit) Entry",
    prompt: "Ramesh Sharma ne 2 kilo aata aur 1 namak liya 120 rupaye udhar likh do",
    language: "Hinglish / Hindi",
    explanation: "Adds ₹120 credit to Ramesh Sharma with parsed item breakdown"
  },
  {
    label: "💵 Jama (Payment) Received",
    prompt: "Suresh Gupta ne 500 rupaye cash jama kar diye",
    language: "Hinglish / Hindi",
    explanation: "Deducts ₹500 from Suresh Gupta's outstanding debt"
  },
  {
    label: "🔍 Hisaab (Balance Inquiry)",
    prompt: "Ramesh ka hisaab batao kitna baki hai",
    language: "Hinglish / Hindi",
    explanation: "Voice assistant announces current debt and shows breakdown"
  },
  {
    label: "👤 New Customer Credit",
    prompt: "Rahul Yadav ko 250 rupaye ka doodh aur bread udhar do",
    language: "Hinglish / Hindi",
    explanation: "Auto-creates new customer Rahul Yadav and records ₹250 ledger entry"
  },
  {
    label: "🇬🇧 English Voice Command",
    prompt: "Add 180 rupees credit for Amit Verma for tea and biscuits",
    language: "English",
    explanation: "English voice syntax seamlessly parsed into Kirana ledger"
  }
];
