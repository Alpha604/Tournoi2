
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { TOURNAMENTS } from '../constants';
import { TournamentType } from '../types';
import TournamentCard from '../components/TournamentCard';

const Catalog: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<TournamentType>('all');
  const [search, setSearch] = useState('');

  const filteredTournaments = useMemo(() => {
    return TOURNAMENTS.filter(t => {
      const matchesType = filter === 'all' || t.type === filter;
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                            t.game.toLowerCase().includes(search.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [filter, search]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 font-rajdhani">
          ÉVÉNEMENTS <span className="text-cyan-400">LIVE</span>
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl">
          Parcourez les tournois en cours et à venir. Ne manquez aucune action des meilleurs compétiteurs.
        </p>
      </header>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-6 mb-12">
        <div className="relative flex-grow">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
          <input 
            type="text" 
            placeholder="Rechercher un tournoi ou un jeu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
          />
        </div>
        
        <div className="flex gap-2 p-1 bg-slate-800/50 rounded-xl border border-slate-700 overflow-x-auto no-scrollbar">
          {(['all', 'swiss', 'elimination', 'roundrobin'] as TournamentType[]).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-lg text-sm font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                filter === type 
                  ? 'bg-cyan-500 text-slate-900 shadow-lg' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {type === 'all' ? 'Tous' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredTournaments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTournaments.map(tournament => (
            <TournamentCard 
              key={tournament.id} 
              tournament={tournament} 
              onClick={(t) => navigate(`/tournament/${t.id}`)} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">
          <i className="fa-solid fa-ghost text-5xl text-slate-700 mb-4"></i>
          <h3 className="text-xl font-bold text-slate-400">Aucun tournoi trouvé</h3>
          <p className="text-slate-500 mt-2">Essayez d'ajuster vos filtres de recherche.</p>
        </div>
      )}

      {/* Promotional Banner */}
      <div className="mt-20 relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-900 to-cyan-900 p-8 sm:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="relative z-10 space-y-6 text-center md:text-left">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight font-rajdhani">
            VOUS ORGANISEZ UN <br />TOURNOI ?
          </h2>
          <p className="text-white/80 text-lg max-w-md">
            Profitez de nos outils d'administration puissants et d'une visibilité maximale pour votre événement.
          </p>
          <button className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-xl">
            Commencer Maintenant
          </button>
        </div>
        <div className="relative z-10 w-full max-w-sm">
           <img 
            src="https://picsum.photos/seed/esports/600/600" 
            alt="Esports" 
            className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
          />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>
    </div>
  );
};

export default Catalog;
