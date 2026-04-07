import React from 'react';
import { MOCK_AUDIT_LOGS } from '../utils/mockData.ts';
import { 
  Activity, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  User, 
  FileText, 
  ShieldCheck, 
  ShieldAlert, 
  Edit3,
  Calendar
} from 'lucide-react';

const AuditLogs: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Audit Logs</h2>
          <p className="text-gray-500 font-medium text-lg">Detailed history of all administrative actions and system events.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary">
             <Download size={18} />
             <span className="text-sm font-semibold">Download Excel</span>
          </button>
        </div>
      </div>

       <div className="card shadow-soft p-4 flex flex-col md:flex-row items-center gap-4 border-none">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by admin name, action, or target entity ID..." 
            className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/30 rounded-xl py-2.5 pl-12 pr-4 text-sm transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
            <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
               <Calendar size={18} />
            </button>
            <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
               <Filter size={18} />
            </button>
        </div>
      </div>

      <div className="card p-0 overflow-hidden border-none shadow-soft">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
             <thead>
                <tr>
                   <th className="table-header">Timestamp</th>
                   <th className="table-header">Administrator</th>
                   <th className="table-header">Action Type</th>
                   <th className="table-header">Target</th>
                   <th className="table-header">Details</th>
                   <th className="table-header text-right pr-10">Entity Link</th>
                </tr>
             </thead>
             <tbody>
                {MOCK_AUDIT_LOGS.map((log) => (
                   <tr key={log.id} className="table-row group">
                      <td className="table-cell">
                         <p className="text-xs font-black text-gray-900 tracking-tight leading-none mb-1">{log.timestamp.split(' ')[0]}</p>
                         <p className="text-[10px] text-gray-400 font-black tracking-widest uppercase">{log.timestamp.split(' ')[1]}</p>
                      </td>
                      <td className="table-cell">
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black uppercase text-gray-500">
                               {log.adminName.split(' ').map(n=>n[0]).join('')}
                            </div>
                            <span className="font-bold text-sm text-gray-700">{log.adminName}</span>
                         </div>
                      </td>
                      <td className="table-cell">
                         <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg ${log.action.includes('Verification') ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}>
                            {log.action}
                         </span>
                      </td>
                      <td className="table-cell font-black text-gray-900 lowercase tracking-tight">
                         {log.target}
                      </td>
                      <td className="table-cell max-w-xs truncate font-medium text-gray-500">
                         {log.details}
                      </td>
                      <td className="table-cell text-right pr-6">
                         <button className="p-2 text-gray-400 hover:text-primary transition-all">
                            <FileText size={18} />
                         </button>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
        </div>
        <div className="p-10 text-center border-t border-gray-50 bg-gray-50/20">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Audit logs are immutable and stored for 7 years as per policy.</p>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;
