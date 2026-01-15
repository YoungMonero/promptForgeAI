import React, { useState } from 'react';

const PromptOutput = ({ result, onReset, onSave, isSaved }) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedParams, setCopiedParams] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const copyToClipboard = async (text, isMain) => {
    try {
      await navigator.clipboard.writeText(text);
      if (isMain) {
        setCopiedPrompt(true);
        setTimeout(() => setCopiedPrompt(false), 2000);
      } else {
        setCopiedParams(true);
        setTimeout(() => setCopiedParams(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  const handleSaveClick = () => {
    onSave();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-[fadeIn_0.5s_ease-out]">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
        
        {/* Header */}
        <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-700 flex justify-between items-center flex-wrap gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/50 px-2 py-1 rounded border border-indigo-500/30">
              {result.category}
            </span>
            <h2 className="text-xl font-bold text-white mt-2">{result.title}</h2>
          </div>
          <div className="flex items-center gap-3">
            
            {/* Save Button */}
            <button
              onClick={handleSaveClick}
              disabled={isSaved}
              className={`flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg transition-all border ${
                isSaved || justSaved
                  ? 'bg-emerald-900/20 border-emerald-500/30 text-emerald-400'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-300 hover:text-white'
              }`}
            >
              {isSaved || justSaved ? (
                 <>
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                   Saved
                 </>
              ) : (
                 <>
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
                   Save
                 </>
              )}
            </button>

            <div className="h-6 w-px bg-slate-700"></div>

            <button 
              onClick={onReset}
              className="text-slate-400 hover:text-white text-sm transition-colors flex items-center gap-1.5 px-2 hover:bg-slate-800 rounded py-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              New
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Main Prompt Section */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-slate-400 uppercase tracking-wide">Main Optimized Prompt</label>
              <button
                onClick={() => copyToClipboard(result.mainPrompt, true)}
                className={`text-xs px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 border ${
                  copiedPrompt 
                    ? 'bg-emerald-900/50 border-emerald-500 text-emerald-400' 
                    : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-200'
                }`}
              >
                {copiedPrompt ? (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Copied
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-slate-950 rounded-lg p-5 border border-slate-800 font-mono text-sm leading-relaxed text-indigo-50 selection:bg-indigo-500/30 whitespace-pre-wrap shadow-inner">
                {result.mainPrompt}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Parameters */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-400 uppercase tracking-wide">Parameters / Settings</label>
                <button
                  onClick={() => copyToClipboard(result.parameters, false)}
                  className={`text-xs px-2 py-1 rounded transition-colors flex items-center gap-1 ${copiedParams ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {copiedParams ? (
                      <>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        Copied
                      </>
                  ) : (
                      <>
                         <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                         Copy
                      </>
                  )}
                </button>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 text-sm text-slate-300 font-mono">
                {result.parameters || "No specific parameters suggested."}
              </div>
            </div>

            {/* Tips */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-400 uppercase tracking-wide">Elite Optimization Tips</label>
              <ul className="space-y-2">
                {result.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-400 flex items-center justify-center text-xs font-bold mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptOutput;