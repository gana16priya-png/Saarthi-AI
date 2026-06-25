import React from "react";
import { 
  Sparkles, 
  AlertTriangle, 
  Calendar, 
  CheckSquare, 
  TrendingUp, 
  FileText, 
  ArrowRight,
  PlusCircle,
  BellRing
} from "lucide-react";

export default function Dashboard({ userProfile, eligibleSchemes, setActiveTab, setSelectSchemeForRoadmap, t }) {
  // Compute dashboard metrics dynamically from eligibleSchemes
  const totalEligibleCount = eligibleSchemes.filter(s => s.score > 70).length;
  
  // Calculate total potential benefits
  const totalPotentialBenefits = eligibleSchemes
    .filter(s => s.score > 70)
    .reduce((sum, s) => sum + (s.financialValue || 0), 0);

  // Dynamic document completion metric
  const totalDocs = 7;
  const verifiedDocsCount = Object.values(userProfile.documents || {}).filter(status => status === "Valid").length;
  const docCompletionPercentage = Math.round((verifiedDocsCount / totalDocs) * 100);

  // Calculate Opportunity Score based on eligibility and document status
  const opportunityScore = Math.min(
    Math.round(40 + (totalEligibleCount * 4) + (docCompletionPercentage * 0.3)),
    100
  );

  // Dynamic AI Insights generator based on user's current profile settings
  const getAIInsights = () => {
    const insights = [];
    if (userProfile.student) {
      insights.push(`Based on your student profile, you are eligible for up to ${eligibleSchemes.filter(s => s.category === "Education").length} educational scholarships.`);
    }
    if (userProfile.farmer) {
      insights.push("You are matched with Central and State agricultural investment subsidies. Make sure your land surveys are updated.");
    }
    
    // Check missing documents
    const missingDocs = [];
    if (userProfile.documents?.income === "Missing") missingDocs.push("Income Certificate");
    if (userProfile.documents?.caste === "Missing" && userProfile.casteCategory !== "General") missingDocs.push("Caste Certificate");
    
    if (missingDocs.length > 0) {
      insights.push(`Completing your ${missingDocs.join(" and ")} will unlock up to 3 additional income-sensitive government benefits.`);
    }
    
    // State specific
    const stateSchemesCount = eligibleSchemes.filter(s => s.type === "State" && s.score > 75).length;
    if (stateSchemesCount > 0) {
      insights.push(`You have ${stateSchemesCount} verified ${userProfile.state} Government schemes matching your credentials.`);
    }

    if (totalPotentialBenefits > 0) {
      insights.push(`Applying to your top 3 matching schemes before the end of this month could yield approximately ₹${totalPotentialBenefits.toLocaleString('en-IN')} in financial assistance.`);
    }

    return insights.slice(0, 4); // return top 4 insights
  };

  const insights = getAIInsights();

  // Create discovery timeline lists based on profile
  const newlyLaunched = [
    {
      id: "pm-internship",
      title: "PM Internship Scheme",
      meta: "Central • Apply before 20 July",
      badge: "New",
      desc: "Get ₹5,000 monthly stipend + ₹6,000 one-time support for a 12-month internship at top companies.",
      actionTab: "profile",
      isEligible: userProfile.age >= 21 && userProfile.age <= 24 && !userProfile.student && userProfile.income <= 800000
    },
    {
      id: "pm-vishwakarma",
      title: "PM Vishwakarma Toolkit Support",
      meta: "Central • Active Enrollment",
      badge: "New",
      desc: "Artisans receive skill validation, ₹15,000 toolkit grants, and concessional interest credit lines.",
      actionTab: "profile",
      isEligible: userProfile.farmer || userProfile.occupation === "Artisan"
    }
  ];

  const upcomingDeadlines = [
    {
      id: "national-merit-scholarship",
      title: "National Means-cum-Merit Scholarship",
      meta: "Last 5 Days Remaining",
      badge: "Urgent",
      desc: "Financial assistance of ₹12,000 per year for class 9 to 12 students. Closes June 30.",
      actionTab: "roadmaps",
      schemeId: "national-merit-scholarship"
    },
    {
      id: "kar-ssp",
      title: "Karnataka SSP Matric Scholarship",
      meta: "Deadline: 15 July",
      badge: "Closes Soon",
      desc: "Post-matric fee reimbursement for SC, ST, OBC and Minorities in Karnataka.",
      actionTab: "roadmaps",
      schemeId: "kar-ssp"
    }
  ];

  // Newly Eligible Schemes (Dynamic based on profile matches)
  const newlyEligible = eligibleSchemes
    .filter(s => s.score >= 90)
    .map(s => ({
      id: s.id,
      title: s.name,
      meta: `${t("elig_score")}: ${s.score}%`,
      badge: "90%+ Match",
      desc: s.description,
      actionTab: "roadmaps",
      schemeId: s.id
    })).slice(0, 2);

  // Recommended next action points
  const recommendedActions = [];
  if (userProfile.documents?.income === "Missing") {
    recommendedActions.push({
      title: "Upload Income Certificate",
      desc: "Add your latest Income Certificate to verify eligibility for fee concessions.",
      actionTab: "vault"
    });
  }
  if (userProfile.documents?.income === "Expired") {
    recommendedActions.push({
      title: "Renew Income Certificate",
      desc: "Your uploaded certificate is marked as Expired. Apply for renewal.",
      actionTab: "vault"
    });
  }
  if (userProfile.documents?.caste === "Missing" && userProfile.casteCategory !== "General") {
    recommendedActions.push({
      title: "Add Caste Certificate",
      desc: "Upload caste documentation to verify reservation and state fee reimbursement brackets.",
      actionTab: "vault"
    });
  }
  if (recommendedActions.length === 0) {
    recommendedActions.push({
      title: "Verify Bank Account Seed Status",
      desc: "Confirm your bank account is linked to your Aadhaar for direct DBT transfers.",
      actionTab: "assistant"
    });
    recommendedActions.push({
      title: "Complete state verification docs",
      desc: "Link your state caste registry to speed up verification validation checks.",
      actionTab: "vault"
    });
  }

  // Handle CTA Click
  const handleTimelineAction = (actionTab, schemeId) => {
    if (schemeId) {
      setSelectSchemeForRoadmap(schemeId);
    }
    setActiveTab(actionTab);
  };

  return (
    <div className="dashboard-wrapper">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2>{t("dash_welcome").replace("{name}", userProfile.name)}</h2>
          <p style={{ color: "var(--text-secondary)" }}>{t("dash_subtitle")}</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--accent)" }}>
          <BellRing size={20} className="pulse-dot" style={{ animation: "pulse 2s infinite" }} />
          <span style={{ fontSize: "0.85rem", fontWeight: "600" }}>
            {t("dash_notifications").replace("{count}", 3)}
          </span>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Opportunity Score Circle Card */}
        <div className="glass-card col-4" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem", textAlign: "center" }}>{t("dash_opp_score")}</h3>
          
          <div className="score-container">
            <svg className="progress-ring" width="160" height="160">
              <circle
                className="progress-ring__circle-bg"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="10"
                fill="transparent"
                r="70"
                cx="80"
                cy="80"
              />
              <circle
                className="progress-ring__circle"
                stroke="url(#scoreGradient)"
                strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 70}`}
                strokeDashoffset={`${2 * Math.PI * 70 * (1 - opportunityScore / 100)}`}
                strokeLinecap="round"
                fill="transparent"
                r="70"
                cx="80"
                cy="80"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="score-text">
              <span className="score-num">{opportunityScore}</span>
              <span className="score-lbl">Score</span>
            </div>
          </div>

          <div className="stat-panel-grid" style={{ width: "100%" }}>
            <div className="stat-item">
              <div className="stat-val">{totalEligibleCount}</div>
              <div className="stat-lbl">{t("dash_opp_schemes")}</div>
            </div>
            <div className="stat-item">
              <div className="stat-val">{docCompletionPercentage}%</div>
              <div className="stat-lbl">{t("dash_opp_docs")}</div>
            </div>
          </div>
        </div>

        {/* Proactive AI Insights Card */}
        <div className="glass-card col-8" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <Sparkles style={{ color: "var(--accent)" }} size={24} />
              <h3>{t("dash_insights_title")}</h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {insights.map((insight, index) => (
                <div 
                  key={index} 
                  style={{ 
                    padding: "0.85rem 1rem", 
                    borderRadius: "var(--radius-md)", 
                    backgroundColor: "rgba(79, 70, 229, 0.05)", 
                    borderLeft: "4px solid var(--primary)",
                    fontSize: "0.9rem"
                  }}
                >
                  {insight}
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.5rem", borderTop: "1px solid var(--card-border)", paddingTop: "1rem" }}>
            <div>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{t("dash_potential_benefits")}:</span>
              <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--success)" }}>
                ₹{totalPotentialBenefits.toLocaleString('en-IN')} <span style={{ fontSize: "0.85rem", fontWeight: "normal", color: "var(--text-muted)" }}>/ year</span>
              </div>
            </div>
            <button className="btn-primary" onClick={() => setActiveTab("profile")}>
              {t("dash_refine_profile")} <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Timeline Grid Categories */}
        <div className="glass-card col-6">
          <div className="timeline-section-title">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <PlusCircle size={20} style={{ color: "var(--success)" }} />
              <h3>{t("dash_newly_launched")}</h3>
            </div>
          </div>

          <div className="timeline-list">
            {newlyLaunched.map((item) => (
              <div className="timeline-card" key={item.id}>
                <div className="timeline-icon">
                  <TrendingUp size={20} />
                </div>
                <div className="timeline-details">
                  <div className="timeline-header">
                    <span className="timeline-title">{item.title}</span>
                    <span className="badge badge-new">{item.badge}</span>
                  </div>
                  <p className="timeline-desc">{item.desc}</p>
                  <div className="timeline-header">
                    <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{item.meta}</span>
                    <button 
                      className="timeline-action-btn"
                      onClick={() => handleTimelineAction(item.actionTab)}
                    >
                      {item.isEligible ? t("elig_roadmap_btn") : "Details"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card col-6">
          <div className="timeline-section-title">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <AlertTriangle size={20} style={{ color: "var(--warning)" }} />
              <h3>{t("dash_upcoming_deadlines")}</h3>
            </div>
          </div>

          <div className="timeline-list">
            {upcomingDeadlines.map((item) => (
              <div className="timeline-card" key={item.id}>
                <div className="timeline-icon" style={{ backgroundColor: "rgba(245, 158, 11, 0.1)", color: "var(--warning)" }}>
                  <Calendar size={20} />
                </div>
                <div className="timeline-details">
                  <div className="timeline-header">
                    <span className="timeline-title">{item.title}</span>
                    <span className="badge badge-warning">{item.badge}</span>
                  </div>
                  <p className="timeline-desc">{item.desc}</p>
                  <div className="timeline-header">
                    <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{item.meta}</span>
                    <button 
                      className="timeline-action-btn"
                      onClick={() => handleTimelineAction(item.actionTab, item.schemeId)}
                    >
                      {t("elig_roadmap_btn")}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card col-6">
          <div className="timeline-section-title">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Sparkles size={20} style={{ color: "var(--accent)" }} />
              <h3>{t("dash_newly_eligible")}</h3>
            </div>
          </div>

          <div className="timeline-list">
            {newlyEligible.length > 0 ? (
              newlyEligible.map((item) => (
                <div className="timeline-card" key={item.id}>
                  <div className="timeline-icon">
                    <TrendingUp size={20} />
                  </div>
                  <div className="timeline-details">
                    <div className="timeline-header">
                      <span className="timeline-title">{item.title}</span>
                      <span className="badge badge-eligible">{item.badge}</span>
                    </div>
                    <p className="timeline-desc">{item.desc}</p>
                    <div className="timeline-header">
                      <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{item.meta}</span>
                      <button 
                        className="timeline-action-btn"
                        onClick={() => handleTimelineAction(item.actionTab, item.schemeId)}
                      >
                        {t("elig_roadmap_btn")}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                Complete your demographic profile in the My Profile tab to unlock matching schemes instantly.
              </div>
            )}
          </div>
        </div>

        <div className="glass-card col-6">
          <div className="timeline-section-title">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <CheckSquare size={20} style={{ color: "var(--primary)" }} />
              <h3>{t("dash_recommended_actions")}</h3>
            </div>
          </div>

          <div className="timeline-list">
            {recommendedActions.map((item, index) => (
              <div className="timeline-card" key={index}>
                <div className="timeline-icon" style={{ backgroundColor: "rgba(99, 102, 241, 0.1)", color: "var(--primary)" }}>
                  <FileText size={20} />
                </div>
                <div className="timeline-details">
                  <div className="timeline-header">
                    <span className="timeline-title">{item.title}</span>
                  </div>
                  <p className="timeline-desc">{item.desc}</p>
                  <div className="timeline-header">
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>AI Coach Advisor</span>
                    <button 
                      className="timeline-action-btn"
                      onClick={() => handleTimelineAction(item.actionTab)}
                    >
                      Resolve Task
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
