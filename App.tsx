
import React, { useState, useEffect, useCallback } from 'react';
import { Participant, DrawResult, AppState } from './types';
import { performDraw } from './utils/drawLogic';
import ResultsView from './components/ResultsView';

// Fixed list of participants for the 705 Mentor Group
const FIXED_PARTICIPANTS: Participant[] = [
  { id: '1', name: 'Dido' },
  { id: '2', name: '小顾' },
  { id: '3', name: '祖哥' },
  { id: '4', name: '雅雯' }
];

const App: React.FC = () => {
  const [results, setResults] = useState<DrawResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(true);

  // Initialize the draw instantly.
  const initDraw = useCallback(() => {
    setIsProcessing(true);
    // Deterministic logic ensures global stability without a database.
    const stableResults = performDraw(FIXED_PARTICIPANTS);
    setResults(stableResults);
    
    // Smooth entrance transition
    setTimeout(() => setIsProcessing(false), 600);
  }, []);

  useEffect(() => {
    initDraw();
  }, [initDraw]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
      <header className="text-center mb-10">
        <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold tracking-[0.2em] uppercase">
          Mentor Group 705
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight">
          评语互审抽签
        </h1>
      </header>

      <main className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-200/20 overflow-hidden min-h-[550px] flex flex-col border border-slate-100">
        {isProcessing ? (
          <div className="flex-1 flex flex-col items-center justify-center p-12">
            <div className="relative w-12 h-12 mb-6">
              <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h2 className="text-lg font-bold text-slate-800">正在开启系统...</h2>
            <p className="text-slate-400 mt-1 text-xs font-medium">无需登录 • 即刻开始</p>
          </div>
        ) : (
          <ResultsView 
            results={results} 
            onReset={initDraw}
          />
        )}
      </main>

      <footer className="mt-12 text-center">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
          Deterministic Fair Draw System
        </p>
      </footer>
    </div>
  );
};

export default App;
