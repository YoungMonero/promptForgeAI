import React, { useState } from 'react';


const ClarificationForm = ({ questions, onSubmit, onSkip, isGenerating }) => {
  const [answers, setAnswers] = useState(new Array(questions.length).fill(''));

  const handleAnswerChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(answers);
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-[fadeIn_0.5s_ease-out] z-30 relative">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/10 ring-1 ring-white/10">
        
        {/* Header */}
        <div className="bg-slate-800/50 px-8 py-6 border-b border-slate-700">
           <div className="flex items-center gap-3 mb-2">
             <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
             </div>
             <h2 className="text-xl font-bold text-white">Refining Your Vision</h2>
           </div>
           <p className="text-slate-400 text-sm ml-12">
             The AI needs a few details to engineer the perfect prompt.
           </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {questions.map((q, idx) => (
            <div key={idx} className="space-y-2 group">
              <label className="block text-sm font-medium text-slate-300 group-focus-within:text-indigo-400 transition-colors">
                <span className="text-slate-600 font-mono mr-2">0{idx + 1} //</span> 
                {q}
              </label>
              <input
                type="text"
                value={answers[idx]}
                onChange={(e) => handleAnswerChange(idx, e.target.value)}
                placeholder="Optional - press Enter to skip"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                autoFocus={idx === 0}
              />
            </div>
          ))}

          <div className="pt-4 flex items-center justify-between border-t border-slate-800/50 mt-8">
            <button
              type="button"
              onClick={onSkip}
              className="text-slate-500 hover:text-slate-300 text-sm font-medium px-4 py-2 rounded transition-colors"
            >
              Skip & Generate Basic Prompt
            </button>
            
            <button
              type="submit"
              disabled={isGenerating}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm text-white shadow-lg transition-all
                ${isGenerating 
                  ? 'bg-slate-700 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-indigo-500/25 hover:shadow-indigo-500/40 translate-y-0 hover:-translate-y-0.5'}
              `}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Finalizing...
                </>
              ) : (
                <>
                  Generate Optimized Prompt
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClarificationForm;