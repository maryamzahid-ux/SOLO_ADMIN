import React, { useState } from 'react';
import { MOCK_USERS } from '../utils/mockData.ts';
import { StatusBadge } from '../components/CommonUI.tsx';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  UserPlus, 
  ShieldCheck, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  ChevronRight,
  UserCheck,
  UserX,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Users: React.FC<{ filter?: string }> = ({ filter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const filteredUsers = MOCK_USERS.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'verification') return matchesSearch && !user.verified;
    return matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">
            {filter === 'verification' ? 'Verification Queue' : 'User Management'}
          </h2>
          <p className="text-gray-500 font-medium text-lg">
            {filter === 'verification' ? 'Approve or deny pending professional accounts.' : 'Manage all customers and professionals on the Solo platform.'}
          </p>
        </div>
        <button className="btn-primary">
          <UserPlus size={18} />
          <span className="text-sm font-semibold">Invite Internal Admin</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="card border-none shadow-soft p-4 flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, email, or user ID..." 
            className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/30 rounded-xl py-2.5 pl-12 pr-4 text-sm transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-gray-50 border border-gray-100 p-2.5 rounded-xl text-sm font-medium outline-none focus:ring-4 focus:ring-primary/10 transition-all">
            <option>All User Types</option>
            <option>Customers</option>
            <option>Professionals</option>
          </select>
          <select className="bg-gray-50 border border-gray-100 p-2.5 rounded-xl text-sm font-medium outline-none focus:ring-4 focus:ring-primary/10 transition-all">
            <option>All Status</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>
          <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="card p-0 overflow-hidden border-none shadow-soft">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="table-header rounded-tl-2xl">Name & Email</th>
              <th className="table-header">Type</th>
              <th className="table-header">Status</th>
              <th className="table-header">Joined Date</th>
              <th className="table-header">Verification</th>
              <th className="table-header rounded-tr-2xl text-right pr-10">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="table-row group">
                <td className="table-cell">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shrink-0">
                         <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                         <p className="text-sm font-bold text-gray-900 leading-tight">{user.name}</p>
                         <p className="text-[11px] text-gray-500 font-medium">{user.email}</p>
                      </div>
                   </div>
                </td>
                <td className="table-cell">
                   <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg ${user.role === 'Professional' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}>
                      {user.role}
                   </span>
                </td>
                <td className="table-cell">
                   <StatusBadge status={user.status} type="user" />
                </td>
                <td className="table-cell font-medium text-gray-500">
                   {user.joinedDate}
                </td>
                <td className="table-cell">
                   {user.verified ? (
                      <div className="flex items-center gap-1.5 text-green-600 text-xs font-bold uppercase tracking-wider">
                         <ShieldCheck size={16} />
                         Verified
                      </div>
                   ) : (
                      <div className="flex items-center gap-1.5 text-orange-500 text-xs font-bold uppercase tracking-wider">
                         <Calendar size={16} />
                         Pending
                      </div>
                   )}
                </td>
                <td className="table-cell text-right pr-6">
                   <div className="flex items-center justify-end gap-2">
                       <button 
                        onClick={() => setSelectedUser(user)}
                        className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                       >
                          <ChevronRight size={18} />
                       </button>
                       <button className="p-2 text-gray-400 hover:text-gray-900 transition-all">
                          <MoreHorizontal size={18} />
                       </button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
           <div className="py-24 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Search size={32} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-black text-gray-900 tracking-tight mb-2">No Users Found</h3>
              <p className="text-gray-400 text-sm font-medium">Try adjusting your filters or search term.</p>
           </div>
        )}
      </div>

      {/* User Details Slide-over/Drawer replacement (Simplistic for UI demo) */}
      <AnimatePresence>
        {selectedUser && (
           <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-end bg-gray-900/40 backdrop-blur-sm p-4"
            onClick={() => setSelectedUser(null)}
           >
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-full max-w-[500px] h-full bg-white rounded-[32px] shadow-2xl p-10 flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
              >
                 <div className="flex items-center justify-between mb-10">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">Account Details</h3>
                    <button onClick={() => setSelectedUser(null)} className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors">
                       <ChevronRight className="rotate-180" />
                    </button>
                 </div>

                 <div className="flex-1 overflow-y-auto space-y-10 pr-2">
                    <div className="flex items-center gap-6">
                       <div className="w-24 h-24 rounded-[28px] border-4 border-primary/20 p-1.5 focus-within:ring-4 focus-within:ring-primary/20">
                          <img src={selectedUser.avatar} alt="" className="w-full h-full rounded-[20px] object-cover" />
                       </div>
                       <div>
                          <div className="flex items-center gap-3 mb-1">
                             <h4 className="text-2xl font-black text-gray-900">{selectedUser.name}</h4>
                             <StatusBadge status={selectedUser.status} />
                          </div>
                          <p className="text-gray-500 font-medium">Joined {selectedUser.joinedDate}</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">User Type</p>
                          <p className="text-sm font-bold text-gray-900">{selectedUser.role}</p>
                       </div>
                       <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Verification</p>
                          <p className={selectedUser.verified ? "text-green-600 font-bold text-sm" : "text-orange-500 font-bold text-sm"}>
                             {selectedUser.verified ? "Verified Professional" : "Pending Approval"}
                          </p>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Communication</label>
                       <div className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl">
                          <Mail size={18} className="text-gray-400" />
                          <p className="text-sm font-bold text-gray-700">{selectedUser.email}</p>
                       </div>
                       <div className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl">
                          <Phone size={18} className="text-gray-400" />
                          <p className="text-sm font-bold text-gray-700">+1 (555) 012-3456</p>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Internal Admin Notes</label>
                       <div className="bg-gray-50 border border-gray-100 rounded-[24px] p-6">
                           <div className="flex items-center justify-between mb-4">
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Action Required</p>
                              <p className="text-[10px] font-bold text-gray-400">Apr 07, 2024</p>
                           </div>
                           <p className="text-sm text-gray-700 font-medium leading-relaxed italic border-l-4 border-primary pl-4">
                              "Check the professional qualification certificates. They seem to expire in a month."
                           </p>
                       </div>
                       <textarea 
                        className="w-full bg-white border border-gray-100 focus:ring-4 focus:ring-primary/10 rounded-2xl p-4 text-sm font-medium outline-none transition-all placeholder:text-gray-300"
                        placeholder="Add internal note for other admins..."
                        rows={3}
                       />
                    </div>
                 </div>

                 <div className="pt-8 border-t border-gray-50 flex items-center gap-4">
                    <button className="flex-1 btn-primary py-4">
                       <UserCheck size={20} />
                       {selectedUser.verified ? "Re-Verify" : "Approve Professional"}
                    </button>
                    <button className="flex-1 bg-white hover:bg-red-50 border border-gray-100 hover:border-red-100 text-red-500 font-black flex items-center justify-center gap-2 py-4 rounded-[18px] transition-all">
                       <UserX size={20} />
                       Suspend
                    </button>
                 </div>
              </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Users;
