import React from 'react';
import { MOCK_PAYMENTS } from '../utils/mockData.ts';
import { StatusBadge } from '../components/CommonUI.tsx';
import { 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Download, 
  Filter, 
  CreditCard, 
  Briefcase, 
  MoreHorizontal,
  ChevronRight,
  TrendingUp,
  Percent
} from 'lucide-react';

const Payments: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Revenue & Payments</h2>
          <p className="text-gray-500 font-medium text-lg">Financial overview, payouts, and commission tracking.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary">
             <Download size={18} />
             <span className="text-sm font-semibold">Export CSV</span>
          </button>
          <div className="h-10 w-px bg-gray-200 mx-2"></div>
          <button className="btn-primary">
             <DollarSign size={18} />
             <span className="text-sm font-semibold">Bulk Release Payouts</span>
          </button>
        </div>
      </div>

      {/* Financial Health Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="card border-none shadow-soft p-6 flex flex-col justify-between">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Gross Transaction Volume</p>
            <div>
               <h4 className="text-3xl font-black text-gray-900 mb-2">$422,840</h4>
               <div className="flex items-center gap-1.5 text-green-600 text-[10px] font-black uppercase tracking-widest bg-green-50 px-2 py-1 rounded-lg w-fit">
                  <TrendingUp size={12} />
                  +1.2% this mth
               </div>
            </div>
         </div>
         <div className="card border-none shadow-soft p-6 flex flex-col justify-between">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Total Net Commissions</p>
            <div>
               <h4 className="text-3xl font-black text-gray-900 mb-2">$63,420</h4>
               <div className="flex items-center gap-1.5 text-primary-foreground text-[10px] font-black uppercase tracking-widest bg-primary/20 px-2 py-1 rounded-lg w-fit">
                  <Percent size={12} />
                  15% avg rate
               </div>
            </div>
         </div>
         <div className="card border-none shadow-soft p-6 flex flex-col justify-between">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Awaiting Payout</p>
            <div>
               <h4 className="text-3xl font-black text-gray-900 mb-2 font-black">$12,840.10</h4>
               <p className="text-[10px] text-gray-400 font-bold mt-2 uppercase tracking-widest">To be released in 24h</p>
            </div>
         </div>
         <div className="card border-none shadow-soft p-6 flex flex-col justify-between">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Total Refunds Issued</p>
            <div>
               <h4 className="text-3xl font-black text-gray-900 mb-2">$2,410</h4>
               <p className="text-[10px] text-red-500 font-bold mt-2 uppercase tracking-widest">0.57% refund rate</p>
            </div>
         </div>
      </div>

      {/* Payments Table */}
      <div className="card p-0 overflow-hidden border-none shadow-soft">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
           <h4 className="text-lg font-black text-gray-900 tracking-tight">Recent Transactions</h4>
           <div className="flex items-center gap-3">
              <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all">
                <Filter size={18} />
              </button>
           </div>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr>
                <th className="table-header">Transaction ID</th>
                <th className="table-header">Professional</th>
                <th className="table-header">Gross Amount</th>
                <th className="table-header">Commission</th>
                <th className="table-header">Stripe Fee</th>
                <th className="table-header">Net Payout</th>
                <th className="table-header">Status</th>
                <th className="table-header text-right pr-6">Release</th>
              </tr>
            </thead>
            <tbody>
               {MOCK_PAYMENTS.map((payment) => (
                  <tr key={payment.id} className="table-row group">
                     <td className="table-cell">
                        <span className="font-black text-gray-900 lowercase tracking-tight">{payment.id}</span>
                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-0.5">{payment.date}</p>
                     </td>
                     <td className="table-cell">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] font-black text-indigo-600 uppercase">
                              {payment.professionalName.charAt(0)}
                           </div>
                           <span className="font-bold text-sm text-gray-700">{payment.professionalName}</span>
                        </div>
                     </td>
                     <td className="table-cell font-black text-gray-900 font-black">
                        ${payment.amount.toFixed(2)}
                     </td>
                     <td className="table-cell font-bold text-gray-500">
                        -${payment.commission.toFixed(2)}
                     </td>
                     <td className="table-cell text-gray-400 font-medium">
                        -${payment.stripeFee.toFixed(2)}
                     </td>
                     <td className="table-cell font-black text-primary-foreground tracking-tight bg-primary/5 px-6">
                        ${payment.netPayout.toFixed(2)}
                     </td>
                     <td className="table-cell">
                        <StatusBadge status={payment.status} type="payment" />
                     </td>
                     <td className="table-cell text-right pr-6">
                        {payment.status === 'Pending' ? (
                           <button className="btn-primary py-2 px-6 rounded-lg text-xs font-black uppercase tracking-widest shadow-soft shadow-primary/10">Release Now</button>
                        ) : (
                           <button className="p-2 text-gray-400 hover:text-gray-900 transition-all"><MoreHorizontal size={18} /></button>
                        )}
                     </td>
                  </tr>
               ))}
            </tbody>
          </table>
        </div>
        <div className="p-6 border-t border-gray-50 bg-gray-50/20 text-center">
            <button className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-all hover:underline">Download Detailed Financial Report</button>
        </div>
      </div>
    </div>
  );
};

export default Payments;
