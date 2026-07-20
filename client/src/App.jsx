import React from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './pages/Home';
import MemberDetails from './pages/MemberDetails';
import WinksInbox from './pages/WinksInbox';
import AdminPanel from './pages/AdminPanel';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#e2e2e6]">
      <header className="sticky top-0 z-50 premium-glass border-b border-white/5 py-4">
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold font-serif text-white tracking-tighter">
            AURELIA<span className="text-gold">.</span>
          </Link>
          <div className="flex gap-8 items-center text-sm font-medium tracking-wide">
            <NavLink to="/" className={({isActive}) => isActive ? "text-gold" : "hover:text-gold transition"}>Gallery</NavLink>
            <NavLink to="/inbox" className={({isActive}) => isActive ? "text-gold" : "hover:text-gold transition"}>Connections</NavLink>
            <NavLink to="/admin" className={({isActive}) => isActive ? "text-gold" : "hover:text-gold transition"}>Portal</NavLink>
          </div>
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/member/:id" element={<MemberDetails />} />
          <Route path="/inbox" element={<WinksInbox />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </main>
      <footer className="text-center py-12 text-xs text-slate-700 border-t border-white/5">
        &copy; {new Date().getFullYear()} AURELIA CLUB. ALL RIGHTS RESERVED.
      </footer>
    </div>
  );
}
