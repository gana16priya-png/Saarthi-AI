import React, { useState, useEffect } from "react";
import { 
  Milestone, 
  Check, 
  ExternalLink,
  ClipboardList
} from "lucide-react";

export default function Roadmap({ eligibleSchemes, userProfile, selectSchemeId, setSelectSchemeId, t }) {
  // Filter only schemes with high matches (eligibility score > 70)
  const matchedSchemes = eligibleSchemes.filter(s => s.score > 70);
  
  // Set default selected scheme if none is set yet
  useEffect(() => {
    if (!selectSchemeId && matchedSchemes.length > 0) {
      setSelectSchemeId(matchedSchemes[0].id);
    }
  }, [matchedSchemes, selectSchemeId]);

  const activeScheme = eligibleSchemes.find(s => s.id === selectSchemeId);
  
  // Local state for checking off manual steps
  const [completedSteps, setCompletedSteps] = useState({});

  // Reset checkmarks when the active scheme changes
  useEffect(() => {
    if (activeScheme) {
      const initial = {};
      
      activeScheme.applicationProcess.forEach((step, index) => {
        const stepText = step.toLowerCase();
        
        // Auto-check Aadhaar links if Aadhaar is verified in vault
        if (stepText.includes("aadhaar") && userProfile.documents?.aadhaar === "Valid") {
          initial[index] = true;
        }
        // Auto-check PAN links if PAN is verified in vault
        if (stepText.includes("pan") && userProfile.documents?.pan === "Valid") {
          initial[index] = true;
        }
        // Auto-check Income links if Income is verified in vault
        if (stepText.includes("income") && userProfile.documents?.income === "Valid") {
          initial[index] = true;
        }
        // Auto-check Caste links if Caste is verified in vault
        if (stepText.includes("caste") && userProfile.documents?.caste === "Valid") {
          initial[index] = true;
        }
        // Auto-check student links if Student ID is verified in vault
        if (stepText.includes("student id") && userProfile.documents?.studentId === "Valid") {
          initial[index] = true;
        }
      });
      
      setCompletedSteps(initial);
    }
  }, [selectSchemeId, userProfile.documents]);

  if (matchedSchemes.length === 0) {
    return (
      <div className="glass-card text-center" style={{ padding: "3rem 1.5rem" }}>
        <Milestone size={48} style={{ color: "var(--text-muted)", marginBottom: "1rem" }} />
        <h3>No Roadmap Available</h3>
        <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem", fontSize: "0.9rem" }}>
          You do not currently match any schemes above a 70% threshold. Please adjust your credentials in the profile tab.
        </p>
      </div>
    );
  }

  if (!activeScheme) {
    return <div>Loading Roadmap...</div>;
  }

  const handleStepToggle = (index) => {
    setCompletedSteps(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const stepsCount = activeScheme.applicationProcess.length;
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / stepsCount) * 100);

  // Find the first uncompleted step to mark as 'active'
  let firstUncompletedIdx = 0;
  for (let i = 0; i < stepsCount; i++) {
    if (!completedSteps[i]) {
      firstUncompletedIdx = i;
      break;
    }
  }

  return (
    <div>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h2>{t("road_title")}</h2>
          <p style={{ color: "var(--text-secondary)" }}>{t("road_subtitle")}</p>
        </div>

        {/* Dropdown selector */}
        <div className="form-group" style={{ minWidth: "250px" }}>
          <label className="form-label">{t("road_selector")}</label>
          <select
            className="form-input"
            value={selectSchemeId}
            onChange={(e) => setSelectSchemeId(e.target.value)}
          >
            {matchedSchemes.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Step List Timeline */}
        <div className="glass-card col-8">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <ClipboardList size={22} style={{ color: "var(--accent)" }} />
              <h3>{t("road_progress")}</h3>
            </div>
            <div style={{ textAlign: "right" }}>
              <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent)" }}>
                {progressPercent}% Completed
              </span>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>
                ({completedCount} of {stepsCount} steps)
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ width: "100%", height: "8px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "8px", overflow: "hidden", marginBottom: "2rem" }}>
            <div style={{ width: `${progressPercent}%`, height: "100%", background: "var(--gradient-primary)", transition: "var(--transition)" }} />
          </div>

          <div className="roadmap-timeline">
            {activeScheme.applicationProcess.map((step, idx) => {
              const isDone = !!completedSteps[idx];
              const isActive = idx === firstUncompletedIdx;
              
              let isAutoChecked = false;
              const stepText = step.toLowerCase();
              if (stepText.includes("aadhaar") && userProfile.documents?.aadhaar === "Valid") isAutoChecked = true;
              if (stepText.includes("pan") && userProfile.documents?.pan === "Valid") isAutoChecked = true;
              if (stepText.includes("income") && userProfile.documents?.income === "Valid") isAutoChecked = true;
              if (stepText.includes("caste") && userProfile.documents?.caste === "Valid") isAutoChecked = true;
              if (stepText.includes("student id") && userProfile.documents?.studentId === "Valid") isAutoChecked = true;

              return (
                <div 
                  key={idx}
                  className={`roadmap-step ${isDone ? "completed" : ""} ${isActive ? "active" : ""}`}
                >
                  <div className="roadmap-marker" onClick={() => handleStepToggle(idx)} style={{ cursor: "pointer" }}>
                    {isDone ? <Check size={14} /> : (idx + 1)}
                  </div>
                  <div className="roadmap-content">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                      <p style={{ fontWeight: isActive ? "600" : "500", fontSize: "0.95rem", textDecoration: isDone ? "line-through" : "none", color: isDone ? "var(--text-muted)" : "var(--text-primary)" }}>
                        {step}
                      </p>
                      
                      <label className="custom-checkbox">
                        <input 
                          type="checkbox" 
                          checked={isDone}
                          onChange={() => handleStepToggle(idx)}
                        />
                        <div className="checkbox-box">
                          {isDone && <Check size={12} />}
                        </div>
                      </label>
                    </div>

                    {isAutoChecked && (
                      <span style={{ fontSize: "0.75rem", color: "var(--success)", display: "inline-flex", alignItems: "center", gap: "0.25rem", marginTop: "0.5rem" }}>
                        ✓ Checked off via Verified Vault Document
                      </span>
                    )}

                    {isActive && (
                      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                        <span className="badge" style={{ backgroundColor: "var(--primary)", fontSize: "0.7rem", color: "#fff" }}>
                          {t("road_current")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scheme Overview Details sidebar */}
        <div className="glass-card col-4" style={{ display: "flex", flexDirection: "column", justifycontent: "space-between" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "1.25rem" }}>{t("road_cheat_sheet")}</h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontSize: "0.85rem" }}>
              <div>
                <span style={{ color: "var(--text-muted)", display: "block" }}>Scheme Name:</span>
                <strong style={{ color: "var(--text-primary)" }}>{activeScheme.name}</strong>
              </div>
              
              <div>
                <span style={{ color: "var(--text-muted)", display: "block" }}>Authority:</span>
                <strong>{activeScheme.type} government scheme</strong>
              </div>

              <div>
                <span style={{ color: "var(--text-muted)", display: "block" }}>Projected Financial Benefits:</span>
                <strong style={{ color: "var(--success)", fontSize: "1rem" }}>{activeScheme.benefitsText}</strong>
              </div>

              <div>
                <span style={{ color: "var(--text-muted)", display: "block" }}>{t("road_website")}:</span>
                <a 
                  href={activeScheme.officialSource} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: "0.25rem", textDecoration: "none" }}
                >
                  {activeScheme.officialSource} <ExternalLink size={12} />
                </a>
              </div>

              <div style={{ marginTop: "1rem", padding: "0.75rem", borderRadius: "var(--radius-sm)", backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--text-muted)", display: "block", fontSize: "0.75rem" }}>Required Attachments:</span>
                <ul style={{ paddingLeft: "1.25rem", color: "var(--text-secondary)", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                  {activeScheme.requiredDocuments.map((doc, idx) => (
                    <li key={idx}>{doc}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div style={{ marginTop: "1.5rem", borderTop: "1px solid var(--card-border)", paddingTop: "1rem", fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center" }}>
            Last verified with official government circulars on {activeScheme.lastUpdated}.
          </div>
        </div>
      </div>
    </div>
  );
}
