import React, { useState } from 'react';
import { MOCK_JOBS } from '../utils/mockData.ts';
import { StatusBadge } from '../components/CommonUI.tsx';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Clock, 
  User, 
  DollarSign, 
  FileText, 
  MoreHorizontal, 
  ExternalLink,
  CircleCheckBig,
  CircleX,
  AlertCircle,
  Activity
} from 'lucide-react';

const Bookings: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-8 pb-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Booking Management</h2>
          <p className="text-gray-500 font-medium text-lg">Monitor and manage all service platform jobs.</p>
        </div>
        <div className="flex bg-white border border-gray-100 p-1.5 rounded-2xl shadow-soft">
          <button className="px-5 py-2.5 bg-primary text-gray-900 font-black text-xs uppercase tracking-widest rounded-xl shadow-sm">All Jobs</button>
          <button className="px-5 py-2.5 text-gray-400 font-black text-xs uppercase tracking-widest rounded-xl hover:text-gray-600">Pending</button>
          <button className="px-5 py-2.5 text-gray-400 font-black text-xs uppercase tracking-widest rounded-xl hover:text-gray-600">Active</button>
          <button className="px-5 py-2.5 text-gray-400 font-black text-xs uppercase tracking-widest rounded-xl hover:text-gray-600">Archived</button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="card border-none shadow-soft p-4 flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by job ID, customer, or professional..." 
            className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/30 rounded-xl py-2.5 pl-12 pr-4 text-sm transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
          <Calendar size={18} />
        </button>
        <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
          <Filter size={18} />
        </button>
      </div>

      {/* Stats Summary Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="card flex items-center gap-6 p-8 border-none shadow-soft hover:shadow-premium transition-all">
            <div className="w-14 h-14 bg-primary/10 text-primary-foreground rounded-2xl flex items-center justify-center shrink-0">
               <Activity size={28} />
            </div>
            <div>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Live Jobs</p>
               <h4 className="text-2xl font-black text-gray-900 leading-none">124</h4>
               <p className="text-[10px] text-green-600 font-bold mt-2">+12% from avg</p>
            </div>
         </div>
         <div className="card flex items-center gap-6 p-8 border-none shadow-soft hover:shadow-premium transition-all">
            <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shrink-0">
               <Clock size={28} />
            </div>
            <div>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Awaiting Acceptance</p>
               <h4 className="text-2xl font-black text-gray-900 leading-none">42</h4>
               <p className="text-[10px] text-orange-500 font-bold mt-2">Requires nudge</p>
            </div>
         </div>
         <div className="card flex items-center gap-6 p-8 border-none shadow-soft hover:shadow-premium transition-all">
            <div className="w-14 h-14 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center shrink-0">
               <CircleCheckBig size={28} />
            </div>
            <div>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Today's Completions</p>
               <h4 className="text-2xl font-black text-gray-900 leading-none">86</h4>
               <p className="text-[10px] text-gray-500 font-bold mt-2">Target: 100</p>
            </div>
         </div>
      </div>

      {/* Table Section */}
      <div className="card p-0 overflow-hidden border-none shadow-soft">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr>
                <th className="table-header">Job ID</th>
                <th className="table-header">Customer</th>
                <th className="table-header">Professional</th>
                <th className="table-header">Service Type</th>
                <th className="table-header">Status</th>
                <th className="table-header">Value</th>
                <th className="table-header text-right pr-10">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_JOBS.map((job) => (
                <tr key={job.id} className="table-row group">
                  <td className="table-cell">
                     <span className="font-black text-gray-900 lowercase tracking-tight">{job.id}</span>
                  </td>
                  <td className="table-cell">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black border border-gray-100">
                           {job.customerName.charAt(0)}
                        </div>
                        <span className="font-bold text-sm text-gray-700">{job.customerName}</span>
                     </div>
                  </td>
                   <td className="table-cell">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-black border border-primary/20">
                           {job.professionalName.charAt(0)}
                        </div>
                        <span className="font-bold text-sm text-gray-700">{job.professionalName}</span>
                     </div>
                  </td>
                  <td className="table-cell">
                     <p className="text-sm font-bold text-gray-900">{job.serviceType}</p>
                     <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{job.date}</p>
                  </td>
                  <td className="table-cell">
                     <StatusBadge status={job.status} type="job" />
                  </td>
                  <td className="table-cell font-black text-gray-900 tracking-tight">
                     ${job.amount.toFixed(2)}
                  </td>
                  <td className="table-cell text-right pr-6">
                     <div className="flex items-center justify-end gap-2">
                        <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-[10px] font-black uppercase tracking-widest rounded-lg border border-gray-200 transition-all">Details</button>
                        <button className="p-2 text-gray-400 hover:text-gray-900 transition-all"><MoreHorizontal size={18} /></button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
         <div className="p-6 border-t border-gray-50 flex items-center justify-between bg-gray-50/30">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Showing 5 of 1,280 jobs</p>
            <div className="flex gap-2">
               <button className="px-4 py-2 bg-white border border-gray-100 rounded-lg text-xs font-black uppercase tracking-widest text-gray-400 cursor-not-allowed">Previous</button>
               <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-black uppercase tracking-widest text-gray-900 hover:bg-gray-50 shadow-soft">Next</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Bookings;
