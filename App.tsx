
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import PromptCard from './components/PromptCard';
import Generator from './components/Generator';
import VideoGenerator from './components/VideoGenerator';
import PromptDetailModal from './components/PromptDetailModal';
import { MOCK_TEMPLATES } from './constants';
import { PromptTemplate, HistoryItem } from './types';

interface Expert {
  id: string;
  name: string;
  role: string;
  specialty: string;
  avatar: string;
  rating: number;
}

const MOCK_EXPERTS: Expert[] = [
  { id: '1', name: 'Sarah Chen', role: 'Prompt Engineer', specialty: 'Advanced Reasoning', avatar: 'SC', rating: 4.9 },
  { id: '2', name: 'Marcus Thorne', role: 'AI Strategist', specialty: 'Business Automation', avatar: 'MT', rating: 4.8 },
  { id: '3', name: 'Elena Rodriguez', role: 'Creative Director', specialty: 'Fiction & Worldbuilding', avatar: 'ER', rating: 5.0 },
  { id: '4', name: 'David Kim', role: 'Full Stack Dev', specialty: 'Code Optimization', avatar: 'DK', rating: 4.7 },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'prompts' | 'video' | 'collections' | 'experts'>('prompts');
  const [activePrompt, setActivePrompt] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null);
  const [generatorValue, setGeneratorValue] = useState('');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const handleLegalEvent = (e: any) => setLegalModal(e.detail);
    window.addEventListener('open-legal', handleLegalEvent);
    return () => window.removeEventListener('open-legal', handleLegalEvent);
  }, []);

  const filteredTemplates = MOCK_TEMPLATES.filter(t => {
    const matchesCat = activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleGenerated = (output: string) => {
    setActivePrompt(output);
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      input: "Refined prompt",
      output,
      timestamp: Date.now()
    };
    setHistory(prev => [newItem, ...prev]);
  };

  const handleVideoGenerated = (url: string) => {
    setGeneratedVideo(url);
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      input: "Video generated",
      output: "Veo 3.1 Cinematic Video",
      timestamp: Date.now()
    };
    setHistory(prev => [newItem, ...prev]);
  };

  const handleUsePrompt = (content: string) => {
    setGeneratorValue(content);
    setSelectedTemplate(null);
    setActiveTab('prompts');
    const generatorEl = document.getElementById('ai-workspace-heading');
    if (generatorEl) {
      generatorEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(id);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'video':
        return (
          <div className="space-y-12">
            <section className="relative">
              <div className="mb-10 text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center space-x-2 bg-purple-50 border border-purple-100 px-3 py-1 rounded-full">
                  <span className="animate-pulse w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Veo 3.1 Cinematic</span>
                </div>
                <h2 id="ai-workspace-heading" className="text-5xl md:text-6xl font-black mb-2 tracking-tighter leading-tight text-slate-900">
                  Forge Reality from <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Thought.</span>
                </h2>
                <p className="text-slate-500 text-lg font-medium">
                  Cinematic video generation at the speed of thought. Powered by Veo 3.1.
                </p>
              </div>
              <VideoGenerator onVideoGenerated={handleVideoGenerated} />
            </section>
            {generatedVideo && (
              <section className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="bg-white border border-purple-100 rounded-[32px] overflow-hidden shadow-2xl">
                  <div className="bg-slate-50 px-8 py-5 flex items-center justify-between border-b border-slate-100">
                    <span className="text-xs font-black text-purple-600 uppercase tracking-[0.2em]">Cinematic Masterpiece Generated</span>
                    <div className="flex items-center space-x-3">
                      <a href={generatedVideo} download="forge-video.mp4" target="_blank" className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-black px-6 py-2.5 rounded-xl flex items-center space-x-2 transition-all uppercase tracking-widest shadow-lg shadow-purple-100">
                        <span>Download MP4</span>
                      </a>
                      <button onClick={() => setGeneratedVideo(null)} className="text-slate-400 hover:text-slate-900 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  </div>
                  <div className="p-10 bg-slate-50 flex justify-center">
                    <video src={generatedVideo} controls className="max-h-[70vh] rounded-[24px] shadow-2xl border border-slate-200" autoPlay />
                  </div>
                </div>
              </section>
            )}
          </div>
        );
      case 'collections':
        return (
          <div className="space-y-12">
            <div className="mb-10 text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-5xl font-black tracking-tighter text-slate-900">Curated <span className="text-indigo-600">Collections</span></h2>
              <p className="text-slate-500 text-lg font-medium">Hand-picked prompt sets optimized for specific business and creative goals.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {['Staff Picks 2024', 'SEO Essentials', 'Startup Builder', 'Fiction Masterclass'].map((title, i) => (
                <div key={i} className="group bg-white border border-slate-200 p-8 rounded-[40px] hover:border-indigo-400 hover:shadow-xl transition-all cursor-pointer">
                  <div className="w-16 h-16 bg-slate-100 rounded-3xl mb-6 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                    <svg className="w-8 h-8 text-slate-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                  </div>
                  <h3 className="text-2xl font-black mb-2">{title}</h3>
                  <p className="text-slate-500 font-medium mb-6">A collection of the most powerful prompts used by professionals in this field.</p>
                  <button onClick={() => {setActiveTab('prompts'); setActiveCategory('All');}} className="text-xs font-black uppercase tracking-widest text-indigo-600 group-hover:translate-x-2 transition-transform inline-flex items-center space-x-2">
                    <span>View Prompts</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'experts':
        return (
          <div className="space-y-12">
            <div className="mb-10 text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-5xl font-black tracking-tighter text-slate-900">Verified <span className="text-purple-600">Experts</span></h2>
              <p className="text-slate-500 text-lg font-medium">Work with the top 1% of prompt engineers to build custom AI workflows.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MOCK_EXPERTS.map(expert => (
                <div key={expert.id} className="bg-white border border-slate-200 p-6 rounded-[32px] text-center hover:shadow-lg transition-all">
                  <div className="w-20 h-20 bg-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-black">
                    {expert.avatar}
                  </div>
                  <h3 className="text-lg font-black">{expert.name}</h3>
                  <p className="text-indigo-600 text-xs font-bold uppercase tracking-widest mb-2">{expert.role}</p>
                  <p className="text-slate-500 text-sm font-medium mb-4">{expert.specialty}</p>
                  <div className="flex items-center justify-center space-x-1 text-orange-400 mb-6">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    <span className="font-bold text-slate-700">{expert.rating}</span>
                  </div>
                  <button className="w-full py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-black transition-colors">Hire Expert</button>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <>
            <section className="relative">
              <div className="mb-10 text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                  <span className="animate-pulse w-2 h-2 bg-indigo-500 rounded-full"></span>
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Version 3.1 Live</span>
                </div>
                <h2 id="ai-workspace-heading" className="text-5xl md:text-6xl font-black mb-2 tracking-tighter leading-tight text-slate-900">
                  The World's Most <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Powerful</span> Prompts.
                </h2>
                <p className="text-slate-500 text-lg font-medium">
                  Refine, iterate, and master the art of prompting with our professional-grade engineering workspace.
                </p>
              </div>
              <Generator value={generatorValue} onChange={setGeneratorValue} onGenerated={handleGenerated} />
            </section>

            {activePrompt && (
              <section className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="bg-white border border-indigo-100 rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-slate-100">
                  <div className="bg-slate-50 px-8 py-5 flex items-center justify-between border-b border-slate-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-xs font-black text-slate-600 uppercase tracking-[0.2em]">Optimization Complete</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button onClick={() => setActiveTab('video')} className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-black px-5 py-2 rounded-xl flex items-center space-x-2 transition-all shadow-lg shadow-purple-100">
                        <span className="uppercase tracking-widest">Forge Video</span>
                      </button>
                      <button onClick={() => copyToClipboard(activePrompt || '', 'main-result')} className="bg-white hover:bg-slate-50 text-slate-900 text-xs font-black px-5 py-2 rounded-xl flex items-center space-x-2 border border-slate-200 transition-all shadow-sm">
                        <span className="uppercase tracking-widest">{copyFeedback === 'main-result' ? 'Copied!' : 'Copy Output'}</span>
                      </button>
                      <button onClick={() => setActivePrompt(null)} className="text-slate-400 hover:text-slate-900 transition-colors p-1">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  </div>
                  <div className="p-10">
                    <div className="bg-slate-50 p-8 rounded-[24px] border border-slate-100 group relative">
                      <pre className="whitespace-pre-wrap text-slate-800 font-mono text-sm leading-relaxed selection:bg-indigo-100">{activePrompt}</pre>
                    </div>
                  </div>
                </div>
              </section>
            )}

            <section className="pb-12">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center space-x-4">
                  <div className="w-1.5 h-10 bg-indigo-600 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.3)]"></div>
                  <div>
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">Public Library</h3>
                    <p className="text-slate-500 font-medium">Top performing templates verified by the community.</p>
                  </div>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {['Newest', 'Popular', 'Featured'].map(filter => (
                    <button key={filter} className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-900 transition-all">{filter}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredTemplates.length > 0 ? (
                  filteredTemplates.map(template => (
                    <PromptCard key={template.id} template={template} onSelect={(t) => setSelectedTemplate(t)} />
                  ))
                ) : (
                  <div className="col-span-full py-32 flex flex-col items-center justify-center text-slate-400 bg-slate-50 border border-dashed border-slate-200 rounded-[40px]">
                    <h4 className="text-xl font-bold text-slate-500">Library Empty</h4>
                  </div>
                )}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <Layout
      navbar={
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-10">
            <h1 className="text-xl font-black tracking-tighter bg-black text-white px-3 py-1 rounded cursor-pointer transition-transform active:scale-95 shadow-lg shadow-slate-200" onClick={() => setActiveTab('prompts')}>
              PROMPTFORGE.AI
            </h1>
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => {setActiveTab('prompts'); setActiveCategory('All');}} className={`text-sm font-bold transition-colors ${activeTab === 'prompts' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>Marketplace</button>
              <button onClick={() => setActiveTab('video')} className={`text-sm font-bold transition-colors ${activeTab === 'video' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>Workspaces</button>
              <button onClick={() => setActiveTab('collections')} className={`text-sm font-bold transition-colors ${activeTab === 'collections' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>Collections</button>
              <button onClick={() => setActiveTab('experts')} className={`text-sm font-bold transition-colors ${activeTab === 'experts' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>Experts</button>
            </nav>
          </div>
          <div className="flex items-center space-x-6">
            <div className="relative hidden xl:block">
              <input
                type="text"
                placeholder="Find prompts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-72 bg-slate-50 border border-slate-200 rounded-xl px-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-slate-900 transition-all placeholder:text-slate-400"
              />
              <div className="absolute right-3 top-3 bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px] font-bold text-slate-400">CMD + K</div>
            </div>
            <button className="hidden sm:flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-100 transition-all active:scale-[0.98]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              <span>New Workspace</span>
            </button>
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 text-xs font-bold border border-slate-200 shadow-sm">
              JD
            </div>
          </div>
        </div>
      }
      sidebar={
        <div className="flex flex-col h-full py-8 px-6">
          <div className="mb-10">
            <div className="flex items-center space-x-2 px-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Workspace Active</span>
            </div>
            <div className="space-y-1.5">
              <button onClick={() => setActiveTab('prompts')} className={`flex items-center space-x-3 w-full px-4 py-3 rounded-2xl transition-all text-sm font-bold ${activeTab === 'prompts' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <span>AI Prompt Refiner</span>
              </button>
              <button onClick={() => setActiveTab('video')} className={`flex items-center space-x-3 w-full px-4 py-3 rounded-2xl transition-all text-sm font-bold ${activeTab === 'video' ? 'bg-purple-600 text-white shadow-xl shadow-purple-100' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                <span>Cinematic Forge</span>
              </button>
            </div>
          </div>
          <div className="space-y-1.5 flex-1">
            <p className="text-[10px] uppercase font-black text-slate-400 px-4 mb-4 tracking-[0.2em]">Explore Categories</p>
            {['All', 'Coding', 'Marketing', 'Business', 'Writing', 'Creative', 'Productivity'].map(cat => (
              <button key={cat} onClick={() => {setActiveCategory(cat); setActiveTab('prompts')}} className={`flex items-center justify-between w-full px-4 py-2.5 rounded-xl transition-all text-sm font-bold ${activeCategory === cat && activeTab === 'prompts' ? 'bg-white text-indigo-600 border border-slate-100 shadow-sm' : 'text-slate-400 hover:text-slate-600 hover:translate-x-1'}`}>
                <span>{cat}</span>
                {activeCategory === cat && activeTab === 'prompts' && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>}
              </button>
            ))}
          </div>
          <div className="mt-auto">
            <div className="p-5 bg-white border border-slate-200 rounded-3xl relative overflow-hidden group shadow-sm">
               <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-indigo-100 transition-all duration-700"></div>
               <p className="text-xs font-black text-slate-900 mb-2 uppercase tracking-widest">Community Hub</p>
               <p className="text-[10px] text-slate-400 leading-relaxed mb-4 font-medium">Join 50k+ creators sharing prompts daily.</p>
               <a href="https://discord.com" target="_blank" className="block w-full text-center bg-slate-900 hover:bg-black text-white text-[10px] font-black py-2.5 rounded-xl transition-all uppercase tracking-widest shadow-md">Join Discord</a>
            </div>
          </div>
        </div>
      }
    >
      {renderContent()}

      {history.length > 0 && (
        <section className="pb-20">
          <div className="bg-white border border-slate-200 rounded-[40px] p-10 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 blur-[120px] -mr-32 -mt-32"></div>
            <h3 className="text-2xl font-black mb-8 flex items-center space-x-3 text-slate-900">
               <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               <span className="tracking-tight">Personal Workspace History</span>
            </h3>
            <div className="space-y-4">
              {history.slice(0, 5).map(item => (
                <div key={item.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-[24px] border border-slate-100 group hover:border-slate-200 hover:bg-white hover:shadow-md transition-all">
                  <div className="flex items-center space-x-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black shadow-lg ${item.input.includes('Video') ? 'bg-purple-600 shadow-purple-100' : 'bg-indigo-600 shadow-indigo-100'}`}>
                      {item.input.includes('Video') ? 'V' : 'P'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 truncate max-w-[200px] md:max-w-xl group-hover:text-black transition-colors">{item.output.slice(0, 100)}...</p>
                      <div className="flex items-center space-x-4 mt-1.5">
                        <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{new Date(item.timestamp).toLocaleTimeString()}</p>
                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                        <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest font-medium">{item.input.includes('Video') ? 'Video Forge' : 'Refiner'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button onClick={() => copyToClipboard(item.output, item.id)} className="opacity-0 group-hover:opacity-100 bg-white hover:bg-slate-50 p-2.5 rounded-xl border border-slate-200 transition-all shadow-sm">
                      {copyFeedback === item.id ? <span className="text-[10px] font-bold text-indigo-600">Copied!</span> : <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>}
                    </button>
                    <button onClick={() => { if (item.input.includes('Video')) { setActiveTab('video'); setGeneratedVideo(item.output); } else { setActiveTab('prompts'); setActivePrompt(item.output); } }} className={`opacity-0 group-hover:opacity-100 p-2.5 rounded-xl text-white transition-all shadow-lg ${item.input.includes('Video') ? 'bg-purple-600 shadow-purple-200' : 'bg-indigo-600 shadow-indigo-200'}`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {selectedTemplate && <PromptDetailModal template={selectedTemplate} onClose={() => setSelectedTemplate(null)} onUse={handleUsePrompt} />}
      {legalModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setLegalModal(null)} />
          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-[32px] shadow-2xl p-10 overflow-hidden">
            <h3 className="text-2xl font-black mb-6 text-slate-900 uppercase tracking-tight">{legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</h3>
            <div className="text-slate-600 text-sm leading-relaxed space-y-4 max-h-[60vh] overflow-y-auto pr-4 font-medium">
              <p>PromptForge.ai ("the App") is an AI prompt engineering tool. We do not sell your personal data. All prompt refinements are processed via Google Gemini API.</p>
            </div>
            <button onClick={() => setLegalModal(null)} className="mt-8 w-full bg-slate-900 hover:bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all">Close</button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
