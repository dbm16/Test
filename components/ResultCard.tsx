import React, { useState } from 'react';
import { KnowledgeResponse } from '../types';
import { Lightbulb, GraduationCap, CheckCircle, XCircle, Info } from 'lucide-react';

interface ResultCardProps {
  data: KnowledgeResponse;
}

export const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
  };

  const isCorrect = selectedOption === data.quiz.correctAnswerIndex;

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        {/* Header Gradient */}
        <div className="bg-gradient-to-r from-brand-500 to-indigo-600 p-6 text-white">
          <h2 className="text-3xl font-bold mb-2">{data.title}</h2>
          <p className="text-brand-100 text-lg leading-relaxed opacity-90">
            {data.summary}
          </p>
        </div>

        <div className="p-6 space-y-8">
          {/* Facts Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-600 font-bold text-lg">
              <Lightbulb className="w-5 h-5" />
              <h3>הידעת?</h3>
            </div>
            <div className="grid gap-3">
              {data.facts.map((fact, idx) => (
                <div key={idx} className="flex gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="font-bold text-brand-400 text-lg">#{idx + 1}</span>
                  <p className="text-slate-700">{fact}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quiz Section */}
          <div className="pt-6 border-t border-slate-100">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg mb-4">
              <GraduationCap className="w-5 h-5" />
              <h3>בחן את עצמך</h3>
            </div>
            
            <div className="bg-indigo-50/50 rounded-2xl p-5">
              <p className="text-lg font-medium text-slate-800 mb-4">{data.quiz.question}</p>
              
              <div className="grid gap-3">
                {data.quiz.options.map((option, idx) => {
                  let buttonStyle = "bg-white hover:bg-indigo-50 border-slate-200 text-slate-700";
                  let icon = null;

                  if (showResult) {
                    if (idx === data.quiz.correctAnswerIndex) {
                      buttonStyle = "bg-green-100 border-green-300 text-green-800 ring-1 ring-green-500";
                      icon = <CheckCircle className="w-5 h-5 text-green-600 ml-2" />;
                    } else if (idx === selectedOption) {
                      buttonStyle = "bg-red-100 border-red-300 text-red-800 ring-1 ring-red-500";
                      icon = <XCircle className="w-5 h-5 text-red-600 ml-2" />;
                    } else {
                      buttonStyle = "bg-white opacity-50 border-slate-100 text-slate-400";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(idx)}
                      disabled={showResult}
                      className={`w-full text-right p-4 rounded-xl border-2 transition-all flex items-center justify-between ${buttonStyle}`}
                    >
                      <span>{option}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>
              
              {showResult && (
                <div className={`mt-4 text-center p-3 rounded-lg font-medium ${isCorrect ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}>
                  {isCorrect ? 'כל הכבוד! תשובה נכונה 🎉' : 'לא נורא, נסה שוב בפעם הבאה!'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};