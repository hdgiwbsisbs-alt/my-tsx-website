import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home.tsx';
import Game from './pages/Game.tsx';
import Winners from './pages/Winners.tsx';
import Rewards from './pages/Rewards.tsx';
import Claim from './pages/Claim.tsx';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', icon: 'fa-home', label: 'Home' },
    { path: '/game', icon: 'fa-dharmachakra', label: 'Spin' },
    { path: '/winners', icon: 'fa-trophy', label: 'Winners' },
    { path: '/rewards', icon: 'fa-gift', label: 'Rewards' }
  ];

  return (
    <>
      <nav className="hidden md:block fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 z-[100]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-blue-600 p-2.5 rounded-xl group-hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20 group-hover:rotate-12">
              <i className="fas fa-mobile-screen-button text-white text-xl"></i>
            </div>
            <span className="font-orbitron font-black text-2xl tracking-tighter text-white">
              MOBILE<span className="text-blue-500">SPIN</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path} 
                className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all relative group ${
                  isActive(item.path) ? 'text-blue-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive(item.path) && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <div className="h-10 w-[1px] bg-slate-800"></div>
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl px-5 py-2 flex items-center gap-3">
              <i className="fas fa-coins text-yellow-500 text-lg"></i>
              <span className="font-orbitron font-bold text-white">2,500</span>
            </div>
          </div>
        </div>
      </nav>

      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-slate-950/95 backdrop-blur-2xl border-t border-slate-800/50 z-[100] pb-safe">
        <div className="flex justify-around items-end h-20 px-2">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link 
                key={item.path}
                to={item.path} 
                className={`flex flex-col items-center justify-center w-full transition-all relative ${
                  active ? 'text-blue-400 -translate-y-2' : 'text-slate-500'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-1 transition-all ${
                  active ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/40' : 'bg-transparent'
                }`}>
                  <i className={`fas ${item.icon} text-xl`}></i>
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${active ? 'opacity-100' : 'opacity-60'}`}>
                  {item.label}
                </span>
                {active && (
                  <div className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,1)]"></div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>
      
      <div className="md:hidden fixed top-0 left-0 w-full p-4 flex justify-between items-center z-[90] bg-gradient-to-b from-slate-950 to-transparent">
        <span className="font-orbitron font-black text-lg tracking-tighter text-white">
          M<span className="text-blue-500">S</span>
        </span>
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-1.5 flex items-center gap-2">
          <i className="fas fa-coins text-yellow-500 text-sm"></i>
          <span className="font-orbitron font-bold text-sm text-white">2,500</span>
        </div>
      </div>
    </>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 pt-16 pb-32 md:pb-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="lg:col-span-1">
          <h3 className="font-orbitron font-bold text-2xl mb-4">MOBILE<span className="text-blue-500">SPIN</span></h3>
          <p className="text-slate-400 leading-relaxed text-sm">
            Experience the thrill of the ultimate tech giveaway. Spin the wheel to win the latest iPhone 16 Pro, Samsung S24 Ultra, and more premium smartphones.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-4 text-white uppercase tracking-widest text-sm">Navigation</h4>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li><Link to="/" className="hover:text-blue-400 transition-colors">Homepage</Link></li>
            <li><Link to="/game" className="hover:text-blue-400 transition-colors">Spin to Win</Link></li>
            <li><Link to="/winners" className="hover:text-blue-400 transition-colors">Daily Winners</Link></li>
            <li><Link to="/rewards" className="hover:text-blue-400 transition-colors">Prize Catalog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-4 text-white uppercase tracking-widest text-sm">Support</h4>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">How it Works</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-4 text-white uppercase tracking-widest text-sm">Follow Us</h4>
          <div className="flex gap-4">
            {['facebook-f', 'twitter', 'instagram', 'youtube'].map((icon) => (
              <a key={icon} href="#" className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all border border-slate-800">
                <i className={`fab fa-${icon}`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] md:text-xs uppercase tracking-[0.2em]">
        <p>&copy; 2024 MobileSpin Entertainment. All Rights Reserved.</p>
        <p className="flex items-center gap-2">
          <i className="fas fa-shield-halved text-blue-500"></i>
          Secure SSL Encrypted
        </p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
        <Navbar />
        <main className="flex-grow md:pt-20 pb-16 md:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game" element={<Game />} />
            <Route path="/winners" element={<Winners />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/claim" element={<Claim />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;