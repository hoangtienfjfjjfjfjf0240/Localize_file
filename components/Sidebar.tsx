
import React from 'react';
import { 
  Languages, 
  ShieldCheck,
  Zap,
  Settings,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full shrink-0 border-r border-white/5 relative z-20">
      {/* Brand Header */}
      <div className="p-6 h-16 border-b border-white/5 flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
          <Zap size={18} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-white font-bold text-sm tracking-tight leading-none uppercase">Localize AI</h1>
          <p className="text-[10px] text-slate-500 font-bold mt-1 tracking-widest uppercase">Pro Edition</p>
        </div>
      </div>

      {/* Navigation - Simplified */}
      <nav className="flex-1 py-8 px-4 space-y-1.5">
        <div className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/20">
          <Languages size={18} className="text-white" />
          <span className="font-bold text-xs uppercase tracking-wider">Dịch thuật AI</span>
        </div>
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-white/5 space-y-3">
        <button 
          className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl bg-slate-800/50 border border-white/10 hover:border-brand-500/50 hover:bg-slate-800 transition-all group"
        >
          <div className="w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition-all">
            <Settings size={16} />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black text-white uppercase tracking-tighter">Cấu hình API Key</p>
            <p className="text-[9px] text-slate-500 font-bold uppercase">Quản lý kết nối</p>
          </div>
        </button>

        <div className="bg-slate-800/30 rounded-2xl p-4 border border-white/5">
           <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-500 to-indigo-500 p-0.5">
                 <img src="https://picsum.photos/id/64/40/40" className="rounded-full border border-white/20" alt="Avatar" />
              </div>
              <div className="text-xs">
                <p className="text-white font-bold">Dịch thuật viên</p>
                <p className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter">Professional</p>
              </div>
           </div>
           <div className="flex items-center gap-2 text-[9px] text-slate-400 font-bold uppercase tracking-wider bg-slate-900/80 py-1.5 px-3 rounded-lg border border-white/5 mb-2">
              <ShieldCheck size={12} className="text-emerald-500" /> Gemini 3 Flash
           </div>
           <button 
             onClick={onLogout}
             className="w-full flex items-center justify-center gap-2 py-2 text-[9px] font-black text-slate-400 hover:text-white uppercase tracking-widest transition-colors"
           >
             <LogOut size={12} /> Đăng xuất
           </button>
        </div>
      </div>
    </aside>
  );
};
