import React, { useState, useRef, useEffect } from 'react';
import { generateOptimizedPrompt, generateClarifyingQuestions } from './geminiService.js';
import PromptOutput from './components/PromptOutput';
import SavedLibrary from './components/SavedLibrary';
import LandingSections from './components/LandingSections';
import ClarificationForm from './components/ClarificationForm';

function App() {
  const [input, setInput] = useState('');
  const [lastGeneratedInput, setLastGeneratedInput] = useState('');
  
  // Image State
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [lastImageContext, setLastImageContext] = useState(null);

  // States: 'input' -> 'analyzing_intent' -> 'clarifying' -> 'generating_final' -> 'result'
  const [flowState, setFlowState] = useState('input');
  
  const [questions, setQuestions] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  
  // Storage State
  const [savedPrompts, setSavedPrompts] = useState([]);
  
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('promptForge_saved');
    if (saved) {
      try {
        setSavedPrompts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved prompts", e);
      }
    }
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [input]);

  // Clean up object URL on unmount or new selection
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Basic validation
      if (!file.type.startsWith('image/')) {
        setError("Please select a valid image file.");
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
    }
  };

  const removeImage = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        // Remove data URL prefix (e.g. "data:image/jpeg;base64,")
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleInitialSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() && !selectedFile) return;

    setError(null);
    setResult(null);
    setFlowState('analyzing_intent');
    
    setLastGeneratedInput(input);

    let imageBase64;
    let imageMimeType;

    try {
      if (selectedFile) {
        imageBase64 = await fileToBase64(selectedFile);
        imageMimeType = selectedFile.type;
        setLastImageContext({ base64: imageBase64, mimeType: imageMimeType });
      } else {
        setLastImageContext(null);
      }

      // Step 1: Get clarifying questions
      const clarification = await generateClarifyingQuestions(input, imageBase64, imageMimeType);
      
      if (clarification.questions && clarification.questions.length > 0) {
        setQuestions(clarification.questions);
        setFlowState('clarifying');
      } else {
        // If no questions generated (or error), skip directly to final generation
        await generateFinalPrompt(input, imageBase64, imageMimeType);
      }
    } catch (err) {
       // On error, try to just generate the prompt anyway
       console.warn("Clarification failed, skipping to generation");
       await generateFinalPrompt(input, imageBase64, imageMimeType);
    }
  };

  const handleClarificationSubmit = async (answers) => {
    // Combine original input with Q&A
    let enhancedInput = `Original Request: "${lastGeneratedInput}"\n\nAdditional Context from User:`;
    questions.forEach((q, i) => {
      if (answers[i] && answers[i].trim()) {
        enhancedInput += `\nQ: ${q}\nA: ${answers[i]}`;
      }
    });
    
    // Pass the stored image context if it exists
    await generateFinalPrompt(
      enhancedInput, 
      lastImageContext?.base64, 
      lastImageContext?.mimeType
    );
  };

  const handleSkipClarification = async () => {
    await generateFinalPrompt(
      lastGeneratedInput,
      lastImageContext?.base64, 
      lastImageContext?.mimeType
    );
  };

  const generateFinalPrompt = async (promptInput, imageBase64, imageMimeType) => {
    setFlowState('generating_final');
    try {
      const data = await generateOptimizedPrompt(promptInput, imageBase64, imageMimeType);
      setResult(data);
      setFlowState('result');
    } catch (err) {
      setError("Failed to generate prompt. Please try again or check your API key.");
      setFlowState('input'); // Reset on error
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.metaKey) {
      handleInitialSubmit();
    }
  };

  const handleSave = () => {
    if (!result) return;
    
    // Create new item
    const newItem = {
      ...result,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      originalInput: lastGeneratedInput,
      hasImageContext: !!lastImageContext // Flag if image was used
    };

    // Update state
    const updated = [newItem, ...savedPrompts];
    setSavedPrompts(updated);
    
    // Save to local storage
    localStorage.setItem('promptForge_saved', JSON.stringify(updated));
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    const updated = savedPrompts.filter(item => item.id !== id);
    setSavedPrompts(updated);
    localStorage.setItem('promptForge_saved', JSON.stringify(updated));
  };

  const handleSelectSaved = (item) => {
    setResult(item);
    setLastGeneratedInput(item.originalInput);
    setInput(item.originalInput);
    // Note: We cannot restore the actual image file from history as we don't save it
    setLastImageContext(null); 
    setSelectedFile(null);
    setPreviewUrl(null);
    setFlowState('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFlow = () => {
    setResult(null);
    setQuestions([]);
    setFlowState('input');
    // Keep input text and image for iteration
  };

  // Check if current result is already saved
  const isSaved = result 
    ? savedPrompts.some(p => p.mainPrompt === result.mainPrompt) 
    : false;

  const isLoading = flowState === 'analyzing_intent' || flowState === 'generating_final';

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-200 selection:bg-indigo-500/30 pb-20">
      
      {/* Decorative background mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[120px]"></div>
        <div className="absolute top-[10%] right-[10%] w-[30%] h-[30%] rounded-full bg-purple-900/10 blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-16 flex flex-col items-center">
        
        {/* Header - Optimized Copy */}
        <header className="text-center mb-12 animate-[fadeInDown_0.6s_ease-out]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-indigo-400 mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            PromptForge AI
          </div>
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 max-w-4xl">
            Turn Short Ideas into Expert-Level Prompts
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            The elite AI tool for creators and developers. Generate complex, high-fidelity prompts for Code, Art, and Business in seconds.
          </p>
        </header>

        {/* Main Content Area */}
        <main className="w-full flex flex-col items-center gap-8 relative z-20">
          
          {/* Input Section - Only show if in input or analyzing phase */}
          {(flowState === 'input' || flowState === 'analyzing_intent') && (
            <div className={`w-full max-w-2xl transition-all duration-500 ${flowState === 'analyzing_intent' ? 'opacity-50 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-slate-900 rounded-xl p-1.5 shadow-2xl">
                  <div className="bg-slate-950 rounded-lg p-2">
                    
                    {/* Image Preview Area */}
                    {previewUrl && (
                      <div className="px-4 pt-4 pb-2">
                        <div className="relative inline-block group/preview">
                          <img 
                            src={previewUrl} 
                            alt="Reference" 
                            className="h-20 w-auto rounded-lg border border-slate-700 shadow-md object-cover"
                          />
                          <button 
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-md hover:bg-red-600 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                          </button>
                        </div>
                      </div>
                    )}

                    <textarea
                      ref={textareaRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Describe what you want, or attach an image for reference... (e.g., 'Cyberpunk city street', 'React dashboard code')"
                      className="w-full bg-transparent border-none text-lg text-white placeholder-slate-500 focus:ring-0 resize-none min-h-[120px] p-4 leading-relaxed outline-none"
                      disabled={isLoading}
                    />
                    
                    <div className="flex justify-between items-center px-4 py-2 border-t border-slate-800/50 mt-2">
                      <div className="flex items-center gap-4">
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileSelect} 
                          accept="image/png, image/jpeg, image/webp" 
                          className="hidden" 
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className={`flex items-center gap-2 text-sm font-medium transition-colors ${selectedFile ? 'text-indigo-400' : 'text-slate-500 hover:text-indigo-400'}`}
                          title="Attach Reference Image"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                          <span className="hidden sm:inline">{selectedFile ? 'Image Attached' : 'Attach Image'}</span>
                        </button>
                        <span className="text-xs text-slate-500 font-mono hidden md:inline-block">
                          ⌘ + Enter
                        </span>
                      </div>

                      <button
                        onClick={() => handleInitialSubmit()}
                        disabled={(!input.trim() && !selectedFile) || isLoading}
                        className={`
                          ml-auto flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
                          ${(input.trim() || selectedFile) && !isLoading
                            ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 translate-y-0' 
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
                        `}
                      >
                        {isLoading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <span>Generate Prompt</span>
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Loading Animation for Initial Analysis */}
          {flowState === 'analyzing_intent' && (
             <div className="flex flex-col items-center mt-12 space-y-4 animate-pulse">
                <div className="h-2 w-48 bg-slate-800 rounded-full"></div>
                <div className="h-2 w-32 bg-slate-800 rounded-full"></div>
                <p className="text-slate-500 text-sm font-mono mt-4">Analyzing Intent • Identifying Missing Context</p>
             </div>
          )}

          {/* Clarification Form */}
          {flowState === 'clarifying' && (
            <ClarificationForm 
              questions={questions}
              onSubmit={handleClarificationSubmit}
              onSkip={handleSkipClarification}
              isGenerating={false}
            />
          )}

          {/* Final Loading State */}
          {flowState === 'generating_final' && (
             <div className="flex flex-col items-center mt-12 space-y-4 animate-pulse">
                <div className="h-2 w-48 bg-slate-800 rounded-full"></div>
                <div className="h-2 w-32 bg-slate-800 rounded-full"></div>
                <p className="text-slate-500 text-sm font-mono mt-4">Context Received • Engineering Final Prompt</p>
             </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="w-full max-w-2xl p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-200 text-sm flex items-start gap-3 animate-[fadeIn_0.3s]">
               <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
               {error}
            </div>
          )}

          {/* Result Display */}
          {result && flowState === 'result' && (
            <PromptOutput 
              result={result} 
              onReset={resetFlow}
              onSave={handleSave}
              isSaved={isSaved}
            />
          )}

        </main>

        {/* Saved Library Section */}
        <SavedLibrary 
          items={savedPrompts} 
          onDelete={handleDelete}
          onSelect={handleSelectSaved}
        />

        {/* Landing Page Content - Only show when no active flow */}
        {flowState === 'input' && <LandingSections />}

        <footer className="mt-20 text-slate-600 text-sm border-t border-slate-800/50 pt-8 w-full text-center">
          <p>© 2026 PromptForge AI. Powered by Google Gemini API.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;