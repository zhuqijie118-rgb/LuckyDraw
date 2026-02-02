
import React, { useState, useRef } from 'react';
import { generatePairBlessing } from '../services/geminiService';

interface WheelProps {
  participants: { id: string; name: string }[];
  fromName: string;
  targetName: string;
  onSpinEnd: () => void;
  onClose: () => void;
}

const COLORS = [
  '#6366f1', '#a855f7', '#ec4899', '#f43f5e', 
  '#f59e0b', '#10b981', '#06b6d4', '#3b82f6',
  '#8b5cf6', '#d946ef', '#f97316', '#22c55e'
];

const Wheel: React.FC<WheelProps> = ({ participants, fromName, targetName, onSpinEnd, onClose }) => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [liveBlessing, setLiveBlessing] = useState<string>("正在为您求签...");
  const wheelRef = useRef<HTMLDivElement>(null);

  const spinWheel = async () => {
    if (isSpinning || isFinished) return;

    setIsSpinning(true);
    
    // Start fetching the blessing in parallel with the spin
    // This hides the network latency behind the 5s animation
    generatePairBlessing(fromName, targetName).then(blessing => {
      setLiveBlessing(blessing);
    });
    
    const targetIndex = participants.findIndex(p => p.name === targetName);
    const segmentAngle = 360 / participants.length;
    
    // Calculate rotation to land on targetIndex
    const extraRotations = 5 + Math.random() * 2; 
    const targetCenterAngle = (targetIndex * segmentAngle) + (segmentAngle / 2);
    const finalRotation = (extraRotations * 360) - targetCenterAngle;
    
    setRotation(finalRotation);

    setTimeout(() => {
      setIsFinished(true);
      onSpinEnd();
    }, 5000); 
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md">
      <div className="relative mb-8 p-4 bg-slate-100 rounded-full shadow-inner border-4 border-white">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-8 h-10 bg-red-500 shadow-lg" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)' }}></div>
        </div>

        {/* Wheel Container */}
        <div 
          ref={wheelRef}
          className="relative w-80 h-80 rounded-full overflow-hidden shadow-2xl transition-transform duration-[5000ms] cubic-bezier(0.15, 0, 0.15, 1)"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {participants.map((p, i) => {
              const segmentAngle = 360 / participants.length;
              const startAngle = i * segmentAngle;
              const endAngle = (i + 1) * segmentAngle;
              
              const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
              const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
              const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
              const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);
              
              const largeArcFlag = segmentAngle > 180 ? 1 : 0;
              const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

              return (
                <g key={p.id}>
                  <path d={pathData} fill={COLORS[i % COLORS.length]} stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                  <text
                    x="75"
                    y="50"
                    transform={`rotate(${startAngle + segmentAngle / 2} 50 50)`}
                    fill="white"
                    fontSize={participants.length > 10 ? "3" : "4"}
                    fontWeight="bold"
                    textAnchor="middle"
                    className="select-none pointer-events-none"
                  >
                    {p.name}
                  </text>
                </g>
              );
            })}
            <circle cx="50" cy="50" r="4" fill="white" />
          </svg>
        </div>
      </div>

      {!isSpinning && !isFinished && (
        <button
          onClick={spinWheel}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 px-12 rounded-2xl text-xl shadow-xl transform active:scale-95 transition-all"
        >
          点击开始旋转 🎡
        </button>
      )}

      {isFinished && (
        <div className="animate-in fade-in zoom-in duration-500 text-center bg-white p-6 rounded-3xl shadow-xl border border-indigo-50 w-full">
          <div className="mb-4">
            <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase">命中目标</span>
            <div className="text-4xl font-black text-slate-800 mt-1">{targetName}</div>
          </div>
          <div className="bg-indigo-50 p-4 rounded-2xl italic text-indigo-700 text-sm mb-6 border border-indigo-100">
            "{liveBlessing}"
          </div>
          <button
            onClick={onClose}
            className="w-full bg-slate-800 hover:bg-black text-white font-bold py-3 px-6 rounded-xl transition-colors"
          >
            完成并关闭
          </button>
        </div>
      )}

      {isSpinning && !isFinished && (
        <p className="text-indigo-500 font-bold animate-pulse text-lg">命运正在旋转中...</p>
      )}

      <style>{`
        .cubic-bezier { transition-timing-function: cubic-bezier(0.15, 0, 0.15, 1); }
      `}</style>
    </div>
  );
};

export default Wheel;
