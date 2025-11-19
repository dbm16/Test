import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface InputSectionProps {
  onSearch: (topic: string) => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSearch(input.trim());
    }
  };

  return (
    <section className="w-full max-w-xl mx-auto px-4 mb-8">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-500 transition-colors">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
          placeholder="על מה בא לך ללמוד היום? (למשל: חורים שחורים, פיצה, מצרים העתיקה...)"
          className="w-full py-4 pr-12 pl-4 bg-white border-2 border-slate-200 rounded-2xl text-lg focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="absolute left-2 top-2 bottom-2 bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 text-white px-6 rounded-xl font-medium transition-all flex items-center justify-center"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            'גלה לי'
          )}
        </button>
      </form>
    </section>
  );
};