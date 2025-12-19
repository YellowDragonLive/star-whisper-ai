import React from 'react';
import { ViewState } from '../types';
import { Star, MessageCircle, Heart, Settings, Moon } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const NavItem = ({ 
  active, 
  onClick, 
  icon: Icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: any; 
  label: string 
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-300 ${
      active 
        ? 'bg-purple-600/30 text-purple-200 shadow-[0_0_15px_rgba(147,51,234,0.3)] border border-purple-500/30' 
        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium tracking-wide">{label}</span>
  </button>
);

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onChangeView }) => {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      {/* Background Ambient Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-800/50 bg-slate-900/30 backdrop-blur-xl p-6 z-10">
        <div className="flex items-center gap-2 mb-10 text-purple-300">
            <Moon className="fill-current" size={24} />
            <h1 className="text-2xl font-bold tracking-wider">星辰灵犀</h1>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem 
            active={currentView === 'dashboard'} 
            onClick={() => onChangeView('dashboard')} 
            icon={Star} 
            label="今日星运" 
          />
          <NavItem 
            active={currentView === 'chat'} 
            onClick={() => onChangeView('chat')} 
            icon={MessageCircle} 
            label="灵犀问答" 
          />
          <NavItem 
            active={currentView === 'synastry'} 
            onClick={() => onChangeView('synastry')} 
            icon={Heart} 
            label="星座合盘" 
          />
        </nav>

        <div className="pt-6 border-t border-slate-800/50">
           <button 
             onClick={() => onChangeView('onboarding')}
             className="flex items-center gap-3 text-sm text-slate-500 hover:text-slate-300 transition-colors"
           >
             <Settings size={16} />
             <span>重置档案</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-0">
        <div className="max-w-4xl mx-auto min-h-full">
            {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 p-4 flex justify-around z-50">
        <button onClick={() => onChangeView('dashboard')} className={`${currentView === 'dashboard' ? 'text-purple-400' : 'text-slate-500'}`}>
            <Star size={24} />
        </button>
        <button onClick={() => onChangeView('chat')} className={`${currentView === 'chat' ? 'text-purple-400' : 'text-slate-500'}`}>
            <MessageCircle size={24} />
        </button>
        <button onClick={() => onChangeView('synastry')} className={`${currentView === 'synastry' ? 'text-purple-400' : 'text-slate-500'}`}>
            <Heart size={24} />
        </button>
      </nav>
    </div>
  );
};