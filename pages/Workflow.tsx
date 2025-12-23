
import React, { useState, useRef, useEffect } from 'react';
import { 
  FolderPlus, Trash2, LayoutTemplate, 
  PaintBucket, MonitorPlay, StopCircle, 
  Terminal, UploadCloud, ArrowRight,
  Zap, Settings2, BarChart3, Copy, Check
} from 'lucide-react';
import { BackgroundMode, ResizeMode, WorkflowConfig, LogEntry } from '../types';
import { RESIZE_PRESETS, MOCK_DESTINATIONS } from '../constants';

const INITIAL_CONFIG: WorkflowConfig = {
  inputs: [],
  outputFolder: 'D:\\LocalizePro\\Outputs',
  keepFolderTree: true,
  resizeMode: ResizeMode.EIGHT_SIZES,
  bgMode: BackgroundMode.BLUR,
  bgColor: '#000000',
  blurSigma: 30,
  destinationTag: '',
  copyToUnc: true,
  uploadGcs: false,
  gcsBucket: 'brand-media-assets',
  gcsStream: 'Meta',
  updateAsana: false,
  asanaTaskUrls: ''
};

export const WorkflowPage: React.FC = () => {
  const [config, setConfig] = useState<WorkflowConfig>(INITIAL_CONFIG);
  const [isRunning, setIsRunning] = useState(false);
  const [currentFile, setCurrentFile] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [copied, setCopied] = useState(false);
  
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (level: 'info' | 'warning' | 'error', message: string) => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message
    }]);
  };

  const handleStartRun = async () => {
    if (config.inputs.length === 0) {
      addLog('error', 'Critical: No input sources selected.');
      return;
    }

    setIsRunning(true);
    setProgress(0);
    setLogs([]);
    addLog('info', 'Initializing High-Performance Video Resizer Engine...');
    addLog('info', `Target: ${config.resizeMode} | Background: ${config.bgMode}`);

    const steps = [
      { p: 10, msg: 'Indexing source directory structure...', file: 'manifest.json' },
      { p: 25, msg: 'Decoding source stream: master_4k_asset.mp4', file: 'master_4k_asset.mp4' },
      { p: 40, msg: 'Applying Blur-Sigma kernel (Value: 30)...', file: 'rendering_bg.tmp' },
      { p: 55, msg: 'Encoding multi-ratio outputs (9:16, 16:9, 1:1)...', file: 'output_social_916.mp4' },
      { p: 70, msg: 'Running QC validation on processed buffers...', file: 'output_main_169.mp4' },
      { p: 85, msg: 'Synchronizing with UNC target: ' + (MOCK_DESTINATIONS.find(d => d.tag === config.destinationTag)?.folderPath || 'Default'), file: 'transfer_layer' },
      { p: 95, msg: 'Finalizing metadata and updating Asana instances...', file: 'sync_complete' },
    ];

    for (const step of steps) {
      if (!isRunning && progress > 0) break;
      setCurrentFile(step.file);
      addLog('info', step.msg);
      await new Promise(r => setTimeout(r, 800));
      setProgress(step.p);
    }

    setProgress(100);
    setCurrentFile(null);
    setIsRunning(false);
    addLog('info', 'SUCCESS: Workflow sequence completed without errors.');
  };

  const handleStop = () => {
    setIsRunning(false);
    addLog('warning', 'INTERRUPT: Process termination requested by user.');
    setCurrentFile(null);
  };

  return (
    <div className="flex flex-col h-full gap-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-8 flex-1 min-h-0">
        
        {/* SETUP COLUMN */}
        <div className="flex-1 space-y-8 min-w-0">
          
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                   <FolderPlus size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Source Configuration</h3>
                  <p className="text-xs text-slate-500 font-medium">Select directories for batch processing</p>
                </div>
              </div>
              <button 
                onClick={() => setConfig(prev => ({...prev, inputs: [...prev.inputs, { id: Date.now().toString(), path: 'D:\\Source\\Project_A', name: 'Project_A', type: 'folder', selected: true }]}))}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
              >
                + Add Folder
              </button>
            </div>

            <div className="space-y-3">
              {config.inputs.length === 0 ? (
                <div className="border-2 border-dashed border-slate-200 rounded-2xl py-12 flex flex-col items-center justify-center text-slate-400">
                   <FolderPlus size={32} className="mb-3 opacity-30" />
                   <p className="text-sm font-bold">No sources mapped</p>
                </div>
              ) : (
                config.inputs.map(input => (
                  <div key={input.id} className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
                    <div className="flex items-center gap-3 overflow-hidden">
                       <div className="w-8 h-8 bg-blue-500/10 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                          <Zap size={14} />
                       </div>
                       <span className="text-sm font-mono text-slate-600 truncate">{input.path}</span>
                    </div>
                    <button 
                      onClick={() => setConfig(prev => ({...prev, inputs: prev.inputs.filter(i => i.id !== input.id)}))}
                      className="text-slate-300 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
               <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
                   <LayoutTemplate size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Scaling Presets</h3>
              </div>
              <div className="space-y-2">
                {Object.values(ResizeMode).map(mode => (
                  <button 
                    key={mode}
                    onClick={() => setConfig({...config, resizeMode: mode})}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-sm font-bold ${
                      config.resizeMode === mode ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-slate-100 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    {mode}
                    {config.resizeMode === mode && <Check size={16} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
               <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                   <PaintBucket size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Background Mask</h3>
              </div>
              <div className="space-y-4">
                 <div className="flex bg-slate-100 p-1 rounded-xl">
                    {Object.values(BackgroundMode).map(m => (
                       <button
                         key={m}
                         onClick={() => setConfig({...config, bgMode: m})}
                         className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${config.bgMode === m ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
                       >
                         {m}
                       </button>
                    ))}
                 </div>
                 {config.bgMode === BackgroundMode.BLUR ? (
                   <div className="space-y-3 pt-2">
                     <div className="flex justify-between text-[10px] font-bold uppercase text-slate-400">
                        <span>Gaussian Sigma</span>
                        <span>{config.blurSigma}px</span>
                     </div>
                     <input 
                       type="range" min="1" max="100" value={config.blurSigma}
                       onChange={e => setConfig({...config, blurSigma: parseInt(e.target.value)})}
                       className="w-full accent-emerald-500 h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer"
                     />
                   </div>
                 ) : (
                   <div className="flex gap-2">
                      <input type="color" value={config.bgColor} onChange={e => setConfig({...config, bgColor: e.target.value})} className="h-10 w-10 border-0 bg-transparent cursor-pointer rounded-lg overflow-hidden shrink-0" />
                      <input type="text" value={config.bgColor} readOnly className="flex-1 bg-slate-50 border-slate-100 rounded-xl px-4 text-xs font-mono font-bold uppercase" />
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>

        {/* MONITOR COLUMN */}
        <div className="w-full lg:w-[420px] flex flex-col gap-8 shrink-0">
          
          <div className="bg-slate-900 rounded-[32px] p-8 shadow-2xl relative overflow-hidden flex flex-col h-[60%]">
             <div className="absolute top-0 left-0 w-full h-1.5 bg-white/5">
                <div 
                  className="h-full bg-blue-500 transition-all duration-700 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                  style={{ width: `${progress}%` }}
                />
             </div>

             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                   <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-slate-700'}`} />
                   <span className="text-white text-sm font-bold uppercase tracking-widest">{isRunning ? 'Engine Active' : 'System Standby'}</span>
                </div>
                <span className="text-slate-500 font-mono text-xs">{progress}%</span>
             </div>

             <div className="bg-white/5 rounded-2xl p-4 border border-white/5 mb-6">
                <div className="flex items-center gap-3 text-slate-400 mb-2">
                   <MonitorPlay size={16} />
                   <span className="text-[10px] font-bold uppercase tracking-wider">Active Thread</span>
                </div>
                <div className="text-sm font-mono text-blue-400 truncate">
                   {currentFile || 'waiting_for_input...'}
                </div>
             </div>

             <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin">
                <div className="space-y-3 font-mono text-[11px]">
                   {logs.length === 0 && <p className="text-slate-600 italic">No activity detected.</p>}
                   {logs.map(log => (
                      <div key={log.id} className="flex gap-3">
                        <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
                        <span className={`${log.level === 'error' ? 'text-red-400' : log.level === 'warning' ? 'text-amber-400' : 'text-slate-300'}`}>
                           {log.message}
                        </span>
                      </div>
                   ))}
                   <div ref={logEndRef} />
                </div>
             </div>
          </div>

          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-200 flex flex-col justify-between">
             <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Integrations</h3>
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-500"><UploadCloud size={16}/></div>
                        <span className="text-sm font-bold text-slate-700">GCS Sync</span>
                      </div>
                      <div className={`w-10 h-5 rounded-full relative transition-colors ${config.uploadGcs ? 'bg-blue-600' : 'bg-slate-200'}`} onClick={() => setConfig({...config, uploadGcs: !config.uploadGcs})}>
                         <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${config.uploadGcs ? 'left-6' : 'left-1'}`} />
                      </div>
                   </div>
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center text-brand-500"><Settings2 size={16}/></div>
                        <span className="text-sm font-bold text-slate-700">Asana Link</span>
                      </div>
                      <div className={`w-10 h-5 rounded-full relative transition-colors ${config.updateAsana ? 'bg-brand-600' : 'bg-slate-200'}`} onClick={() => setConfig({...config, updateAsana: !config.updateAsana})}>
                         <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${config.updateAsana ? 'left-6' : 'left-1'}`} />
                      </div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>

      <div className="h-20 bg-white border border-slate-200 rounded-[28px] shadow-lg flex items-center justify-between px-8 mb-8 shrink-0">
         <div className="flex items-center gap-8">
            <div className="flex flex-col">
               <span className="text-[10px] font-bold text-slate-400 uppercase">Target Stream</span>
               <select className="bg-transparent border-0 text-sm font-bold text-slate-800 p-0 focus:ring-0 cursor-pointer" 
                       value={config.destinationTag}
                       onChange={e => setConfig({...config, destinationTag: e.target.value})}>
                  <option value="">Select Project...</option>
                  {MOCK_DESTINATIONS.map(d => <option key={d.id} value={d.tag}>{d.tag}</option>)}
               </select>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="flex items-center gap-3">
               <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500">
                  <BarChart3 size={12} /> Auto-Log Run
               </div>
            </div>
         </div>

         <div className="flex gap-4">
            <button 
              disabled={!isRunning}
              onClick={handleStop}
              className="px-6 py-3 rounded-2xl text-slate-600 font-bold hover:bg-slate-100 disabled:opacity-30 transition-all flex items-center gap-2"
            >
               <StopCircle size={18} /> Kill Process
            </button>
            <button 
              disabled={isRunning}
              onClick={handleStartRun}
              className="px-10 py-3 bg-slate-900 text-white rounded-2xl font-bold shadow-xl shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
            >
               <MonitorPlay size={20} fill="white" /> Execute Sequence
            </button>
         </div>
      </div>
    </div>
  );
};
