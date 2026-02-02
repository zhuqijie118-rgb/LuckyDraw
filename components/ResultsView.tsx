
import React, { useState, useMemo, useEffect } from 'react';
import { DrawResult, Participant } from '../types';
import Wheel from './Wheel';

interface Props {
  results: DrawResult[];
  onReset: () => void;
}

const STORAGE_KEY = '705_lottery_completed_v1';

const ResultsView: React.FC<Props> = ({ results, onReset }) => {
  const [activeUser, setActiveUser] = useState<Participant | null>(null);
  const [completedUsers, setCompletedUsers] = useState<Set<string>>(new Set());
  const [showWheel, setShowWheel] = useState(false);
  const [drawOutput, setDrawOutput] = useState<DrawResult | null>(null);

  // Load completed users from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompletedUsers(new Set(parsed));
        }
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }
  }, []);

  // Save to local storage whenever progress changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedUsers)));
  }, [completedUsers]);

  const participants = useMemo(() => results.map(r => r.from), [results]);

  const handleUserSelect = (user: Participant) => {
    const result = results.find(r => r.from.id === user.id);
    if (result) {
      setActiveUser(user);
      setDrawOutput(result);
      setShowWheel(true);
    }
  };

  const handleSpinEnd = () => {
    if (activeUser) {
      setCompletedUsers(prev => {
        const next = new Set(prev);
        next.add(activeUser.id);
        return next;
      });
    }
  };

  const closeWheel = () => {
    setShowWheel(false);
    setActiveUser(null);
    setDrawOutput(null);
  };

  return (
    <div className="p-8 flex-1 flex flex-col items-center">
      {!showWheel ? (
        <div className="w-full max-w-2xl">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-800">轮到谁抽签了？</h2>
              <p className="text-slate-500 mt-2">请点击你的名字开始转盘抽签</p>
            </div>
            {/* Reset hidden to prevent accidental re-rolls of deterministic logic */}
            <div className="text-xs text-slate-300 font-mono select-none">ID: 705-STABLE</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 gap-6">
            {participants.map((p) => {
              const isDone = completedUsers.has(p.id);
              return (
                <button
                  key={p.id}
                  disabled={isDone}
                  onClick={() => handleUserSelect(p)}
                  className={`
                    relative p-8 rounded-3xl border-4 transition-all transform active:scale-95
                    ${isDone 
                      ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed grayscale' 
                      : 'bg-white border-indigo-100 text-slate-700 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 shadow-sm'}
                  `}
                >
                  <span className="font-black text-2xl">{p.name}</span>
                  {isDone && (
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white rounded-full p-1 shadow-lg border-4 border-white">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          
          <div className="mt-12 p-8 bg-indigo-50 rounded-3xl border-2 border-indigo-100 flex items-center gap-6">
            <div className="text-4xl">🎁</div>
            <p className="text-base text-indigo-900 leading-relaxed font-semibold">
              每位导师仅有一次抽签机会。抽签结果已锁定，每个人都会抽到一个互不重复的对象，且不会抽到自己。
            </p>
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-slate-800">
              嗨，<span className="text-indigo-600">{activeUser?.name}</span>
            </h2>
            <p className="text-slate-500">看看你的评审对象是谁...</p>
          </div>

          <Wheel 
            participants={participants} 
            fromName={activeUser?.name || ''}
            targetName={drawOutput?.to.name || ''} 
            onSpinEnd={handleSpinEnd}
            onClose={closeWheel}
          />
        </div>
      )}
    </div>
  );
};

export default ResultsView;
