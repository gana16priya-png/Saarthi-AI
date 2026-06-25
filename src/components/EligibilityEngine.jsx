import React from "react";
import { 
  Layers, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Award
} from "lucide-react";

export default function EligibilityEngine({ userProfile, eligibleSchemes, setActiveTab, setSelectSchemeForRoadmap, t }) {
  
  // Group matched schemes by Type (Central vs State) for Merger calculation
  const matchedSchemes = eligibleSchemes.filter(s => s.score > 70);
  const centralSchemes = matchedSchemes.filter(s => s.type === "Central");
  const stateSchemes = matchedSchemes.filter(s => s.type === "State");

  const totalCentralBenefit = centralSchemes.reduce((sum, s) => sum + (s.financialValue || 0), 0);
  const totalStateBenefit = stateSchemes.reduce((sum, s) => sum + (s.financialValue || 0), 0);
  const combinedTotalBenefit = totalCentralBenefit + totalStateBenefit;

  // Calculate merge ratio for the bar chart
  const centralRatio = combinedTotalBenefit > 0 ? (totalCentralBenefit / combinedTotalBenefit) * 100 : 50;
  const stateRatio = combinedTotalBenefit > 0 ? (totalStateBenefit / combinedTotalBenefit) * 100 : 50;

  // Handle CTA redirect to roadmaps tab
  const handleApplyRoadmap = (schemeId) => {
    setSelectSchemeForRoadmap(schemeId);
    setActiveTab("roadmaps");
  };

  return (
    <div>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2>{t("elig_title")}</h2>
          <p style={{ color: "var(--text-secondary)" }}>{t("elig_subtitle")}</p>
        </div>
        <button className="btn-primary" onClick={() => setActiveTab("profile")}>
          {t("dash_refine_profile")}
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Dynamic Merger Panel */}
        <div className="glass-card col-12" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Layers size={22} style={{ color: "var(--accent)" }} />
            <h3>{t("elig_merger")}</h3>
          </div>
          
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
            {t("elig_merger_desc")}
          </p>

          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            <div 
              style={{ 
                flex: 1,
                minWidth: "250px",
                padding: "1.5rem", 
                backgroundColor: "rgba(255,255,255,0.02)", 
                border: "1px solid var(--card-border)",
                borderRadius: "var(--radius-lg)"
              }}
            >
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{t("elig_central")}</span>
              <div style={{ fontSize: "1.75rem", fontWeight: "700", color: "var(--primary)", marginTop: "0.25rem" }}>
                ₹{totalCentralBenefit.toLocaleString('en-IN')}
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.5rem" }}>
                Allocated from {centralSchemes.length} matching central schemes
              </span>
            </div>

            <div 
              style={{ 
                flex: 1,
                minWidth: "250px",
                padding: "1.5rem", 
                backgroundColor: "rgba(255,255,255,0.02)", 
                border: "1px solid var(--card-border)",
                borderRadius: "var(--radius-lg)"
              }}
            >
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{t("elig_state")} ({userProfile.state})</span>
              <div style={{ fontSize: "1.75rem", fontWeight: "700", color: "var(--secondary)", marginTop: "0.25rem" }}>
                ₹{totalStateBenefit.toLocaleString('en-IN')}
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.5rem" }}>
                Allocated from {stateSchemes.length} matching local state schemes
              </span>
            </div>

            <div 
              style={{ 
                flex: 1,
                minWidth: "250px",
                padding: "1.5rem", 
                background: "linear-gradient(135deg, rgba(79, 70, 229, 0.15), rgba(13, 148, 136, 0.15))", 
                border: "1px solid var(--primary)",
                borderRadius: "var(--radius-lg)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
              }}
            >
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{t("elig_combined")}</span>
              <div style={{ fontSize: "2rem", fontWeight: "800", color: "var(--success)" }}>
                ₹{combinedTotalBenefit.toLocaleString('en-IN')}
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>
                Combined total welfare support / year
              </span>
            </div>
          </div>

          {combinedTotalBenefit > 0 ? (
            <div style={{ width: "100%" }}>
              <div style={{ display: "flex", justifycontent: "space-between", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>
                <span>{t("elig_central")} ({Math.round(centralRatio)}%)</span>
                <span>{t("elig_state")} ({Math.round(stateRatio)}%)</span>
              </div>
              
              {/* Visual Ratio Bar */}
              <div style={{ width: "100%", height: "12px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "10px", overflow: "hidden", display: "flex" }}>
                <div style={{ width: `${centralRatio}%`, background: "var(--primary)", height: "100%", transition: "var(--transition)" }} />
                <div style={{ width: `${stateRatio}%`, background: "var(--secondary)", height: "100%", transition: "var(--transition)" }} />
              </div>
            </div>
          ) : null}
        </div>

        {/* Scheme Eligibility Results List */}
        <div className="glass-card col-12">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
            <ShieldCheck size={22} style={{ color: "var(--success)" }} />
            <h3>{t("elig_matches_title")}</h3>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {eligibleSchemes.map((scheme) => {
              const isMatch = scheme.score > 70;
              return (
                <div 
                  key={scheme.id}
                  style={{
                    padding: "1.25rem",
                    borderRadius: "var(--radius-md)",
                    backgroundColor: isMatch ? "rgba(255,255,255,0.02)" : "rgba(259, 0, 0, 0.01)",
                    border: "1px solid",
                    borderColor: isMatch ? "var(--card-border)" : "rgba(239, 68, 68, 0.15)",
                    transition: "var(--transition)",
                    opacity: isMatch ? 1 : 0.65
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                        <h4 style={{ fontSize: "1.1rem" }}>{scheme.name}</h4>
                        <span className="badge" style={{ backgroundColor: scheme.type === "Central" ? "var(--primary)" : "var(--secondary)", color: "#fff" }}>
                          {scheme.type}
                        </span>
                        {scheme.state !== "All" && (
                          <span className="badge" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid var(--card-border)", color: "var(--text-secondary)" }}>
                            {scheme.state}
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.5rem" }}>
                        {scheme.description}
                      </p>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      {isMatch ? (
                        <div>
                          <div style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--success)" }}>
                            {scheme.score}% {t("elig_score")}
                          </div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                            {t("elig_grant")}: ₹{(scheme.financialValue || 0).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ) : (
                        <div style={{ color: "var(--danger)", fontSize: "0.9rem", fontWeight: "600" }}>
                          {t("elig_not_eligible")}
                        </div>
                      )}
                    </div>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", marginTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.03)", paddingTop: "0.75rem", gap: "1rem" }}>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                      <strong>{t("prof_docs_vault")}:</strong> {scheme.requiredDocuments.join(" • ")}
                    </div>
                    {isMatch ? (
                      <button 
                        className="btn-primary" 
                        style={{ padding: "0.4rem 1rem", fontSize: "0.8rem" }}
                        onClick={() => handleApplyRoadmap(scheme.id)}
                      >
                        {t("elig_roadmap_btn")} <ArrowRight size={14} />
                      </button>
                    ) : (
                      <div style={{ fontSize: "0.75rem", color: "var(--danger)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        <strong>{t("elig_reason")}:</strong> {scheme.reasons?.join(" | ") || "Demographics mismatch."}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
