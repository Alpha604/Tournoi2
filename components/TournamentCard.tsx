
import React from 'react';
import { Tournament } from '../types';

interface TournamentCardProps {
  tournament: Tournament;
  onClick: (t: Tournament) => void;
}

const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, onClick }) => {
  const getStatusBadge = () => {
    switch (tournament.status) {
      case 'ongoing':
        return <span className="bg-rose-500/20 text-rose-500 border border-rose-500/30 px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">En Cours</span>;
      case 'completed':
        return <span className="bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Terminé</span>;
      case 'en-attente':
      case 'upcoming':
      default:
        return <span className="bg-cyan-500/20 text-cyan-500 border border-cyan-500/30 px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider">À Venir</span>;
    }
  };

  return (
    <div 
      onClick={() => onClick(tournament)}
      className="group relative overflow-hidden rounded-2xl glass-panel cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-slate-700/50 hover:border-cyan-500/50"
    >
      {/* Background Image with Overlay */}
      <div className="h-48 overflow-hidden relative">
        <img 
          src={tournament.image || `https://picsum.photos/seed/${tournament.id}/800/400`} 
          alt={tournament.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-4 left-4 flex gap-2 items-center">
          {getStatusBadge()}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <p className="text-cyan-400 font-rajdhani font-semibold text-sm uppercase tracking-widest">
            {tournament.game}
          </p>
          <span className="text-slate-400 text-xs">#{tournament.id}</span>
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
          {tournament.title}
        </h3>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-slate-300 text-sm">
            <i className="fa-solid fa-calendar-day w-6 text-slate-500"></i>
            <span>{tournament.date}</span>
          </div>
          <div className="flex items-center text-slate-300 text-sm">
            <i className="fa-solid fa-users w-6 text-slate-500"></i>
            <span>{tournament.participants} Participants</span>
          </div>
          <div className="flex items-center text-slate-300 text-sm">
            <i className="fa-solid fa-location-dot w-6 text-slate-500"></i>
            <span>{tournament.location}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-700 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">Vainqueur / Status</span>
            <span className="text-white font-medium text-sm">{tournament.winner}</span>
          </div>
          <button className="bg-slate-800 p-2 rounded-lg group-hover:bg-cyan-600 transition-colors">
            <i className="fa-solid fa-arrow-right-long text-white"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TournamentCard;
