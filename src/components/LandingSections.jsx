import React from 'react';


const LandingSections = () => {
  const useCases = [
    {
      label: "Hyper-Real Images",
      path: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
    },
    {
      label: "Python & React Code",
      path: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
    },
    {
      label: "Startup Strategy",
      path: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    },
    {
      label: "Pro Copywriting",
      path: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    },
    {
      label: "Video Scripts",
      path: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    },
    {
      label: "Lesson Plans",
      path: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
    },
    {
      label: "System Prompts",
      path: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    },
    {
      label: "AI Agents",
      path: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
    },
    {
      label: "App UI/UX",
      path: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
    },
    {
      label: "Marketing Ads",
      path: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
    },
    {
      label: "Game Assets",
      path: "M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
    },
    {
      label: "Resumes & CVs",
      path: "M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0h4"
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-24 py-16 px-4 animate-[fadeIn_0.8s_ease-out]">
      
      {/* Trusted By / Audience */}
      <div className="text-center space-y-6">
        <p className="text-xs font-mono text-slate-500 uppercase tracking-[0.2em]">Trusted by Next-Gen Creators</p>
        <div className="flex flex-wrap justify-center gap-3 md:gap-6 text-slate-400 font-medium text-sm">
          {["Developers", "Designers", "Marketers", "Founders", "AI Artists"].map((role) => (
             <span key={role} className="px-4 py-1.5 rounded-full bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/30 transition-colors cursor-default">
               {role}
             </span>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <section className="relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-indigo-500/5 blur-[100px] -z-10 rounded-full"></div>
        <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
           <p className="text-slate-400 max-w-lg mx-auto text-lg">From simple thought to elite prompt in seconds.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 text-center">
            {/* Step 1 */}
            <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-8 rounded-2xl hover:bg-slate-800/40 hover:border-indigo-500/20 transition-all duration-300 group">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-200 mb-3">1. Input Idea</h3>
                <p className="text-slate-500 leading-relaxed">Enter a short, messy, or vague concept describing what you need.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-8 rounded-2xl hover:bg-slate-800/40 hover:border-indigo-500/20 transition-all duration-300 group">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                     <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-200 mb-3">2. AI Engineering</h3>
                <p className="text-slate-500 leading-relaxed">System detects intent, style, and platform to restructure your request.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-8 rounded-2xl hover:bg-slate-800/40 hover:border-indigo-500/20 transition-all duration-300 group">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                     <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-200 mb-3">3. Elite Result</h3>
                <p className="text-slate-500 leading-relaxed">Get a high-fidelity, copy-paste ready prompt optimized for your tool.</p>
            </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
             {/* Decorative glow */}
             <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 blur-[80px] -z-10"></div>

             <div className="grid md:grid-cols-2 gap-12 items-center z-10 relative">
                <div className="space-y-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Excellence</span>
                        </h2>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Stop wrestling with vague outputs. Our multi-domain engine understands technical constraints, artistic styles, and business frameworks to deliver prompts that actually work.
                        </p>
                    </div>
                    <ul className="space-y-4">
                        {[
                            "Hyper-realistic Image Prompting (Midjourney v6, DALL-E 3)",
                            "Clean Code & Architecture Logic",
                            "Strategic Business & Marketing Frameworks",
                            "Beginner Friendly UI, Expert Quality Output"
                        ].map((feat, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-300">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mt-0.5">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                </span> 
                                {feat}
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* Abstract Visual Representation of Categories */}
                <div className="grid grid-cols-2 gap-4 opacity-80">
                    <div className="space-y-4 transform translate-y-8">
                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                                <div className="text-xs font-mono text-slate-400">TECH</div>
                            </div>
                            <div className="h-1.5 w-16 bg-slate-700 rounded mb-2"></div>
                            <div className="h-1.5 w-full bg-slate-700/50 rounded"></div>
                        </div>
                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm border-l-2 border-l-purple-500">
                             <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                                <div className="text-xs font-mono text-slate-400">CREATIVE</div>
                            </div>
                            <div className="h-1.5 w-24 bg-slate-700 rounded mb-2"></div>
                            <div className="h-1.5 w-2/3 bg-slate-700/50 rounded"></div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm border-l-2 border-l-emerald-500">
                             <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                                <div className="text-xs font-mono text-slate-400">BUSINESS</div>
                            </div>
                            <div className="h-1.5 w-20 bg-slate-700 rounded mb-2"></div>
                            <div className="h-1.5 w-full bg-slate-700/50 rounded"></div>
                            <div className="h-1.5 w-1/2 bg-slate-700/50 rounded mt-1"></div>
                        </div>
                         <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                             <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                <div className="text-xs font-mono text-slate-400">WRITING</div>
                            </div>
                            <div className="h-1.5 w-12 bg-slate-700 rounded mb-2"></div>
                            <div className="h-1.5 w-3/4 bg-slate-700/50 rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

       {/* Use Cases - Updated with Icons */}
       <section className="text-center pb-8">
            <h2 className="text-2xl font-bold text-white mb-10">Powering All Use Cases</h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
                {useCases.map((item, i) => (
                    <span 
                      key={i} 
                      className="group flex items-center gap-2.5 px-5 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/30 rounded-xl text-slate-400 hover:text-slate-100 transition-all cursor-default text-sm font-medium shadow-sm hover:shadow-indigo-500/10 hover:-translate-y-0.5"
                    >
                        <svg className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.path}></path>
                        </svg>
                        {item.label}
                    </span>
                ))}
            </div>
       </section>

    </div>
  );
};

export default LandingSections;