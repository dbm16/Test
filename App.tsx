import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { ResultCard } from './components/ResultCard';
import { generateKnowledge } from './services/geminiService';
import { KnowledgeResponse, LoadingState } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [data, setData] = useState<KnowledgeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (topic: string) => {
    setLoadingState(LoadingState.LOADING);
    setError(null);
    setData(null);

    try {
      const result = await generateKnowledge(topic);
      setData(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("אופס! משהו השתבש ביצירת התוכן. אנא נסו שוב, אולי עם ניסוח אחר.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <Header />
      
      <main className="flex-grow w-full container mx-auto px-4 pb-12">
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <p className="text-slate-600 text-lg">
            הבינה המלאכותית שתלמד אותך משהו חדש על כל נושא שבעולם.
            <br/>
            <span className="text-sm text-slate-400">מבוסס על Gemini 2.5 Flash</span>
          </p>
        </div>

        <InputSection onSearch={handleSearch} isLoading={loadingState === LoadingState.LOADING} />

        <div className="mt-8 min-h-[400px]">
          {loadingState === LoadingState.LOADING && (
            <div className="flex flex-col items-center justify-center space-y-4 py-20 animate-pulse">
              <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
              <p className="text-brand-600 font-medium animate-bounce">מכין את הידע שלך...</p>
            </div>
          )}

          {loadingState === LoadingState.ERROR && (
            <div className="w-full max-w-md mx-auto bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-3 text-red-700">
              <AlertCircle className="w-6 h-6 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {loadingState === LoadingState.SUCCESS && data && (
            <ResultCard data={data} />
          )}

          {loadingState === LoadingState.IDLE && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto opacity-60 mt-12">
              {['היסטוריה של השוקולד', 'איך עובד מנוע סילון?', 'בעלי חיים במעמקי הים'].map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => handleSearch(suggestion)}
                  className="bg-white p-4 rounded-xl border border-slate-200 text-slate-500 hover:text-brand-600 hover:border-brand-300 hover:shadow-md transition-all text-sm font-medium"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
      </main>
      
      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Yeda Spark. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;