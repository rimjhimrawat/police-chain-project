import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { WalletContext } from "../context/WalletContext.jsx";

const LandingPage = () => {
  const { connect, isConnected } = useContext(WalletContext);

  return (
    <div className="min-h-screen" style={{ background: "#070d1f", color: "#dfe4ff", fontFamily: "'Inter', sans-serif" }}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-8 overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%]" style={{ background: "radial-gradient(circle at center, rgba(144,147,255,0.1) 0%, transparent 50%)" }}></div>
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full" style={{ background: "rgba(144,147,255,0.1)", filter: "blur(120px)" }}></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full" style={{ background: "rgba(251,171,255,0.05)", filter: "blur(100px)" }}></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase" style={{ background: "#00293e", color: "#27aef2" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#89ceff" }}></span>
              Network Live • Blockchain Active
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
              Secure the <br />
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(to right, #9093ff, #89ceff, #fbabff)" }}>Digital Frontier</span>
            </h1>
            <p className="text-xl max-w-xl leading-relaxed" style={{ color: "#9eaad3" }}>
              The first decentralized justice layer for Web3. File FIRs on-chain, verify chain-of-custody, and enforce tamper-proof law with cryptographic precision.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/dashboard"
                className="px-10 py-4 font-black uppercase tracking-widest text-sm active:scale-95 transition-all text-black"
                style={{ background: "linear-gradient(135deg, #9093ff 0%, #7073ff 100%)", boxShadow: "0 20px 40px rgba(144,147,255,0.3)" }}
              >
                Enter Dashboard
              </Link>
              <Link to="/file-ir"
                className="px-10 py-4 border text-white font-black uppercase tracking-widest text-sm transition-all hover:opacity-80"
                style={{ background: "rgba(15,24,50,0.4)", backdropFilter: "blur(20px)", borderColor: "rgba(59,71,107,0.3)" }}
              >
                File a Report
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-lg" style={{ background: "linear-gradient(to top right, rgba(144,147,255,0.2), rgba(251,171,255,0.2))", filter: "blur(48px)", opacity: 0.5 }}></div>
            <div className="relative aspect-square rounded-lg flex items-center justify-center overflow-hidden shadow-2xl border" style={{ background: "rgba(15,24,50,0.4)", backdropFilter: "blur(20px)", borderColor: "rgba(59,71,107,0.2)" }}>
              <img
                alt="3D Glass Shield"
                className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4NzCfFaIOqxJdft1dqdOnRP9t1ltI6_D_9Cb9nTkzIr1i7_-uX-k4tznf-fvDXvsAaq3i5zHWidlDqvtgaYv470dyXVMO460XOQfivbhROnFnQN1I-Wb3p1KfnGynUcy0Ufijoag5QJSb0lS7PyRoTLZ-VriV8nxZDfL3zq8DTNs1-U1f2juKOYumo0rwkWMfF-w8B8o94SagCJ_mEP9_G9SJ0DManp4JHpy8etewU7wVkMiEhjY3fShdOY5xrpqzKeH8JXhTzmDY"
              />
              <div className="relative z-10 flex flex-col items-center">
                <span className="material-symbols-outlined text-[120px]" style={{ color: "#9093ff", textShadow: "0 0 20px rgba(144,147,255,0.4)", fontVariationSettings: "'FILL' 1" }}>shield</span>
                <div className="mt-8 grid grid-cols-2 gap-4 w-full px-12">
                  <div className="p-4 rounded border" style={{ background: "rgba(24,36,70,0.8)", borderColor: "rgba(59,71,107,0.2)" }}>
                    <div className="text-[0.625rem] uppercase tracking-widest mb-1" style={{ color: "#9eaad3" }}>Uptime</div>
                    <div className="text-xl font-bold text-white">99.998%</div>
                  </div>
                  <div className="p-4 rounded border" style={{ background: "rgba(24,36,70,0.8)", borderColor: "rgba(59,71,107,0.2)" }}>
                    <div className="text-[0.625rem] uppercase tracking-widest mb-1" style={{ color: "#9eaad3" }}>Latency</div>
                    <div className="text-xl font-bold" style={{ color: "#89ceff" }}>12ms</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-32 px-8 relative" style={{ background: "#0b1228" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center lg:text-left">
            <h2 className="text-5xl font-black tracking-tighter text-white mb-4">Core Security Infrastructure</h2>
            <p style={{ color: "#9eaad3" }} className="max-w-2xl">Deploying tactical-grade cryptographic modules to ensure the integrity of the decentralized ledger.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Feature 1 — Large */}
            <div className="md:col-span-8 group relative overflow-hidden p-10 rounded-lg transition-all duration-500" style={{ background: "#0f1832" }}>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="material-symbols-outlined mb-6 text-4xl" style={{ color: "#fbabff" }}>history_edu</span>
                  <h3 className="text-3xl font-extrabold text-white mb-4">Immutable Evidence Ledger</h3>
                  <p style={{ color: "#9eaad3" }} className="max-w-md leading-relaxed">
                    Every transaction is audited by a network of Sentinel Nodes, creating a mathematically verifiable chain-of-evidence for legal proceedings.
                  </p>
                </div>
                <div className="mt-12 flex gap-4">
                  <span className="px-3 py-1 border text-[0.6875rem] rounded" style={{ background: "#070d1f", borderColor: "rgba(59,71,107,0.2)", color: "#89ceff" }}>SHA-512</span>
                  <span className="px-3 py-1 border text-[0.6875rem] rounded" style={{ background: "#070d1f", borderColor: "rgba(59,71,107,0.2)", color: "#89ceff" }}>MERKLE-PROOF</span>
                </div>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="md:col-span-4 p-10 rounded-lg border" style={{ background: "#0f1832", borderColor: "rgba(59,71,107,0.1)" }}>
              <span className="material-symbols-outlined mb-6 text-4xl" style={{ color: "#89ceff" }}>private_connectivity</span>
              <h3 className="text-2xl font-extrabold text-white mb-4">Zero-Knowledge Privacy</h3>
              <p style={{ color: "#9eaad3" }} className="text-sm leading-relaxed">
                Verify identities and transaction legality without exposing sensitive wallet data. Privacy is not a crime—it's a protocol.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="md:col-span-4 p-10 rounded-lg border" style={{ background: "#0f1832", borderColor: "rgba(59,71,107,0.1)" }}>
              <span className="material-symbols-outlined mb-6 text-4xl" style={{ color: "#9093ff" }}>account_balance</span>
              <h3 className="text-2xl font-extrabold text-white mb-4">DAO Governance</h3>
              <p style={{ color: "#9eaad3" }} className="text-sm leading-relaxed">
                A community-led justice system. Token holders vote on protocol upgrades and jurisdictional expansion.
              </p>
            </div>
            {/* Feature 4 — Large */}
            <div className="md:col-span-8 p-1 rounded-lg" style={{ background: "linear-gradient(to bottom right, #131e3c, #182446)" }}>
              <div className="h-full w-full rounded-lg p-10 flex flex-col md:flex-row items-center gap-10" style={{ background: "#0b1228" }}>
                <div className="flex-1">
                  <h3 className="text-2xl font-extrabold text-white mb-4">Tactical Asset Recovery</h3>
                  <p style={{ color: "#9eaad3" }} className="text-sm leading-relaxed mb-6">
                    Our smart-contract 'Interceptor' modules can freeze and redirect stolen assets across bridged ecosystems in real-time.
                  </p>
                  <Link to="/verify" className="text-sm tracking-widest uppercase flex items-center gap-2 group font-bold" style={{ color: "#89ceff" }}>
                    Verify Assets <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </Link>
                </div>
                <div className="w-full md:w-64 aspect-video rounded border relative overflow-hidden" style={{ background: "#070d1f", borderColor: "rgba(59,71,107,0.3)" }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-[1px] absolute" style={{ background: "rgba(144,147,255,0.2)" }}></div>
                    <div className="h-full w-[1px] absolute" style={{ background: "rgba(144,147,255,0.2)" }}></div>
                    <div className="w-4 h-4 rounded-full animate-ping" style={{ background: "rgba(144,147,255,0.4)" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staking & Node Section */}
      <section className="py-32 px-8 overflow-hidden" style={{ background: "#070d1f" }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -inset-20 rounded-full" style={{ background: "rgba(144,147,255,0.1)", filter: "blur(120px)" }}></div>
            <div className="border p-8 rounded-xl relative z-10 shadow-2xl" style={{ background: "rgba(15,24,50,0.4)", backdropFilter: "blur(20px)", borderColor: "rgba(59,71,107,0.2)" }}>
              <div className="flex justify-between items-center mb-10">
                <div className="font-black text-white text-xl">STAKING_V2.SYS</div>
                <div className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full" style={{ color: "#89ceff", background: "rgba(137,206,255,0.1)" }}>ACTIVE SESSION</div>
              </div>
              <div className="space-y-6">
                <div className="p-6 rounded-lg border" style={{ background: "rgba(24,36,70,0.5)", borderColor: "rgba(59,71,107,0.1)" }}>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[0.625rem] uppercase tracking-widest mb-1" style={{ color: "#9eaad3" }}>Total Staked</div>
                      <div className="text-3xl font-black text-white">$142,000,912</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[0.625rem] uppercase tracking-widest mb-1" style={{ color: "#9eaad3" }}>APY Rate</div>
                      <div className="text-2xl font-bold" style={{ color: "#fbabff" }}>14.2%</div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded border" style={{ background: "rgba(15,24,50,0.8)", borderColor: "rgba(59,71,107,0.1)" }}>
                    <div className="text-[0.625rem] uppercase tracking-widest mb-1" style={{ color: "#9eaad3" }}>Wallet Balance</div>
                    <div className="text-lg font-bold text-white">4,209 PLC</div>
                  </div>
                  <div className="p-4 rounded border" style={{ background: "rgba(15,24,50,0.8)", borderColor: "rgba(59,71,107,0.1)" }}>
                    <div className="text-[0.625rem] uppercase tracking-widest mb-1" style={{ color: "#9eaad3" }}>Rewards Earned</div>
                    <div className="text-lg font-bold" style={{ color: "#89ceff" }}>+12.4 PLC</div>
                  </div>
                </div>
                <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-sm hover:opacity-90 transition-all active:scale-[0.98]">
                  Claim Rewards & Compound
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-10">
            <h2 className="text-5xl font-black tracking-tighter text-white leading-none">
              Node Network <br />
              <span style={{ color: "#9093ff" }}>Global Presence</span>
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "#9eaad3" }}>
              Join the decentralized force. Operate a Sentinel Node to validate cross-chain security events and earn high-yield protocol incentives.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-6 p-4 border-l-2" style={{ borderColor: "#9093ff", background: "#0b1228" }}>
                <span className="material-symbols-outlined" style={{ color: "#9093ff", fontVariationSettings: "'FILL' 1" }}>public</span>
                <div>
                  <div className="text-white font-bold">12,402 Active Nodes</div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "#9eaad3" }}>Distributed across 42 jurisdictions</div>
                </div>
              </div>
              <div className="flex items-center gap-6 p-4 border-l-2" style={{ borderColor: "#89ceff", background: "#0b1228" }}>
                <span className="material-symbols-outlined" style={{ color: "#89ceff", fontVariationSettings: "'FILL' 1" }}>settings_ethernet</span>
                <div>
                  <div className="text-white font-bold">L2 Consensus Layer</div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "#9eaad3" }}>Ultra-low latency validation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8" style={{ background: "#070d1f" }}>
        <div className="max-w-5xl mx-auto p-16 rounded-2xl border text-center relative overflow-hidden" style={{ background: "rgba(15,24,50,0.4)", backdropFilter: "blur(20px)", borderColor: "rgba(144,147,255,0.2)" }}>
          <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full" style={{ background: "rgba(144,147,255,0.2)", filter: "blur(48px)" }}></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full" style={{ background: "rgba(251,171,255,0.2)", filter: "blur(48px)" }}></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-8">Ready to secure the future?</h2>
            <p className="max-w-2xl mx-auto mb-12 text-lg" style={{ color: "#9eaad3" }}>
              Join the institutional-grade security network and participate in the world's first decentralized justice protocol.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="bg-white text-black px-12 py-5 font-black uppercase tracking-widest text-sm hover:opacity-90 transition-all">
                Enter Dashboard
              </Link>
              <Link to="/file-ir" className="border text-white px-12 py-5 font-black uppercase tracking-widest text-sm transition-all hover:opacity-80" style={{ background: "rgba(15,24,50,0.4)", borderColor: "rgba(59,71,107,0.3)" }}>
                File a Report
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-6 border-t" style={{ background: "#070d1f", borderColor: "rgba(158,170,211,0.15)" }}>
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-lg font-bold text-white">POLICE-CHAIN</div>
          <div className="text-[0.6875rem] uppercase tracking-[0.1em]" style={{ color: "#9eaad3" }}>
            © 2026 POLICE-CHAIN SENTINEL. SECURING THE LEDGER.
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-[0.6875rem] uppercase tracking-[0.1em]">
          <a className="hover:opacity-70 transition-colors" style={{ color: "#9eaad3" }} href="#">Whitepaper</a>
          <a className="hover:opacity-70 transition-colors" style={{ color: "#9eaad3" }} href="#">Security Audit</a>
          <a className="hover:opacity-70 transition-colors" style={{ color: "#89ceff" }} href="#">Network Status: Active</a>
          <a className="hover:opacity-70 transition-colors" style={{ color: "#9eaad3" }} href="#">Privacy Protocol</a>
        </div>
        <div className="flex gap-4">
          <span className="material-symbols-outlined cursor-pointer hover:text-white transition-all" style={{ color: "#9eaad3" }}>public</span>
          <span className="material-symbols-outlined cursor-pointer hover:text-white transition-all" style={{ color: "#9eaad3" }}>terminal</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
