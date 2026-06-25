import { schemes } from "../data/schemes";

// Supported languages configuration
export const languages = [
  { code: "en", name: "English", locale: "en-IN", nativeName: "English" },
  { code: "hi", name: "Hindi", locale: "hi-IN", nativeName: "हिन्दी" },
  { code: "kn", name: "Kannada", locale: "kn-IN", nativeName: "ಕನ್ನಡ" },
  { code: "ta", name: "Tamil", locale: "ta-IN", nativeName: "தமிழ்" },
  { code: "te", name: "Telugu", locale: "te-IN", nativeName: "తెలుగు" },
  { code: "ml", name: "Malayalam", locale: "ml-IN", nativeName: "മലയാളം" },
  { code: "mr", name: "Marathi", locale: "mr-IN", nativeName: "ಮਰਾठी" },
  { code: "bn", name: "Bengali", locale: "bn-IN", nativeName: "বাংলা" },
  { code: "gu", name: "Gujarati", locale: "gu-IN", nativeName: "ગુજરાતી" },
  { code: "pa", name: "Punjabi", locale: "pa-IN", nativeName: "ਪੰਜਾਬੀ" }
];

// Multilingual Chatbot Templates for RAG responses
const chatbotReplies = {
  en: {
    greeting: "Hello! I am your Sarvam AI assistant. How can I help you discover and apply for government schemes today?",
    noMatches: "I couldn't find any verified government schemes matching your query. Try asking about 'scholarships', 'farmers', 'housing', or 'women's schemes'.",
    searching: "Retrieving relevant documents from Vector Database...",
    found: "Based on verified government documents, here are the details:",
    footer: "\n\nWould you like me to generate a step-by-step roadmap to apply for this scheme, or translate these details into another language?"
  },
  hi: {
    greeting: "नमस्ते! मैं आपका सर्वम एआई सहायक हूँ। आज सरकारी योजनाओं को खोजने और आवेदन करने में मैं आपकी क्या मदद कर सकता हूँ?",
    noMatches: "मुझे आपकी खोज से मेल खाने वाली कोई सत्यापित सरकारी योजना नहीं मिली। कृपया 'छात्रवृत्ति', 'किसान', 'आवास' या 'महिला योजनाएं' के बारे में पूछें।",
    searching: "वेक्टर डेटाबेस से प्रासंगिक दस्तावेज़ खोजे जा रहे हैं...",
    found: "सत्यापित सरकारी दस्तावेजों के आधार पर विवरण इस प्रकार हैं:",
    footer: "\n\nक्या आप इस योजना के आवेदन के लिए चरण-दर-चरण मार्गदर्शिका देखना चाहते हैं, या इन विवरणों का किसी अन्य भाषा में अनुवाद करना चाहते हैं?"
  },
  kn: {
    greeting: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸರ್ವಮ್ ಎಐ ಸಹಾಯಕ. ಇಂದು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    noMatches: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಹೊಂದುವ ಯಾವುದೇ ದೃಢೀಕೃತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. 'ಸ್ಕಾಲರ್‌ಶಿಪ್', 'ರೈತ', 'ವಸತಿ' ಅಥವಾ 'ಮಹಿಳಾ ಯೋಜನೆಗಳ' ಬಗ್ಗೆ ಕೇಳಿ ನೋಡಿ.",
    searching: "ವೆಕ್ಟರ್ ಡೇಟಾಬೇಸ್‌ನಿಂದ ಸಂಬಂಧಿತ ದಾಖಲೆಗಳನ್ನು ಮರಳಿ ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
    found: "ದೃಢೀಕೃತ ಸರ್ಕಾರಿ ದಾಖಲೆಗಳ ಆಧಾರದ ಮೇಲೆ ವಿವರಗಳು ಇಲ್ಲಿವೆ:",
    footer: "\n\nಈ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಹಂತ-ಹಂತದ ಮಾರ್ಗಸೂಚಿಯನ್ನು ರಚಿಸಬೇಕೆ ಅಥವಾ ಈ ವಿವರಗಳನ್ನು ಬೇರೆ ಭಾಷೆಗೆ ಭಾಷಾಂತರಿಸಬೇಕೆ?"
  },
  ta: {
    greeting: "வணக்கம்! நான் உங்கள் சர்வம் ஏஐ உதவியாளர். அரசு திட்டங்களை கண்டறியவும் விண்ணப்பிக்கவும் நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
    noMatches: "உங்கள் கேள்விக்கு பொருந்தக்கூடிய சரிபார்க்கப்பட்ட அரசு திட்டங்கள் எதுவும் கிடைக்கவில்லை. 'கல்வி உதவித்தொகை', 'விவசாயி', 'வீடு' அல்லது 'பெண்களுக்கான திட்டங்கள்' பற்றி கேட்கவும்.",
    searching: "திட்ட ஆவணங்கள் சரிபார்க்கப்பட்டு தேடப்படுகின்றன...",
    found: "சரிபார்க்கப்பட்ட அரசு ஆவணங்களின் அடிப்படையில் விவரங்கள் பின்வருமாறு:",
    footer: "\n\nஇந்தத் திட்டத்திற்கு விண்ணப்பிப்பதற்கான வழிமுறைகளை உருவாக்க வேண்டுமா அல்லது இதனை வேறு மொழிக்கு மாற்ற வேண்டுमा?"
  },
  te: {
    greeting: "నమస్కారం! నేను మీ సర్వం AI సహాయకుడిని. ప్రభుత్వ పథకాలను కనుగొనడంలో మరియు దరఖాస్తు చేయడంలో మీకు ఎలా సహాయపడగలను?",
    noMatches: "మీరు అడిగిన దానికి సరిపోయే ధృవీకరించబడిన ప్రభుత్వ పథకాలేవీ కనిపించలేదు. 'స్కాలర్‌షిప్', 'రైతు', 'ఇల్లు' లేదా 'మహిళా పథకాలు' గురించి అడగండి.",
    searching: "వెక్టర్ డేటాబేస్ నుండి సంబంధಿತ పత్రాలను సేకరిస్తోంది...",
    found: "ధృవీకరించబడిన ప్రభుత్వ పత్రాల ఆధారంగా వివరాలు ఇక్కడ ఉన్నాయి:",
    footer: "\n\nఈ పథకం కొరకు దరఖాస్తు చేసుకోవడానికి దశలవారీ రోడ్‌మ్యాప్ కావాలా లేదా సమాచారాన్ని వేరే భాషలోకి అనువదించాలా?"
  },
  ml: {
    greeting: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ സർവ്വം AI സഹായിയാണ്. സർക്കാർ പദ്ധതികളെക്കുറിച്ച് അറിയാനും അപേക്ഷിക്കാനും ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?",
    noMatches: "നിങ്ങൾ തിരഞ്ഞതുമായി പൊരുത്തപ്പെടുന്ന സ്ഥിരീകരിച്ച സർക്കാർ പദ്ധതികൾ ഒന്നും കണ്ടെത്താനായില്ല. 'സ്കോളർഷിപ്പ്', 'കർഷകൻ', 'ഭവന പദ്ധതി' അല്ലെങ്കിൽ 'വനിതാ പദ്ധതികൾ' എന്ന് ചോദിക്കുക.",
    searching: "രേഖകൾ പരിശോധിച്ചു കണ്ടെത്തുന്നു...",
    found: "സ്ഥിരീകരിച്ച സർക്കാർ രേഖകളുടെ അടിസ്ഥാനത്തിലുള്ള വിവരങ്ങൾ താഴെ നൽകുന്നു:",
    footer: "\n\nഈ പദ്ധതിക്ക് അപേക്ഷിക്കാനുള്ള ഘട്ടങ്ങൾ കാണണോ അതോ ഈ വിവരങ്ങൾ മറ്റ് ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യണോ?"
  },
  mr: {
    greeting: "नमस्कार! मी आपला सर्वम एआय सहाय्यक आहे. शासकीय योजना शोधण्यात आणि अर्ज भरण्यात मी आपली काय मदत करू शकतो?",
    noMatches: "तुमच्या शोधशी जुळणारी कोणतीही सत्यापित सरकारी योजना सापडली नाही. कृपया 'शिष्यवृत्ती', 'शेतकरी', 'घरकुल' किंवा 'महिला योजना' याबद्दल विचारून पहा.",
    searching: "डेटाबेस मधून संबंधित कागदपत्रे शोधत आहे...",
    found: "सत्यापित सरकारी दस्तऐवजांच्या आधारे तपशील खालीलप्रमाणे आहेत:",
    footer: "\n\nया योजनेसाठी अर्ज करण्याचा टप्पा-टप्प्याने रोडमॅप हवा आहे का, किंवा हे तपशील इतर भाषेत भाषांतरित करायचे आहेत का?"
  },
  bn: {
    greeting: "নমস্কার! আমি আপনার সর্বম এআই সহকারী। আজ সরকারি স্কিমগুলি খুঁজে পেতে এবং আবেদন করতে আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    noMatches: "আপনার অনুসন্ধানের সাথে মেলে এমন কোনো যাচাইকৃত সরকারি স্কিম পাওয়া যায়নি। অনুগ্রহ করে 'স্কলারশিপ', 'কৃষক', 'আবাসন' বা 'মহিলাদের স্কিম' সম্পর্কে জিজ্ঞাসা করুন।",
    searching: "তথ্য খোঁজা হচ্ছে...",
    found: "যাচাইকৃত সরকারি নথির ওপর ভিত্তি করে বিশদ বিবরণ এখানে দেওয়া হলো:",
    footer: "\n\nআপনি কি এই স্কিমের জন্য ধাপে ধাপে আবেদনের রোডম্যাপ দেখতে চান নাকি এটি অন্য ভাষায় অনুবাদ করতে চান?"
  },
  gu: {
    greeting: "નમસ્તે! હું તમારો સર્વમ AI સહાયક છું. આજે સરકારી યોજનાઓ શોધવામાં અને અરજી કરવામાં હું તમારી શું મદદ કરી શકું?",
    noMatches: "તમારી પૂછપરછ સાથે મેળ ખાતી કોઈ ચકાસાયેલ સરકારી યોજના મળી નથી. કૃપા કરીને 'સ્કૉલરશિપ', 'ખેડૂત', 'આવાસ' અથવા 'મહિલા યોજનાઓ' વિશે પૂછો.",
    searching: "દસ્તાવેજો મેળવવામાં આવી રહ્યા છે...",
    found: "ચકાસાયેલ સરકારી દસ્તાવેજોના આધારે વિગતો નીચે મુજબ છે:",
    footer: "\n\nશું તમે આ યોજના માટે સ્ટેપ-બાય-સ્ટેપ રોડમેપ જોવા માંગો છો કે આ વિગતોનો બીજી ભાષામાં અનુવાદ કરવો છે?"
  },
  pa: {
    greeting: "ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਸਰਵਮ ਏਆਈ ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਦੀ ਖੋਜ ਅਤੇ ਅਪਲਾਈ ਕਰਨ ਵਿੱਚ ਮੈਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
    noMatches: "ਤੁਹਾਡੀ ਖੋਜ ਦੇ ਮੁਤਾਬਕ ਕੋਈ ਪ੍ਰਮਾਣਿਤ ਸਰਕਾਰੀ ਸਕੀਮ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪา ਕਰਕੇ 'ਸਕਾਲਰਸ਼ਿਪ', 'ਕਿਸਾਨ', 'ਮਕਾਨ' ਜਾਂ 'ਔਰਤਾਂ ਦੀਆਂ ਸਕੀਮਾਂ' ਬਾਰੇ ਪੁੱਛੋ।",
    searching: "ਦਸਤਾਵੇਜ਼ ਲੱਭੇ ਜਾ ਰਹੇ ਹਨ...",
    found: "ਪ੍ਰਮਾਣਿਤ ਸਰਕਾਰੀ ਦਸਤਾਵੇਜ਼ਾਂ ਦੇ ਅਧਾਰ ਤੇ ਵੇਰਵੇ ਹੇਠ ਲਿਖੇ ਹਨ:",
    footer: "\n\nਕੀ ਤੁਸੀਂ ਇਸ ਸਕੀਮ ਲਈ ਕਦਮ-ਦਰ-ਕਦਮ ਰੋਡਮੈਪ ਦੇਖਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਜਾਂ ਇਸ ਜਾਣਕਾਰੀ ਨੂੰ ਕਿਸੇ ਹੋਰ ਭਾਸ਼ਾ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ?"
  }
};

// Conversational profile-based personalized prefixes in 10 languages
const personalizedPrefixes = {
  en: "Based on your profile, you are a {age}-year-old {gender} ({occupation}) from {state} with an annual family income of ₹{income}. You are eligible for these schemes:",
  hi: "आपकी प्रोफ़ाइल के अनुसार, आप {state} से एक {age}-वर्षीय {gender} ({occupation}) हैं और आपकी वार्षिक पारिवारिक आय ₹{income} है। आप इन योजनाओं के लिए पात्र हैं:",
  kn: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪ್ರಕಾರ, ನೀವು {state} ನಿಂದ {age}-ವರ್ಷದ {gender} ({occupation}) ಆಗಿದ್ದು, ನಿಮ್ಮ ವಾರ್ಷಿಕ ಕೌಟುಂಬಿಕ ಆದಾಯ ₹{income} ಆಗಿದೆ. ನೀವು ಈ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ:",
  ta: "உங்கள் சுயவிவரத்தின்படி, நீங்கள் {state}-ஐச் சேர்ந்த {age} வயதுடைய {gender} ({occupation}) ஆவீர்கள். உங்களின் ஆண்டு குடும்ப வருமானம் ₹{income} ஆகும். நீங்கள் இந்தத் திட்டங்களுக்குத் தகுதியானவர்:",
  te: "మీ ప్రొఫైల్ ప్రకారం, మీరు {state} నుండి {age} సంవత్సరాల వయస్సు గల {gender} ({occupation}) మరియు మీ వార్షిక కుటుంబ ఆదాయం ₹{income} గా ఉంది. మీరు ఈ పథకాలకు అర్హులు:",
  ml: "നിങ്ങളുടെ പ്രൊഫൈൽ അനുസരിച്ച്, നിങ്ങൾ {state}-ൽ നിന്നുള്ള {age} വയസ്സുള്ള {gender} ({occupation}) ആണ്, നിങ്ങളുടെ വാർഷിക കുടുംബ വരുമാനം ₹{income} ആണ്. നിങ്ങൾ ഈ പദ്ധതികൾക്ക് അർഹനാണ്:",
  mr: "तुमच्या प्रोफाइलनुसार, तुम्ही {state} मधील {age}-वर्षीय {gender} ({occupation}) आहात आणि तुमचे वार्षिक कौटुंबिक उत्पन्न ₹{income} आहे. तुम्ही या योजनांसाठी पात्र आहात:",
  bn: "আপনার প্রোফাইল অনুযায়ী, আপনি {state}-এর একজন {age}-বছর বয়সী {gender} ({occupation}) এবং আপনার বার্ষিক পারিবারিক আয় ₹{income}। আপনি এই স্কিমগুলির জন্য যোগ্য:",
  gu: "તમારી પ્રોફાઇલ મુજબ, તમે {state} ના {age}-વર્ષીય {gender} ({occupation}) છો અને તમારી વાર્ષિક કૌટુંબિક આવક ₹{income} છે. તમે આ યોજનાઓ માટે પાત્ર છો:",
  pa: "ਤੁਹਾਡੀ ਪ੍ਰੋਫਾਈਲ ਦੇ ਅਨੁਸਾਰ, ਤੁਸੀਂ {state} ਤੋਂ ਇੱਕ {age}-ਸਾਲਾ {gender} ({occupation}) ਹੋ ਅਤੇ ਤੁਹਾਡੀ ਸਾਲਾਨਾ ਪਰਿਵਾਰਕ ਆਮਦਨ ₹{income} ਹੈ। ਤੁਸੀਂ ਇਹਨਾਂ ਸਕੀਮਾਂ ਲਈ ਯੋਗ ਹੋ:"
};

// Expand semantic dictionary keywords to capture intent & ignore typos
const semanticDictionary = {
  scholarship: [
    "scholarship", "scholarshipp", "schoolarship", "sholership", "scolership", "student", "studnt",
    "college", "school", "matric", "marks", "education", "study", "studies", "fee", "fees",
    "reimbursement", "academic", "funding", "aid", "means", "merit", "ssp", "scholar", "scholars",
    "विद्यार्थी", "छात्रवृत्ति", "ಸ್ಕಾಲರ್‌ಶಿಪ್", "ವಿದ್ಯಾರ್ಥಿವೇತನ", "கல்வி", "உதவித்தொகை"
  ],
  farmer: [
    "farmer", "farmers", "farm", "farming", "kisan", "cultivable", "land", "crop", "crops",
    "agriculture", "rythu", "pattadar", "seeds", "fertilizer", "soil", "landowner", "landholding",
    "কৃষক", "ખેડૂત", "ರೈತ", "రైతు", "किसान", "शेतकरी"
  ],
  women: [
    "women", "woman", "girl", "girls", "female", "females", "behna", "lakshmi", "mother",
    "maternity", "sister", "sisters", "pregnancy", "widow", "widows", "lady", "ladies",
    "महिला", "ಮಹಿಳಾ", "பெண்", "స్త్రీ", "स्त्री", "ਔਰત"
  ],
  house: [
    "house", "housing", "pucca", "awas", "yojana", "home", "homes", "building", "construction",
    "dwelling", "homeless", "apartment", "flats", "subsidy", "subsidies", "shelter",
    "आवास", "ಮನೆ", "ವಸತಿ", "வீடு", "ఇల్లు", "ਮਕਾਨ", "ઘર"
  ],
  business: [
    "business", "startup", "startups", "entrepreneur", "entrepreneurs", "seed", "fund", "incubator",
    "mentorship", "artisan", "vishwakarma", "trade", "co-founders", "proprietorship", "venture",
    "industry", "skills", "training", "wep", "loans", "credit",
    "उद्योग", "ವ್ಯಾಪಾರ", "ವ್ಯವಹಾರ", "வணிகம்", "వ్యాపారం", "ਵਪਾਰ", "ઉદ્યોગ"
  ],
  pension: [
    "pension", "destitute", "widow", "elderly", "senior", "disable", "disabled", "disability",
    "aged", "monthly support", "assistance", "niradhar", "retiree", "retirement",
    "पेंशन", "ವೃದ್ಧಾಪ್ಯ", "பென்ஷன்"
  ]
};

// Translates core scheme details dynamically for RAG citations in chatbot response
function translateSchemeDetails(scheme, lang) {
  const terms = {
    hi: { name: "योजना का नाम", benefits: "लाभ", eligibility: "पात्रता", documents: "आवश्यक दस्तावेज़", process: "आवेदन प्रक्रिया", source: "आधिकारिक स्रोत", updated: "अंतिम अपडेट" },
    kn: { name: "ಯೋಜನೆಯ ಹೆಸರು", benefits: "ಪ್ರಯೋಜನಗಳು", eligibility: "ಅರ್ಹತೆ", documents: "ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು", process: "ಅರ್ಜಿ ಪ್ರಕ್ರியೆ", source: "ಅಧಿಕೃತ ಮೂಲ", updated: "ಕೊನೆಯದಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ" },
    ta: { name: "திட்டத்தின் பெயர்", benefits: "பலன்கள்", eligibility: "தகுதி", documents: "தேவையான ஆவணங்கள்", process: "விண்ணப்பிக்கும் முறை", source: "அதிகாரப்பூர்வ தளம்", updated: "கடைசியாக புதுப்பிக்கப்பட்டது" },
    te: { name: "పథకం పేరు", benefits: "ప్రయోజనాలు", eligibility: "అర్హత", documents: "కావలసిన పత్రాలు", process: "దరఖాస్తు విధానం", source: "అధికారిక మూలం", updated: "చివరిగా నవీకరించబడింది" },
    ml: { name: "പദ്ധതിയുടെ പേര്", benefits: "ആനുകൂല്യങ്ങൾ", eligibility: "യോഗ്യത", documents: "ആവശ്യമായ രേഖകൾ", process: "അപേക്ഷാ രീതി", source: "ഔദ്യോഗിക ഉറവിടം", updated: "അവസാനം പുതുക്കിയത്" },
    mr: { name: "योजनेचे नाव", benefits: "फायदे", eligibility: "पात्रता", documents: "आवश्यक कागदपत्रे", process: "अर्ज प्रक्रिया", source: "अधिकृत स्त्रोत", updated: "शेवटचे अद्यतन" },
    bn: { name: "স্কিমের নাম", benefits: "সুবিধা", eligibility: "যোগ্যতা", documents: "প্রয়োজনীয় কাগজপত্র", process: "আবেদন প্রক্রিয়া", source: "অফিসিয়াল উৎস", updated: "শেষ আপডেট" },
    gu: { name: "યોજનાનું નામ", benefits: "લાભો", eligibility: "લાયકાત", documents: "જરૂરી દસ્તાવેજો", process: "અરજી પ્રક્રિયા", source: "સત્તાવાર સ્રોત", updated: "છેલ્લે અપડેટ કરેલ" },
    pa: { name: "ਸਕੀਮ ਦਾ ਨਾਮ", benefits: "ਲਾਭ", eligibility: "ਯੋਗਤਾ", documents: "ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼", process: "ਅਪਲਾਈ ਕਰਨ ਦੀ ਪ੍ਰਕਿਰਿਆ", source: "ਅਧਿਕਾਰਤ ਸਰੋਤ", updated: "ਆਖਰੀ ਅਪਡੇਟ" }
  };

  const t = terms[lang] || { name: "Scheme Name", benefits: "Benefits", eligibility: "Eligibility", documents: "Required Documents", process: "Application Process", source: "Official Source", updated: "Last Updated" };

  return `
**${t.name}**: ${scheme.name}
**${t.benefits}**: ${scheme.benefitsText}
**${t.eligibility}**: ${scheme.eligibilityText}
**${t.documents}**:
${scheme.requiredDocuments.map(d => `- ${d}`).join("\n")}
**${t.process}**:
${scheme.applicationProcess.map((step, idx) => `${idx + 1}. ${step}`).join("\n")}
**${t.source}**: [${scheme.officialSource}](${scheme.officialSource})
**${t.updated}**: ${scheme.lastUpdated}
  `;
}

// Helper to expand and score search intent based on token matching & substring overlap
function queryIntentScoring(queryText) {
  const tokens = queryText.toLowerCase().replace(/[^\w\s\u0900-\u097F\u0C00-\u0C7F\u0C80-\u0CFF\u0D00-\u0D7F\u0B80-\u0BFF]/g, "").split(/\s+/);
  
  let bestCategory = null;
  let maxMatches = 0;

  for (const [category, keywords] of Object.entries(semanticDictionary)) {
    let currentMatches = 0;
    
    // Check if query contains any of the semantic vocabulary tokens
    tokens.forEach(token => {
      // Substring/Fuzzy match check to accommodate typos (e.g. token "studnt" matches "student" in dictionary)
      keywords.forEach(word => {
        if (word.includes(token) || token.includes(word) || (token.length > 4 && word.substring(0, 4) === token.substring(0, 4))) {
          currentMatches++;
        }
      });
    });

    if (currentMatches > maxMatches) {
      maxMatches = currentMatches;
      bestCategory = category;
    }
  }

  return maxMatches > 0 ? bestCategory : null;
}

// 1. Multilingual Chatbot & RAG Retrieval with Fuzzy Match & Personalization
export async function getSarvamChatResponse(query, lang = "en", userProfile = null) {
  // Simulate network search latency
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const queryLower = query.toLowerCase().trim();
  const langPack = chatbotReplies[lang] || chatbotReplies["en"];
  
  // A: Retrieve matching category using semantic synonym expansion
  const matchedCategory = queryIntentScoring(queryLower);
  
  let matchedSchemes = [];
  
  if (matchedCategory) {
    matchedSchemes = schemes.filter(s => {
      const cat = s.category.toLowerCase();
      if (matchedCategory === "scholarship") return cat === "education";
      if (matchedCategory === "farmer") return cat === "agriculture" || s.eligibilityRules.farmer;
      if (matchedCategory === "women") return s.eligibilityRules.gender === "Female";
      if (matchedCategory === "house") return cat === "housing";
      if (matchedCategory === "business") return cat === "business" || s.eligibilityRules.businessOwner;
      if (matchedCategory === "pension") return cat === "social welfare" || s.eligibilityRules.disabilityOrDestitute;
      return cat === matchedCategory;
    });
  } else {
    // If no category matched, run a fallback substring keyword check on titles and descriptions
    matchedSchemes = schemes.filter(s => {
      const name = s.name.toLowerCase();
      const desc = s.description.toLowerCase();
      return name.includes(queryLower) || desc.includes(queryLower) || queryLower.split(/\s+/).some(word => word.length > 3 && (name.includes(word) || desc.includes(word)));
    });
  }

  if (matchedSchemes.length === 0) {
    return {
      retrievedDocuments: [],
      replyText: langPack.noMatches
    };
  }

  // B: Personalized conversational AI response prefix construction
  let personalizedMessage = "";
  if (userProfile && userProfile.name) {
    const template = personalizedPrefixes[lang] || personalizedPrefixes["en"];
    // Replace markers in localized template
    personalizedMessage = template
      .replace("{age}", userProfile.age)
      .replace("{gender}", userProfile.gender === "Female" ? (lang === "en" ? "female" : "महिला") : (lang === "en" ? "male" : "पुरुष"))
      .replace("{occupation}", userProfile.occupation)
      .replace("{state}", userProfile.state)
      .replace("{income}", Number(userProfile.income).toLocaleString('en-IN')) + "\n\n";
  }

  // Rank retrieved schemes (eligible first, matching score calculation)
  const rankedSchemes = matchedSchemes.map(scheme => {
    let score = 100;
    if (userProfile) {
      const rules = scheme.eligibilityRules;
      if (scheme.state !== "All" && scheme.state.toLowerCase() !== userProfile.state.toLowerCase()) score = 0;
      if (rules.gender && rules.gender.toLowerCase() !== userProfile.gender.toLowerCase()) score = 0;
      if (rules.ageMin && userProfile.age < rules.ageMin) score = 0;
      if (rules.ageMax && userProfile.age > rules.ageMax) score = 0;
      if (rules.farmer && !userProfile.farmer) score = 0;
      if (rules.student && !userProfile.student) score = 0;
      if (rules.ownsPuccaHouse === false && userProfile.ownsPuccaHouse === "Yes") score = 0;
      if (rules.incomeLimit && userProfile.income > rules.incomeLimit) score = 0;
    }
    return { ...scheme, matchScore: score };
  }).sort((a, b) => b.matchScore - a.matchScore);

  const topSchemes = rankedSchemes.slice(0, 3); // Return up to top 3 schemes
  const formattedSchemes = topSchemes.map(s => translateSchemeDetails(s, lang)).join("\n\n---\n\n");

  return {
    retrievedDocuments: topSchemes,
    replyText: `${personalizedMessage}${langPack.found}\n\n${formattedSchemes}${langPack.footer}`
  };
}

// 2. Text-To-Speech (TTS) using Web Speech Synthesis API
export function speakText(text, lang = "en", onEndCallback = () => {}) {
  if (!window.speechSynthesis) return false;
  
  window.speechSynthesis.cancel();
  
  // Format markdown clean
  const plainText = text
    .replace(/[*#_\-`\[\]()]/g, " ")
    .replace(/https?:\/\/\S+/g, "official government portal")
    .replace(/₹/g, "Rupees");

  const utterance = new SpeechSynthesisUtterance(plainText);
  const locale = languages.find(l => l.code === lang)?.locale || "en-IN";
  utterance.lang = locale;
  
  const voices = window.speechSynthesis.getVoices();
  const indianVoice = voices.find(v => v.lang.startsWith(locale) || v.lang.replace("_", "-").startsWith(locale.split("-")[0]));
  if (indianVoice) {
    utterance.voice = indianVoice;
  }
  
  utterance.onend = () => onEndCallback();
  utterance.onerror = () => onEndCallback();

  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

// 3. Speech-To-Text (STT) using Web Speech Recognition API
export function getSpeechRecognizer(lang = "en", onResult, onEnd, onError) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;
  
  const recognition = new SpeechRecognition();
  const locale = languages.find(l => l.code === lang)?.locale || "en-IN";
  
  recognition.lang = locale;
  recognition.continuous = false;
  recognition.interimResults = false;
  
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };
  
  recognition.onend = () => onEnd();
  recognition.onerror = (event) => {
    if (onError) onError(event.error);
  };
  
  return recognition;
}

// 4. Intelligent Document Checker Simulator (OCR & Verification Checks)
export async function scanDocumentOCR(documentName, fileType, userProfile = {}) {
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  const docLower = documentName.toLowerCase();
  
  if (docLower.includes("aadhaar") || fileType.includes("aadhaar")) {
    return {
      status: "Valid",
      details: "✓ Aadhaar Card authenticated via UIDAI secure registry. Demographic data matched.",
      extractedData: { Name: userProfile.name || "Citizen", UID: "XXXX-XXXX-8924", Verification: "Registry Approved" }
    };
  }
  
  if (docLower.includes("pan") || fileType.includes("pan")) {
    return {
      status: "Valid",
      details: "✓ PAN Card authenticated via Income Tax NSDL database query.",
      extractedData: { Name: userProfile.name || "Citizen", PAN: "XXXXX4920X", Status: "Active" }
    };
  }
  
  if (docLower.includes("income") || fileType.includes("income")) {
    const declaredIncome = userProfile.income || 180000;
    // Expire simulation
    const isExpired = docLower.includes("expired") || docLower.includes("2022") || docLower.includes("2021");
    
    if (isExpired) {
      return {
        status: "Expired",
        details: "❌ Document Expired. The Income Certificate carries an issue stamp date over 3 years old. Renewal is required.",
        extractedData: { AnnualIncome: `₹ ${declaredIncome}`, IssueDate: "12-04-2022", Validity: "Expired" }
      };
    }
    
    return {
      status: "Valid",
      details: `✓ Income Certificate verified. Extracted Annual Income of ₹${Number(declaredIncome).toLocaleString('en-IN')} matches income ceiling brackets.`,
      extractedData: { AnnualIncome: `₹ ${Number(declaredIncome).toLocaleString('en-IN')}`, IssueDate: "05-01-2026", Validity: "Valid until 2029" }
    };
  }
  
  if (docLower.includes("caste") || docLower.includes("community") || fileType.includes("caste") || fileType.includes("community")) {
    return {
      status: "Valid",
      details: `✓ Caste Certificate verified. Category matches profile caste index: ${userProfile.casteCategory || "OBC"}.`,
      extractedData: { Category: userProfile.casteCategory || "OBC", Barcode: "RD003847294827" }
    };
  }

  if (docLower.includes("disability") || fileType.includes("disability")) {
    if (userProfile.disabilityStatus === "No") {
      return {
        status: "Invalid",
        details: "⚠ Profile Mismatch. Certificate details found locomotor handicap, but profile is configured as non-disabled.",
        extractedData: { DisabilityPercentage: "40%", Class: "Orthopedic" }
      };
    }
    return {
      status: "Valid",
      details: "✓ Disability Certificate verified. Medical civil surgeon registry check cleared.",
      extractedData: { DisabilityPercentage: "40%", CertificateNo: "MH-28/48202" }
    };
  }

  if (docLower.includes("student") || fileType.includes("student")) {
    return {
      status: "Valid",
      details: "✓ Student ID verified. Active roll registration confirmed with Academic Registry database.",
      extractedData: { Institution: userProfile.school || "State University", RollNo: "USN-1029", Enrollment: "Active" }
    };
  }

  if (docLower.includes("farmer") || fileType.includes("farmer")) {
    return {
      status: "Valid",
      details: "✓ Land Pattadar Farmer Card authenticated via State Dharani Land Revenue API.",
      extractedData: { LandSurvey: "Patta-492", Ownership: "1.2 Hectares" }
    };
  }

  return {
    status: "Valid",
    details: "✓ Document scanned successfully. Digital signatures and formatting verified.",
    extractedData: { Filename: documentName, Status: "Verified" }
  };
}

// 5. Government Language Simplifier templates
const simplificationData = {
  en: {
    notice: "Notification No. G.S.R. 492(E): In exercise of powers conferred under Sub-section (2) of Section 7 of the National Welfare Scheme Act, the Central Committee hereby announces that all beneficiaries registered under agricultural sub-clause (c) who have not performed biometric validation under Aadhaar e-KYC guidelines by July 31st shall be suspended from receiving direct benefit disbursements, subject to restoration upon post-facto verification at block centers.",
    simplified: "Farmers who do not link their Aadhaar and complete biometric (fingerprint/face) validation before July 31st will stop receiving their scheme money in their bank accounts. The money will start coming again once they complete verification at their local block office.",
    keyPoints: [
      "Target Group: Registered farmers receiving agricultural subsidies.",
      "Deadline: July 31st is the last date to complete Aadhaar e-KYC.",
      "Penalty: Temporary suspension of bank transfers (direct cash benefits).",
      "Resolution: Verification can be done at local block centers to restore payments."
    ],
    meaning: "If you are a farmer receiving government funds (like PM-Kisan) and haven't done your biometric finger scan at a local center, you must do it before July 31st. Otherwise, your next payment will not arrive in your bank account.",
    steps: [
      "Locate your nearest CSC (Common Service Center) or MeeSeva/Karnataka One center.",
      "Take your Aadhaar Card and registered mobile phone with you.",
      "Ask the operator for 'PM-Kisan Aadhaar e-KYC'.",
      "Provide your fingerprint on the scanner to complete biometric validation.",
      "Make sure you get a confirmation receipt."
    ]
  },
  hi: {
    notice: "अधिसूचना संख्या जी.एस.आर. 492(ई): राष्ट्रीय कल्याण योजना अधिनियम की धारा 7 की उप-धारा (2) के तहत प्रदत्त शक्तियों का प्रयोग करते हुए, केंद्रीय समिति एतद्द्वारा घोषित करती है कि कृषि उप-खंड (सी) के तहत पंजीकृत वे सभी लाभार्थी जिन्होंने 31 जुलाई तक आधार ई-केवाईसी दिशानिर्देशों के तहत बायोमेट्रिक सत्यापन नहीं किया है, उन्हें प्रत्यक्ष लाभ संवितरण प्राप्त करने से निलंबित कर दिया जाएगा, जो ब्लॉक केंद्रों पर सत्यापन के बाद बहाल किया जा सकेगा।",
    simplified: "जो किसान 31 जुलाई से पहले अपना आधार लिंक और बायोमेट्रिक (अंगूठे का निशान) सत्यापन पूरा नहीं करेंगे, उनके बैंक खाते में योजना का पैसा मिलना बंद हो जाएगा। अपने नजदीकी ब्लॉक कार्यालय में सत्यापन पूरा करने के बाद यह पैसा फिर से मिलना शुरू हो जाएगा।",
    keyPoints: [
      "लक्षित समूह: कृषि सब्सिडी प्राप्त करने वाले पंजीकृत किसान।",
      "अंतिम तिथि: आधार ई-केवाईसी पूरा करने की आखिरी तारीख 31 जुलाई है।",
      "जुर्माना: बैंक खातों में सीधे पैसे ट्रांसफर होने पर अस्थायी रोक।",
      "समाधान: भुगतान बहाल करने के लिए स्थानीय ब्लॉक केंद्रों पर सत्यापन कराया जा सकता है।"
    ],
    meaning: "यदि आप एक किसान हैं जिन्हें सरकारी पैसा (जैसे पीएम-किसान) मिलता है और आपने अपना अंगूठा लगाकर ई-केवाईसी सत्यापन नहीं कराया है, तो 31 जुलाई से पहले करा लें। वरना अगली किस्त आपके बैंक खाते में नहीं आएगी।",
    steps: [
      "अपने नजदीकी सीएससी (जन सेवा केंद्र) पर जाएं।",
      "अपना आधार कार्ड और पंजीकृत मोबाइल फोन साथ ले जाएं।",
      "ऑपरेटर से 'पीएम-किसान आधार ई-केवाईसी' कराने के लिए कहें।",
      "बायोमेट्रिक सत्यापन पूरा करने के लिए स्कैनर पर अपने अंगूठे का निशान लगाएं।",
      "सत्यापन पूरा होने के बाद रसीद अवश्य लें।"
    ]
  },
  kn: {
    notice: "ಅಧಿಸೂಚನೆ ಸಂಖ್ಯೆ ಜಿ.ಎಸ್.ಆರ್. 492(ಇ): ರಾಷ್ಟ್ರೀಯ ಕಲ್ಯಾಣ ಯೋಜನೆ ಕಾಯ್ದೆಯ ಸೆಕ್ಷನ್ 7 ರ ಉಪ-ಸೆಕ್ಷನ್ (2) ರ ಅಡಿಯಲ್ಲಿ ನೀಡಲಾದ ಅಧಿಕಾರವನ್ನು ಚಲಾಯಿಸಿ, ಕೃಷಿ ಉಪ-ಕಲಂ (ಸಿ) ಅಡಿಯಲ್ಲಿ ನೋಂದಾಯಿತರಾಗಿ ಜುലೈ 31 ರೊಳಗೆ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸದ ಎಲ್ಲಾ ಫಲಾನುಭವಿಗಳಿಗೆ ನೇರ ನಗದು ವರ್ಗಾವಣೆಯನ್ನು ಸ್ಥಗิตಗೊಳಿಸಲಾಗುವುದು. ಬ್ಲಾಕ್ ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲನೆ ನಡೆಸಿದ ನಂತರ ಇದನ್ನು ಪುನರಾರಂಭಿಸಬಹುದು.",
    simplified: "ಜುಲೈ 31 ರೊಳಗೆ ತಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್ ಅನ್ನು ಬಯোಮೆಟ್ರಿಕ್ (ಬೆರಳು ಗುರುತು) ಮೂಲಕ ದೃಢೀಕರಿಸದ ರೈತರಿಗೆ ಯೋಜನೆ ಹಣ ಸಿಗುವುದು ನಿಲ್ಲುತ್ತದೆ. ಹತ್ತಿರದ ತಾಲೂಕು ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಹೋಗಿ ದೃಢೀಕರಣ ಮುಗಿಸಿದ ನಂತರ ಹಣ ಮತ್ತೆ ಖಾತೆಗೆ ಜಮೆ ಆಗುತ್ತದೆ.",
    keyPoints: [
      "ಫಲಾನುಭವಿಗಳು: ಕೃಷಿ ಸಹಾಯಧನ ಪಡೆಯುವ ನೋಂದಾಯಿತ ರೈತರು.",
      "ಕೊನೆಯ ದಿನಾಂಕ: ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಮಾಡಲು ಜುലೈ 31 ಕೊನೆಯ ದಿನ.",
      "ಪರಿಣಾಮ: ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಹಣ ವರ್ಗಾವಣೆ ತಾತ್ಕಾಲಿಕ ತಡೆ ಹಿಡಿಯಲಾಗುತ್ತದೆ.",
      "ಪರಿಹಾರ: ಸ್ಥಳೀಯ ಬ್ಲಾಕ್ ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಪರಿಶೀಲನೆ ಮುಗಿಸಿ ಹಣ ಪಡೆಯಬಹುದು."
    ],
    meaning: "ನೀವು ಸರ್ಕಾರದಿಂದ ರೈತ ಯೋಜನೆ (ಉದಾಹರಣೆಗೆ ಪಿಎಂ-ಕಿಸಾನ್) ಹಣ ಪಡೆಯುತ್ತಿದ್ದರೆ Jand ಜುಲೈ 31 ರೊಳಗೆ ಬಯೋಮೆಟ್ರಿಕ್ ಹೆಬ್ಬೆರಳು ದೃಢೀಕರಣ ಮಾಡಿಸದಿದ್ದರೆ, ನಿಮ್ಮ ಮುಂದಿನ ಕಂತಿನ ಹಣ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬರುವುದಿಲ್ಲ.",
    steps: [
      "ನಿಮ್ಮ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಅಥವಾ ಸಿಎಸ್‍ಸಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
      "ನಿಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಲಿಂಕ್ ಆಗಿರುವ ಮೊಬೈಲ್ ನಂಬರ್ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.",
      "ಕೇಂದ್ರದ ಆಪರೇಟರ್ ಬಳಿ 'ಪಿಎಂ-ಕಿಸಾನ್ ಇ-ಕೆವೈಸಿ' ಮಾಡಿಸಬೇಕೆಂದು ಕೇಳಿ.",
      "ಬಯೋಮೆಟ್ರಿಕ್ ಯಂತ್ರದ ಮೇಲೆ ಬೆರಳು ಇಟ್ಟು ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.",
      "ಪರಿಶೀಲನೆ ಮುಗಿದ ನಂತರ ಕಡ್ಡಾಯವಾಗಿ ರಶೀದಿ ಪಡೆದುಕೊಳ್ಳಿ."
    ]
  }
};

export async function simplifyNotification(text, lang = "en") {
  await new Promise(resolve => setTimeout(resolve, 1500));
  const data = simplificationData[lang] || simplificationData["en"];
  if (text.length < 50) {
    return {
      simplified: `Please input a longer government notification text. (Selected Language: ${lang.toUpperCase()})`,
      keyPoints: [],
      meaning: "",
      steps: []
    };
  }
  return data;
}

// 6. Fraud Detection Analyzer
export function analyzeFraudMessage(message) {
  const text = message.toLowerCase();
  
  const links = text.match(/https?:\/\/[^\s]+/g) || [];
  const hasGovLink = links.some(link => link.includes(".gov.in") || link.includes(".nic.in") || link.includes("startupindia.gov.in"));
  const hasExternalLink = links.length > 0 && !hasGovLink;
  
  const cashKeywords = ["cash", "credited", "winner", "claims", "won", "subsidy approved", "free laptop", "giveaway", "free tablet", "lakhs", "rs 5000", "rs 10000", "paisa"];
  const urgencyKeywords = ["urgent", "last warning", "within 24 hours", "click immediately", "otherwise close", "share on whatsapp", "share with 10 friends"];
  
  let riskScore = 0;
  const reasons = [];
  
  if (hasExternalLink) {
    riskScore += 45;
    reasons.push("Contains non-government links. Official government portals ALWAYS end with '.gov.in' or '.nic.in'. Clicking unofficial links may lead to phishing sites.");
  }
  
  if (cashKeywords.some(kw => text.includes(kw))) {
    riskScore += 25;
    reasons.push("Offers direct cash prizes, free items (laptops, tablets) or immediate cash credits, which is a common trick used in WhatsApp scams.");
  }
  
  if (urgencyKeywords.some(kw => text.includes(kw))) {
    riskScore += 20;
    reasons.push("Creates artificial urgency or demands that you share the message with friends/family. Government schemes never require sharing on social media or WhatsApp groups to activate benefits.");
  }
  
  if (text.includes("otp") || text.includes("bank pin") || text.includes("card details")) {
    riskScore += 30;
    reasons.push("Asks for sensitive personal details like bank account passwords, card pins, or OTPs. Official departments never request such details via SMS or chat.");
  }
  
  if (riskScore >= 40) {
    return {
      isGenuine: false,
      confidence: Math.min(riskScore + 10, 99),
      summary: "❌ Fake / Unverified Claim",
      explanation: "This message is highly suspicious and shows clear patterns of a phishing scam. It has not been sent by any authorized Government agency.",
      reasons: reasons
    };
  } else if (links.length > 0 && hasGovLink) {
    return {
      isGenuine: true,
      confidence: 95,
      summary: "✓ Genuine Government Scheme Notification",
      explanation: "This message links to verified official Indian Government portals ending with .gov.in. It is likely safe.",
      reasons: ["Links point directly to verified public government domains.", "No requests for sensitive details or payment demands detected."]
    };
  } else {
    return {
      isGenuine: null,
      confidence: 50,
      summary: "⚠ Unverified Source",
      explanation: "We could not find any active fraudulent flags, but this message does not match any official government communications.",
      reasons: ["Source domain cannot be recognized.", "Please cross-verify details with local Panchayat or municipal representatives before sharing any personal information."]
    };
  }
}
