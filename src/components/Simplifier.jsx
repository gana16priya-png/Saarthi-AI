import React, { useState } from "react";
import { 
  ShieldAlert, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle,
  Sparkles,
  Clipboard,
  UserCheck
} from "lucide-react";
import { simplifyNotification, analyzeFraudMessage } from "../services/sarvam";

export default function Simplifier({ lang, t }) {
  // Simplifier states
  const [inputText, setInputText] = useState("");
  const [isSimplifying, setIsSimplifying] = useState(false);
  const [simplifiedResult, setSimplifiedResult] = useState(null);

  // Fraud detector states
  const [fraudInput, setFraudInput] = useState("");
  const [isCheckingFraud, setIsCheckingFraud] = useState(false);
  const [fraudResult, setFraudResult] = useState(null);
  
  const [activeSubTab, setActiveSubTab] = useState("simplifier"); // 'simplifier' or 'fraud'

  // Predefined complex notifications
  const sampleNotifications = {
    en: "Notification No. G.S.R. 492(E): In exercise of powers conferred under Sub-section (2) of Section 7 of the National Welfare Scheme Act, the Central Committee hereby announces that all beneficiaries registered under agricultural sub-clause (c) who have not performed biometric validation under Aadhaar e-KYC guidelines by July 31st shall be suspended from receiving direct benefit disbursements, subject to restoration upon post-facto verification at block centers.",
    hi: "अधिसूचना संख्या जी.एस.आर. 492(ई): राष्ट्रीय कल्याण योजना अधिनियम की धारा 7 की उप-धारा (2) के तहत प्रदत्त शक्तियों का प्रयोग करते हुए, केंद्रीय समिति एतद्द्वारा घोषित करती है कि कृषि उप-खंड (सी) के तहत पंजीकृत वे सभी लाभार्थी जिन्होंने 31 जुलाई तक आधार ई-केवाईसी दिशानिर्देशों के तहत बायोमेट्रिक सत्यापन नहीं किया है, उन्हें प्रत्यक्ष लाभ संवितरण प्राप्त करने से निलंबित कर दिया जाएगा, जो ब्लॉक केंद्रों पर सत्यापन के बाद बहाल किया जा सकेगा।",
    kn: "ಅಧಿಸೂಚನೆ ಸಂಖ್ಯೆ ಜಿ.ಎಸ್.ಆರ್. 492(ಇ): ರಾಷ್ಟ್ರೀಯ ಕಲ್ಯಾಣ ಯೋಜನೆ ಕಾಯ್ದೆಯ ಸೆಕ್ಷನ್ 7 ರ ಉಪ-ಸೆಕ್ಷನ್ (2) ರ ಅಡಿಯಲ್ಲಿ ನೀಡಲಾದ ಅಧಿಕಾರವನ್ನು ಚಲಾಯಿಸಿ, ಕೃಷಿ ಉಪ-ಕಲಂ (ಸಿ) ಅಡಿಯಲ್ಲಿ ನೋಂದಾಯಿತರಾಗಿ ಜುಲೈ 31 ರೊಳಗೆ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸದ ಎಲ್ಲಾ ಫಲಾನುಭವಿಗಳಿಗೆ ನೇರ ನಗದು ವರ್ಗಾವಣೆಯನ್ನು ಸ್ಥಗितಗೊಳಿಸಲಾಗುವುದು. ಬ್ಲಾಕ್ ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲನೆ ನಡೆಸಿದ ನಂತರ ಇದನ್ನು ಪುನರಾರಂಭಿಸಬಹುದು."
  };

  // Predefined message scams for testing
  const fraudSamples = [
    {
      label: "Scam: Free Laptops Scheme",
      text: "CONGRATS! Government has approved ₹10,000 subsidy under PM Free Laptop Scheme. Click here http://pm-laptop-free-money.com to claim immediately before it closes!"
    },
    {
      label: "Scam: Bank PIN Urgency",
      text: "Urgent warning! Your PM Kisan account will be closed in 24 hours. Verify your bank card and PIN at http://kisan-bank-verify.in to receive next installments."
    },
    {
      label: "Genuine: PM-Kisan Credit",
      text: "PM Kisan Samman Nidhi: 15th installment of ₹2000 has been credited to your Aadhaar-linked bank account on 15-11-2025. Check official portal at pmkisan.gov.in."
    }
  ];

  const handleLoadSampleNotice = () => {
    const text = sampleNotifications[lang] || sampleNotifications["en"];
    setInputText(text);
    setSimplifiedResult(null);
  };

  const handleSimplifySubmit = async (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    setIsSimplifying(true);
    setSimplifiedResult(null);

    try {
      const res = await simplifyNotification(inputText, lang);
      setSimplifiedResult(res);
    } catch (e) {
      alert("Error simplifying document.");
    } finally {
      setIsSimplifying(false);
    }
  };

  const handleCheckFraudSubmit = (e) => {
    if (e) e.preventDefault();
    if (!fraudInput.trim()) return;

    setIsCheckingFraud(true);
    setFraudResult(null);

    setTimeout(() => {
      const result = analyzeFraudMessage(fraudInput);
      setFraudResult(result);
      setIsCheckingFraud(false);
    }, 1200);
  };

  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2>{t("tools_title")}</h2>
        <p style={{ color: "var(--text-secondary)" }}>{t("tools_subtitle")}</p>
      </div>

      {/* Sub tabs header */}
      <div className="tabs-header">
        <button 
          className={`tab-btn ${activeSubTab === "simplifier" ? "active" : ""}`}
          onClick={() => setActiveSubTab("simplifier")}
        >
          {t("tools_simplifier_tab")}
        </button>
        <button 
          className={`tab-btn ${activeSubTab === "fraud" ? "active" : ""}`}
          onClick={() => setActiveSubTab("fraud")}
        >
          {t("tools_fraud_tab")}
        </button>
      </div>

      <div className="dashboard-grid">
        {activeSubTab === "simplifier" ? (
          <>
            {/* Simplifier Input Form */}
            <div className="glass-card col-6">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
                <Clipboard size={22} style={{ color: "var(--accent)" }} />
                <h3>{t("tools_simplifier_tab")}</h3>
              </div>

              <form onSubmit={handleSimplifySubmit}>
                <div className="form-group" style={{ marginBottom: "1rem" }}>
                  <label className="form-label">
                    {t("tools_notice_lbl")}
                  </label>
                  <textarea 
                    className="form-input"
                    rows="8"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Enter official circular text..."
                    style={{ resize: "vertical", fontFamily: "var(--font-body)", lineHeight: "1.5" }}
                  />
                </div>

                <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                  <button 
                    type="button" 
                    className="btn-outline" 
                    onClick={handleLoadSampleNotice}
                    style={{ flex: 1, justifyContent: "center" }}
                  >
                    {t("tools_sample_btn")}
                  </button>
                  <button 
                    type="submit" 
                    className="btn-primary" 
                    style={{ flex: 1, justifyContent: "center" }}
                    disabled={!inputText.trim() || isSimplifying}
                  >
                    {isSimplifying ? "Simplifying..." : t("tools_simplify_btn")}
                  </button>
                </div>
              </form>
            </div>

            {/* Simplifier Output */}
            <div className="glass-card col-6" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {!isSimplifying && !simplifiedResult ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: "3rem 1rem", color: "var(--text-secondary)", textAlign: "center" }}>
                  <Sparkles size={48} style={{ color: "var(--text-muted)", marginBottom: "1rem" }} />
                  <h4>Ready to Simplify</h4>
                  <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>
                    Paste a notification or click "Load Sample Notice" to see how Sarvam AI breaks down legal phrasing.
                  </p>
                </div>
              ) : isSimplifying ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: "3rem 1rem" }}>
                  <div className="pulse-dot" style={{ width: "36px", height: "36px", backgroundColor: "var(--accent)", borderRadius: "50%" }} />
                  <h4 style={{ marginTop: "1rem" }}>Analyzing Circular Structure...</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.25rem", textAlign: "center" }}>
                    Extracting key terms, translation tables, and required actions.
                  </p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div 
                    style={{ 
                      padding: "1rem", 
                      borderRadius: "var(--radius-md)", 
                      backgroundColor: "rgba(6, 182, 212, 0.05)", 
                      borderLeft: "4px solid var(--accent)" 
                    }}
                  >
                    <h4 style={{ fontSize: "1rem", color: "var(--accent)" }}>Simplified Explanation:</h4>
                    <p style={{ fontSize: "0.9rem", marginTop: "0.5rem", lineHeight: "1.5" }}>
                      {simplifiedResult.simplified}
                    </p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Key Points to Remember:</h4>
                    <ul style={{ paddingLeft: "1.25rem", fontSize: "0.85rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                      {simplifiedResult.keyPoints.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "0.25rem" }}>What it means for the Citizen:</h4>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                      {simplifiedResult.meaning}
                    </p>
                  </div>

                  <div style={{ borderTop: "1px solid var(--card-border)", paddingTop: "0.85rem" }}>
                    <h4 style={{ fontSize: "0.95rem", color: "var(--success)", marginBottom: "0.5rem" }}>Recommended Next Steps:</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.85rem" }}>
                      {simplifiedResult.steps.map((step, idx) => (
                        <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                          <span style={{ minWidth: "18px", height: "18px", borderRadius: "50%", backgroundColor: "rgba(16, 185, 129, 0.1)", color: "var(--success)", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "0.75rem", fontWeight: "bold" }}>
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Fraud Detector Input Form */}
            <div className="glass-card col-6">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
                <ShieldAlert size={22} style={{ color: "var(--danger)" }} />
                <h3>{t("tools_fraud_tab")}</h3>
              </div>

              <form onSubmit={handleCheckFraudSubmit}>
                <div className="form-group" style={{ marginBottom: "1rem" }}>
                  <label className="form-label">
                    {t("tools_fraud_lbl")}
                  </label>
                  <textarea 
                    className="form-input"
                    rows="6"
                    value={fraudInput}
                    onChange={(e) => setFraudInput(e.target.value)}
                    placeholder="E.g., Congratulation! You have won Rs 10000 Free Laptop Scheme. Link here..."
                    style={{ resize: "vertical", fontFamily: "var(--font-body)", lineHeight: "1.5" }}
                  />
                </div>

                <div style={{ marginBottom: "1.25rem" }}>
                  <label className="form-label" style={{ display: "block", marginBottom: "0.5rem" }}>
                    Or click a template scam to analyze:
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {fraudSamples.map((sample, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="btn-outline"
                        style={{ padding: "0.5rem 1rem", fontSize: "0.8rem", textAlign: "left", justifyContent: "flex-start" }}
                        onClick={() => {
                          setFraudInput(sample.text);
                          setFraudResult(null);
                        }}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn-primary" 
                  style={{ width: "100%", justifyContent: "center" }}
                  disabled={!fraudInput.trim() || isCheckingFraud}
                >
                  {isCheckingFraud ? "Scanning..." : t("tools_check_fraud_btn")}
                </button>
              </form>
            </div>

            {/* Fraud Detector Output */}
            <div className="glass-card col-6" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {!isCheckingFraud && !fraudResult ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: "3rem 1rem", color: "var(--text-secondary)", textAlign: "center" }}>
                  <ShieldAlert size={48} style={{ color: "var(--text-muted)", marginBottom: "1rem" }} />
                  <h4>Security Analysis Ready</h4>
                  <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>
                    Paste a claim message or click one of the templates to analyze links, phishing patterns, and credentials.
                  </p>
                </div>
              ) : isCheckingFraud ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: "3rem 1rem" }}>
                  <div className="pulse-dot" style={{ width: "36px", height: "36px", backgroundColor: "var(--danger)", borderRadius: "50%" }} />
                  <h4 style={{ marginTop: "1rem" }}>Running Anti-Fraud Filters...</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.25rem", textAlign: "center" }}>
                    Checking target domains against government registries and scanning vocabulary indices.
                  </p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {/* Verdict Badge */}
                  <div 
                    style={{ 
                      padding: "1rem", 
                      borderRadius: "var(--radius-md)", 
                      backgroundColor: fraudResult.isGenuine === true ? "rgba(16, 185, 129, 0.05)" : fraudResult.isGenuine === false ? "rgba(239, 68, 68, 0.05)" : "rgba(245, 158, 11, 0.05)",
                      borderLeft: `4px solid ${fraudResult.isGenuine === true ? "var(--success)" : fraudResult.isGenuine === false ? "var(--danger)" : "var(--warning)"}`
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h4 style={{ color: fraudResult.isGenuine === true ? "var(--success)" : fraudResult.isGenuine === false ? "var(--danger)" : "var(--warning)" }}>
                        {fraudResult.summary}
                      </h4>
                      <span style={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                        Confidence: {fraudResult.confidence}%
                      </span>
                    </div>
                    <p style={{ fontSize: "0.85rem", marginTop: "0.5rem", color: "var(--text-primary)" }}>
                      {fraudResult.explanation}
                    </p>
                  </div>

                  {/* Reasons Lists */}
                  <div>
                    <h4 style={{ fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>{t("tools_safety_analysis")}:</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {fraudResult.reasons.map((reason, idx) => (
                        <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.85rem" }}>
                          {fraudResult.isGenuine === true ? (
                            <CheckCircle size={16} style={{ color: "var(--success)", minWidth: "16px", marginTop: "2px" }} />
                          ) : (
                            <AlertTriangle size={16} style={{ color: "var(--danger)", minWidth: "16px", marginTop: "2px" }} />
                          )}
                          <span style={{ color: "var(--text-secondary)" }}>{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ padding: "0.75rem", borderRadius: "var(--radius-sm)", backgroundColor: "rgba(255,255,255,0.02)", border: "1px dashed var(--card-border)", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    <strong>Safety Rule:</strong> Never input Aadhaar OTP, UPI pin, or bank credit card numbers on URLs that do not explicitly end in <code>.gov.in</code>.
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
