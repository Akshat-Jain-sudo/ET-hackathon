/**
 * Citizen Fraud Shield — Scam Pattern Detection Engine
 * 
 * This module provides a fully local, in-browser scam classification engine.
 * It uses weighted signal analysis across 4 dimensions to produce a verdict,
 * confidence score, red flags, and protective actions.
 */

// ─── Signal Categories & Weights ───────────────────────────────────────────
export const SIGNAL_WEIGHTS = {
  authority: { label: 'Authority Impersonation', weight: 0.35, color: '#ef4444' },
  financial: { label: 'Financial Pressure', weight: 0.30, color: '#f97316' },
  isolation: { label: 'Isolation / Secrecy', weight: 0.20, color: '#a855f7' },
  urgency: { label: 'Urgency / Fear', weight: 0.15, color: '#eab308' },
};

// ─── Keyword Patterns (case-insensitive matching) ──────────────────────────
export const SIGNAL_KEYWORDS = {
  authority: [
    'cbi', 'ed ', 'enforcement directorate', 'customs', 'trai', 'narcotics',
    'police', 'supreme court', 'rbi', 'reserve bank', 'income tax',
    'government', 'officer', 'inspector', 'commissioner', 'magistrate',
    'warrant', 'fir', 'court order', 'aadhaar', 'passport',
    'money laundering', 'hawala', 'terrorism', 'drug trafficking',
    'your name is linked', 'case registered', 'under investigation',
    'sbi', 'hdfc', 'icici', 'axis bank', 'bank manager', 'kyc',
    'from the bank', 'bank representative', 'banking officer',
  ],
  financial: [
    'safe account', 'transfer money', 'pay', 'payment', 'lakh', 'crore',
    'bail amount', 'fine', 'penalty', 'tax clearance', 'settlement',
    'send money', 'upi', 'neft', 'rtgs', 'wire transfer', 'bitcoin',
    'crypto', 'processing fee', 'registration fee', 'advance fee',
    'otp', 'pin', 'cvv', 'card number', 'card details', 'share otp',
    'share your otp', 'debit card', 'credit card', 'bank account',
    'account number', 'invest', 'guaranteed return', 'double your money',
    'trading app', 'profit', '100% return', 'scheme',
  ],
  isolation: [
    "don't tell", 'do not tell', 'not to tell', "don't inform",
    'do not inform', 'keep secret', 'confidential', 'classified',
    'stay on the call', 'stay on video', 'video call', 'do not disconnect',
    "don't disconnect", 'do not leave', "don't leave", 'stay where you are',
    'not contact family', 'alone', 'no one should know',
    "don't share this", 'do not share', 'private matter',
  ],
  urgency: [
    'immediately', 'urgent', 'within 2 hours', 'right now', 'last warning',
    'last chance', 'arrested', 'jail', 'prison', 'will be arrested',
    'police will come', 'legal action', 'criminal case', 'punishable',
    'deadline', 'today only', 'expires today', 'act now', 'hurry',
    'time is running out', 'before it is too late', 'suspended',
    'blocked', 'frozen', 'deactivated', 'expired', 'update immediately',
    'verify now', 'confirm now',
  ],
};

// ─── Scam Categories ──────────────────────────────────────────────────────
export const SCAM_CATEGORIES = {
  digital_arrest: {
    label: 'Digital Arrest Scam',
    icon: '🚨',
    description: 'Impersonation of CBI/ED/Customs officials threatening arrest over video call',
    keywords: ['cbi', 'ed ', 'customs', 'arrest', 'video call', 'money laundering', 'warrant', 'fir'],
  },
  kyc_fraud: {
    label: 'KYC / Bank Fraud',
    icon: '🏦',
    description: 'Fake bank calls requesting OTP, card details, or Aadhaar verification',
    keywords: ['kyc', 'otp', 'bank', 'sbi', 'hdfc', 'icici', 'card', 'cvv', 'pin', 'expired'],
  },
  investment_scam: {
    label: 'Investment Scam',
    icon: '📈',
    description: 'Fake trading apps, guaranteed-return schemes, and Ponzi signals',
    keywords: ['invest', 'trading', 'guaranteed', 'return', 'profit', 'double', 'scheme', 'crypto', 'bitcoin'],
  },
  fake_customer_care: {
    label: 'Fake Customer Care',
    icon: '📞',
    description: 'Fraudulent helpline numbers for Amazon, Flipkart, banks, utilities',
    keywords: ['customer care', 'helpline', 'amazon', 'flipkart', 'refund', 'complaint number'],
  },
  job_scam: {
    label: 'Job Scam',
    icon: '💼',
    description: 'Fake job offers requiring advance fees or personal data',
    keywords: ['job offer', 'work from home', 'hiring', 'registration fee', 'advance fee', 'salary'],
  },
  lottery_fraud: {
    label: 'Lottery / Prize Fraud',
    icon: '🎰',
    description: 'Unsolicited prize notifications requiring processing fees',
    keywords: ['lottery', 'prize', 'winner', 'congratulations', 'processing fee', 'claim your prize'],
  },
};

// ─── Verdict Thresholds ───────────────────────────────────────────────────
export const VERDICT = {
  SCAM: { label: 'SCAM', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.15)', emoji: '🔴', threshold: 0.60 },
  SUSPICIOUS: { label: 'SUSPICIOUS', color: '#f97316', bgColor: 'rgba(249, 115, 22, 0.15)', emoji: '🟠', threshold: 0.30 },
  SAFE: { label: 'LIKELY SAFE', color: '#22c55e', bgColor: 'rgba(34, 197, 94, 0.15)', emoji: '🟢', threshold: 0 },
};

// ─── Hindi Translations ───────────────────────────────────────────────────
export const TRANSLATIONS = {
  en: {
    verdict_scam: 'SCAM DETECTED',
    verdict_suspicious: 'SUSPICIOUS',
    verdict_safe: 'LIKELY SAFE',
    confidence: 'Confidence',
    red_flags: 'Red Flags Detected',
    protective_actions: 'What You Should Do',
    emergency_title: '⚠️ EMERGENCY — Active Scam Detected',
    emergency_body: 'DISCONNECT the call immediately. Do NOT transfer any money.',
    call_helpline: 'Call National Cybercrime Helpline',
    report_ncrb: 'Report to NCRB Portal',
    placeholder: 'Describe the suspicious call, message, or situation...',
    send: 'Analyze',
    category: 'Scam Category',
    welcome: 'Welcome to Citizen Fraud Shield',
    welcome_sub: 'Describe any suspicious call, SMS, or online interaction and get an instant AI-powered fraud verdict.',
  },
  hi: {
    verdict_scam: 'धोखाधड़ी पकड़ी गई',
    verdict_suspicious: 'संदिग्ध',
    verdict_safe: 'संभवतः सुरक्षित',
    confidence: 'विश्वसनीयता',
    red_flags: 'खतरे के संकेत',
    protective_actions: 'आपको क्या करना चाहिए',
    emergency_title: '⚠️ आपातकाल — सक्रिय धोखाधड़ी का पता चला',
    emergency_body: 'कॉल तुरंत काटें। कोई पैसा ट्रांसफर न करें।',
    call_helpline: 'राष्ट्रीय साइबर अपराध हेल्पलाइन पर कॉल करें',
    report_ncrb: 'NCRB पोर्टल पर रिपोर्ट करें',
    placeholder: 'संदिग्ध कॉल, संदेश, या स्थिति का वर्णन करें...',
    send: 'विश्लेषण करें',
    category: 'धोखाधड़ी श्रेणी',
    welcome: 'सिटीज़न फ्रॉड शील्ड में आपका स्वागत है',
    welcome_sub: 'किसी भी संदिग्ध कॉल, SMS, या ऑनलाइन बातचीत का वर्णन करें और तत्काल AI-संचालित धोखाधड़ी निर्णय प्राप्त करें।',
  },
};

// ─── Protective Actions by Signal Type ────────────────────────────────────
const PROTECTIVE_ACTIONS = {
  authority: [
    'No government agency (CBI, ED, Police) conducts arrests or investigations over video calls.',
    'Verify any claim by directly calling the official helpline of the claimed organisation.',
    'Real government notices come through official postal mail or registered email — never WhatsApp or phone calls.',
  ],
  financial: [
    'NEVER share OTP, PIN, CVV, or card details over a phone call — banks never ask for these.',
    'Do NOT transfer money to any "safe account" — this concept does not exist.',
    'If someone demands immediate payment, it is almost certainly a scam.',
  ],
  isolation: [
    'Scammers isolate you to prevent you from getting advice. Immediately tell a family member or friend.',
    'Disconnect the call right now — you are NOT legally required to stay on any call.',
    'If they threaten consequences for disconnecting, that itself is proof of a scam.',
  ],
  urgency: [
    'Legitimate institutions give you time to respond. Artificial urgency is a scam tactic.',
    'If someone says "act within 2 hours or face arrest," it is a scam — courts do not work this way.',
    'Take a breath. No genuine emergency requires you to transfer money to a stranger.',
  ],
  general_safe: [
    'This appears to be a legitimate communication, but always verify independently.',
    'Call the number printed on the back of your bank card to confirm.',
    'Never click links in SMS messages — always navigate to the official website directly.',
  ],
};

// ─── Demo Scenarios (for quick-test chips) ────────────────────────────────
export const DEMO_SCENARIOS = [
  {
    id: 'digital_arrest',
    label: '🚨 Digital Arrest',
    labelHi: '🚨 डिजिटल गिरफ्तारी',
    text: 'Someone called me claiming to be from CBI. They said my Aadhaar is linked to money laundering and I will be arrested unless I pay Rs 2 lakhs to a safe account within 2 hours. They are still on video call with me and told me not to tell my family.',
  },
  {
    id: 'kyc_fraud',
    label: '🏦 Fake KYC Call',
    labelHi: '🏦 नकली KYC कॉल',
    text: 'I got a call from someone saying they are from SBI and my KYC is expired. They asked me to share my OTP to update my account.',
  },
  {
    id: 'legitimate',
    label: '✅ Legitimate Call',
    labelHi: '✅ वैध कॉल',
    text: 'My bank called to tell me my credit card was used abroad and asked me to confirm if it was me. They said if it wasn\'t me, they would block the card.',
  },
];

// ─── Core Analysis Engine ─────────────────────────────────────────────────

/**
 * Analyzes user input text and returns a structured fraud verdict.
 * @param {string} inputText - The user's description of the suspicious situation
 * @returns {object} Analysis result with verdict, confidence, signals, red flags, etc.
 */
export function analyzeText(inputText) {
  const text = inputText.toLowerCase();
  const signals = {};
  const matchedKeywords = {};
  let totalScore = 0;
  let isEmergency = false;

  // Score each signal category
  for (const [category, keywords] of Object.entries(SIGNAL_KEYWORDS)) {
    const matches = [];
    for (const keyword of keywords) {
      if (text.includes(keyword.toLowerCase())) {
        matches.push(keyword);
      }
    }
    // Normalized signal strength: diminishing returns beyond 3 matches
    const rawStrength = Math.min(matches.length / 2, 1);
    const weight = SIGNAL_WEIGHTS[category].weight;
    const weightedScore = rawStrength * weight;
    signals[category] = {
      ...SIGNAL_WEIGHTS[category],
      matches,
      strength: rawStrength,
      weightedScore,
    };
    matchedKeywords[category] = matches;
    totalScore += weightedScore;
  }

  // Check for emergency (active scam indicators)
  const emergencyIndicators = [
    'still on', 'on video call', 'on call right now', 'currently on',
    'they are calling', 'happening right now', 'as we speak',
  ];
  isEmergency = emergencyIndicators.some(indicator => text.includes(indicator));

  // Determine verdict
  let verdict;
  let confidence;
  if (totalScore >= VERDICT.SCAM.threshold) {
    verdict = VERDICT.SCAM;
    confidence = Math.min(98, Math.round(60 + totalScore * 40));
  } else if (totalScore >= VERDICT.SUSPICIOUS.threshold) {
    verdict = VERDICT.SUSPICIOUS;
    confidence = Math.round(40 + totalScore * 30);
  } else {
    verdict = VERDICT.SAFE;
    confidence = Math.round(70 + (1 - totalScore) * 15);
  }

  // Detect scam category
  let detectedCategory = null;
  let maxCategoryScore = 0;
  for (const [catId, cat] of Object.entries(SCAM_CATEGORIES)) {
    const catScore = cat.keywords.filter(k => text.includes(k.toLowerCase())).length;
    if (catScore > maxCategoryScore) {
      maxCategoryScore = catScore;
      detectedCategory = { id: catId, ...cat };
    }
  }

  // Build red flags list
  const redFlags = [];
  if (signals.authority.matches.length > 0) {
    redFlags.push(`Authority impersonation detected: ${signals.authority.matches.slice(0, 3).join(', ')}`);
  }
  if (signals.financial.matches.length > 0) {
    redFlags.push(`Financial pressure signals: ${signals.financial.matches.slice(0, 3).join(', ')}`);
  }
  if (signals.isolation.matches.length > 0) {
    redFlags.push(`Isolation/secrecy tactics: ${signals.isolation.matches.slice(0, 3).join(', ')}`);
  }
  if (signals.urgency.matches.length > 0) {
    redFlags.push(`Urgency/fear language: ${signals.urgency.matches.slice(0, 3).join(', ')}`);
  }

  // Build protective actions
  const actions = [];
  const activeCategories = Object.entries(signals)
    .filter(([, s]) => s.matches.length > 0)
    .sort((a, b) => b[1].weightedScore - a[1].weightedScore);

  if (activeCategories.length === 0) {
    actions.push(...PROTECTIVE_ACTIONS.general_safe);
  } else {
    for (const [cat] of activeCategories.slice(0, 2)) {
      actions.push(PROTECTIVE_ACTIONS[cat][0]);
    }
    if (isEmergency) {
      actions.unshift('🚨 DISCONNECT THE CALL IMMEDIATELY. You are NOT under legal obligation to stay.');
    }
  }

  // Build reason summary
  let reasonSummary;
  if (verdict === VERDICT.SCAM) {
    reasonSummary = `This situation matches known fraud patterns with ${confidence}% confidence. ${redFlags.length} red flags were detected across ${activeCategories.length} scam signal categories.`;
  } else if (verdict === VERDICT.SUSPICIOUS) {
    reasonSummary = `Some elements of this situation are suspicious. While not conclusive, ${redFlags.length} warning signals were detected. Exercise caution.`;
  } else {
    reasonSummary = `This appears to be a legitimate communication. Standard fraud indicators were not detected, but always verify independently by contacting your bank directly.`;
  }

  return {
    verdict,
    confidence,
    signals,
    matchedKeywords,
    redFlags,
    actions,
    reasonSummary,
    isEmergency,
    detectedCategory,
    totalScore,
    timestamp: new Date().toISOString(),
  };
}
