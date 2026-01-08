
import React, { useState } from 'react';
import { refinePrompt } from '../services/geminiService';

interface GeneratorProps {
  onGenerated: (refined: string) => void;
  value: string;
  onChange: (val: string) => void;
}

const Generator: React.FC<GeneratorProps> = ({ onGenerated, value, onChange }) => {
  const [loading, setLoading] = useState(false);

  const handleRefine = async () => {
    if (!value.trim()) return;
    setLoading(true);
    try {
      const refined = await refinePrompt(value);
      onGenerated(refined);
      onChange('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full relative group">
      {/* Decorative background glow - softer for light mode */}
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-[32px] blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative bg-white border border-slate-200 rounded-[28px] p-2 shadow-xl overflow-hidden">
        <div className="flex flex-col">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Type your prompt idea here... (e.g. A futuristic architectural design for a vertical garden skyscraper)"
            className="w-full h-44 bg-transparent border-none rounded-t-[20px] p-6 text-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-0 transition-all resize-none leading-relaxed"
          />
          
          <div className="flex items-center justify-between px-4 pb-4 pt-2">
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold text-slate-600 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                <span>Add Context</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold text-slate-600 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>Instructions</span>
              </button>
            </div>

            <button
              onClick={handleRefine}
              disabled={loading || !value.trim()}
              className="group relative bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white px-8 py-3.5 rounded-2xl font-bold transition-all flex items-center space-x-3 shadow-lg shadow-indigo-200 active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                  <span>Refining...</span>
                </>
              ) : (
                <>
                  <span>Refine Now</span>
                  <div className="bg-white/20 p-1 rounded-md group-hover:bg-white/30 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-center space-x-6 text-[11px] font-bold uppercase tracking-widest text-slate-400">
        <span className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.4)]"></span>
          <span>Role Engineering</span>
        </span>
        <span className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.4)]"></span>
          <span>Zero-Shot Learning</span>
        </span>
        <span className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.4)]"></span>
          <span>Context Awareness</span>
        </span>
      </div>
    </div>
  );
};

export default Generator;
