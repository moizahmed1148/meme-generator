import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MemeContext } from '../context/MemeContext';

export default function Navbar({ activeTab, setActiveTab}) {
  const {memeVault,setMemeVault} = useContext(MemeContext)
  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/20">
            🔥
          </div>
          <span className="font-extrabold text-xl text-white tracking-tight">
            Meme<span className="text-indigo-400">Forge</span>
          </span>
        </div>

        {/* Nav Links / Tabs */}
      <nav className="flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/50">

  <NavLink
    to="/meme-studio"
    className={({ isActive }) =>
      `px-4 py-2 cursor-pointer rounded-lg text-sm font-semibold transition-all ${
        isActive
          ? "bg-indigo-600 text-white shadow-md"
          : "text-slate-400 hover:text-white hover:bg-slate-700/50"
      }`
    }
  >
    Studio
  </NavLink>

  <NavLink
    to="/"
    className={({ isActive }) =>
      `px-4 py-2 cursor-pointer rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
        isActive
          ? "bg-indigo-600 text-white shadow-md"
          : "text-slate-400 hover:text-white hover:bg-slate-700/50"
      }`
    }
  >
    <span>Vault</span>

    <span className="bg-slate-900/60 text-indigo-300 text-xs px-2 py-0.5 rounded-full font-bold border border-indigo-500/30">
      {memeVault?.length}
    </span>
  </NavLink>

</nav>
      </div>
    </header>
  );
}