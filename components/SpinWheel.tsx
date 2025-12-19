import React, { useState, useRef, useEffect } from 'react';
import { MOBILE_PRIZES } from '../constants.tsx';
import { MobilePrize } from '../types.ts';

interface SpinWheelProps {
  onSpinEnd: (prize: MobilePrize) => void;
  isSpinning: boolean;
  setIsSpinning: (state: boolean) => void;
  canSpin: boolean;
}

const SpinWheel: React.FC<SpinWheelProps> = ({ onSpinEnd, isSpinning, setIsSpinning, canSpin }) => {
  const [rotation, setRotation] = useState(0);
  const [loadedImages, setLoadedImages] = useState<{ [key: string]: HTMLImageElement }>({});
  const [wheelSize, setWheelSize] = useState(window.innerWidth < 768 ? 320 : 480);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const segments = MOBILE_PRIZES;
  const numSegments = segments.length;
  const anglePerSegment = 360 / numSegments;

  useEffect(() => {
    const handleResize = () => {
      const newSize = window.innerWidth < 768 ? 320 : window.innerWidth < 1024 ? 400 : 480;
      setWheelSize(newSize);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const imagesToLoad = segments.map(p => ({ id: p.id, src: p.image }));
    let loadedCount = 0;
    const newLoadedImages: { [key: string]: HTMLImageElement } = {};

    imagesToLoad.forEach(imgData => {
      const img = new Image();
      img.src = imgData.src;
      img.crossOrigin = "anonymous";
      img.onload = () => {
        newLoadedImages[imgData.id] = img;
        loadedCount++;
        if (loadedCount === imagesToLoad.length) {
          setLoadedImages(newLoadedImages);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === imagesToLoad.length) {
          setLoadedImages(newLoadedImages);
        }
      };
    });
  }, []);

  useEffect(() => {
    drawWheel();
  }, [loadedImages, wheelSize]);

  const drawWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scale = window.devicePixelRatio || 2;
    canvas.width = wheelSize * scale;
    canvas.height = wheelSize * scale;
    
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);

    const centerX = wheelSize / 2;
    const centerY = wheelSize / 2;
    const radius = wheelSize / 2 - 10;

    segments.forEach((prize, i) => {
      const startAngle = (i * anglePerSegment * Math.PI) / 180;
      const endAngle = ((i + 1) * anglePerSegment * Math.PI) / 180;

      // Draw segment slice
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.fillStyle = i % 2 === 0 ? '#1e293b' : '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + (endAngle - startAngle) / 2);

      // --- Mobile Name ---
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      const fontSize = wheelSize * 0.032; 
      ctx.font = `bold ${fontSize}px Inter`;
      
      // Text Shadow for contrast
      ctx.shadowColor = 'black';
      ctx.shadowBlur = 4;
      ctx.fillText(prize.name, radius - 55, 4);
      ctx.shadowBlur = 0;

      // --- Mobile Image ---
      const img = loadedImages[prize.id];
      if (img) {
        const imgSize = wheelSize * 0.12;
        const imgX = radius - 30; 
        
        ctx.save();
        ctx.beginPath();
        ctx.arc(imgX, 0, imgSize / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, imgX - imgSize / 2, -imgSize / 2, imgSize, imgSize);
        ctx.restore();
        
        // Circular border
        ctx.beginPath();
        ctx.arc(imgX, 0, imgSize / 2, 0, Math.PI * 2);
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.restore();
    });

    // Outer Rim Light Effect
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Center Hub
    const hubRadius = 25; 
    ctx.beginPath();
    ctx.arc(centerX, centerY, hubRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = 'white';
    ctx.font = `900 10px Orbitron`;
    ctx.textAlign = 'center';
    ctx.fillText('WIN', centerX, centerY + 4);
  };

  const spin = () => {
    if (isSpinning || !canSpin) return;
    setIsSpinning(true);
    
    const extraDegrees = Math.floor(Math.random() * 360);
    const spins = 10 + Math.floor(Math.random() * 5); 
    const totalRotation = rotation + (spins * 360) + extraDegrees;
    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const normalizedRotation = (totalRotation % 360);
      const winningIndex = Math.floor((360 - normalizedRotation) / anglePerSegment) % numSegments;
      onSpinEnd(segments[winningIndex]);
    }, 5000);
  };

  return (
    <div className="relative flex flex-col items-center w-full">
      <div className="absolute inset-0 bg-blue-600/10 blur-[100px] rounded-full -z-10"></div>

      {/* Needle */}
      <div className="absolute top-[-35px] left-1/2 -translate-x-1/2 z-20">
        <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[40px] border-t-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,1)]"></div>
      </div>

      {/* Wheel Wrapper */}
      <div 
        className="spin-wheel-shadow rounded-full overflow-hidden transition-transform duration-[5000ms] cubic-bezier(0.15, 0, 0.15, 1) border-4 border-slate-800"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <canvas 
          ref={canvasRef} 
          style={{ width: `${wheelSize}px`, height: `${wheelSize}px` }}
        />
      </div>

      {/* Controls */}
      <div className="mt-12 w-full max-w-xs">
        {!canSpin && !isSpinning ? (
           <div className="text-center p-6 bg-red-500/10 border border-red-500/20 rounded-2xl">
              <p className="text-red-400 font-black uppercase tracking-widest text-sm mb-1">Chance Used!</p>
              <p className="text-slate-400 text-[10px]">Please come back in 24 hours</p>
           </div>
        ) : (
          <button
            onClick={spin}
            disabled={isSpinning}
            className={`w-full py-5 rounded-full font-orbitron font-black text-xl uppercase tracking-[0.2em] transition-all shadow-xl ${
              isSpinning 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-blue-600 text-white hover:bg-blue-500 hover:scale-105 active:scale-95 shadow-blue-900/40'
            }`}
          >
            {isSpinning ? 'SPINNING...' : 'SPIN NOW'}
          </button>
        )}
      </div>
    </div>
  );
};

export default SpinWheel;