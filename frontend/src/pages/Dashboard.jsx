import React, { useState, useEffect, useContext } from "react";
import { WalletContext } from "../context/WalletContext.jsx";

const Dashboard = () => {
  const { account, isConnected } = useContext(WalletContext);
  const [cases, setCases] = useState([]);
  const [stats, setStats] = useState({ total: 0, filed: 0, underInvestigation: 0, resolved: 0, closed: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchCases(); }, []);

  const fetchCases = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/cases");
      if (response.ok) {
        const data = await response.json();
        setCases(data.cases || []);
        const c = data.cases || [];
        setStats({
          total: c.length,
          filed: c.filter(x => x.status === "filed").length,
          underInvestigation: c.filter(x => x.status === "under_investigation").length,
          resolved: c.filter(x => x.status === "resolved").length,
          closed: c.filter(x => x.status === "closed").length,
        });
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const statusBadge = (status) => {
    const map = {
      filed: { cls: "bg-[#FFAB00]/10 text-[#FFAB00] ring-1 ring-[#FFAB00]/30", label: "Filed" },
      under_investigation: { cls: "bg-primary-container/10 text-primary-container ring-1 ring-primary-container/30", label: "Investigation" },
      resolved: { cls: "bg-[#36B37E]/10 text-[#36B37E] ring-1 ring-[#36B37E]/30", label: "Resolved" },
      closed: { cls: "bg-[#434656]/20 text-[#8e90a2] ring-1 ring-[#8e90a2]/30", label: "Closed" },
    };
    const s = map[status] || { cls: "", label: status };
    return <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${s.cls}`}>{s.label}</span>;
  };

  if (loading) return <div className="flex items-center justify-center h-[60vh] text-on-surface-variant text-lg">⏳ Loading command center...</div>;

  return (
    <div>
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">Command Center</h1>
        <p className="text-on-surface-variant font-medium">Digital Ledger of Truth • {isConnected ? "Authority Node active" : "Connect wallet to activate"}</p>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        {/* Total */}
        <div className="glass-panel p-6 rounded-xl border border-white/5 hover:border-primary/20 transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-primary-container">description</span>
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Total Cases</p>
          <div className="flex items-end gap-2">
            <h2 className="text-4xl font-bold">{stats.total}</h2>
          </div>
          <div className="mt-4 h-1 w-full bg-surface-container rounded-full overflow-hidden">
            <div className="h-full bg-primary-container w-3/4"></div>
          </div>
        </div>
        {/* Filed */}
        <div className="glass-panel p-6 rounded-xl border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Filed</p>
          <div className="flex items-center gap-4">
            <div className="bg-[#FFAB00]/10 p-3 rounded-lg"><span className="material-symbols-outlined text-[#FFAB00]">add_circle</span></div>
            <h2 className="text-4xl font-bold text-[#FFAB00]">{stats.filed}</h2>
          </div>
          <p className="mt-4 text-[10px] text-on-surface-variant font-medium">PENDING BLOCKCHAIN VALIDATION</p>
        </div>
        {/* Investigation */}
        <div className="glass-panel p-6 rounded-xl border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Under Investigation</p>
          <div className="flex items-center gap-4">
            <div className="bg-primary-container/10 p-3 rounded-lg"><span className="material-symbols-outlined text-primary-container">search</span></div>
            <h2 className="text-4xl font-bold text-primary-container">{stats.underInvestigation}</h2>
          </div>
          <p className="mt-4 text-[10px] text-on-surface-variant font-medium">ACTIVE DETECTIVE ASSIGNMENTS</p>
        </div>
        {/* Resolved */}
        <div className="glass-panel p-6 rounded-xl border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Resolved</p>
          <div className="flex items-center gap-4">
            <div className="bg-[#36B37E]/10 p-3 rounded-lg"><span className="material-symbols-outlined text-[#36B37E]">check_circle</span></div>
            <h2 className="text-4xl font-bold text-[#36B37E]">{stats.resolved}</h2>
          </div>
          <p className="mt-4 text-[10px] text-on-surface-variant font-medium">IMMUTABLE RECORD SEALED</p>
        </div>
        {/* Closed */}
        <div className="glass-panel p-6 rounded-xl border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Closed</p>
          <div className="flex items-center gap-4">
            <div className="bg-[#434656]/20 p-3 rounded-lg"><span className="material-symbols-outlined text-[#8e90a2]">cancel</span></div>
            <h2 className="text-4xl font-bold text-[#8e90a2]">{stats.closed}</h2>
          </div>
          <p className="mt-4 text-[10px] text-on-surface-variant font-medium">ARCHIVED FROM ACTIVE LEDGER</p>
        </div>
      </section>

      {/* Cases Table */}
      <section className="glass-panel rounded-xl border border-white/5 overflow-hidden shadow-2xl">
        <div className="px-8 py-6 border-b border-[#434656]/15 flex justify-between items-center bg-white/5">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Recent Case Activity</h3>
            <p className="text-sm text-on-surface-variant">Live feed of blockchain-validated FIR entries</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50">
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-black text-outline">Case ID</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-black text-outline">Title</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-black text-outline">Category</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-black text-outline text-center">Status</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-black text-outline">Filed Date</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-black text-outline">TX Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#434656]/10">
              {cases.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-8 py-12 text-center text-on-surface-variant">
                    No cases found — File a new FIR to get started
                  </td>
                </tr>
              ) : (
                cases.map((c, i) => (
                  <tr key={c._id || i} className="hover:bg-white/5 transition-colors group cursor-pointer">
                    <td className="px-8 py-5 text-sm font-bold text-primary">#{c.blockchainCaseId || `PC-${1000+i}`}</td>
                    <td className="px-8 py-5 text-sm font-medium">{c.title}</td>
                    <td className="px-8 py-5">
                      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold uppercase tracking-tight">{c.category}</span>
                    </td>
                    <td className="px-8 py-5 text-center">{statusBadge(c.status)}</td>
                    <td className="px-8 py-5 text-sm text-on-surface-variant">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2 font-mono text-xs text-outline group-hover:text-primary transition-colors">
                        {c.blockchainTxHash ? `${c.blockchainTxHash.slice(0,10)}...` : "Pending"}
                        <span className="material-symbols-outlined text-xs">open_in_new</span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-4 bg-surface-container-low/30 border-t border-[#434656]/15 flex justify-between items-center">
          <p className="text-[10px] text-outline font-bold uppercase tracking-widest">Showing {cases.length} entries</p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 primary-gradient p-10 rounded-xl relative overflow-hidden flex flex-col justify-center">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
          <h3 className="text-3xl font-black mb-4 relative z-10">Generate Secure Evidence Report</h3>
          <p className="text-on-primary-container mb-8 max-w-lg relative z-10">Utilize our zero-knowledge proof system to share case details with legal representatives without exposing sensitive data.</p>
          <div className="flex gap-4 relative z-10">
            <button className="bg-white text-on-primary px-8 py-3 rounded-lg font-black hover:bg-on-primary-container transition-all active:scale-95">START EXPORT</button>
            <button className="border border-white/30 text-white px-8 py-3 rounded-lg font-black hover:bg-white/10 transition-all">VIEW DOCS</button>
          </div>
        </div>
        <div className="glass-panel p-8 rounded-xl border border-white/5 flex flex-col items-center text-center justify-center">
          <div className="w-16 h-16 bg-tertiary/10 rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-tertiary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          </div>
          <h4 className="text-xl font-bold mb-2">Node Status: Healthy</h4>
          <p className="text-on-surface-variant text-sm mb-6">Secured via end-to-end cryptographic tunnels.</p>
          <div className="w-full flex justify-center gap-1">
            {[8, 10, 12, 8, 6, 10].map((h, i) => (
              <div key={i} className="w-1 bg-tertiary" style={{ height: `${h*3}px` }}></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
