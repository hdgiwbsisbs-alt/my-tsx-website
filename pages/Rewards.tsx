
import React from 'react';
import { MOBILE_PRIZES } from '../constants';

const Rewards: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-orbitron text-4xl font-black mb-4">PRIZE <span className="text-blue-500">CATALOG</span></h1>
          <p className="text-slate-400">Discover the cutting-edge devices you can win today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MOBILE_PRIZES.filter(p => p.brand !== 'Oops').map((prize) => (
            <div key={prize.id} className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 flex flex-col md:flex-row group transition-all hover:border-blue-500/50">
              <div className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden bg-slate-800">
                <img 
                  src={prize.image} 
                  alt={prize.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col justify-center w-full md:w-3/5">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    prize.rarity === 'Legendary' ? 'bg-yellow-500/10 text-yellow-500' :
                    prize.rarity === 'Epic' ? 'bg-purple-500/10 text-purple-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    {prize.rarity}
                  </span>
                  <span className="text-slate-500 text-xs font-bold uppercase">{prize.brand}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{prize.name}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  The absolute peak of mobile technology. Features cutting-edge processor, 
                  professional-grade cameras, and all-day battery life. Includes 1-year global warranty.
                </p>
                <div className="flex items-center gap-4">
                  <div className="text-xs text-slate-500 font-bold">
                    <i className="fas fa-star text-yellow-500"></i> Win Probability: {prize.rarity === 'Legendary' ? '1%' : prize.rarity === 'Epic' ? '5%' : '15%'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-3xl bg-blue-600/10 border border-blue-500/20 text-center">
          <h2 className="text-2xl font-bold mb-4">WANT TO INCREASE YOUR CHANCES?</h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Invite friends to join MobileSpin and get 500 bonus coins for every successful referral! 
            The more you spin, the higher your luck rating grows.
          </p>
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all transform hover:scale-105">
            INVITE FRIENDS
          </button>
        </div>
      </div>
    </div>
  );
};

export default Rewards;
