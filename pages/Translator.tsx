
import React, { useState, useMemo, useCallback } from 'react';
import { 
  Languages, FileText, FileSpreadsheet, Wand2, 
  Check, AlertCircle, Loader2, Download, Search, X, 
  FileCode, History, Sparkles, Trash2
} from 'lucide-react';
import { translateSRT, translateCSVRows } from '../services/geminiService';
import { TranslationStatus } from '../types';
import { SUPPORTED_LANGUAGES } from '../constants';
import Papa from 'papaparse';

type Mode = 'srt' | 'csv';

interface TranslatorPageProps {
  userApiKey: string;
}

const LanguageItem = React.memo(({ 
  lang, 
  isSelected, 
  onToggle 
}: { 
  lang: string, 
  isSelected: boolean, 
  onToggle: (lang: string) => void 
}) => {
  return (
    <div 
      onClick={() => onToggle(lang)}
      className={`group flex items-center justify-between p-3.5 rounded-2xl cursor-pointer transition-all border select-none ${
        isSelected 
          ? 'bg-brand-50 border-brand-200 shadow-sm' 
          : 'hover:bg-slate-50 border-transparent active:bg-slate-100'
      }`}
    >
       <span className={`text-xs font-bold transition-colors ${isSelected ? 'text-brand-700' : 'text-slate-600 group-hover:text-slate-900'}`}>
          {lang}
       </span>
       <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
         isSelected ? 'bg-brand-600 border-brand-600 scale-100' : 'border-slate-200 bg-white scale-90 opacity-50 group-hover:opacity-100'
       }`}>
          {isSelected && <Check size={12} className="text-white stroke-[4]" />}
       </div>
    </div>
  );
});

export const TranslatorPage: React.FC<TranslatorPageProps> = ({ userApiKey }) => {
  const [mode, setMode] = useState<Mode>('srt');
  const [file, setFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [csvData, setCsvData] = useState<string[][]>([]);
  const [sourceLang, setSourceLang] = useState('English (Tiếng Anh)');
  const [context, setContext] = useState('');
  const [selectedTargetLangs, setSelectedTargetLangs] = useState<string[]>([]);
  const [results, setResults] = useState<Record<string, TranslationStatus>>({});
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target?.result as string;
        if (mode === 'srt') {
          setFileContent(text);
        } else {
          Papa.parse(text, {
            complete: (res) => setCsvData(res.data as string[][]),
            skipEmptyLines: true
          });
        }
      };
      reader.readAsText(selectedFile);
    }
  };

  const removeAccents = (str: string) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };

  const filteredLanguages = useMemo(() => {
    const query = removeAccents(searchQuery);
    if (!query) return SUPPORTED_LANGUAGES;
    return SUPPORTED_LANGUAGES.filter(lang => 
      removeAccents(lang).includes(query)
    );
  }, [searchQuery]);

  const toggleLanguage = useCallback((lang: string) => {
    setSelectedTargetLangs(prev => 
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedTargetLangs([]);
  }, []);

  const handleTranslateAll = async () => {
    if (!file || selectedTargetLangs.length === 0) return;
    setIsProcessing(true);
    
    const initialResults: Record<string, TranslationStatus> = {};
    selectedTargetLangs.forEach(l => initialResults[l] = { lang: l, status: 'loading' });
    setResults(initialResults);
    setActiveTab(selectedTargetLangs[0]);

    const batch = selectedTargetLangs.map(async (lang) => {
      try {
        let finalContent = '';
        if (mode === 'srt') {
          finalContent = await translateSRT(fileContent, sourceLang, lang, context, userApiKey);
        } else {
          const originalTexts = csvData.slice(1).map(row => row[2] || '');
          const translated = await translateCSVRows(originalTexts, sourceLang, lang, context, userApiKey);
          const newCsv = structuredClone(csvData);
          if (newCsv[0]) newCsv[0][3] = `Translated (${lang})`;
          translated.forEach((txt, idx) => {
            if (newCsv[idx+1]) newCsv[idx+1][3] = txt;
          });
          finalContent = Papa.unparse(newCsv);
        }
        setResults(prev => ({ ...prev, [lang]: { lang, status: 'success', content: finalContent } }));
      } catch (err: any) {
        setResults(prev => ({ ...prev, [lang]: { lang, status: 'error', error: err.message } }));
      }
    });

    await Promise.all(batch);
    setIsProcessing(false);
  };

  const downloadResult = (lang: string) => {
    const content = results[lang]?.content;
    if (!content) return;
    const blob = new Blob([content], { type: mode === 'srt' ? 'text/plain' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file?.name.split('.')[0]}_${lang}.${mode}`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-8">
      <div className="flex flex-col lg:flex-row gap-8 flex-1 min-h-0">
        
        {/* CONFIG COLUMN */}
        <div className="w-full lg:w-[380px] space-y-6 flex flex-col shrink-0">
          
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
             <div className="flex p-1 bg-slate-100 rounded-2xl mb-6">
                <button onClick={() => { setMode('srt'); setFile(null); setResults({}); }} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === 'srt' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                   <FileText size={14} /> SRT
                </button>
                <button onClick={() => { setMode('csv'); setFile(null); setResults({}); }} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === 'csv' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                   <FileSpreadsheet size={14} /> CSV
                </button>
             </div>

             <div className="space-y-4">
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Ngôn ngữ nguồn</label>
                   <select value={sourceLang} onChange={e => setSourceLang(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3.5 text-xs font-bold focus:ring-2 focus:ring-brand-500 outline-none appearance-none cursor-pointer">
                      {SUPPORTED_LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                   </select>
                </div>

                <div className="relative group">
                   <input 
                      type="file" 
                      accept={mode === 'srt' ? ".srt" : ".csv"} 
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer z-10"
                   />
                   <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center group-hover:border-brand-300 group-hover:bg-brand-50/30 transition-all bg-slate-50/50">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 mx-auto flex items-center justify-center text-slate-400 mb-3 group-hover:scale-110 transition-transform">
                         {mode === 'srt' ? <FileText size={20} /> : <FileSpreadsheet size={20} />}
                      </div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest truncate px-2">{file ? file.name : `Kéo thả file .${mode}`}</p>
                   </div>
                </div>

                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Ngữ cảnh bản dịch</label>
                   <textarea 
                     value={context}
                     onChange={e => setContext(e.target.value)}
                     placeholder="Ví dụ: Trang trọng, thân mật, nội dung kỹ thuật..."
                     className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 text-xs font-bold focus:ring-2 focus:ring-brand-500 outline-none h-28 resize-none scrollbar-thin"
                   />
                </div>
             </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col min-h-0 flex-1">
             <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ngôn ngữ đích</h3>
                <div className="flex gap-2">
                   {selectedTargetLangs.length > 0 && (
                      <button onClick={clearSelection} className="text-[10px] font-black text-red-500 hover:text-red-600 uppercase tracking-tighter flex items-center gap-1">
                        <Trash2 size={12}/> Xóa hết
                      </button>
                   )}
                   <span className="text-[10px] font-black bg-brand-50 text-brand-600 px-2.5 py-1 rounded-lg border border-brand-100">{selectedTargetLangs.length}</span>
                </div>
             </div>
             
             <div className="relative mb-4">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm nhanh..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-10 pr-4 py-3 text-xs font-bold focus:ring-2 focus:ring-brand-500 outline-none placeholder:text-slate-300"
                />
                {searchQuery && (
                   <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      <X size={14} />
                   </button>
                )}
             </div>

             <div className="flex-1 overflow-y-auto scrollbar-thin space-y-1.5 pr-1.5">
                {filteredLanguages.length > 0 ? (
                  filteredLanguages.map(lang => (
                    <LanguageItem 
                      key={lang} 
                      lang={lang} 
                      isSelected={selectedTargetLangs.includes(lang)}
                      onToggle={toggleLanguage}
                    />
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center py-12 text-slate-300">
                     <Search size={32} className="opacity-10 mb-2" />
                     <p className="text-[10px] font-bold uppercase tracking-widest">Không có kết quả</p>
                  </div>
                )}
             </div>
          </div>

          <button 
            disabled={isProcessing || !file || selectedTargetLangs.length === 0}
            onClick={handleTranslateAll}
            className="w-full py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-900/20 flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:shadow-none shrink-0 group active:scale-[0.98]"
          >
            {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} className="group-hover:rotate-12 transition-transform" />}
            {isProcessing ? 'Đang phân tích...' : 'Kích hoạt Dịch AI'}
          </button>
        </div>

        {/* RESULTS COLUMN */}
        <div className="flex-1 flex flex-col gap-8 min-w-0">
           {/* Preview Buffer */}
           <div className="h-[35%] bg-slate-900 rounded-[40px] p-8 shadow-2xl relative flex flex-col">
              <div className="flex items-center gap-3 text-slate-500 mb-6 shrink-0">
                 <FileCode size={18} />
                 <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Nguồn dữ liệu gốc</span>
              </div>
              <div className="flex-1 overflow-auto scrollbar-thin rounded-3xl bg-white/5 p-6 font-mono text-[11px] text-brand-300 leading-relaxed border border-white/5">
                 {mode === 'srt' ? (
                   <pre className="whitespace-pre-wrap">{fileContent || "// Đang chờ tải file SRT..."}</pre>
                 ) : (
                   csvData.length > 0 ? (
                     <div className="space-y-4">
                        <div className="grid grid-cols-4 gap-6 pb-4 border-b border-white/10 text-white font-black opacity-30 text-[9px] uppercase tracking-widest">
                           {csvData[0]?.map((h, i) => <div key={i} className="truncate">{h}</div>)}
                        </div>
                        {csvData.slice(1, 15).map((row, i) => (
                           <div key={i} className="grid grid-cols-4 gap-6 opacity-60">
                              {row.map((cell, j) => <div key={j} className="truncate">{cell}</div>)}
                           </div>
                        ))}
                     </div>
                   ) : <p className="opacity-20 italic">// Chưa có dữ liệu CSV nạp vào...</p>
                 )}
              </div>
           </div>

           {/* Output Console */}
           <div className="flex-1 bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="flex items-center bg-slate-50 border-b border-slate-200 shrink-0 overflow-x-auto scrollbar-thin no-scrollbar">
                 {selectedTargetLangs.map(lang => (
                    <button 
                      key={lang} 
                      onClick={() => setActiveTab(lang)}
                      className={`px-8 py-5 text-[10px] font-black uppercase tracking-widest border-r border-slate-200 flex items-center gap-2.5 transition-all shrink-0 ${activeTab === lang ? 'bg-white text-brand-600 shadow-[inset_0_-3px_0_#8b5cf6]' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                    >
                       {lang}
                       {results[lang]?.status === 'loading' && <Loader2 size={12} className="animate-spin" />}
                       {results[lang]?.status === 'success' && <Check size={12} className="text-emerald-500" />}
                       {results[lang]?.status === 'error' && <AlertCircle size={12} className="text-rose-500" />}
                    </button>
                 ))}
                 {selectedTargetLangs.length === 0 && <p className="px-8 py-5 text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Hệ thống đang chờ lệnh...</p>}
              </div>

              <div className="flex-1 p-8 overflow-auto relative scrollbar-thin">
                 {activeTab && results[activeTab] ? (
                    <div className="h-full flex flex-col">
                       <div className="flex items-center justify-between mb-8 shrink-0">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-500 shadow-sm border border-brand-100/50">
                                <Sparkles size={24} />
                             </div>
                             <div>
                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">Bản dịch {activeTab}</h4>
                                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Gemini 3 Flash Optimized</p>
                             </div>
                          </div>
                          {results[activeTab].status === 'success' && (
                             <button onClick={() => downloadResult(activeTab)} className="flex items-center gap-2 px-7 py-3 bg-brand-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-brand-500/20 hover:bg-brand-500 active:scale-95 transition-all">
                                <Download size={16} /> Lưu File
                             </button>
                          )}
                       </div>

                       <div className="flex-1 bg-slate-50 rounded-[32px] p-8 border border-slate-100 font-mono text-[11px] text-slate-600 overflow-auto leading-relaxed shadow-inner">
                          {results[activeTab].status === 'loading' ? (
                             <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-300">
                                <div className="relative">
                                   <div className="w-16 h-16 border-4 border-brand-500/10 border-t-brand-500 rounded-full animate-spin" />
                                   <Sparkles className="absolute inset-0 m-auto text-brand-500 animate-pulse" size={24} />
                                </div>
                                <p className="font-black uppercase tracking-widest text-[10px] mt-2">AI đang xử lý cấu trúc ngôn ngữ...</p>
                             </div>
                          ) : results[activeTab].status === 'error' ? (
                             <div className="h-full flex flex-col items-center justify-center gap-4 text-rose-500">
                                <AlertCircle size={48} className="opacity-20" />
                                <p className="font-black uppercase tracking-widest text-[10px] text-center max-w-xs">Lỗi: {results[activeTab].error}</p>
                             </div>
                          ) : (
                             <pre className="whitespace-pre-wrap">{results[activeTab].content}</pre>
                          )}
                       </div>
                    </div>
                 ) : (
                    <div className="h-full flex flex-col items-center justify-center gap-6 text-slate-200">
                       <History size={64} className="opacity-10" />
                       <p className="font-black uppercase tracking-widest text-[10px] opacity-40">Lịch sử bản dịch sẽ xuất hiện tại đây</p>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
