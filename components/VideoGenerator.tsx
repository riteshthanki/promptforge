
import React, { useState, useEffect } from 'react';
import { startVideoGeneration, pollVideoOperation } from '../services/geminiService';

interface VideoGeneratorProps {
  onVideoGenerated: (url: string) => void;
}

const REASSURING_MESSAGES = [
  "Forging the cinematic vision...",
  "Synthesizing motion vectors...",
  "Rendering high-fidelity frames...",
  "Adding the finishing touches to your masterpiece...",
  "Almost there! Quality takes time.",
  "Our AI director is reviewing the takes...",
];

const VideoGenerator: React.FC<VideoGeneratorProps> = ({ onVideoGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: number;
    if (loading) {
      let msgIndex = 0;
      setStatus(REASSURING_MESSAGES[0]);
      interval = window.setInterval(() => {
        msgIndex = (msgIndex + 1) % REASSURING_MESSAGES.length;
        setStatus(REASSURING_MESSAGES[msgIndex]);
        setProgress(prev => Math.min(prev + 5, 95));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) return;

    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
    }

    setLoading(true);
    setProgress(5);
    try {
      let operation = await startVideoGeneration(prompt, aspectRatio);
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await pollVideoOperation(operation);
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const fullUrl = `${downloadLink}&key=${process.env.API_KEY}`;
        onVideoGenerated(fullUrl);
        setPrompt('');
        setProgress(100);
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        alert("API Key error. Please re-select your paid project key.");
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("An error occurred during video generation.");
      }
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="w-full bg-white border border-slate-200 rounded-3xl p-6 shadow-xl overflow-hidden relative">
      {loading && (
        <div className="absolute inset-0 bg-white/90 backdrop-blur-md z-20 flex flex-col items-center justify-center p-8 text-center space-y-6">
          <div className="relative">
             <div className="w-20 h-20 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin" />
             <div className="absolute inset-0 flex items-center justify-center font-bold text-xs text-purple-600">
               {progress}%
             </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900">Video Forging in Progress</h3>
            <p className="text-slate-500 animate-pulse font-medium">{status}</p>
          </div>
          <div className="w-full max-w-xs bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-purple-600 h-full transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-400 max-w-xs font-medium">
            High-quality video generation can take 1-3 minutes. Please do not close this window.
          </p>
        </div>
      )}

      <div className="flex flex-col space-y-4">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Video Forge</h2>
            <p className="text-slate-500 text-sm">Convert your refined prompts into cinematic AI videos via Veo 3.1.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your scene in detail... e.g., A futuristic cyberpunk city in the rain with neon lights reflecting on puddles, cinematic lighting, 4k."
              className="w-full h-32 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
            />
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Aspect Ratio</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setAspectRatio('16:9')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${aspectRatio === '16:9' ? 'bg-purple-50 border-purple-600 text-white shadow-lg shadow-purple-200' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'}`}
                >
                  16:9
                </button>
                <button
                  onClick={() => setAspectRatio('9:16')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${aspectRatio === '9:16' ? 'bg-purple-50 border-purple-600 text-white shadow-lg shadow-purple-200' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'}`}
                >
                  9:16
                </button>
              </div>
            </div>
            <button
              onClick={handleGenerateVideo}
              disabled={loading || !prompt.trim()}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 shadow-lg shadow-purple-200 active:scale-95"
            >
              <span>Forge Video</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-medium">
           <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
           <span>Requires a paid Google Cloud project API Key. <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-indigo-600 underline">Billing Info</a></span>
        </div>
      </div>
    </div>
  );
};

export default VideoGenerator;
