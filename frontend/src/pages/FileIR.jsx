import React, { useState, useContext } from "react";
import { WalletContext } from "../context/WalletContext.jsx";

const FileIR = () => {
  const { account, isConnected } = useContext(WalletContext);
  const [formData, setFormData] = useState({ title: "", description: "", category: "", evidence: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConnected) { alert("Please connect your wallet first!"); return; }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/cases/file", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccess({ message: "FIR filed successfully on blockchain!", caseId: data.case?.blockchainCaseId, txHash: data.blockchainTx });
        setFormData({ title: "", description: "", category: "", evidence: "" });
      } else { alert(data.error || "Failed to file case"); }
    } catch (error) { alert("Error filing case. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <header className="mb-12 space-y-2">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-on-surface">
          📋 File Information Report (FIR)
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl font-medium opacity-80">
          Submit a new case to the blockchain-secured police registry. Every entry is immutably timestamped and cryptographically signed.
        </p>
      </header>

      {success && (
        <div className="bg-[#36B37E]/10 border border-[#36B37E]/20 rounded-xl p-6 mb-8">
          <h3 className="text-[#36B37E] font-bold text-lg mb-2">✅ {success.message}</h3>
          <p className="text-on-surface-variant text-sm font-mono">Case ID: {success.caseId}</p>
          <p className="text-on-surface-variant text-sm font-mono">Transaction: {success.txHash}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form */}
        <div className="lg:col-span-8">
          <div className="glass-panel p-8 md:p-10 rounded-xl border border-outline-variant/15 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold tracking-wider uppercase text-primary/80">Case Title</label>
                  <input
                    name="title" value={formData.title} onChange={handleChange}
                    className="w-full bg-surface-container-highest/40 border border-outline-variant/30 rounded-lg px-4 py-4 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-surface-bright"
                    placeholder="Brief descriptive title of the incident" type="text" required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold tracking-wider uppercase text-primary/80">Category</label>
                  <div className="relative">
                    <select
                      name="category" value={formData.category} onChange={handleChange}
                      className="w-full appearance-none bg-surface-container-highest/40 border border-outline-variant/30 rounded-lg px-4 py-4 text-on-surface focus:outline-none focus:border-primary transition-all bg-surface-bright"
                    >
                      <option disabled value="">Select case category</option>
                      <option value="theft">Theft</option>
                      <option value="assault">Assault</option>
                      <option value="fraud">Fraud</option>
                      <option value="cybercrime">Cybercrime</option>
                      <option value="missing_person">Missing Person</option>
                      <option value="other">Other</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold tracking-wider uppercase text-primary/80">Description</label>
                  <textarea
                    name="description" value={formData.description} onChange={handleChange}
                    className="w-full bg-surface-container-highest/40 border border-outline-variant/30 rounded-lg px-4 py-4 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-surface-bright resize-none"
                    placeholder="Provide a detailed account of the events, including dates, locations, and individuals involved..." rows="6" required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold tracking-wider uppercase text-primary/80">Evidence Details (Optional)</label>
                  <textarea
                    name="evidence" value={formData.evidence} onChange={handleChange}
                    className="w-full bg-surface-container-highest/40 border border-outline-variant/30 rounded-lg px-4 py-4 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-surface-bright resize-none"
                    placeholder="List any physical or digital evidence available. Link IPFS hashes or file identifiers here." rows="3"
                  />
                </div>
              </div>
              <div className="pt-4">
                <button
                  type="submit" disabled={loading || !isConnected}
                  className="gradient-button w-full py-5 rounded-lg text-on-primary font-black text-lg tracking-wide shadow-lg shadow-primary-container/20 hover:shadow-primary-container/40 active:scale-[0.98] transition-all flex items-center justify-center gap-3 group disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">link</span>
                  {loading ? "⏳ Filing on Blockchain..." : "🔗 File Case on Blockchain"}
                </button>
                <p className="text-center mt-4 text-xs text-on-surface-variant/60 font-medium">
                  By submitting, you authorize the permanent recording of this data onto the distributed ledger.
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-surface-container-high p-6 rounded-xl border-l-4 border-tertiary shadow-xl">
            <h3 className="text-primary font-bold text-sm tracking-widest uppercase mb-4">Blockchain Status</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></div>
                <span className="text-on-surface text-sm font-medium">Network: Local Node</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-tertiary text-xl">verified_user</span>
                <span className="text-on-surface-variant text-sm">Smart Contract Active</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-tertiary text-xl">database</span>
                <span className="text-on-surface-variant text-sm">Storage: IPFS Ready</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-on-surface font-bold text-sm mb-4">Need Assistance?</h3>
            <ul className="space-y-3">
              <li>
                <a className="text-primary text-xs flex items-center gap-2 hover:underline" href="#">
                  <span className="material-symbols-outlined text-sm">help_outline</span>
                  FIR Submission Guide
                </a>
              </li>
              <li>
                <a className="text-primary text-xs flex items-center gap-2 hover:underline" href="#">
                  <span className="material-symbols-outlined text-sm">policy</span>
                  Legal Disclosure Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileIR;
