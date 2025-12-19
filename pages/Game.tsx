import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SpinWheel from '../components/SpinWheel.tsx';
import { MobilePrize } from '../types.ts';
import { getCelebrationMessage } from '../geminiService.ts';

const Game: React.FC = () => {
  const navigate = useNavigate();
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonPrize, setWonPrize] = useState<MobilePrize | null>(null);
  const [aiMessage, setAiMessage] = useState('');
  const [canSpin, setCanSpin] = useState(true);

  useEffect(() => {
    const hasSpun = localStorage.getItem('hasSpunToday');
    if (hasSpun) {
      setCanSpin(false);
    }
  }, []);

  const handleSpinEnd = async (prize: MobilePrize) => {
    setWonPrize(prize);
    localStorage.setItem('hasSpunToday', 'true');
    setCanSpin(false);

    if (prize.brand !== 'Oops') {
      const message = await getCelebrationMessage(prize.name);
      setAiMessage(message);
    } else {
      setAiMessage("Hard luck! Don't worry, you can try again tomorrow.");
    }
  };

  const closeResult = () => {
    setWonPrize(null);
  };

  const handleClaim = () => {
    if (wonPrize) {
      navigate('/claim', { state: { prize: wonPrize } });
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            Win Premium Smartphones
          </div>
          <h1 className="font-orbitron text-4xl font-black mb-4 uppercase tracking-tighter">
            LUCKY <span className="text-blue-500">WHEEL</span>
          </h1>
          <p className="text-slate-400">One spin could get you a brand new iPhone or Samsung!</p>
        </div>

        <div className="flex flex-col items-center">
          <SpinWheel 
            onSpinEnd={handleSpinEnd} 
            isSpinning={isSpinning} 
            setIsSpinning={setIsSpinning} 
            canSpin={canSpin}
          />
        </div>

        {wonPrize && !isSpinning && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center px-4 bg-slate-950/95 backdrop-blur-md">
            <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-[2rem] p-8 text-center shadow-2xl animate-fade-in">
              <div className={`w-32 h-32 mx-auto rounded-2xl overflow-hidden mb-6 border-4 ${
                wonPrize.brand === 'Oops' ? 'border-slate-800' : 'border-blue-500/50'
              }`}>
                 <img src={wonPrize.image} className="w-full h-full object-cover" alt={wonPrize.name} />
              </div>
              
              <h2 className="text-2xl font-orbitron font-black mb-2 uppercase">
                {wonPrize.brand === 'Oops' ? 'SO CLOSE!' : 'YOU WON!'}
              </h2>
              <p className="text-xl font-bold text-white mb-6 uppercase tracking-widest">{wonPrize.name}</p>

              <div className="mb-8 p-4 bg-slate-800/50 rounded-xl">
                <p className="text-slate-300 text-sm italic">"{aiMessage}"</p>
              </div>

              <div className="flex flex-col gap-3">
                {wonPrize.brand !== 'Oops' && (
                  <button 
                    onClick={handleClaim}
                    className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black tracking-widest transition-all shadow-xl shadow-blue-900/40"
                  >
                    CLAIM NOW
                  </button>
                )}
                <button 
                  onClick={closeResult}
                  className="w-full py-4 bg-slate-800 text-slate-400 rounded-xl font-bold hover:text-white transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Game;