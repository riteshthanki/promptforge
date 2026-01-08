
import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  sidebar: ReactNode;
  navbar: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children, sidebar, navbar }) => {
  return (
    <div className="flex h-screen bg-[#ffffff] overflow-hidden text-slate-900 selection:bg-indigo-100">
      {/* Sidebar - Promptefy Style Light */}
      <div className="hidden lg:flex w-[280px] flex-col border-r border-slate-200 bg-[#f8fafc]">
        {sidebar}
        
        {/* Sidebar Ad Slot */}
        <div className="px-6 pb-6">
          <div className="ad-slot w-full h-32 rounded-2xl">
            Advertisement
          </div>
        </div>
      </div>
      
      <div className="flex flex-1 flex-col relative overflow-hidden">
        {/* Navbar - Sticky and Clean */}
        <div className="h-20 border-b border-slate-200 bg-white/80 backdrop-blur-xl flex items-center px-8 sticky top-0 z-40">
          {navbar}
        </div>
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="max-w-[1400px] mx-auto p-6 md:p-10 space-y-12">
            {children}
            
            {/* Horizontal Ad Slot */}
            <div className="ad-slot w-full h-24 rounded-3xl mt-12">
              Sponsored Content
            </div>
          </div>
          
          {/* Subtle Footer info */}
          <footer className="max-w-[1400px] mx-auto px-10 pb-12 pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-400 text-xs gap-4">
            <div className="flex items-center space-x-6">
              <span>© 2024 PromptForge.ai</span>
              <button onClick={() => window.dispatchEvent(new CustomEvent('open-legal', { detail: 'privacy' }))} className="hover:text-indigo-600 transition-colors">Privacy Policy</button>
              <button onClick={() => window.dispatchEvent(new CustomEvent('open-legal', { detail: 'terms' }))} className="hover:text-indigo-600 transition-colors">Terms of Service</button>
              <a href="mailto:support@promptforge.ai" className="hover:text-indigo-600 transition-colors">Contact Support</a>
            </div>
            <div className="flex items-center space-x-4">
              <span>Powered by Gemini 3</span>
              <div className="flex space-x-3">
                <a href="https://twitter.com" target="_blank" className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 cursor-pointer text-slate-600">t</a>
                <a href="https://discord.com" target="_blank" className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 cursor-pointer text-slate-600">d</a>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Layout;
