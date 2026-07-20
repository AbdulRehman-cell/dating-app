import React from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './pages/Home';
import MemberDetails from './pages/MemberDetails';
import WinksInbox from './pages/WinksInbox';
import AdminPanel from './pages/AdminPanel';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Premium Navigation Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-amber-900/40 shadow-lg shadow-amber-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand/Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 p-[1.5px] shadow-lg shadow-amber-500/20">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                <span className="text-amber-400 font-serif text-xl font-black tracking-widest group-hover:scale-110 transition-transform duration-300">A</span>
              </div>
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-wider bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
                AURELIA
              </span>
              <span className="block text-[9px] tracking-[0.25em] text-amber-500/70 font-mono -mt-1 font-bold">
                ELITE CLUB
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-4">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 ${
                  isActive 
                    ? 'text-amber-300 bg-amber-500/10 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.05)]' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border border-transparent'
                }`
              }
            >
              Curated Gallery
            </NavLink>
            
            <NavLink 
              to="/inbox" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 ${
                  isActive 
                    ? 'text-amber-300 bg-amber-500/10 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.05)]' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border border-transparent'
                }`
              }
            >
              Winks & Connections
            </NavLink>

            <NavLink 
              to="/admin" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg text-xs sm:text-sm font-mono tracking-wider transition-all duration-300 ${
                  isActive 
                    ? 'text-amber-300 bg-amber-500/10 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.05)]' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900/50 border border-transparent'
                }`
              }
            >
              [ Concierge ]
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/member/:id" element={<MemberDetails />} />
          <Route path="/inbox" element={<WinksInbox />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </main>

      {/* Exquisite Footer */}
      <footer className="bg-slate-950 border-t border-amber-950/60 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="font-serif text-md font-semibold tracking-widest text-amber-400">
                  AURELIA DATING
                </span>
              </div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto md:mx-0">
                The world’s most refined high-society network for sophisticated souls seeking profound alignments.
              </p>
            </div>

            <div className="flex justify-center gap-6 text-xs text-amber-500/60 font-serif tracking-widest">
              <span className="hover:text-amber-400 cursor-default transition-colors">DISCRETION</span>
              <span className="hover:text-amber-400 cursor-default transition-colors">OPULENCE</span>
              <span className="hover:text-amber-400 cursor-default transition-colors">ALIGNMENT</span>
            </div>

            <div className="text-center md:text-right">
              <p className="text-xs text-slate-500">
                &copy; {new Date().getFullYear()} Aurelia Club Inc. All rights reserved.
              </p>
              <p className="text-[10px] text-amber-600/50 mt-1 font-mono">
                BY INVITATION ONLY • SECURE 256-BIT ENCRYPTION
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}