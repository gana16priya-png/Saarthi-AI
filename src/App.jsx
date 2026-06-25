import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  Bot, 
  HelpCircle, 
  FolderLock, 
  Hammer, 
  Milestone,
  Moon, 
  Sun,
  Type,
  Eye,
  UserCircle
} from "lucide-react";

// Components
import Dashboard from "./components/Dashboard";
import Chatbot from "./components/Chatbot";
import EligibilityEngine from "./components/EligibilityEngine";
import DocVault from "./components/DocVault";
import Simplifier from "./components/Simplifier";
import Roadmap from "./components/Roadmap";
import Profile from "./components/Profile";

// Data
import { schemes } from "./data/schemes";
import { translations } from "./data/translations";

// Language configurations
import { languages } from "./services/sarvam";

// Avatar presets matching Profile.jsx
const avatarPresets = [
  { id: "avatar1", color: "#4f46e5", label: "RK" },
  { id: "avatar2", color: "#0d9488", label: "SA" },
  { id: "avatar3", color: "#06b6d4", label: "MK" },
  { id: "avatar4", color: "#f59e0b", label: "PK" },
  { id: "avatar5", color: "#e11d48", label: "JK" },
  { id: "avatar6", color: "#7c3aed", label: "DK" }
];

export default function App() {
  // 1. Initial configuration loading from Local Storage
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("preferredLanguage") || "en";
  });
  
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectSchemeForRoadmap, setSelectSchemeForRoadmap] = useState("");

  const [theme, setTheme] = useState("dark");
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  // User Profile State
  const [userProfile, setUserProfile] = useState({
    name: "Ramesh Kumar",
    avatar: "avatar1",
    age: 22,
    gender: "Male",
    dob: "2004-03-12",
    mobile: "9876543210",
    email: "ramesh.kumar@gmail.com",
    state: "Karnataka",
    district: "Bengaluru Urban",
    city: "Bengaluru",
    pinCode: "560001",
    occupation: "Student",
    student: true,
    farmer: false,
    businessOwner: false,
    educationLevel: "Undergraduate Degree",
    school: "Visvesvaraya Technological University",
    organization: "N/A",
    income: 180000,
    incomeCategory: "OBC-Non-Creamy",
    casteCategory: "OBC",
    disabilityStatus: "No",
    ownsPuccaHouse: "No",
    isHouseholdHead: false,
    womenEntrepreneur: false,
    veteranStatus: false,
    minorityStatus: false,
    documents: {
      aadhaar: "Valid",
      pan: "Valid",
      income: "Missing",
      caste: "Missing",
      disability: "Missing",
      studentId: "Missing",
      farmer: "Missing"
    }
  });

  const [eligibleSchemes, setEligibleSchemes] = useState([]);

  // Translation helper function
  const t = (key) => {
    return translations[lang]?.[key] || translations["en"]?.[key] || key;
  };

  // Persist language changes
  const handleLanguageChange = (newLang) => {
    setLang(newLang);
    localStorage.setItem("preferredLanguage", newLang);
  };

  // Recalculate matches dynamically whenever profile updates
  useEffect(() => {
    const computed = schemes.map(scheme => {
      let score = 100;
      const reasons = [];

      const rules = scheme.eligibilityRules;

      // State check
      if (scheme.state !== "All" && scheme.state.toLowerCase() !== userProfile.state.toLowerCase()) {
        score = 0;
        reasons.push(t("elig_reason") + ": State mismatch");
      }

      // Gender check
      if (rules.gender && rules.gender.toLowerCase() !== userProfile.gender.toLowerCase()) {
        score = 0;
        reasons.push(t("elig_reason") + ": Gender criterion");
      }

      // Age check
      if (rules.ageMin && userProfile.age < rules.ageMin) {
        score = 0;
        reasons.push(`Age < ${rules.ageMin}`);
      }
      if (rules.ageMax && userProfile.age > rules.ageMax) {
        score = 0;
        reasons.push(`Age > ${rules.ageMax}`);
      }

      // Occupation check
      if (rules.farmer && !userProfile.farmer) {
        score = 0;
        reasons.push("Agriculture worker verification required");
      }
      if (rules.student && !userProfile.student) {
        score = 0;
        reasons.push("Active enrollment student verification required");
      }
      if (rules.artisan && userProfile.occupation !== "Artisan") {
        score = 0;
        reasons.push("Artisan status required");
      }
      if (rules.businessOwner && !userProfile.businessOwner) {
        score = 0;
        reasons.push("Registered Startup founder status required");
      }
      if (rules.ownsPuccaHouse === false && userProfile.ownsPuccaHouse === "Yes") {
        score = 0;
        reasons.push("Lives in pucca house");
      }
      if (rules.disabilityOrDestitute && userProfile.disabilityStatus === "No") {
        score = 0;
        reasons.push("Disability criteria required");
      }

      // Income limit checks
      if (rules.incomeLimit && userProfile.income > rules.incomeLimit) {
        score = 0;
        reasons.push(`Income exceeds cap of ₹${rules.incomeLimit.toLocaleString('en-IN')}`);
      }

      // Caste checks
      if (rules.casteCategories && !rules.casteCategories.includes(userProfile.casteCategory)) {
        score = 0;
        reasons.push("Reservation caste credentials required");
      }

      // Deduct score points if documents are missing
      if (score > 0) {
        let missingDocs = 0;
        scheme.requiredDocuments.forEach(doc => {
          const docType = doc.toLowerCase();
          if (docType.includes("aadhaar") && userProfile.documents?.aadhaar !== "Valid") missingDocs++;
          else if (docType.includes("pan") && userProfile.documents?.pan !== "Valid") missingDocs++;
          else if (docType.includes("income") && userProfile.documents?.income !== "Valid") missingDocs++;
          else if ((docType.includes("caste") || docType.includes("community")) && userProfile.documents?.caste !== "Valid") missingDocs++;
          else if (docType.includes("disability") && userProfile.documents?.disability !== "Valid") missingDocs++;
          else if (docType.includes("student id") && userProfile.documents?.studentId !== "Valid") missingDocs++;
          else if (docType.includes("farmer") && userProfile.documents?.farmer !== "Valid") missingDocs++;
        });

        score = Math.max(score - (missingDocs * 8), 65);
      }

      return {
        ...scheme,
        score: score,
        reasons: reasons
      };
    });

    setEligibleSchemes(computed);
  }, [userProfile]);

  // Sync theme changes to html element
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Accessibility styling triggers
  useEffect(() => {
    const bodyClass = document.body.classList;
    if (largeText) bodyClass.add("accessibility-large-text");
    else bodyClass.remove("accessibility-large-text");
  }, [largeText]);

  useEffect(() => {
    const bodyClass = document.body.classList;
    if (highContrast) bodyClass.add("accessibility-high-contrast");
    else bodyClass.remove("accessibility-high-contrast");
  }, [highContrast]);

  // Fetch current avatar presets details
  const activeAvatar = avatarPresets.find(a => a.id === userProfile.avatar) || avatarPresets[0];

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <Dashboard 
            userProfile={userProfile}
            eligibleSchemes={eligibleSchemes}
            setActiveTab={setActiveTab}
            setSelectSchemeForRoadmap={setSelectSchemeForRoadmap}
            t={t}
          />
        );
      case "assistant":
        return (
          <Chatbot 
            lang={lang}
            userProfile={userProfile}
            setActiveTab={setActiveTab}
            setSelectSchemeForRoadmap={setSelectSchemeForRoadmap}
            t={t}
          />
        );
      case "calculator":
        return (
          <EligibilityEngine 
            userProfile={userProfile}
            eligibleSchemes={eligibleSchemes}
            setActiveTab={setActiveTab}
            setSelectSchemeForRoadmap={setSelectSchemeForRoadmap}
            t={t}
          />
        );
      case "vault":
        return (
          <DocVault 
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            eligibleSchemes={eligibleSchemes}
            t={t}
          />
        );
      case "simplifier":
        return (
          <Simplifier 
            lang={lang}
            t={t}
          />
        );
      case "roadmaps":
        return (
          <Roadmap 
            eligibleSchemes={eligibleSchemes}
            userProfile={userProfile}
            selectSchemeId={selectSchemeForRoadmap}
            setSelectSchemeId={setSelectSchemeForRoadmap}
            t={t}
          />
        );
      case "profile":
        return (
          <Profile 
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            t={t}
          />
        );
      default:
        return <div>Tab not found</div>;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">SS</div>
          <div className="logo-text">
            <h1>{t("header_title")}</h1>
            <span>{t("header_subtitle")}</span>
          </div>
        </div>

        <div className="header-controls">
          {/* Universal selector dropdown in all 10 languages */}
          <select 
            className="lang-selector" 
            value={lang} 
            onChange={(e) => handleLanguageChange(e.target.value)}
            title="Translate application language"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>{l.nativeName}</option>
            ))}
          </select>

          {/* Theme & accessibility controls */}
          <div className="accessibility-panel">
            <button 
              className={`icon-btn ${theme === "light" ? "active" : ""}`}
              onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
              title="Toggle Theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              className={`icon-btn ${largeText ? "active" : ""}`}
              onClick={() => setLargeText(prev => !prev)}
              title="Increase text scaling"
            >
              <Type size={18} />
            </button>
            <button 
              className={`icon-btn ${highContrast ? "active" : ""}`}
              onClick={() => setHighContrast(prev => !prev)}
              title="Toggle high-contrast visibility"
            >
              <Eye size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className="app-body">
        {/* Navigation Sidebar */}
        <aside className="sidebar-nav">
          {/* Dynamic Profile badge link inside sidebar */}
          <button 
            className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "0.75rem", 
              padding: "1rem", 
              marginBottom: "1rem", 
              borderRadius: "var(--radius-md)", 
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--card-border)",
              textAlign: "left"
            }}
          >
            <div 
              style={{ 
                width: "32px", 
                height: "32px", 
                borderRadius: "50%", 
                backgroundColor: activeAvatar.color, 
                color: "#fff", 
                fontWeight: "bold",
                display: "flex", 
                justifyContent: "center", 
                alignItems: "center",
                fontSize: "0.85rem"
              }}
            >
              {activeAvatar.label}
            </div>
            <div style={{ flex: 1, overflow: "hidden" }} className="sidebar-profile-text">
              <strong style={{ fontSize: "0.85rem", display: "block", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{userProfile.name}</strong>
              <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)", display: "block" }}>{t("tab_profile")}</span>
            </div>
          </button>

          <button 
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <LayoutDashboard size={20} />
            <span>{t("tab_dashboard")}</span>
          </button>
          <button 
            className={`nav-item ${activeTab === "assistant" ? "active" : ""}`}
            onClick={() => setActiveTab("assistant")}
          >
            <Bot size={20} />
            <span>{t("tab_assistant")}</span>
          </button>
          <button 
            className={`nav-item ${activeTab === "calculator" ? "active" : ""}`}
            onClick={() => setActiveTab("calculator")}
          >
            <HelpCircle size={20} />
            <span>{t("tab_eligibility")}</span>
          </button>
          <button 
            className={`nav-item ${activeTab === "vault" ? "active" : ""}`}
            onClick={() => setActiveTab("vault")}
          >
            <FolderLock size={20} />
            <span>{t("tab_vault")}</span>
          </button>
          <button 
            className={`nav-item ${activeTab === "simplifier" ? "active" : ""}`}
            onClick={() => setActiveTab("simplifier")}
          >
            <Hammer size={20} />
            <span>{t("tab_tools")}</span>
          </button>
          <button 
            className={`nav-item ${activeTab === "roadmaps" ? "active" : ""}`}
            onClick={() => setActiveTab("roadmaps")}
          >
            <Milestone size={20} />
            <span>{t("tab_roadmaps")}</span>
          </button>
        </aside>

        {/* Dynamic page container */}
        <main className="main-content">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
}
