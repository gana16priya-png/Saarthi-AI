import React, { useState } from "react";
import { 
  FolderLock, 
  FileUp, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  FileText,
  ScanEye
} from "lucide-react";
import { scanDocumentOCR } from "../services/sarvam";

export default function DocVault({ userProfile, setUserProfile, eligibleSchemes, t }) {
  const [selectedDocType, setSelectedDocType] = useState("aadhaar");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  
  const documents = userProfile.documents || {};

  // Document labels mapper
  const docLabels = {
    aadhaar: "Aadhaar Card",
    pan: "PAN Card",
    income: "Income Certificate",
    caste: "Caste / Community Certificate",
    disability: "Disability Certificate",
    studentId: "Student ID Card",
    farmer: "Farmer Certificate"
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setScanResult(null);
    }
  };

  const handleUploadSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!selectedFile) {
      alert("Please choose a file to upload.");
      return;
    }

    setIsScanning(true);
    setScanResult(null);

    try {
      const result = await scanDocumentOCR(selectedFile.name, selectedDocType, userProfile);
      
      setUserProfile(prev => {
        const updatedDocs = {
          ...prev.documents,
          [selectedDocType]: result.status
        };
        return {
          ...prev,
          documents: updatedDocs
        };
      });

      setScanResult(result);
      setSelectedFile(null);
    } catch (e) {
      alert("Document verification failed. Please try again.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleDeleteDoc = (docType) => {
    setUserProfile(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docType]: "Missing"
      }
    }));
    setScanResult(null);
  };

  // Check which schemes require this document
  const getRequiredStatusInfo = (docType) => {
    const matched = eligibleSchemes.filter(s => s.score > 70);
    const requiredBy = [];
    
    matched.forEach(s => {
      s.requiredDocuments.forEach(reqName => {
        const reqLower = reqName.toLowerCase();
        if (docType === "aadhaar" && reqLower.includes("aadhaar")) requiredBy.push(s.name);
        else if (docType === "pan" && reqLower.includes("pan")) requiredBy.push(s.name);
        else if (docType === "income" && reqLower.includes("income")) requiredBy.push(s.name);
        else if (docType === "caste" && (reqLower.includes("caste") || reqLower.includes("community"))) requiredBy.push(s.name);
        else if (docType === "disability" && reqLower.includes("disability")) requiredBy.push(s.name);
        else if (docType === "studentId" && (reqLower.includes("student id") || reqLower.includes("bonafide"))) requiredBy.push(s.name);
        else if (docType === "farmer" && reqLower.includes("farmer")) requiredBy.push(s.name);
      });
    });

    return requiredBy;
  };

  const renderStatusBadge = (status) => {
    switch (status) {
      case "Valid":
        return (
          <span className="document-badge doc-status-valid">
            <CheckCircle2 size={14} /> {t("vault_verified")}
          </span>
        );
      case "Expired":
        return (
          <span className="document-badge doc-status-expired">
            <AlertTriangle size={14} /> {t("vault_expired")}
          </span>
        );
      case "Invalid":
        return (
          <span className="document-badge doc-status-invalid">
            <XCircle size={14} /> {t("vault_invalid")}
          </span>
        );
      default:
        return (
          <span className="document-badge doc-status-missing">
            <AlertTriangle size={14} /> {t("vault_missing")}
          </span>
        );
    }
  };

  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2>{t("vault_title")}</h2>
        <p style={{ color: "var(--text-secondary)" }}>{t("vault_subtitle")}</p>
      </div>

      <div className="dashboard-grid">
        {/* Document Checker / Upload Form */}
        <div className="glass-card col-6" style={{ display: "flex", flexDirection: "column", justifycontent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
              <FileUp size={22} style={{ color: "var(--accent)" }} />
              <h3>{t("vault_uploader")}</h3>
            </div>

            {!isScanning && !scanResult ? (
              <form onSubmit={handleUploadSubmit}>
                <div className="form-group" style={{ marginBottom: "1.25rem" }}>
                  <label className="form-label">{t("vault_category")}</label>
                  <select 
                    className="form-input"
                    value={selectedDocType}
                    onChange={(e) => setSelectedDocType(e.target.value)}
                  >
                    {Object.entries(docLabels).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>

                <div 
                  className="file-dropzone"
                  onClick={() => document.getElementById("file-input").click()}
                >
                  <FileText size={48} style={{ color: "var(--text-secondary)", marginBottom: "1rem" }} />
                  {selectedFile ? (
                    <div>
                      <p style={{ fontWeight: "600", color: "var(--accent)" }}>{selectedFile.name}</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        Size: {(selectedFile.size / 1024).toFixed(1)} KB • Click to choose another
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p style={{ fontWeight: "500" }}>{t("vault_dropzone")}</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                        {t("vault_support")}
                      </p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    id="file-input" 
                    style={{ display: "none" }} 
                    onChange={handleFileChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn-primary" 
                  style={{ width: "100%", marginTop: "1.5rem", justifyContent: "center" }}
                  disabled={!selectedFile}
                >
                  {t("vault_verify_btn")}
                </button>
              </form>
            ) : isScanning ? (
              <div className="ocr-scanner-status">
                <ScanEye size={48} style={{ color: "var(--accent)", animation: "pulse 1.5s infinite" }} />
                <h4>{t("vault_scanning")}</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", textAlign: "center" }}>
                  Reading data points, checking signatures, and running anti-fraud checks against official databases.
                </p>
                <div className="scanner-box">
                  <div className="scanner-beam" />
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", padding: "1rem" }}>
                    <div style={{ width: "80%", height: "8px", backgroundColor: "rgba(255,255,255,0.08)", borderRadius: "4px" }} />
                    <div style={{ width: "60%", height: "8px", backgroundColor: "rgba(255,255,255,0.08)", borderRadius: "4px" }} />
                    <div style={{ width: "90%", height: "8px", backgroundColor: "rgba(255,255,255,0.08)", borderRadius: "4px" }} />
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div 
                  style={{ 
                    padding: "1rem", 
                    borderRadius: "var(--radius-md)", 
                    backgroundColor: scanResult.status === "Valid" ? "rgba(16, 185, 129, 0.05)" : "rgba(239, 68, 68, 0.05)",
                    borderLeft: `4px solid ${scanResult.status === "Valid" ? "var(--success)" : "var(--danger)"}`
                  }}
                >
                  <h4 style={{ color: scanResult.status === "Valid" ? "var(--success)" : "var(--danger)" }}>
                    Scan Result: {scanResult.status === "Valid" ? t("vault_verified") : scanResult.status === "Expired" ? t("vault_expired") : t("vault_invalid")}
                  </h4>
                  <p style={{ fontSize: "0.85rem", marginTop: "0.25rem", color: "var(--text-primary)" }}>
                    {scanResult.details}
                  </p>
                </div>

                <div style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid var(--card-border)", borderRadius: "var(--radius-md)", padding: "1rem" }}>
                  <h5 style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.5rem", textTransform: "uppercase" }}>Extracted Metadata:</h5>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.85rem" }}>
                    {Object.entries(scanResult.extractedData).map(([key, val]) => (
                      <div key={key} style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--text-muted)" }}>{key}:</span>
                        <strong style={{ color: "var(--text-secondary)" }}>{val}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  className="btn-outline" 
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => setScanResult(null)}
                >
                  Verify Another Document
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Saved Vault Status */}
        <div className="glass-card col-6">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
            <FolderLock size={22} style={{ color: "var(--primary)" }} />
            <h3>{t("prof_docs_vault")}</h3>
          </div>

          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
            These credentials are loaded in your digital vault. Upload new items in the left panel to verify.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {Object.entries(docLabels).map(([key, label]) => {
              const status = documents[key] || "Missing";
              const isMissing = status === "Missing";
              const requiredBy = getRequiredStatusInfo(key);

              return (
                <div 
                  key={key}
                  style={{
                    padding: "1rem",
                    borderRadius: "var(--radius-md)",
                    backgroundColor: "rgba(255,255,255,0.02)",
                    border: "1px solid var(--card-border)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div style={{ flex: 1, paddingRight: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <strong style={{ fontSize: "0.95rem" }}>{label}</strong>
                      {renderStatusBadge(status)}
                    </div>
                    {requiredBy.length > 0 ? (
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                        Required for: <span style={{ color: "var(--text-secondary)" }}>{requiredBy.join(", ")}</span>
                      </div>
                    ) : (
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                        Not explicitly requested by current active matches.
                      </div>
                    )}
                  </div>

                  {!isMissing && (
                    <button 
                      className="icon-btn"
                      onClick={() => handleDeleteDoc(key)}
                      style={{ color: "var(--danger)", border: "none", background: "rgba(239, 68, 68, 0.05)" }}
                      title="Remove document"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
