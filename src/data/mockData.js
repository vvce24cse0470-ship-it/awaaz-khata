export const SUPPORTED_LANGUAGES = [
  { code: "hi-IN", name: "Hindi", native: "हिंदी", flag: "🇮🇳" },
  { code: "ta-IN", name: "Tamil", native: "தமிழ்", flag: "🇮🇳" },
  { code: "te-IN", name: "Telugu", native: "తెలుగు", flag: "🇮🇳" },
  { code: "kn-IN", name: "Kannada", native: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ml-IN", name: "Malayalam", native: "മലയാളം", flag: "🇮🇳" },
  { code: "mr-IN", name: "Marathi", native: "मराठी", flag: "🇮🇳" },
  { code: "bn-IN", name: "Bengali", native: "বাংলা", flag: "🇮🇳" },
  { code: "gu-IN", name: "Gujarati", native: "ગુજરાતી", flag: "🇮🇳" },
  { code: "pa-IN", name: "Punjabi", native: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
  { code: "en-IN", name: "English (India)", native: "English", flag: "🇮🇳" }
];

export const INITIAL_CUSTOMERS = [
  {
    id: "cust-1",
    name: "Ramesh Sharma",
    phone: "+91 98765 43210",
    balance: 450,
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
    name: "Karthik Subramanian",
    phone: "+91 99887 76655",
    balance: 320,
    lastUpdated: "25 Nov",
    avatarColor: "bg-purple-500",
  },
  {
    id: "cust-5",
    name: "Ananya Mukherjee",
    phone: "+91 96543 21098",
    balance: 180,
    lastUpdated: "24 Nov",
    avatarColor: "bg-pink-500",
  }
];

export const INITIAL_TRANSACTIONS = [
  {
    id: "tx-1",
    customerId: "cust-1",
    customerName: "Ramesh Sharma",
    type: "credit",
    amount: 150,
    items: "2x Atta 1kg, 1x Salt",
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
    items: "Oil 1L, Rice 5kg",
    timestamp: "27 Nov 2026, 06:40 PM",
    voiceInput: "Suresh Gupta tel aur chawal 500 udhar likho",
    settled: false,
  },
  {
    id: "tx-3",
    customerId: "cust-3",
    customerName: "Sunita Aunty",
    type: "payment",
    amount: 600,
    items: "Cash settlement",
    timestamp: "25 Nov 2026, 04:12 PM",
    voiceInput: "Sunita aunty ne 600 rupaye jama kiye",
    settled: true,
  }
];

// Presets across all Indian languages for instant 1-click test by any judge
export const PAN_INDIA_SAMPLE_PRESETS = [
  {
    langCode: "hi-IN",
    langName: "Hindi (हिंदी)",
    label: "🛒 Hindi Udhar",
    prompt: "Ramesh Sharma ne 2 kilo aata aur 1 namak liya 120 rupaye udhar likh do",
    explanation: "Adds ₹120 udhar to Ramesh in Hindi"
  },
  {
    langCode: "ta-IN",
    langName: "Tamil (தமிழ்)",
    label: "🛒 Tamil Kadan",
    prompt: "Ramesh Sharma rendu kilo arisi vaangunaaru nootru irubadhu roobai kadan ezhuthu",
    explanation: "Adds ₹120 kadan (credit) to Ramesh in Tamil (ரூ 120)"
  },
  {
    langCode: "te-IN",
    langName: "Telugu (తెలుగు)",
    label: "🛒 Telugu Appu",
    prompt: "Ramesh Sharma rendu kilo biyyam theesukunnadu noota iravai roopayalu appu rayandi",
    explanation: "Adds ₹120 appu (credit) to Ramesh in Telugu (రూ 120)"
  },
  {
    langCode: "kn-IN",
    langName: "Kannada (ಕನ್ನಡ)",
    label: "🛒 Kannada Saala",
    prompt: "Ramesh Sharma eradu kilo akki thagondidhaare noora eppathu roopayi saala bariyiri",
    explanation: "Adds ₹120 saala (credit) to Ramesh in Kannada (ರೂ 120)"
  },
  {
    langCode: "mr-IN",
    langName: "Marathi (मराठी)",
    label: "🛒 Marathi Udhari",
    prompt: "Ramesh Sharma ne don kilo tandool ghetla ekshya vees rupaye udhari liha",
    explanation: "Adds ₹120 udhari to Ramesh in Marathi"
  },
  {
    langCode: "bn-IN",
    langName: "Bengali (বাংলা)",
    label: "🛒 Bengali Dhar",
    prompt: "Ramesh Sharma duto chal ar nun nilo eksho kuri taka dhar likhun",
    explanation: "Adds ₹120 dhar (credit) to Ramesh in Bengali (৳ 120)"
  },
  {
    langCode: "gu-IN",
    langName: "Gujarati (ગુજરાતી)",
    label: "🛒 Gujarati Udhar",
    prompt: "Ramesh Sharma be kilo chokhha lidha ek sau vees rupiya udhar lakho",
    explanation: "Adds ₹120 udhar to Ramesh in Gujarati"
  },
  {
    langCode: "pa-IN",
    langName: "Punjabi (ਪੰਜਾਬੀ)",
    label: "🛒 Punjabi Udhar",
    prompt: "Ramesh Sharma ne do kilo atta leya ik sau veeh rupaye udhar likh lo",
    explanation: "Adds ₹120 udhar to Ramesh in Punjabi"
  },
  {
    langCode: "ml-IN",
    langName: "Malayalam (മലയാളം)",
    label: "🛒 Malayalam Kadam",
    prompt: "Ramesh Sharma randu kilo ari vaangi noothi irupathu roopa kadam ezhuthu",
    explanation: "Adds ₹120 kadam to Ramesh in Malayalam"
  },
  {
    langCode: "hi-IN",
    langName: "Hindi (हिंदी)",
    label: "💵 Hindi Jama",
    prompt: "Suresh Gupta ne 500 rupaye cash jama kar diye",
    explanation: "Deducts ₹500 payment from Suresh in Hindi"
  },
  {
    langCode: "ta-IN",
    langName: "Tamil (தமிழ்)",
    label: "💵 Tamil Panam",
    prompt: "Suresh Gupta ainooru roobai panam kuduthaaru jama pannu",
    explanation: "Deducts ₹500 payment from Suresh in Tamil"
  },
  {
    langCode: "en-IN",
    langName: "English (India)",
    label: "🇬🇧 English Credit",
    prompt: "Add 180 rupees credit for Ramesh Sharma for tea and sugar",
    explanation: "English voice syntax parsed into Kirana ledger"
  }
];
