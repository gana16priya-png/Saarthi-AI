import React, { useState } from "react";
import { 
  User, 
  MapPin, 
  Briefcase, 
  CreditCard, 
  Award,
  FileCheck,
  Save,
  CheckCircle,
  AlertTriangle,
  XCircle
} from "lucide-react";

// Predefined set of modern avatar presets
const avatarPresets = [
  { id: "avatar1", color: "#4f46e5", label: "RK" },
  { id: "avatar2", color: "#0d9488", label: "SA" },
  { id: "avatar3", color: "#06b6d4", label: "MK" },
  { id: "avatar4", color: "#f59e0b", label: "PK" },
  { id: "avatar5", color: "#e11d48", label: "JK" },
  { id: "avatar6", color: "#7c3aed", label: "DK" }
];

export default function Profile({ userProfile, setUserProfile, t }) {
  const [localProfile, setLocalProfile] = useState({ ...userProfile });
  const [selectedAvatar, setSelectedAvatar] = useState(userProfile.avatar || "avatar1");
  const [isSavedMessage, setIsSavedMessage] = useState(false);

  // Sync avatar changes
  const handleAvatarClick = (avatarId) => {
    setSelectedAvatar(avatarId);
    setLocalProfile(prev => ({ ...prev, avatar: avatarId }));
  };

  const handleInputChange = (field, val) => {
    setLocalProfile(prev => {
      const updated = { ...prev, [field]: val };
      
      // Auto-compute flags
      if (field === "occupation") {
        updated.student = val === "Student";
        updated.farmer = val === "Farmer";
        updated.businessOwner = val === "Business Owner";
      }

      if (field === "age") {
        updated.seniorCitizen = val >= 60;
      }
      
      return updated;
    });
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    setUserProfile(localProfile);
    setIsSavedMessage(true);
    setTimeout(() => setIsSavedMessage(false), 3000);
  };

  const docLabels = {
    aadhaar: "Aadhaar Card",
    pan: "PAN Card",
    income: "Income Certificate",
    caste: "Caste Certificate",
    disability: "Disability Certificate",
    studentId: "Student ID Card",
    farmer: "Farmer Certificate"
  };

  const renderDocStatus = (status) => {
    switch (status) {
      case "Valid":
        return <span style={{ color: "var(--success)", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem", fontWeight: "600" }}><CheckCircle size={14} /> ✓ Verified</span>;
      case "Expired":
        return <span style={{ color: "var(--warning)", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem", fontWeight: "600" }}><AlertTriangle size={14} /> ⚠ Expired</span>;
      default:
        return <span style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem" }}><XCircle size={14} /> ❌ Missing</span>;
    }
  };

  const getAvatarColor = () => {
    return avatarPresets.find(a => a.id === selectedAvatar)?.color || "#4f46e5";
  };

  const getAvatarLabel = () => {
    return avatarPresets.find(a => a.id === selectedAvatar)?.label || "RK";
  };

  return (
    <div>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2>{t("prof_title")}</h2>
          <p style={{ color: "var(--text-secondary)" }}>{t("prof_subtitle")}</p>
        </div>
        {isSavedMessage && (
          <div 
            style={{ 
              padding: "0.5rem 1rem", 
              backgroundColor: "rgba(16, 185, 129, 0.15)", 
              border: "1px solid var(--success)", 
              borderRadius: "var(--radius-sm)", 
              color: "var(--success)",
              fontSize: "0.85rem",
              fontWeight: "600",
              animation: "slideUp 0.3s ease-out"
            }}
          >
            ✓ Profile saved successfully!
          </div>
        )}
      </div>

      <div className="dashboard-grid">
        {/* Left column - Avatar and Form */}
        <div className="glass-card col-8">
          <form onSubmit={handleSave}>
            {/* Avatar Selector Grid */}
            <div style={{ display: "flex", alignItems: "center", gap: "2rem", marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: "1px solid var(--card-border)" }}>
              <div 
                style={{ 
                  width: "70px", 
                  height: "70px", 
                  borderRadius: "50%", 
                  backgroundColor: getAvatarColor(), 
                  color: "#fff", 
                  fontSize: "1.75rem", 
                  fontWeight: "700", 
                  display: "flex", 
                  justifyContent: "center", 
                  alignItems: "center",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.2)"
                }}
              >
                {getAvatarLabel()}
              </div>
              
              <div>
                <label className="form-label" style={{ marginBottom: "0.5rem", display: "block" }}>{t("prof_avatar")}</label>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {avatarPresets.map(av => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => handleAvatarClick(av.id)}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        backgroundColor: av.color,
                        border: selectedAvatar === av.id ? "3px solid #fff" : "none",
                        color: "#fff",
                        fontWeight: "bold",
                        fontSize: "0.75rem",
                        cursor: "pointer",
                        outline: "none",
                        transition: "var(--transition)"
                      }}
                      title="Choose avatar preset"
                    >
                      {av.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Fields split by categories */}
            
            {/* 1. Personal Information */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <User size={18} style={{ color: "var(--primary)" }} />
                <h4 style={{ fontSize: "1rem" }}>{t("prof_personal_info")}</h4>
              </div>
              <div className="profile-form-grid">
                <div className="form-group">
                  <label className="form-label">{t("prof_name")}</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={localProfile.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_age")}</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={localProfile.age}
                    onChange={(e) => handleInputChange("age", parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_gender")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.gender}
                    onChange={(e) => handleInputChange("gender", e.target.value)}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_dob")}</label>
                  <input 
                    type="date" 
                    className="form-input" 
                    value={localProfile.dob || "2004-03-12"}
                    onChange={(e) => handleInputChange("dob", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_mobile")}</label>
                  <input 
                    type="tel" 
                    className="form-input" 
                    value={localProfile.mobile || "9876543210"}
                    onChange={(e) => handleInputChange("mobile", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_email")}</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    value={localProfile.email || "ramesh.kumar@gmail.com"}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* 2. Location */}
            <div style={{ marginBottom: "1.5rem", borderTop: "1px solid var(--card-border)", paddingTop: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <MapPin size={18} style={{ color: "var(--accent)" }} />
                <h4 style={{ fontSize: "1rem" }}>{t("prof_location_info")}</h4>
              </div>
              <div className="profile-form-grid">
                <div className="form-group">
                  <label className="form-label">{t("prof_state")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                  >
                    <option value="Karnataka">Karnataka</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_district")}</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={localProfile.district || "Bengaluru Urban"}
                    onChange={(e) => handleInputChange("district", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_city")}</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={localProfile.city || "Bengaluru"}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_pin")}</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={localProfile.pinCode || "560001"}
                    onChange={(e) => handleInputChange("pinCode", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* 3. Professional Background */}
            <div style={{ marginBottom: "1.5rem", borderTop: "1px solid var(--card-border)", paddingTop: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <Briefcase size={18} style={{ color: "var(--secondary)" }} />
                <h4 style={{ fontSize: "1rem" }}>{t("prof_professional_info")}</h4>
              </div>
              <div className="profile-form-grid">
                <div className="form-group">
                  <label className="form-label">{t("prof_occupation")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.occupation}
                    onChange={(e) => handleInputChange("occupation", e.target.value)}
                  >
                    <option value="Unemployed">Unemployed</option>
                    <option value="Student">Student</option>
                    <option value="Farmer">Farmer / Landowner</option>
                    <option value="Artisan">Traditional Artisan</option>
                    <option value="Business Owner">Business Owner</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_edu")}</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={localProfile.educationLevel || "Undergraduate Degree"}
                    onChange={(e) => handleInputChange("educationLevel", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_school")}</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={localProfile.school || "Visvesvaraya Technological University"}
                    onChange={(e) => handleInputChange("school", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_org")}</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={localProfile.organization || "N/A"}
                    onChange={(e) => handleInputChange("organization", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* 4. Financial Status */}
            <div style={{ marginBottom: "1.5rem", borderTop: "1px solid var(--card-border)", paddingTop: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <CreditCard size={18} style={{ color: "var(--warning)" }} />
                <h4 style={{ fontSize: "1rem" }}>{t("prof_financial_info")}</h4>
              </div>
              <div className="profile-form-grid">
                <div className="form-group col-12">
                  <label className="form-label">
                    {t("prof_income")}: <strong>₹{Number(localProfile.income).toLocaleString('en-IN')}</strong>
                  </label>
                  <input 
                    type="range" 
                    min="20000" 
                    max="1200000" 
                    step="10000"
                    value={localProfile.income}
                    onChange={(e) => handleInputChange("income", parseInt(e.target.value) || 20000)}
                    style={{ width: "100%", accentColor: "var(--primary)" }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("prof_income_category")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.incomeCategory || "OBC-Non-Creamy"}
                    onChange={(e) => handleInputChange("incomeCategory", e.target.value)}
                  >
                    <option value="APL">Above Poverty Line (APL)</option>
                    <option value="BPL">Below Poverty Line (BPL)</option>
                    <option value="EWS">Economically Weaker Section (EWS)</option>
                    <option value="OBC-Non-Creamy">OBC Non-Creamy Layer</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 5. Special Eligibility flags */}
            <div style={{ marginBottom: "2rem", borderTop: "1px solid var(--card-border)", paddingTop: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <Award size={18} style={{ color: "var(--success)" }} />
                <h4 style={{ fontSize: "1rem" }}>{t("prof_eligibility_factors")}</h4>
              </div>
              
              <div className="profile-form-grid">
                <div className="form-group">
                  <label className="form-label">{t("prof_category")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.casteCategory}
                    onChange={(e) => handleInputChange("casteCategory", e.target.value)}
                  >
                    <option value="General">General</option>
                    <option value="OBC">Other Backward Class (OBC)</option>
                    <option value="SC">Scheduled Caste (SC)</option>
                    <option value="ST">Scheduled Tribe (ST)</option>
                    <option value="Minority">Religious Minority</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t("prof_disability")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.disabilityStatus}
                    onChange={(e) => handleInputChange("disabilityStatus", e.target.value)}
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes (Orthopedic/Visual &gt;40%)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t("prof_women_ent")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.womenEntrepreneur ? "Yes" : "No"}
                    onChange={(e) => handleInputChange("womenEntrepreneur", e.target.value === "Yes")}
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes (Female business head)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t("prof_veteran")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.veteranStatus ? "Yes" : "No"}
                    onChange={(e) => handleInputChange("veteranStatus", e.target.value === "Yes")}
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes (Dependent of armed forces)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t("prof_minority")}</label>
                  <select 
                    className="form-input" 
                    value={localProfile.minorityStatus ? "Yes" : "No"}
                    onChange={(e) => handleInputChange("minorityStatus", e.target.value === "Yes")}
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes (Religious / Linguistic Minority)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Owns a Pucca House?</label>
                  <select 
                    className="form-input" 
                    value={localProfile.ownsPuccaHouse}
                    onChange={(e) => handleInputChange("ownsPuccaHouse", e.target.value)}
                  >
                    <option value="No">No (Live in Kutcha/Rented dwelling)</option>
                    <option value="Yes">Yes (Own concrete house)</option>
                  </select>
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              <Save size={18} /> {t("prof_save")}
            </button>
          </form>
        </div>

        {/* Right column - Document Status Overview Card */}
        <div className="glass-card col-4">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
            <FileCheck size={20} style={{ color: "var(--accent)" }} />
            <h3>{t("prof_docs_vault")}</h3>
          </div>

          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
            These credentials are loaded in your digital vault. Upload new items in the <strong>Document Checker</strong> tab to authenticate eligibility criteria.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {Object.entries(docLabels).map(([key, label]) => {
              const status = localProfile.documents?.[key] || "Missing";
              return (
                <div 
                  key={key} 
                  style={{ 
                    padding: "0.85rem 1rem", 
                    borderRadius: "var(--radius-md)", 
                    backgroundColor: "rgba(255,255,255,0.02)", 
                    border: "1px solid var(--card-border)", 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center" 
                  }}
                >
                  <span style={{ fontSize: "0.9rem", fontWeight: "500" }}>{label}</span>
                  {renderDocStatus(status)}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
