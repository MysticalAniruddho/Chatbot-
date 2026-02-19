
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatConsultant from './components/ChatConsultant';
import ArchitectureVisualizer from './components/ArchitectureVisualizer';
import DesignSpec from './components/DesignSpec';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'consultant' | 'architect' | 'spec'>('consultant');

  const renderContent = () => {
    switch (activeTab) {
      case 'consultant':
        return <ChatConsultant />;
      case 'architect':
        return <ArchitectureVisualizer />;
      case 'spec':
        return <DesignSpec />;
      default:
        return <ChatConsultant />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0f172a] text-slate-200 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col relative bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[120px] -ml-64 -mb-64"></div>

        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 z-10 glass-effect">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Project Workspace: ACTIVE</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <div className="h-8 w-[1px] bg-slate-800"></div>
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-slate-300">Designer Mode</span>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-xs">
                JD
              </div>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-hidden z-10">
          {renderContent()}
        </section>
      </main>
    </div>
  );
};

export default App;
