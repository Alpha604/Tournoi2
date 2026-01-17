
import React, { useState } from 'react';
import { askTournamentBot } from '../geminiService';
import { TOURNAMENTS } from '../constants';

const AssistantFab: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setResponse('');
    
    const context = JSON.stringify(TOURNAMENTS.map(t => ({ 
      title: t.title, 
      status: t.status, 
      date: t.date, 
      game: t.game 
    })));
    
    const res = await askTournamentBot(query, context);
    setResponse(res);
    setIsLoading(false);
    setQuery('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 glass-panel rounded-2xl shadow-2xl border border-cyan-500/30 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-gradient-to-r from-cyan-600 to-indigo-700 p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-robot text-white text-xl"></i>
              <h3 className="text-white font-bold">Tournament Assistant</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto bg-slate-900/50 space-y-4">
            {!response && !isLoading && (
              <p className="text-slate-400 text-sm text-center mt-10">
                Posez-moi une question sur les tournois, les dates ou les formats !
              </p>
            )}
            {isLoading && (
              <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-500"></div>
              </div>
            )}
            {response && (
              <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                <p className="text-slate-100 text-sm leading-relaxed">{response}</p>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-slate-900 flex gap-2">
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ex: Quel tournoi a lieu en janvier ?"
              className="flex-grow bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-full shadow-lg flex items-center justify-center text-white text-2xl hover:scale-110 transition-transform glow-cyan"
      >
        <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-robot'}`}></i>
      </button>
    </div>
  );
};

export default AssistantFab;
