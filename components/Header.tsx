import React from 'react';
import { Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 flex justify-center items-center gap-3">
      <div className="bg-gradient-to-tr from-brand-500 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-brand-500/20">
        <Sparkles className="text-white w-6 h-6" />
      </div>
      <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
        ניצוץ <span className="text-brand-600">ידע</span>
      </h1>
    </header>
  );
};