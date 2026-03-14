import { useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

export default function App() {
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [contractFile, setContractFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState<string>("");

  const handleUpload = async () => {
    if (!invoiceFile || !contractFile) {
      alert("Please upload both files");
      return;
    }

    const formData = new FormData();
    formData.append("invoice", invoiceFile);
    formData.append("contract", contractFile);

    try {
      setLoading(true);
      setAiStatus("Processing with AI...");

      const res = await fetch(`${API_BASE}/audit`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.error) {
        setAiStatus("⚠ AI failed, using fallback data");
      } else {
        setAiStatus("✅ AI extraction successful");
      }

      setResult(data);
    } catch (error) {
      setAiStatus("⚠ Backend connection failed, using fallback data");
      setResult(null);
      alert("Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!invoiceFile || !contractFile) return;

    const formData = new FormData();
    formData.append("invoice", invoiceFile);
    formData.append("contract", contractFile);

    const res = await fetch(`${API_BASE}/export`, {
      method: "POST",
      body: formData,
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "invoice_audit.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        color: "white",
        fontFamily: "Arial",
        padding: "40px",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "30px" }}>
        AI Invoice Auditor
      </h1>

      <div style={{ marginBottom: "20px" }}>
        <h3>Upload Invoice</h3>
        <input
          type="file"
          onChange={(e) =>
            setInvoiceFile(e.target.files ? e.target.files[0] : null)
          }
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>Upload Contract</h3>
        <input
          type="file"
          onChange={(e) =>
            setContractFile(e.target.files ? e.target.files[0] : null)
          }
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={handleUpload}
          style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
        >
          {loading ? "Processing..." : "Proceed"}
        </button>

        {result && (
          <button
            onClick={handleDownload}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              marginLeft: "15px",
              cursor: "pointer",
            }}
          >
            Download CSV
          </button>
        )}
      </div>

      {aiStatus && <p><strong>{aiStatus}</strong></p>}

      {result && (
        <div
          style={{
            marginTop: "40px",
            border: "1px solid #334155",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>Invoice Summary</h2>
          <p><strong>Vendor:</strong> {result.invoice_data.vendor_name}</p>
          <p><strong>Invoice Number:</strong> {result.invoice_data.invoice_number}</p>
          <p><strong>Date:</strong> {result.invoice_data.date}</p>

          <h3>Items</h3>
          <ul>
            {result.invoice_data.line_items.map((item: any, index: number) => (
              <li key={index}>
                {item.description} ×{item.quantity} → ₹{item.total}
              </li>
            ))}
          </ul>

          <p><strong>GST:</strong> {result.invoice_data.gst_rate}%</p>
          <p><strong>Total:</strong> ₹{result.invoice_data.invoice_total}</p>

          <hr style={{ margin: "20px 0" }} />

          <h2>Audit Result</h2>
          <p>
            <strong>Status:</strong>{" "}
            {result.audit_result.status === "Match"
              ? "✅ Match"
              : "⚠ Issues Found"}
          </p>
          <p>
            <strong>Overcharge:</strong> ₹{result.audit_result.overcharge_amount}
          </p>

          {result.audit_result.issues.length > 0 && (
            <>
              <strong>Issues:</strong>
              <ul>
                {result.audit_result.issues.map((issue: string, index: number) => (
                  <li key={index}>{issue}</li>
                ))}
              </ul>
            </>
          )}

          <hr style={{ margin: "20px 0" }} />

          <h2>Risk Assessment</h2>
          <p><strong>Risk Score:</strong> {result.audit_result.risk_score}</p>
          <p><strong>Risk Level:</strong> {result.audit_result.risk_level}</p>
        </div>
      )}
    </div>
  );
}