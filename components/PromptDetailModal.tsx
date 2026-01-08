
import React from 'react';
import { PromptTemplate } from '../types';

interface PromptDetailModalProps {
  template: PromptTemplate;
  onClose: () => void;
  onUse: (content: string) => void;
}

const PromptDetailModal: React.FC<PromptDetailModalProps> = ({ template, onClose, onUse }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
             <span className="px-2 py-1 text-[10px] font-bold bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 uppercase tracking-wider">
               {template.category}
             </span>
             <h3 className="text-lg font-bold text-slate-900">{template.title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-900 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Description</h4>
            <p className="text-slate-600 leading-relaxed font-medium">{template.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Prompt Content</h4>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 font-mono text-sm text-slate-800 whitespace-pre-wrap leading-relaxed shadow-inner">
              {template.content}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-slate-500 font-bold">
                <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                <span className="text-sm">{template.likes.toLocaleString()}</span>
              </div>
              <div className="flex gap-2">
                {template.tags.map(tag => (
                  <span key={tag} className="text-[10px] text-slate-400 uppercase font-black tracking-tighter bg-slate-100 px-2 py-0.5 rounded border border-slate-200">#{tag}</span>
                ))}
              </div>
            </div>
            <button 
              onClick={() => onUse(template.content)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-95"
            >
              Use Prompt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptDetailModal;
