
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TranslatorPage } from './pages/Translator';
import { User, Key, ArrowRight, Layers } from 'lucide-react';

const LoginPage: React.FC<{ onLogin: (name: string, key: string) => void }> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  const handleEntry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    
    // Giả lập kết nối mượt mà
    setTimeout(() => {
      onLogin(name || 'User', apiKey);
      setIsConnecting(false);
    }, 600);
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#030712] font-sans">
      <div className="relative z-10 w-full max-w-[440px] px-6">
        <div className="bg-[#0f172a] border border-slate-800 rounded-[32px] p-10 shadow-2xl">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#a78bfa] to-[#6366f1] rounded-[24px] flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 mb-8">
              <Layers size={40} />
            </div>

            <h1 className="text-3xl font-bold text-white tracking-tight mb-2 uppercase">Localize AI</h1>
            <p className="text-slate-400 text-sm mb-10 font-medium">Đăng nhập để vào không gian dịch thuật của bạn</p>

            <form onSubmit={handleEntry} className="w-full space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Tên hiển thị
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#6366f1] transition-colors">
                    <User size={18} />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Nhập tên của bạn"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0b0f1a] border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#6366f1]/50 focus:ring-4 focus:ring-[#6366f1]/10 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Gemini API Key
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#6366f1] transition-colors">
                    <Key size={18} />
                  </div>
                  <input
                    type="password"
                    required
                    placeholder="sk_..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full bg-[#0b0f1a] border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#6366f1]/50 focus:ring-4 focus:ring-[#6366f1]/10 transition-all font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isConnecting}
                className="w-full bg-[#6366f1] hover:bg-[#5558e3] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-indigo-500/20 group"
              >
                {isConnecting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Vào ứng dụng
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [apiKey, setApiKey] = useState('');

  const handleLogin = (name: string, key: string) => {
    setUserName(name);
    setApiKey(key);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-[#F9FBFF] font-sans overflow-hidden text-slate-900">
      <Sidebar onLogout={() => setIsLoggedIn(false)} />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 shrink-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tighter">
              Dịch thuật
            </h2>
            <div className="h-4 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest italic">Xin chào, {userName}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-full border border-emerald-100 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                API Connected
             </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          <TranslatorPage userApiKey={apiKey} />
        </div>
      </main>
    </div>
  );
};

export default App;
