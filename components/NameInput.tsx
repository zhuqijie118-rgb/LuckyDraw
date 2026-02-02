
import React, { useState } from 'react';
import { Participant } from '../types';

interface Props {
  participants: Participant[];
  onAdd: (name: string) => void;
  onRemove: (id: string) => void;
  onStart: () => void;
}

const NameInput: React.FC<Props> = ({ participants, onAdd, onRemove, onStart }) => {
  const [currentName, setCurrentName] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentName.trim()) {
      onAdd(currentName);
      setCurrentName('');
    }
  };

  return (
    <div className="p-8 flex-1 flex flex-col">
      <div className="mb-8">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          输入参与者姓名 (按回车添加)
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={currentName}
            onChange={(e) => setCurrentName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="例如: 张三"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          <button
            onClick={() => {
              if (currentName.trim()) {
                onAdd(currentName);
                setCurrentName('');
              }
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-colors"
          >
            添加
          </button>
        </div>
      </div>

      <div className="flex-1">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800">
            当前列表 ({participants.length})
          </h3>
          {participants.length >= 2 && (
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full font-medium">
              准备绪
            </span>
          )}
        </div>
        
        {participants.length === 0 ? (
          <div className="border-2 border-dashed border-slate-100 rounded-2xl h-40 flex flex-col items-center justify-center text-slate-300">
            <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p>还没有添加任何人哦</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto max-h-64 pr-2 custom-scrollbar">
            {participants.map((p) => (
              <div 
                key={p.id} 
                className="group flex justify-between items-center bg-slate-50 hover:bg-slate-100 p-3 rounded-xl border border-slate-100 transition-all"
              >
                <span className="truncate font-medium text-slate-700">{p.name}</span>
                <button 
                  onClick={() => onRemove(p.id)}
                  className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 flex justify-center">
        <button
          disabled={participants.length < 2}
          onClick={onStart}
          className={`
            px-12 py-4 rounded-2xl font-black text-lg shadow-lg transform transition-all active:scale-95
            ${participants.length >= 2 
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-indigo-200 cursor-pointer' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
          `}
        >
          开始抽签 🚀
        </button>
      </div>
    </div>
  );
};

export default NameInput;
