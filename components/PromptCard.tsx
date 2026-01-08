
import React from 'react';
import { PromptTemplate } from '../types';

interface PromptCardProps {
  template: PromptTemplate;
  onSelect: (t: PromptTemplate) => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ template, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(template)}
      className="group bg-white border border-slate-200 p-6 rounded-[24px] cursor-pointer hover:border-indigo-400 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 flex flex-col h-full relative"
    >
      <div className="flex justify-between items-start mb-5">
        <div className={`p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 group-hover:scale-110 transition-transform duration-500`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {template.category === 'Coding' ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            ) : template.category === 'Marketing' ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            )}
          </svg>
        </div>
        <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-bold bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100 group-hover:text-slate-600 transition-colors">
          <svg className="w-3.5 h-3.5 text-red-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
          <span>{template.likes.toLocaleString()}</span>
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
        {template.title}
      </h3>
      
      <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-6 group-hover:text-slate-600 transition-colors">
        {template.description}
      </p>
      
      <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-4">
        <div className="flex -space-x-1.5">
          {template.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[9px] uppercase tracking-tighter font-bold bg-slate-50 border border-slate-100 px-2 py-0.5 rounded text-slate-400">
              {tag}
            </span>
          ))}
        </div>
        <button className="text-[10px] font-black uppercase tracking-widest text-indigo-500 group-hover:text-indigo-700 transition-colors flex items-center space-x-1">
          <span>Explore</span>
          <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
};

export default PromptCard;
