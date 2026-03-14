// src/components/Dashboard.jsx
import React, { useState } from "react";
import axios from "axios";

function Dashboard() {
  const [invoiceFile, setInvoiceFile] = useState(null);
  const [contractFile, setContractFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleInvoiceChange = (e) => setInvoiceFile(e.target.files[0]);
  const handleContractChange = (e) => setContractFile(e.target.files[0]);

  const handleSubmit = async () => {
    if (!invoiceFile || !contractFile) {
      alert("Please upload both Invoice and Contract files!");
      return;
    }

    const formData = new FormData();
    formData.append("file", invoiceFile);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/extract-invoice",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(res.data); // Display backend JSON
    } catch (err) {
      console.error(err);
      alert("Error connecting to backend. Make sure backend is running on port 8000.");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>AI Invoice Auditor</h1>

      <div style={{ marginBottom: "10px" }}>
        <label>Upload Invoice PDF:</label>
        <input type="file" onChange={handleInvoiceChange} />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Upload Contract PDF:</label>
        <input type="file" onChange={handleContractChange} />
      </div>

      <button onClick={handleSubmit}>Proceed</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h2>Result JSON:</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Dashboard;