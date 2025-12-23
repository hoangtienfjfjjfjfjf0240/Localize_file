
import React from 'react';
import { MOCK_HISTORY } from '../constants';
import { Clock, CheckCircle, AlertTriangle, XCircle, FileVideo, Download, Filter } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const HistoryPage: React.FC = () => {
  const chartData = MOCK_HISTORY.map(run => ({
    name: run.id,
    files: run.inputCount,
  }));

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Done': return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-100">
          <CheckCircle size={12} /> Success
        </span>
      );
      case 'Error': return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-red-100">
          <AlertTriangle size={12} /> Failure
        </span>
      );
      default: return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-slate-100">
          <XCircle size={12} /> Aborted
        </span>
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-1000">
       <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Run History</h2>
            <p className="text-slate-500 font-medium mt-2">Historical analytics of production workflow execution</p>
          </div>
          <div className="flex gap-4">
             <button className="px-5 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2">
                <Filter size={16} /> Filter Runs
             </button>
             <button className="px-5 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 flex items-center gap-2">
                <Download size={16} /> Export CSV
             </button>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white p-8 rounded-[40px] shadow-sm border border-slate-200">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Processing Volume</h3>
                <div className="flex gap-4 text-[10px] font-black text-slate-400 uppercase">
                   <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-brand-500" /> Files Count</div>
                </div>
             </div>
             <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={chartData}>
                      <defs>
                         <linearGradient id="colorFiles" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                         </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 700 }}
                      />
                      <Area type="monotone" dataKey="files" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorFiles)" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
          
          <div className="space-y-8">
            <div className="bg-slate-900 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
               <div className="absolute -right-4 -top-4 w-32 h-32 bg-brand-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
               <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest mb-2">Total Assets Resized</p>
               <div className="text-5xl font-black text-white mb-2">842</div>
               <div className="text-xs text-slate-400 font-medium">Across 142 distinct workflows</div>
            </div>
            
            <div className="bg-emerald-600 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
               <div className="absolute -right-4 -top-4 w-32 h-32 bg-white rounded-full blur-3xl opacity-20" />
               <p className="text-[10px] font-black text-emerald-100 uppercase tracking-widest mb-2">MTBF Score</p>
               <div className="text-5xl font-black text-white mb-2">99.8%</div>
               <div className="text-xs text-emerald-100/60 font-medium">Uptime maintenance average</div>
            </div>
          </div>
       </div>

       <div className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
            <tr>
              <th className="px-8 py-6">Reference ID</th>
              <th className="px-8 py-6">Timestamp</th>
              <th className="px-8 py-6">Project Tag</th>
              <th className="px-8 py-6">Execution Status</th>
              <th className="px-8 py-6">Assets</th>
              <th className="px-8 py-6">Latency</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_HISTORY.map((run) => (
              <tr key={run.id} className="hover:bg-slate-50 transition-all">
                <td className="px-8 py-6 font-mono text-xs font-bold text-brand-600">{run.id}</td>
                <td className="px-8 py-6 text-slate-900 text-sm font-bold">{run.date}</td>
                <td className="px-8 py-6">
                   <span className="bg-slate-900 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight">{run.tag}</span>
                </td>
                <td className="px-8 py-6">
                  {getStatusBadge(run.status)}
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2 text-slate-600 text-sm font-bold">
                     <FileVideo size={16} className="text-slate-300"/> {run.inputCount}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
                    <Clock size={16} className="text-slate-300"/> {run.duration}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
