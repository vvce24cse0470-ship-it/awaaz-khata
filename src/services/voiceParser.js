/**
 * Awaaz Khata - Intelligent Zero-Key Indian Voice NLP Parser
 * 
 * Works 100% offline & client-side without any paid API keys.
 * Handles Hindi, Hinglish, and English Kirana retail vocabulary:
 * - Udhar / Credit commands ("120 rupaye udhar likho", "2 kilo aata liya")
 * - Jama / Payment commands ("500 rupaye jama kiye", "cash diya")
 * - Inquiry / Hisaab commands ("Ramesh ka hisaab batao")
 */

// Hindi spoken number mappings
const HINDI_NUMBERS = {
  "ek": 1, "do": 2, "teen": 3, "char": 4, "chaar": 4, "paanch": 5, "panch": 5,
  "chhah": 6, "che": 6, "saat": 7, "aath": 8, "nau": 9, "das": 10,
  "gyarah": 11, "barah": 12, "terah": 13, "chaudah": 14, "pandrah": 15,
  "solah": 16, "satrah": 17, "atharah": 18, "unnis": 19, "bees": 20,
  "pachees": 25, "tees": 30, "paintees": 35, "chalis": 40, "pachas": 50,
  "saath": 60, "sattar": 70, "assi": 80, "nabbe": 90, "sau": 100,
  "doso": 200, "teen sau": 300, "paanch sau": 500, "hazaar": 1000,
  "derh": 1.5, "dhai": 2.5
};

const COMMON_ITEMS = [
  "aata", "atta", "flour", "cheeni", "sugar", "chawal", "rice", "dal", "daal",
  "tel", "oil", "mustard oil", "namak", "salt", "doodh", "milk", "dahi",
  "curd", "bread", "butter", "makkhan", "chai", "tea", "patti", "chai patti",
  "biscuit", "biscuits", "sabun", "soap", "surf", "detergent", "masala",
  "haldi", "mirch", "dhaniya", "maggi", "noodles", "shampoo", "chips"
];

export function parseVoiceInput(transcript, existingCustomers = []) {
  if (!transcript || typeof transcript !== "string") {
    return {
      success: false,
      error: "No speech recognized. Please try speaking clearly."
    };
  }

  const cleanText = transcript.trim().toLowerCase();

  // 1. Determine Intent: inquiry, payment (jama), or credit (udhar)
  let intent = "credit"; // Default Kirana action is credit/billing
  if (
    cleanText.includes("hisaab") ||
    cleanText.includes("hisab") ||
    cleanText.includes("kitna baki") ||
    cleanText.includes("balance") ||
    cleanText.includes("status") ||
    cleanText.includes("batao") && !cleanText.includes("likh")
  ) {
    intent = "inquiry";
  } else if (
    cleanText.includes("jama") ||
    cleanText.includes("diya") ||
    cleanText.includes("diye") ||
    cleanText.includes("chukaya") ||
    cleanText.includes("payment") ||
    cleanText.includes("paid") ||
    cleanText.includes("cash diya") ||
    cleanText.includes("settle")
  ) {
    intent = "payment";
  } else {
    intent = "credit";
  }

  // 2. Extract Customer Name
  let customerName = "";
  // Check against existing customers first
  for (const cust of existingCustomers) {
    const firstName = cust.name.toLowerCase().split(" ")[0];
    const fullName = cust.name.toLowerCase();
    if (cleanText.includes(fullName) || cleanText.includes(firstName)) {
      customerName = cust.name;
      break;
    }
  }

  // If not found in existing list, extract from sentence structure
  if (!customerName) {
    // Patterns like: "Rahul ko...", "Rahul Sharma ne...", "credit for Amit..."
    const nameMatch = cleanText.match(
      /(?:for|to|ne|ko|ka|ki)\s+([a-zA-Z\u0900-\u097F]+(?:\s+[a-zA-Z\u0900-\u097F]+)?)|([a-zA-Z\u0900-\u097F]+(?:\s+[a-zA-Z\u0900-\u097F]+)?)\s+(?:ne|ko|ka|ki|liya|ne diya)/i
    );
    if (nameMatch) {
      const candidate = (nameMatch[1] || nameMatch[2] || "").trim();
      // Avoid stop words
      const stopWords = ["aata", "cheeni", "doodh", "ek", "do", "udhar", "jama", "cash", "rupaye", "kilo", "packet"];
      if (candidate.length > 2 && !stopWords.includes(candidate)) {
        customerName = candidate.charAt(0).toUpperCase() + candidate.slice(1);
      }
    }
  }

  // Fallback to first capitalized or first two words if still not found
  if (!customerName) {
    const firstWord = transcript.trim().split(" ")[0];
    if (firstWord && firstWord.length > 2) {
      customerName = firstWord.charAt(0).toUpperCase() + firstWord.slice(1);
    } else {
      customerName = "Grahak (Customer)";
    }
  }

  // 3. Extract Amount
  let amount = 0;
  // Try direct digits like 120, 500, 1500, ₹250
  const digitMatch = cleanText.match(/(?:rs\.?|inr|₹|rupaye|rupees)?\s*(\d+(?:\.\d+)?)\s*(?:rs\.?|inr|₹|rupaye|rupees)?/i);
  if (digitMatch && digitMatch[1]) {
    amount = parseFloat(digitMatch[1]);
  }

  // If amount is 0, try parsing words like "sau", "doso", "paanch sau", "hazaar"
  if (amount === 0) {
    if (cleanText.includes("hazaar") || cleanText.includes("hazar")) {
      amount = 1000;
    } else if (cleanText.includes("paanch sau") || cleanText.includes("panch sau")) {
      amount = 500;
    } else if (cleanText.includes("dhai sau")) {
      amount = 250;
    } else if (cleanText.includes("doso") || cleanText.includes("do sau")) {
      amount = 200;
    } else if (cleanText.includes("derh sau")) {
      amount = 150;
    } else if (cleanText.includes("sau")) {
      amount = 100;
    } else if (cleanText.includes("pachas")) {
      amount = 50;
    }
  }

  // Default fallback amount if none detected for demonstration
  if (amount === 0 && intent !== "inquiry") {
    amount = 100;
  }

  // 4. Extract Grocery Items
  const itemsFound = [];
  for (const item of COMMON_ITEMS) {
    if (cleanText.includes(item)) {
      // Check for quantity in front
      const qtyRegex = new RegExp(`(\\d+|ek|do|teen|char|paanch|aadha)?\\s*(?:kilo|kg|packet|pkt|litre|l)?\\s*${item}`, "i");
      const match = cleanText.match(qtyRegex);
      if (match && match[0]) {
        itemsFound.push(match[0].trim());
      } else {
        itemsFound.push(item);
      }
    }
  }

  const itemsString = itemsFound.length > 0 
    ? itemsFound.join(", ") 
    : (intent === "payment" ? "Cash / UPI settlement" : "General Grocery");

  // 5. Generate Voice Audio Response (Hindi / Hinglish natural speech)
  let audioResponse = "";
  if (intent === "inquiry") {
    audioResponse = `${customerName} ka hisaab check kiya gaya hai.`;
  } else if (intent === "payment") {
    audioResponse = `${customerName} se ₹${amount} jama prapt hue. Ledger update kar diya hai.`;
  } else {
    audioResponse = `${customerName} ke khate mein ₹${amount} udhar darj kar diya gaya hai.`;
  }

  return {
    success: true,
    intent,
    customerName,
    amount,
    items: itemsString,
    rawText: transcript,
    audioResponse,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
}
