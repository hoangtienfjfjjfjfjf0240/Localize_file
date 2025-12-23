
import React from 'react';
import { MOCK_DESTINATIONS } from '../constants';
import { Folder, Edit3, Trash2, Plus, ArrowUpRight, Search } from 'lucide-react';

export const DestinationsPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Storage Map</h2>
          <p className="text-slate-500 font-medium mt-2">Manage production UNC targets and automated asset routes</p>
        </div>
        <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center gap-3 font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">
          <Plus size={20} /> Register Target
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
         <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Mounts</p>
            <p className="text-3xl font-black text-slate-900">{MOCK_DESTINATIONS.length}</p>
         </div>
         <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Active Status</p>
            <p className="text-3xl font-black text-emerald-500">100%</p>
         </div>
         <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Last Sync</p>
            <p className="text-3xl font-black text-slate-900">4m ago</p>
         </div>
         <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-brand-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
               <p className="text-[10px] font-bold text-slate-400 group-hover:text-brand-200 uppercase tracking-widest mb-1">Network Load</p>
               <p className="text-3xl font-black text-slate-900 group-hover:text-white">Low</p>
            </div>
         </div>
      </div>

      <div className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
           <div className="relative w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Search project tags..." className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-slate-900 outline-none" />
           </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
            <tr>
              <th className="px-8 py-6">Identity Tag</th>
              <th className="px-8 py-6">Production UNC Path</th>
              <th className="px-8 py-6">Modified Date</th>
              <th className="px-8 py-6 text-right">Sequence Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_DESTINATIONS.map((dest) => (
              <tr key={dest.id} className="hover:bg-slate-50 transition-all group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                       <Folder size={18} />
                    </div>
                    <span className="font-black text-slate-800 text-sm">{dest.tag}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2 group/link cursor-pointer">
                    <span className="text-slate-500 font-mono text-xs group-hover/link:text-brand-600 transition-colors">{dest.folderPath}</span>
                    <ArrowUpRight size={12} className="text-slate-300 group-hover/link:text-brand-600" />
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-slate-400 font-bold text-xs">{dest.updatedAt}</span>
                </td>
                <td className="px-8 py-6 text-right">
                   <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2.5 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-slate-900 transition-all border border-transparent hover:border-slate-100"><Edit3 size={18} /></button>
                      <button className="p-2.5 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-red-500 transition-all border border-transparent hover:border-slate-100"><Trash2 size={18} /></button>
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
