
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDailyPrediction } from '../geminiService';

const Home: React.FC = () => {
  const [prediction, setPrediction] = useState('Consulting the tech spirits...');

  useEffect(() => {
    const fetchPrediction = async () => {
      const text = await getDailyPrediction();
      setPrediction(text);
    };
    fetchPrediction();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 py-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent_75%)]"></div>
        <div className="absolute top-1/4 -right-48 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full hidden md:block"></div>
        <div className="absolute bottom-1/4 -left-48 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full hidden md:block"></div>

        <div className="max-w-6xl w-full text-center z-10 mx-auto">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-10 animate-fade-in backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-blue-400">
              International Giveaway • Live
            </span>
          </div>
          
          <h1 className="font-orbitron text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-black mb-8 leading-none tracking-tighter">
            WIN THE <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">NEXT GEN</span>
          </h1>
          
          <p className="text-sm md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            The world's most exciting digital wheel. Spin now for a chance to upgrade your lifestyle with the latest premium mobile technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <Link 
              to="/game" 
              className="w-full sm:w-auto px-12 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-lg tracking-widest transition-all transform hover:scale-105 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] flex items-center justify-center gap-3"
            >
              PLAY NOW
            </Link>
            <Link 
              to="/winners" 
              className="w-full sm:w-auto px-12 py-5 bg-slate-900/50 hover:bg-slate-800 text-white rounded-2xl font-black text-lg tracking-widest transition-all border border-slate-800 flex items-center justify-center gap-3 backdrop-blur-md"
            >
              WINNERS
            </Link>
          </div>

          <div className="mt-20 p-8 rounded-3xl bg-slate-900/30 backdrop-blur-xl border border-white/5 max-w-2xl mx-auto group">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[1px] w-8 bg-blue-500/50"></div>
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em]">AI Oracle Prediction</span>
              <div className="h-[1px] w-8 bg-blue-500/50"></div>
            </div>
            <p className="italic text-lg md:text-xl text-slate-200 font-medium group-hover:text-white transition-colors">
              "{prediction}"
            </p>
          </div>
        </div>
      </section>

      {/* Device Icons Grid for Aesthetic */}
      <section className="py-20 bg-slate-950/50 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {['fa-apple', 'fa-android', 'fa-google', 'fa-microsoft', 'fa-bluetooth', 'fa-wifi'].map((icon) => (
                <div key={icon} className="flex items-center justify-center opacity-20 hover:opacity-50 transition-opacity">
                    <i className={`fab ${icon} text-4xl`}></i>
                </div>
            ))}
        </div>
      </section>

      {/* Premium Tech Showcasing */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="font-orbitron text-3xl md:text-5xl font-black mb-6 uppercase">Current <br /><span className="text-blue-500">Inventory</span></h2>
              <p className="text-slate-400 text-lg">Every device we giveaway is 100% brand new, factory unlocked, and comes with full manufacturer warranty.</p>
            </div>
            <Link to="/rewards" className="px-8 py-3 rounded-full border border-blue-500/30 text-blue-400 font-black tracking-widest uppercase text-xs hover:bg-blue-500 hover:text-white transition-all">
              View Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'iPhone 16 Pro', brand: 'Apple', desc: 'The titanium beast with A18 Pro chip.', icon: 'fa-apple', color: 'blue' },
              { name: 'S24 Ultra', brand: 'Samsung', desc: 'The king of displays and productivity.', icon: 'fa-android', color: 'indigo' },
              { name: 'ROG Phone 8', brand: 'Asus', desc: 'Ultimate gaming power in your hand.', icon: 'fa-gamepad', color: 'red' }
            ].map((prize, idx) => (
              <div key={idx} className="group p-10 rounded-[2.5rem] bg-slate-900/40 border border-slate-800/50 flex flex-col items-start hover:border-blue-500/30 transition-all duration-500">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-8 text-3xl group-hover:bg-blue-600 transition-all duration-500 group-hover:rotate-6">
                  <i className={`fas ${prize.icon}`}></i>
                </div>
                <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">{prize.brand}</div>
                <h3 className="text-3xl font-bold mb-4">{prize.name}</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">{prize.desc}</p>
                <div className="mt-auto flex items-center gap-3 text-xs font-black tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity text-blue-400">
                  Ready to win <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
