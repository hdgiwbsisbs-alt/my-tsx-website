
import React from 'react';
import { INITIAL_WINNERS } from '../constants';

const Winners: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-orbitron text-4xl font-black mb-4">HALL OF <span className="text-blue-500">FAME</span></h1>
          <p className="text-slate-400">Join our growing community of happy winners worldwide.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {INITIAL_WINNERS.map((winner) => (
            <div key={winner.id} className="winner-card p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col items-center text-center transform transition-transform hover:-translate-y-2">
              <div className="relative mb-6">
                <img 
                  src={winner.avatar} 
                  alt={winner.name} 
                  className="w-24 h-24 rounded-full border-4 border-blue-500 p-1"
                />
                <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-slate-900 w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-slate-900">
                  <i className="fas fa-crown"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{winner.name}</h3>
              <p className="text-sm text-slate-500 mb-4">{winner.location}</p>
              
              <div className="w-full py-3 rounded-xl bg-blue-600/10 text-blue-400 font-bold mb-4">
                WON: {winner.prize}
              </div>
              
              <div className="flex items-center justify-between w-full text-xs text-slate-500">
                <span className="flex items-center gap-1"><i className="fas fa-clock"></i> {winner.date}</span>
                <span className="flex items-center gap-1 text-green-500"><i className="fas fa-circle-check"></i> Verified</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900/50 rounded-3xl p-8 md:p-12 border border-slate-800">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <i className="fas fa-history text-blue-500"></i> RECENT ACTIVITY
          </h2>
          <div className="space-y-6">
            {[
              { user: 'Ali R.', action: 'just spun the wheel', time: '12s ago', status: 'online' },
              { user: 'Maya K.', action: 'won 500 bonus coins', time: '1m ago', status: 'online' },
              { user: 'John D.', action: 'claimed an iPhone 16 Pro', time: '5m ago', status: 'offline' },
              { user: 'Fatima H.', action: 'joined the community', time: '8m ago', status: 'online' }
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between py-4 border-b border-slate-800 last:border-0">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${activity.status === 'online' ? 'bg-green-500' : 'bg-slate-600'}`}></div>
                  <div>
                    <span className="font-bold text-white mr-2">{activity.user}</span>
                    <span className="text-slate-400">{activity.action}</span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Winners;
