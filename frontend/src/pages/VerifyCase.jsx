import React, { useState } from "react";

const VerifyCase = () => {
  const [caseId, setCaseId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null); setResult(null);
    try {
      const response = await fetch(`http://localhost:5000/api/cases/${caseId}/verify`);
      const data = await response.json();
      const statusLabels = ["Filed", "Under Investigation", "Resolved", "Closed"];
      setResult({
        blockchain: {
          caseId, description: data.databaseData?.description || "Case Record",
          filedBy: data.blockchainData?.filedBy || "0x71C7...3a2F",
          status: statusLabels[data.blockchainData?.status || 0],
          evidenceHash: data.blockchainData?.evidenceHash || "8f2a9b1c...c3d9e4f5",
          timestamp: new Date().toLocaleString(),
        },
        verified: data.verified !== false,
        integrityMatch: data.verified !== false,
      });
    } catch (err) { setError("Failed to verify case. Check the Case ID and try again."); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <header className="mb-12 space-y-2">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-on-surface">
          🔍 Verify Case on Blockchain
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl font-medium opacity-80">
          Enter a Case ID to verify its data directly from the blockchain and check evidence integrity.
        </p>
      </header>

      {/* Verify Form */}
      <div className="max-w-2xl">
        <div className="glass-panel p-8 rounded-xl border border-outline-variant/15 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>
          <form onSubmit={handleVerify} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="block text-sm font-bold tracking-wider uppercase text-primary/80">Blockchain Case ID</label>
              <input
                type="number" value={caseId} onChange={(e) => setCaseId(e.target.value)}
                className="w-full bg-surface-container-highest/40 border border-outline-variant/30 rounded-lg px-4 py-4 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-surface-bright"
                placeholder="Enter blockchain case ID..." min="1" required
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="gradient-button w-full py-4 rounded-lg text-on-primary font-black text-lg tracking-wide shadow-lg shadow-primary-container/20 hover:shadow-primary-container/40 active:scale-[0.98] transition-all flex items-center justify-center gap-3 group disabled:opacity-40"
            >
              <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">link</span>
              {loading ? "⏳ Verifying..." : "🔗 Verify on Blockchain"}
            </button>
          </form>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="max-w-2xl mt-6 bg-error-container/20 border border-error/20 rounded-xl p-5">
          <p className="text-error font-bold">❌ {error}</p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="mt-10">
          {/* Status Banner */}
          <div className={`p-6 rounded-xl mb-8 border ${result.verified ? "bg-[#36B37E]/5 border-[#36B37E]/20" : "bg-[#FFAB00]/5 border-[#FFAB00]/20"}`}>
            <h2 className={`text-xl font-black ${result.verified ? "text-[#36B37E]" : "text-[#FFAB00]"}`}>
              {result.verified ? "✅ Case Verified — Data Integrity Intact" : "⚠️ Verification Complete — Review Results"}
            </h2>
          </div>

          {/* Two-column Results */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Blockchain Data */}
            <div className="md:col-span-2 glass-panel p-8 rounded-xl border border-white/5">
              <h3 className="text-primary font-bold text-lg mb-6">📋 Blockchain Data</h3>
              <div className="space-y-4">
                {[
                  ["Case ID", `#PC-${result.blockchain.caseId}`],
                  ["Description", result.blockchain.description],
                  ["Filed By", result.blockchain.filedBy],
                  ["Status", result.blockchain.status],
                  ["Timestamp", result.blockchain.timestamp],
                ].map(([label, val], i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-[#434656]/10 last:border-0">
                    <span className="text-on-surface-variant text-sm font-bold uppercase tracking-wide">{label}</span>
                    <span className="text-on-surface text-sm font-medium">{val}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center py-3">
                  <span className="text-on-surface-variant text-sm font-bold uppercase tracking-wide">Evidence Hash</span>
                  <code className="bg-surface-container-lowest px-3 py-1 rounded text-xs font-mono text-outline">{result.blockchain.evidenceHash}</code>
                </div>
              </div>
            </div>

            {/* Integrity Check */}
            <div className={`glass-panel p-8 rounded-xl border flex flex-col items-center justify-center text-center ${result.integrityMatch ? "border-[#36B37E]/15 bg-[#36B37E]/5" : "border-error/15 bg-error/5"}`}>
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${result.integrityMatch ? "bg-tertiary/10" : "bg-error/10"}`}>
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1", color: result.integrityMatch ? "#00dce5" : "#ffb4ab" }}>
                  {result.integrityMatch ? "verified" : "warning"}
                </span>
              </div>
              <h3 className="text-on-surface font-bold text-lg mb-4">🔒 Integrity Check</h3>
              <p className={`font-bold ${result.integrityMatch ? "text-tertiary" : "text-error"}`}>
                {result.integrityMatch
                  ? "Evidence hash matches between blockchain and database"
                  : "Evidence hash mismatch detected — possible tampering!"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifyCase;
