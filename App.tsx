
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Catalog from './views/Catalog';
import Help from './views/Help';
import Contact from './views/Contact';
import TournamentDetails from './views/TournamentDetails';
import AssistantFab from './components/AssistantFab';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 sm:px-10 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center text-slate-900 text-xl font-black group-hover:rotate-12 transition-transform">
          T
        </div>
        <h1 className="font-rajdhani text-2xl font-bold tracking-tighter text-white hidden sm:block">
          TOURNAMENT<span className="text-cyan-400">HUB</span>
        </h1>
      </Link>
      
      <div className="flex gap-2 sm:gap-6 items-center">
        {[
          { path: '/', label: 'Catalogue', icon: 'fa-trophy' },
          { path: '/help', label: 'Aide', icon: 'fa-circle-question' },
          { path: '/contact', label: 'Contact', icon: 'fa-envelope' }
        ].map((link) => (
          <Link 
            key={link.path}
            to={link.path} 
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm sm:text-base font-medium ${
              isActive(link.path) 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${link.icon}`}></i>
            <span className="hidden xs:inline">{link.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="mt-20 border-t border-slate-800 bg-slate-950/50 py-12 px-6 sm:px-10">
    <div className="max-width-1400 mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-slate-900 font-bold">TH</div>
          <h2 className="font-rajdhani text-xl font-bold">Tournament Hub Pro</h2>
        </div>
        <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
          La plateforme ultime pour les compétiteurs exigeants. Suivez, organisez et brillez sur la scène compétitive.
        </p>
      </div>
      <div>
        <h3 className="font-bold mb-4">Navigation</h3>
        <ul className="space-y-2 text-slate-400 text-sm">
          <li><Link to="/" className="hover:text-cyan-400">Catalogue de tournois</Link></li>
          <li><Link to="/help" className="hover:text-cyan-400">Centre d'assistance</Link></li>
          <li><Link to="/contact" className="hover:text-cyan-400">Devenir partenaire</Link></li>
        </ul>
      </div>
      <div>
        <h3 className="font-bold mb-4">Suivez-nous</h3>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-cyan-600 transition-colors">
            <i className="fa-brands fa-discord"></i>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-sky-500 transition-colors">
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-red-600 transition-colors">
            <i className="fa-brands fa-youtube"></i>
          </a>
        </div>
      </div>
    </div>
    <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
      &copy; 2026 Tournament Hub Pro. Développé avec passion pour l'e-sport.
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col selection:bg-cyan-500 selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Catalog />} />
            <Route path="/help" element={<Help />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/tournament/:id" element={<TournamentDetails />} />
          </Routes>
        </main>
        <Footer />
        <AssistantFab />
      </div>
    </HashRouter>
  );
};

export default App;
