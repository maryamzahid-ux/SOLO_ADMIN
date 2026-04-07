import React from 'react';
import { MOCK_DISPUTES } from '../utils/mockData.ts';
import { StatusBadge } from '../components/CommonUI.tsx';
import { 
  AlertCircle, 
  Search, 
  Filter, 
  MessageSquare, 
  Scale, 
  User, 
  Briefcase, 
  ChevronRight, 
  Clock, 
  FileText,
  Activity,
  UserX,
  CircleCheckBig,
  CircleX,
  DollarSign
} from 'lucide-react';

const Disputes: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Dispute Resolution</h2>
          <p className="text-gray-500 font-medium text-lg">Manage and resolve conflicts between customers and professionals.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-orange-50 text-orange-600 rounded-xl text-xs font-black uppercase tracking-widest border border-orange-100 flex items-center gap-2 shadow-soft">
             <AlertCircle size={16} />
             2 Urgent Disputes
          </div>
        </div>
      </div>

       <div className="card border-none shadow-soft p-4 flex items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by job ID, user, or dispute reason..." 
            className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/30 rounded-xl py-2.5 pl-12 pr-4 text-sm transition-all outline-none"
          />
        </div>
        <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
          <Filter size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
         {MOCK_DISPUTES.map((dispute) => (
            <div key={dispute.id} className="card p-0 overflow-hidden border-none shadow-soft hover:shadow-premium transition-all group">
               <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-50">
                  <div className="flex-1 p-8">
                     <div className="flex items-center justify-between mb-6">
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <span className="font-black text-xs text-gray-400 uppercase tracking-widest">{dispute.id}</span>
                              <StatusBadge status={dispute.status} />
                           </div>
                           <h4 className="text-xl font-black text-gray-900 leading-tight">{dispute.reason}</h4>
                        </div>
                        <div className="text-right">
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Created</p>
                           <p className="text-sm font-bold text-gray-900">{dispute.createdAt}</p>
                        </div>
                     </div>
                     
                     <div className="grid grid-cols-3 gap-6 mb-8">
                        <div>
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Customer</p>
                           <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                              <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center"><User size={12} /></div>
                              {dispute.customerName}
                           </div>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Professional</p>
                           <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                              <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center"><User size={12} /></div>
                              {dispute.professionalName}
                           </div>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Job Value</p>
                           <div className="flex items-center gap-2 text-sm font-black text-gray-900">
                              <DollarSign size={14} className="text-primary-foreground" />
                              ${dispute.amount.toFixed(2)}
                           </div>
                        </div>
                     </div>

                     <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-inner">
                        <div className="flex items-center gap-2 mb-3">
                           <FileText size={16} className="text-gray-400" />
                           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Internal History</p>
                        </div>
                        <div className="space-y-3">
                           <div className="flex gap-3 text-xs bg-white border border-gray-100 p-3 rounded-lg shadow-soft">
                              <div className="w-2 h-2 mt-1.5 bg-primary rounded-full shrink-0 animate-pulse"></div>
                              <p className="font-medium text-gray-700">"Customer claims professional was late by 45 minutes and service was poor."</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="w-full md:w-80 p-8 flex flex-col justify-between items-center space-y-4">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Admin Actions</p>
                     <div className="w-full space-y-3">
                        <button className="w-full btn-primary text-[10px] uppercase tracking-widest font-black py-4">Resolve Full Refund</button>
                        <button className="w-full bg-white hover:bg-gray-50 border border-gray-100 text-[10px] uppercase tracking-widest font-black py-4 rounded-xl transition-all">Pause Payout</button>
                        <button className="w-full bg-white hover:bg-red-50 border border-red-50 text-red-500 font-black text-[10px] uppercase tracking-widest py-4 rounded-xl hover:shadow-red-premium transition-all">Reject Dispute</button>
                     </div>
                     <button className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-gray-900 hover:underline">View Evidence Files</button>
                  </div>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default Disputes;
