
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'support',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formState);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormState({ name: '', email: '', subject: 'support', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row gap-20">
      
      {/* Contact Info */}
      <div className="lg:w-1/3 space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-6xl font-black font-rajdhani text-white">REJOIGNEZ LE COMBAT</h2>
          <p className="text-slate-400 text-lg">Un problème technique, une proposition de partenariat ou une demande d'arbitrage ? Nous sommes là.</p>
        </div>

        <div className="space-y-8">
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-cyan-400 text-xl"><i className="fa-solid fa-location-dot"></i></div>
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Siège Social</h4>
              <p className="text-slate-400">123 Rue des Tournois, 75000 Paris</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-rose-400 text-xl"><i className="fa-solid fa-phone"></i></div>
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Téléphone Direct</h4>
              <p className="text-slate-400">+33 1 23 45 67 89</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400 text-xl"><i className="fa-solid fa-envelope"></i></div>
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Email Support</h4>
              <p className="text-slate-400">contact@tournamenthub.pro</p>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-white/5 shadow-2xl">
          <h4 className="font-bold mb-4">Réseaux de Compétition</h4>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-white hover:bg-cyan-600 transition-all text-xl"><i className="fa-brands fa-discord"></i></a>
            <a href="#" className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-white hover:bg-sky-500 transition-all text-xl"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-white hover:bg-blue-600 transition-all text-xl"><i className="fa-brands fa-facebook"></i></a>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="lg:w-2/3">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 shadow-inner">
          {isSubmitted ? (
            <div className="text-center py-20 space-y-6 animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center text-5xl mx-auto border border-emerald-500/30">
                <i className="fa-solid fa-check"></i>
              </div>
              <h3 className="text-3xl font-bold">Message Envoyé !</h3>
              <p className="text-slate-400 max-w-sm mx-auto">Merci de nous avoir contactés. Nos agents e-sport vous répondront dans les plus brefs délais.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-cyan-400 font-bold hover:underline"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold uppercase tracking-widest ml-1">Nom Complet</label>
                  <input 
                    required
                    type="text" 
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="John 'Sniper' Doe"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold uppercase tracking-widest ml-1">Email</label>
                  <input 
                    required
                    type="email" 
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-bold uppercase tracking-widest ml-1">Objet</label>
                <select 
                  value={formState.subject}
                  onChange={(e) => setFormState({...formState, subject: e.target.value})}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                >
                  <option value="support">Support technique</option>
                  <option value="partnership">Partenariat e-sport</option>
                  <option value="arbitration">Demande d'arbitrage</option>
                  <option value="billing">Facturation</option>
                  <option value="other">Autre demande</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-bold uppercase tracking-widest ml-1">Votre Message</label>
                <textarea 
                  required
                  rows={6}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="Décrivez votre demande en détail..."
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-cyan-600 to-indigo-700 hover:from-cyan-500 hover:to-indigo-600 text-white font-black uppercase tracking-[0.2em] py-5 rounded-2xl shadow-xl hover:shadow-cyan-500/20 transition-all active:scale-95"
              >
                Lancer la Communication
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
