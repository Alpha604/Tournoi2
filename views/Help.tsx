
import React from 'react';
import { FAQS } from '../constants';

const Help: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl sm:text-6xl font-black font-rajdhani text-white">CENTRE D'AIDE</h2>
        <p className="text-slate-400 text-lg">Tout ce que vous devez savoir pour profiter pleinement du hub.</p>
      </div>

      <div className="space-y-6">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-cyan-500/20 transition-all group">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-2xl group-hover:bg-cyan-500 group-hover:text-slate-900 transition-all">
                <i className={`fa-solid ${faq.icon}`}></i>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white">{faq.question}</h3>
                <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 glass-panel rounded-3xl p-10 text-center border border-white/10">
        <h3 className="text-2xl font-bold mb-4">Encore des questions ?</h3>
        <p className="text-slate-400 mb-8 max-w-md mx-auto">
          Notre équipe de support e-sport est disponible 24/7 pour vous accompagner dans vos aventures compétitives.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="bg-cyan-600 hover:bg-cyan-500 px-8 py-3 rounded-xl font-bold transition-all">Contacter le Support</a>
          <a href="#" className="bg-slate-800 hover:bg-slate-700 px-8 py-3 rounded-xl font-bold transition-all">Rejoindre le Discord</a>
        </div>
      </div>
    </div>
  );
};

export default Help;
