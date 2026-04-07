import React from 'react';
import { MOCK_JOBS } from '../utils/mockData.ts';
import { StatusBadge } from '../components/CommonUI.tsx';
import { 
  SquareX, 
  Search, 
  Filter, 
  RefreshCcw, 
  MoreHorizontal, 
  AlertCircle, 
  Clock, 
  User, 
  Briefcase, 
  DollarSign 
} from 'lucide-react';

const Cancellations: React.FC = () => {
  const cancelledJobs = MOCK_JOBS.filter(job => job.status === 'Cancelled' || job.status === 'No-Show');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Cancellations & Refunds</h2>
          <p className="text-gray-500 font-medium text-lg">Manage failed bookings, no-shows, and refund overrides.</p>
        </div>
        <button className="btn-secondary">
           <RefreshCcw size={18} />
           <span className="text-sm font-semibold">Bulk Process Refunds</span>
        </button>
      </div>

       <div className="card border-none shadow-soft p-4 flex items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by job ID, user, or reason..." 
            className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/30 rounded-xl py-2.5 pl-12 pr-4 text-sm transition-all outline-none"
          />
        </div>
        <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
          <Filter size={18} />
        </button>
      </div>

       <div className="card p-0 overflow-hidden border-none shadow-soft">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr>
                <th className="table-header">Job ID</th>
                <th className="table-header">Customer</th>
                <th className="table-header">Reason / Type</th>
                <th className="table-header">Value</th>
                <th className="table-header">Status</th>
                <th className="table-header">Policy Apply</th>
                <th className="table-header text-right pr-6">Refund Action</th>
              </tr>
            </thead>
            <tbody>
              {cancelledJobs.map((job) => (
                <tr key={job.id} className="table-row group">
                  <td className="table-cell">
                     <span className="font-black text-gray-900 lowercase tracking-tight">{job.id}</span>
                     <p className="text-[10px] text-gray-400 font-black tracking-widest uppercase mt-0.5">{job.date}</p>
                  </td>
                  <td className="table-cell">
                     <span className="font-bold text-sm text-gray-700">{job.customerName}</span>
                  </td>
                  <td className="table-cell">
                     <p className="text-sm font-bold text-gray-900 italic">"Client changed mind last minute."</p>
                     <p className="text-[10px] text-red-500 font-black uppercase tracking-widest mt-1">Non-Refundable Window</p>
                  </td>
                  <td className="table-cell font-black text-gray-900 font-black tracking-tight">
                     ${job.amount.toFixed(2)}
                  </td>
                  <td className="table-cell">
                     <StatusBadge status={job.status} type="job" />
                  </td>
                   <td className="table-cell">
                      <div className="flex items-center gap-1.5 text-orange-500 text-xs font-bold uppercase tracking-wider">
                         <AlertCircle size={14} />
                         Manual Review Req.
                      </div>
                  </td>
                  <td className="table-cell text-right pr-6">
                     <div className="flex items-center justify-end gap-2">
                        <button className="btn-primary py-2 px-6 rounded-lg text-xs font-black uppercase tracking-widest shadow-soft shadow-primary/10">Full Refund</button>
                        <button className="p-2 text-gray-400 hover:text-gray-900 transition-all"><MoreHorizontal size={18} /></button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Cancellations;
