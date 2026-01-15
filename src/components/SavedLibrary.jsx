import React from 'react';

const SavedLibrary = ({ items, onDelete, onSelect }) => {
  if (items.length === 0) return null;

  return (
    <div className="w-full max-w-6xl mx-auto mt-24 px-4 animate-[fadeIn_0.6s_ease-out]">
      <div className="flex items-center gap-4 mb-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          Prompt Library
        </h3>
        <div className="h-px flex-grow bg-slate-800"></div>
        <span className="text-xs text-slate-500 font-mono">{items.length} SAVED</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group relative bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-900/20 cursor-pointer overflow-hidden flex flex-col h-full"
          >
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-500/20">
                    {item.category.split(' ')[0]}
                  </span>
                  {item.hasImageContext && (
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800/50 px-2 py-0.5 rounded border border-slate-700/50 flex items-center gap-1" title="Used Image Reference">
                       <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                       IMG
                    </span>
                  )}
                </div>
                <button
                  onClick={(e) => onDelete(item.id, e)}
                  className="text-slate-600 hover:text-red-400 transition-colors p-1.5 hover:bg-slate-800 rounded-md -mr-1 -mt-1 group/delete"
                  title="Delete"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
              </div>

              <h4 className="text-slate-200 font-semibold mb-2 line-clamp-1 group-hover:text-indigo-300 transition-colors">
                {item.title}
              </h4>
              
              <p className="text-xs text-slate-500 font-mono mb-4 line-clamp-3 leading-relaxed">
                {item.mainPrompt}
              </p>

              <div className="flex justify-between items-center text-[10px] text-slate-600 font-mono border-t border-slate-800/50 pt-3 mt-auto">
                <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                <span className="group-hover:translate-x-1 transition-transform text-indigo-500/50 group-hover:text-indigo-400 flex items-center gap-1 font-medium">
                  Load <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedLibrary;