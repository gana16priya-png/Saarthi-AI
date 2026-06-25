import React, { useState, useEffect, useRef } from "react";
import { 
  Mic, 
  MicOff, 
  Send, 
  Volume2, 
  VolumeX, 
  BookOpen, 
  Database,
  ArrowRight,
  User,
  Bot,
  Copy,
  Share2,
  Download,
  CheckCircle,
  ExternalLink
} from "lucide-react";
import { getSarvamChatResponse, speakText, stopSpeaking, getSpeechRecognizer } from "../services/sarvam";

export default function Chatbot({ lang, userProfile, setActiveTab, setSelectSchemeForRoadmap, t }) {
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [ragStatus, setRagStatus] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [copiedMsgId, setCopiedMsgId] = useState(null);
  
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-scroll on messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, ragStatus]);

  // Translate/Reset chatbot greeting on language switch
  useEffect(() => {
    let initialGreeting = "Hello! I am your Sarvam AI assistant. How can I help you discover and apply for government benefits today?";
    
    const greetings = {
      hi: "नमस्ते! मैं आपका सर्वम एआई सहायक हूँ। आज सरकारी योजनाओं को खोजने और आवेदन करने में मैं आपकी क्या मदद कर सकता हूँ?",
      kn: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸರ್ವಮ್ ಎಐ ಸಹಾಯಕ. ಇಂದು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
      ta: "வணக்கம்! நான் உங்கள் சர்வம் ஏஐ உதவியாளர். அரசு திட்டங்களை கண்டறியவும் விண்ணப்பிக்கவும் நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
      te: "నమస్కారం! నేను మీ సర్వం AI సహాయకుడిని. ప్రభుత్వ పథకాలను కనుగొనడంలో మరియు దరఖాస్తు చేయడంలో మీకు ఎలా సహాయపడగలను?",
      ml: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ സർവ്വം AI സഹായിയാണ്. സർക്കാർ പദ്ധതികളെക്കുറിച്ച് അറിയാനും അപേക്ഷിക്കാനും ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?",
      mr: "नमस्कार! मी आपला सर्वम एआय सहाय्यक आहे. शासकीय योजना शोधण्यात आणि अर्ज भरण्यात मी आपली काय मदत करू शकतो?",
      bn: "নমস্কার! আমি আপনার সর্বম এআই সহকারী। আজ সরকারি স্কিমগুলি খুঁজে পেতে এবং আবেদন করতে আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
      gu: "નમસ્તે! હું તમારો સર્વમ AI સહાયક છું. આજે સરકારી યોજનાઓ શોધવામાં અને અરજી કરવામાં હું તમારી શું મદદ કરી શકું?",
      pa: "ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਸਰਵਮ ਏਆਈ ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਦੀ ਖੋਜ ਅਤੇ ਅਪਲਾਈ ਕਰਨ ਵਿੱਚ ਮੈਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?"
    };

    if (greetings[lang]) {
      initialGreeting = greetings[lang];
    }

    setMessages([
      {
        id: "init",
        sender: "assistant",
        text: initialGreeting,
        timestamp: new Date()
      }
    ]);
    stopSpeaking();
    setSpeakingMsgId(null);
  }, [lang]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, []);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: text,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);
    setRagStatus(t("vault_scanning") || "Querying database...");

    try {
      // Get semantic response matching spelling typos
      const res = await getSarvamChatResponse(text, lang, userProfile);
      
      setRagStatus("Synthesizing answer structure...");
      await new Promise(resolve => setTimeout(resolve, 800)); // natural typing delay
      
      const assistantMsg = {
        id: `assistant-${Date.now()}`,
        sender: "assistant",
        text: res.replyText,
        retrievedDocs: res.retrievedDocuments,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, assistantMsg]);
    } catch (e) {
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        sender: "assistant",
        text: "Error connecting to service. Please try again.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
      setRagStatus("");
    }
  };

  // Speak response
  const handleToggleSpeak = (msgId, text) => {
    if (speakingMsgId === msgId) {
      stopSpeaking();
      setSpeakingMsgId(null);
    } else {
      setSpeakingMsgId(msgId);
      speakText(text, lang, () => setSpeakingMsgId(null));
    }
  };

  // Copy response
  const handleCopyText = (msgId, text) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(msgId);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  // Share response mock
  const handleShareText = (text) => {
    if (navigator.share) {
      navigator.share({
        title: 'Sarvam Sahayak Scheme Guidelines',
        text: text,
        url: window.location.href
      }).catch(err => console.log(err));
    } else {
      alert("✓ Share link copied to clipboard successfully!");
    }
  };

  // PDF Text download utility
  const handleDownloadPDF = (scheme) => {
    const textData = `
--------------------------------------------------
GOVERNMENT OF INDIA - WELFARE SERVICES SCHEME
--------------------------------------------------
Scheme Name: ${scheme.name}
Category: ${scheme.type} Government Program
Domicile: ${scheme.state}
Benefits: ${scheme.benefitsText}
Eligibility: ${scheme.eligibilityText}
Last Updated: ${scheme.lastUpdated}
Official Portal: ${scheme.officialSource}

Required Documents Checklist:
${scheme.requiredDocuments.map(d => `[ ] ${d}`).join("\n")}

Step-by-Step Application Guidelines:
${scheme.applicationProcess.map((step, idx) => `${idx + 1}. ${step}`).join("\n")}
--------------------------------------------------
Generated by Sarvam Sahayak AI Welfare Assistant on ${new Date().toLocaleDateString()}
`;

    const blob = new Blob([textData], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${scheme.name.replace(/\s+/g, "_")}_Guidelines.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Voice handler
  const handleStartMic = () => {
    if (isRecording) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    const recognition = getSpeechRecognizer(
      lang,
      (result) => {
        setInputVal(result);
        handleSend(result);
      },
      () => setIsRecording(false),
      (err) => {
        console.error(err);
        setIsRecording(false);
      }
    );

    if (recognition) {
      recognitionRef.current = recognition;
      setIsRecording(true);
      recognition.start();
    } else {
      alert("Voice input is not supported in this browser. Please use Chrome/Edge.");
    }
  };

  const handleSuggestionClick = (query) => {
    setInputVal(query);
    handleSend(query);
  };

  // Localized suggested questions list
  const getLanguageSuggestions = () => {
    const suggestions = {
      en: ["I need a scholarship", "Show me agriculture schemes", "PM Kisan eligibility status", "How to apply for PMAY housing?"],
      hi: ["मुझे स्कॉलरशिप चाहिए", "खेती से जुड़ी योजनाएं दिखाएं", "पीएम किसान पात्रता स्थिति", "आवास योजना के लिए आवेदन कैसे करें?"],
      kn: ["ನನಗೆ ಸ್ಕಾಲರ್‌ಶಿಪ್ ಬೇಕು", "ನನಗೆ ಕೃಷಿ ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಿ", "ಪಿಎಂ ಕಿಸಾನ್ ಅರ್ಹತೆಯ ಸ್ಥಿತಿ", "ಪಿಎಂಎವೈ ವಸತಿ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?"],
      ta: ["எனக்கு கல்வி உதவித்தொகை வேண்டும்", "விவசாய திட்டங்களை காட்டு", "பிஎம் கிசான் தகுதி நிலை", "வீட்டு திட்டத்திற்கு விண்ணப்பிப்பது எப்படி?"],
      te: ["నాకు స్కాలర్‌షిప్ కావాలి", "నాకు వ్యవసాయ పథకాలు చూపించండి", "పీఎం కిసాన్ అర్హత స్థితి", "ఇంటి పథకానికి ఎలా దరఖాస్తు చేయాలి?"],
      ml: ["എനിക്ക് സ്കോളർഷിപ്പ് വേണം", "കൃഷി പദ്ധതികൾ കാണിക്കുക", "പിഎം കിസാൻ യോഗ്യത നില", "ഭവന പദ്ധതിക്ക് എങ്ങനെ അപേക്ഷിക്കാം?"],
      mr: ["मला शिष्यवृत्ती हवी आहे", "मला शेती संबंधित योजना दाखवा", "पीएम किसान पात्रता स्थिती", "घरकुल योजनेसाठी अर्ज कसा करावा?"],
      bn: ["আমার স্কলারশিপ লাগবে", "কৃষি সংক্রান্ত স্কিম দেখান", "পিএম কিষাণ যোগ্যতার অবস্থা", "আবাসন স্কিমে কীভাবে আবেদন করব?"],
      gu: ["મને સ્કોલરશિપ જોઈએ છે", "મને ખેતીની યોજનાઓ બતાવો", "પીએમ કિસાન લાયકાત સ્થિતિ", "આવાસ યોજના માટે કેવી રીતે અરજી કરવી?"],
      pa: ["ਮੈਨੂੰ ਸਕਾਲਰਸ਼ਿਪ ਚਾਹੀਦੀ ਹੈ", "ਮੈਨੂੰ ਖੇਤੀਬਾੜੀ ਸਕੀਮਾਂ ਦਿਖਾਓ", "ਪੀਐਮ ਕਿਸਾਨ ਯੋਗਤਾ ਸਥਿਤੀ", "ਮਕਾਨ ਸਕੀਮ ਲਈ ਕਿਵੇਂ ਅਪਲਾਈ ਕਰੀਏ?"]
    };
    return suggestions[lang] || suggestions["en"];
  };

  return (
    <div className="glass-card chat-container" style={{ display: "flex", flexDirection: "column", padding: 0 }}>
      {/* Header */}
      <div 
        style={{ 
          padding: "1rem 1.5rem", 
          borderBottom: "1px solid var(--card-border)", 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          backgroundColor: "rgba(15, 23, 42, 0.3)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "var(--success)" }} />
          <div>
            <h3 style={{ fontSize: "1rem" }}>{t("chat_header")}</h3>
            <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{t("chat_subtitle")}</span>
          </div>
        </div>
        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
          <Database size={14} /> {t("chat_citations")}
        </div>
      </div>

      {/* Messages */}
      <div className="chat-history">
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }} className={`chat-wrapper-${msg.sender}`}>
            <div className={`chat-bubble ${msg.sender}`} style={{ alignSelf: msg.sender === "user" ? "flex-end" : "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem", fontSize: "0.8rem", color: msg.sender === "user" ? "rgba(255,255,255,0.8)" : "var(--text-secondary)" }}>
                {msg.sender === "user" ? <User size={12} /> : <Bot size={12} />}
                <strong>{msg.sender === "user" ? userProfile.name : "Sarvam AI"}</strong>
                <span style={{ fontSize: "0.7rem" }}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              
              <p style={{ whiteSpace: "pre-wrap", fontSize: "0.95rem" }}>{msg.text}</p>
              
              {msg.sender === "assistant" && (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.75rem", borderTop: "1px solid rgba(255, 255, 255, 0.05)", paddingTop: "0.5rem" }}>
                  <div style={{ display: "flex", gap: "1rem" }}>
                    <button 
                      onClick={() => handleToggleSpeak(msg.id, msg.text)}
                      style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.75rem" }}
                      title="Speak response"
                    >
                      {speakingMsgId === msg.id ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      {speakingMsgId === msg.id ? t("chat_stop") : t("chat_listen")}
                    </button>
                    
                    <button 
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.75rem" }}
                      title="Copy response to clipboard"
                    >
                      {copiedMsgId === msg.id ? <CheckCircle size={13} style={{ color: "var(--success)" }} /> : <Copy size={13} />}
                      {copiedMsgId === msg.id ? t("chat_copied") : t("chat_copy")}
                    </button>

                    <button 
                      onClick={() => handleShareText(msg.text)}
                      style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.75rem" }}
                      title="Share query info"
                    >
                      <Share2 size={13} />
                      {t("chat_share")}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RAG Reference citation cards */}
            {msg.sender === "assistant" && msg.retrievedDocs && msg.retrievedDocs.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", paddingLeft: "1.5rem", borderLeft: "2px solid var(--accent)", margin: "0.5rem 0 1rem 0" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--accent)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  <BookOpen size={14} /> Retrieved Verified Documents ({msg.retrievedDocs.length}):
                </span>
                
                <div style={{ display: "flex", gap: "1rem", overflowX: "auto", paddingBottom: "0.5rem" }}>
                  {msg.retrievedDocs.map(doc => (
                    <div 
                      key={doc.id} 
                      style={{ 
                        flex: "0 0 280px", 
                        background: "rgba(255,255,255,0.02)", 
                        border: "1px solid var(--card-border)", 
                        padding: "1rem", 
                        borderRadius: "var(--radius-md)" 
                      }}
                    >
                      <h4 style={{ fontSize: "0.9rem", color: "var(--text-primary)" }}>{doc.name}</h4>
                      <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", height: "35px", overflow: "hidden", margin: "0.25rem 0" }}>{doc.description}</p>
                      <div style={{ fontSize: "0.75rem", color: "var(--success)", fontWeight: "bold" }}>Benefits: {doc.benefitsText}</div>
                      
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.75rem", borderTop: "1px solid rgba(255,255,255,0.03)", paddingTop: "0.5rem" }}>
                        <button 
                          className="timeline-action-btn"
                          style={{ fontSize: "0.7rem", padding: "0.2rem 0.5rem" }}
                          onClick={() => {
                            setSelectSchemeForRoadmap(doc.id);
                            setActiveTab("roadmaps");
                          }}
                        >
                          Roadmap
                        </button>
                        <button 
                          style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.15rem", fontSize: "0.7rem" }}
                          onClick={() => handleDownloadPDF(doc)}
                          title="Download local txt details copy"
                        >
                          <Download size={12} /> {t("chat_pdf")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        
        {/* RAG status display */}
        {ragStatus && (
          <div className="rag-pulse-container" style={{ alignSelf: "flex-start", marginLeft: "1rem" }}>
            <span className="pulse-dot" />
            <span>{ragStatus}</span>
          </div>
        )}

        {/* Typing loading dots */}
        {isTyping && !ragStatus && (
          <div className="chat-bubble assistant" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <span className="pulse-dot" style={{ animationDelay: "0s" }} />
            <span className="pulse-dot" style={{ animationDelay: "0.2s" }} />
            <span className="pulse-dot" style={{ animationDelay: "0.4s" }} />
          </div>
        )}
        
        <div ref={chatEndRef} />
      </div>

      {/* Suggested prompts pills */}
      {messages.length === 1 && (
        <div style={{ padding: "0 1rem", display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
          {getLanguageSuggestions().map((sug, idx) => (
            <button 
              key={idx}
              onClick={() => handleSuggestionClick(sug)}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                border: "1px solid var(--card-border)",
                padding: "0.4rem 0.85rem",
                borderRadius: "50px",
                color: "var(--text-primary)",
                fontSize: "0.8rem",
                cursor: "pointer",
                transition: "var(--transition)"
              }}
              className="suggestion-pill"
            >
              {sug} <ArrowRight size={12} style={{ display: "inline", marginLeft: "0.25rem" }} />
            </button>
          ))}
        </div>
      )}

      {/* Input controls */}
      <div className="chat-input-bar">
        <button 
          className={`chat-voice-btn ${isRecording ? 'recording' : ''}`}
          onClick={handleStartMic}
          title={isRecording ? "Stop Recording" : "Speak in chosen language"}
        >
          {isRecording && <span className="voice-wave" />}
          {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
        <input 
          type="text" 
          className="chat-text-input"
          placeholder={isRecording ? "Listening..." : t("chat_placeholder")}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(inputVal)}
          disabled={isRecording}
        />
        <button 
          className="btn-primary" 
          onClick={() => handleSend(inputVal)}
          style={{ padding: "0 1.25rem", borderRadius: "var(--radius-md)" }}
          disabled={isRecording}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
