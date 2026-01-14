const langSelect = document.getElementById("languageSelect");
const checkBtn = document.getElementById("checkBtn");
const speakBtn = document.getElementById("speakBtn");
const muteBtn = document.getElementById("muteBtn");

const messageInput = document.getElementById("messageInput");
const result = document.getElementById("result");
const riskLevel = document.getElementById("riskLevel");
const flagsList = document.getElementById("flags");
const whyText = document.getElementById("whyText");
const doList = document.getElementById("doList");
const dontList = document.getElementById("dontList");
const confidenceFill = document.getElementById("confidenceFill");
const privacyText = document.getElementById("privacyText");

const content = {
  en: {
    title: "🛡️ ScamShield Lite",
    tagline: "Smart Detection of Online Scam Messages",
    check: "Check Scam Risk",
    redTitle: "🚩 Red Flags Detected",
    whyTitle: "🧠 Why This Is Risky",
    doTitle: "✅ Do",
    dontTitle: "❌ Don’t",
    privacy: "🔒 Messages stay on your device. ⚠️ Guidance only.",
    flags: {
      urgency: "Uses urgency or fear to pressure you",
      link: "Encourages clicking suspicious links",
      sensitive: "Requests sensitive or financial information"
    },
    why: {
      low: "No strong scam indicators found, but stay alert.",
      medium: "Scammers often test users using mild pressure.",
      high: "Scammers use fear, urgency, and data requests to force actions."
    },
    do: {
      low: ["Stay cautious", "Verify if unsure"],
      medium: ["Verify sender", "Check official websites"],
      high: ["Contact official support", "Report the message"]
    },
    dont: {
      low: ["Ignore safety rules"],
      medium: ["Respond immediately", "Click unknown links"],
      high: ["Share OTPs", "Click suspicious links"]
    }
  },

  hi: {
    title: "🛡️ स्कैमशील्ड लाइट",
    tagline: "ऑनलाइन धोखाधड़ी की पहचान",
    check: "स्कैम जांचें",
    redTitle: "🚩 चेतावनी संकेत",
    whyTitle: "🧠 यह जोखिम क्यों है",
    doTitle: "✅ क्या करें",
    dontTitle: "❌ क्या न करें",
    privacy: "🔒 संदेश सुरक्षित हैं। ⚠️ केवल मार्गदर्शन।",
    flags: {
      urgency: "जल्दी या डर पैदा करने वाली भाषा",
      link: "संदिग्ध लिंक पर क्लिक करने को कहना",
      sensitive: "संवेदनशील या बैंक जानकारी मांगना"
    },
    why: {
      low: "स्पष्ट धोखाधड़ी संकेत नहीं मिले।",
      medium: "धोखेबाज़ हल्का दबाव डालते हैं।",
      high: "धोखेबाज़ डर और तात्कालिकता का उपयोग करते हैं।"
    },
    do: {
      low: ["सतर्क रहें", "जांच करें"],
      medium: ["भेजने वाले की पुष्टि करें", "आधिकारिक साइट देखें"],
      high: ["आधिकारिक सहायता लें", "रिपोर्ट करें"]
    },
    dont: {
      low: ["सुरक्षा नियमों को नज़रअंदाज़ न करें"],
      medium: ["तुरंत जवाब न दें", "अनजान लिंक न खोलें"],
      high: ["OTP साझा न करें", "अनजान लिंक पर क्लिक न करें"]
    }
  },

  kn: {
    title: "🛡️ ಸ್ಕ್ಯಾಮ್‌ಶೀಲ್ಡ್ ಲೈಟ್",
    tagline: "ಆನ್‌ಲೈನ್ ವಂಚನೆ ಗುರುತಿಸುವಿಕೆ",
    check: "ಸ್ಕ್ಯಾಮ್ ಪರಿಶೀಲಿಸಿ",
    redTitle: "🚩 ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು",
    whyTitle: "🧠 ಇದು ಏಕೆ ಅಪಾಯಕಾರಿ",
    doTitle: "✅ ಮಾಡಬೇಕು",
    dontTitle: "❌ ಮಾಡಬಾರದು",
    privacy: "🔒 ಸಂದೇಶಗಳು ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.",
    flags: {
      urgency: "ತುರ್ತು ಅಥವಾ ಭಯ ಹುಟ್ಟಿಸುವ ಭಾಷೆ",
      link: "ಸಂದೇಹಾಸ್ಪದ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಲು ಒತ್ತಡ",
      sensitive: "ಸಂವೇದನಶೀಲ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಕೇಳುವುದು"
    },
    why: {
      low: "ಸ್ಪಷ್ಟ ವಂಚನೆ ಸೂಚನೆಗಳಿಲ್ಲ.",
      medium: "ವಂಚಕರು ಸಣ್ಣ ಒತ್ತಡ ಬಳಸುತ್ತಾರೆ.",
      high: "ವಂಚಕರು ಭಯ ಮತ್ತು ತುರ್ತು ಬಳಸುತ್ತಾರೆ."
    },
    do: {
      low: ["ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ", "ಪರಿಶೀಲಿಸಿ"],
      medium: ["ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ", "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ನೋಡಿ"],
      high: ["ಅಧಿಕೃತ ಸಹಾಯ ಸಂಪರ್ಕಿಸಿ", "ಸಂದೇಶ ವರದಿ ಮಾಡಿ"]
    },
    dont: {
      low: ["ಭದ್ರತಾ ನಿಯಮ ನಿರ್ಲಕ್ಷ್ಯ ಮಾಡಬೇಡಿ"],
      medium: ["ತಕ್ಷಣ ಪ್ರತಿಕ್ರಿಯಿಸಬೇಡಿ", "ಅಪರಿಚಿತ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ"],
      high: ["OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ", "ಅಪರಿಚಿತ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ"]
    }
  }
};

// Apply language
function applyLanguage(lang) {
  const c = content[lang];
  document.getElementById("title").textContent = c.title;
  document.getElementById("tagline").textContent = c.tagline;
  checkBtn.textContent = c.check;
  document.getElementById("redFlagsTitle").textContent = c.redTitle;
  document.getElementById("whyTitle").textContent = c.whyTitle;
  document.getElementById("doTitle").textContent = c.doTitle;
  document.getElementById("dontTitle").textContent = c.dontTitle;
  privacyText.textContent = c.privacy;
}

const savedLang = localStorage.getItem("lang") || "en";
langSelect.value = savedLang;
applyLanguage(savedLang);

langSelect.addEventListener("change", () => {
  localStorage.setItem("lang", langSelect.value);
  applyLanguage(langSelect.value);
});

// Scam detection
checkBtn.addEventListener("click", () => {
  const lang = langSelect.value;
  const c = content[lang];
  const text = messageInput.value.toLowerCase();

  let score = 0;
  let detected = [];

  if (/urgent|immediately|now/.test(text)) { score++; detected.push("urgency"); }
  if (/click here|link|verify/.test(text)) { score++; detected.push("link"); }
  if (/otp|password|bank|account/.test(text)) { score++; detected.push("sensitive"); }

  result.classList.remove("hidden");
  flagsList.innerHTML = "";
  doList.innerHTML = "";
  dontList.innerHTML = "";

  let level = score >= 2 ? "high" : score === 1 ? "medium" : "low";
  confidenceFill.style.width = level === "high" ? "85%" : level === "medium" ? "50%" : "20%";

  riskLevel.textContent =
    level === "high" ? "Scam Risk: HIGH 🚨" :
    level === "medium" ? "Scam Risk: MEDIUM ⚠️" :
    "Scam Risk: LOW ✅";

  whyText.textContent = c.why[level];

  detected.forEach(k => {
    const li = document.createElement("li");
    li.textContent = c.flags[k];
    flagsList.appendChild(li);
  });

  c.do[level].forEach(d => {
    const li = document.createElement("li");
    li.textContent = d;
    doList.appendChild(li);
  });

  c.dont[level].forEach(d => {
    const li = document.createElement("li");
    li.textContent = d;
    dontList.appendChild(li);
  });
});

// Voice
speakBtn.addEventListener("click", () => {
  speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(result.innerText);
  speech.lang = langSelect.value === "hi" ? "hi-IN" : langSelect.value === "kn" ? "kn-IN" : "en-IN";
  speechSynthesis.speak(speech);
});

muteBtn.addEventListener("click", () => speechSynthesis.cancel());
