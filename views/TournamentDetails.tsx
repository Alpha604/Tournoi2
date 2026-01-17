
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TOURNAMENTS } from '../constants';

const TournamentDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'bracket' | 'participants'>('bracket');
  
  const tournament = TOURNAMENTS.find(t => t.id === Number(id));

  if (!tournament) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-bold mb-4">Tournoi non trouvé</h2>
        <button onClick={() => navigate('/')} className="text-cyan-400 hover:underline">Retour au catalogue</button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Header */}
      <div className="relative h-[300px] w-full">
        <img 
          src={tournament.image || `https://picsum.photos/seed/${tournament.id}/1200/400`} 
          className="w-full h-full object-cover"
          alt={tournament.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 sm:p-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-4">
              <button 
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider"
              >
                <i className="fa-solid fa-arrow-left"></i> Retour
              </button>
              <h2 className="text-4xl sm:text-6xl font-extrabold text-white font-rajdhani leading-none">
                {tournament.title}
              </h2>
              <div className="flex gap-4 text-slate-300">
                <span className="flex items-center gap-2"><i className="fa-solid fa-gamepad text-cyan-500"></i> {tournament.game}</span>
                <span className="flex items-center gap-2"><i className="fa-solid fa-calendar text-cyan-500"></i> {tournament.date}</span>
              </div>
            </div>
            
            <div className="flex gap-4 mb-4">
              <a 
                href={tournament.tournamentUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg flex items-center gap-2 transition-all"
              >
                <i className="fa-solid fa-external-link"></i> Site Officiel
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Left Section */}
          <div className="flex-grow space-y-8">
            {/* Tabs */}
            <div className="flex gap-6 border-b border-slate-800">
              <button 
                onClick={() => setActiveTab('bracket')}
                className={`pb-4 px-2 text-lg font-bold transition-all relative ${
                  activeTab === 'bracket' ? 'text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Arbre des Matchs
                {activeTab === 'bracket' && <div className="absolute bottom-0 left-0 w-full h-1 bg-cyan-500 rounded-full" />}
              </button>
              <button 
                onClick={() => setActiveTab('participants')}
                className={`pb-4 px-2 text-lg font-bold transition-all relative ${
                  activeTab === 'participants' ? 'text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Liste des Joueurs
                {activeTab === 'participants' && <div className="absolute bottom-0 left-0 w-full h-1 bg-cyan-500 rounded-full" />}
              </button>
            </div>

            {/* Display Area */}
            <div className="min-h-[500px]">
              {activeTab === 'bracket' ? (
                <div className="rounded-2xl overflow-hidden glass-panel border border-white/10 h-[600px]">
                  <iframe 
                    src={tournament.iframeUrl} 
                    className="w-full h-full"
                    frameBorder="0"
                    scrolling="auto"
                    allowTransparency={true}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tournament.participantsList.map((player) => (
                    <div key={player.id} className="glass-panel p-5 rounded-xl border border-white/5 flex items-center justify-between hover:border-cyan-500/30 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-cyan-500">
                          {player.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-white font-bold text-lg">{player.name}</h4>
                          <p className="text-slate-500 text-sm font-medium">{player.rank}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-300 font-rajdhani font-bold text-xl">{player.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
              <h3 className="text-xl font-bold font-rajdhani uppercase tracking-widest text-cyan-400">Détails</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Format</span>
                  <span className="text-white font-bold uppercase">{tournament.type}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Joueurs</span>
                  <span className="text-white font-bold">{tournament.participants}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Prochain Match</span>
                  <span className="text-cyan-400 font-bold">{tournament.next}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Localisation</span>
                  <span className="text-white font-bold">{tournament.location}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-700">
                <p className="text-slate-400 text-sm leading-relaxed">
                  {tournament.description}
                </p>
              </div>
            </div>

            {/* Status Card */}
            <div className="bg-cyan-900/20 p-6 rounded-2xl border border-cyan-500/20 text-center">
              <h4 className="text-cyan-400 font-bold mb-2">Besoin d'aide ?</h4>
              <p className="text-slate-300 text-sm mb-4">Contactez l'arbitre en chef pour toute question réglementaire.</p>
              <button className="w-full bg-cyan-600 py-3 rounded-xl font-bold text-white hover:bg-cyan-500 transition-all">Support Live</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TournamentDetails;
