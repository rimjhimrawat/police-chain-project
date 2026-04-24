import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { WalletProvider, WalletContext } from "./context/WalletContext.jsx";
import LandingPage from "./pages/LandingPage";
import FileIR from "./pages/FileIR";
import Dashboard from "./pages/Dashboard";
import VerifyCase from "./pages/VerifyCase";
import "./index.css";

const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      className={
        isActive
          ? "text-[#b8c3ff] border-b-2 border-[#b8c3ff] pb-1 hover:bg-white/5 transition-all duration-300 px-2"
          : "text-[#c4c5d9] hover:text-white transition-colors hover:bg-white/5 transition-all duration-300 px-2 py-1"
      }
    >
      {children}
    </Link>
  );
};

const Navbar = () => {
  const { account, isConnected, connect, disconnect } = useContext(WalletContext);

  return (
    <nav className="flex justify-between items-center w-full px-8 py-4 fixed top-0 left-0 bg-[#0a0e1a]/80 backdrop-blur-3xl border-b border-[#434656]/15 shadow-[0_0_40px_rgba(184,195,255,0.08)] z-50">
      <Link to="/" className="text-2xl font-black text-white flex items-center gap-2 font-['Inter'] tracking-tight hover:opacity-90 transition-opacity">
        <span className="material-symbols-outlined text-[#2e5bff]" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
        Police-Chain
      </Link>
      <div className="hidden md:flex items-center gap-8 font-['Inter'] font-bold tracking-tight">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/file-ir">File FIR</NavLink>
        <NavLink to="/verify">Verify Case</NavLink>
      </div>
      <div className="flex items-center gap-4">
        {isConnected ? (
          <div className="flex items-center gap-3">
            <span className="bg-[#00dce5]/10 text-[#00dce5] px-4 py-2 rounded-full text-sm font-bold border border-[#00dce5]/25 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
            <button onClick={disconnect} className="text-[#8e90a2] border border-[#434656] px-3 py-2 rounded-lg text-xs font-bold hover:border-[#ffb4ab] hover:text-[#ffb4ab] transition-colors">
              Disconnect
            </button>
          </div>
        ) : (
          <button onClick={connect} className="primary-gradient text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 active:scale-95 transition-transform hover:shadow-[0_0_20px_rgba(46,91,255,0.3)]">
            <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
            Connect Wallet
          </button>
        )}
      </div>
    </nav>
  );
};

const AppLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1 pt-28 pb-20 px-6 max-w-7xl mx-auto w-full">
      {children}
    </main>
    <footer className="flex flex-col items-center justify-center gap-4 w-full bg-[#0a0e1a] py-12 border-t border-[#434656]/15">
      <div className="text-lg font-bold text-[#b8c3ff] font-['Inter'] tracking-widest uppercase">
        Police-Chain — Secured by Blockchain
      </div>
      <div className="flex gap-8">
        <a className="text-[#c4c5d9] hover:text-[#2e5bff] transition-colors text-sm font-['Inter'] tracking-widest uppercase cursor-pointer" href="#">Terms of Service</a>
        <a className="text-[#c4c5d9] hover:text-[#2e5bff] transition-colors text-sm font-['Inter'] tracking-widest uppercase cursor-pointer" href="#">Privacy Policy</a>
        <a className="text-[#c4c5d9] hover:text-[#2e5bff] transition-colors text-sm font-['Inter'] tracking-widest uppercase cursor-pointer" href="#">Blockchain Explorer</a>
      </div>
      <div className="text-[#c4c5d9] text-[10px] mt-4 opacity-50 uppercase tracking-tighter">
        © 2026 Police-Chain Department of Digital Justice
      </div>
    </footer>
  </div>
);

const App = () => {
  return (
    <WalletProvider>
      <Router>
        <Routes>
          {/* Landing page — standalone, no shared navbar */}
          <Route path="/" element={<LandingPage />} />
          {/* App pages — shared navbar + footer */}
          <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
          <Route path="/file-ir" element={<AppLayout><FileIR /></AppLayout>} />
          <Route path="/verify" element={<AppLayout><VerifyCase /></AppLayout>} />
        </Routes>
      </Router>
    </WalletProvider>
  );
};

export default App;
