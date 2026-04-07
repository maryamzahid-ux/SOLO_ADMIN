import React from 'react';
import { 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Bell, 
  CreditCard, 
  Briefcase, 
  Globe, 
  Trash2, 
  Save, 
  Percent, 
  DollarSign, 
  Clock,
  ExternalLink
} from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Platform Settings</h2>
          <p className="text-gray-500 font-medium text-lg">Configure system parameters, commissions, and behavior.</p>
        </div>
        <button className="btn-primary py-4 px-8 shadow-premium shadow-primary/20">
           <Save size={18} />
           <span className="text-sm font-semibold">Save System Config</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Navigation Column */}
        <div className="lg:col-span-1 border-r border-gray-100 pr-10 space-y-2">
           <button className="w-full nav-item-active">Platform & Commission</button>
           <button className="w-full nav-item">Notification Rules</button>
           <button className="w-full nav-item">Professional Verification</button>
           <button className="w-full nav-item">Payout Scheduling</button>
           <button className="w-full nav-item text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors">Admin Management</button>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-3 space-y-10">
           {/* Section 1: Commissions */}
           <div className="space-y-6">
              <h4 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                 <Percent size={20} className="text-primary" />
                 Global Commission Rules
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-10 rounded-[32px] border border-gray-50 shadow-soft">
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Standard Commission %</label>
                    <div className="relative group">
                       <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-gray-400 group-focus-within:text-primary transition-colors">%</span>
                       <input type="number" defaultValue="15" className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/50 group-hover:border-gray-300 rounded-[18px] py-4 pl-10 pr-4 text-lg font-black outline-none transition-all" />
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium px-2 italic">Applied automatically to all successful jobs platform-wide.</p>
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Customer Service Fee ($)</label>
                    <div className="relative group">
                       <DollarSign size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                       <input type="number" defaultValue="2.50" className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/50 group-hover:border-gray-300 rounded-[18px] py-4 pl-10 pr-4 text-lg font-black outline-none transition-all" />
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium px-2 italic">Fixed flat fee added to every customer invoice.</p>
                 </div>
              </div>
           </div>

           {/* Section 2: Behavior */}
           <div className="space-y-6">
              <h4 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                 <Clock size={20} className="text-primary" />
                 Service & Cancellation Behavior
              </h4>
              <div className="bg-white p-10 rounded-[32px] border border-gray-50 shadow-soft space-y-10">
                 <div className="flex items-center justify-between group">
                    <div className="max-w-md">
                       <h5 className="text-sm font-black text-gray-900 mb-1 italic tracking-tight">Free Cancellation Window</h5>
                       <p className="text-xs text-gray-500 font-medium">Allow customers to cancel for a full refund before service start time.</p>
                    </div>
                    <select className="bg-gray-50 border border-gray-100 p-4 rounded-[18px] text-sm font-black outline-none transition-all focus:ring-4 focus:ring-primary/10 min-w-[200px]">
                       <option>24 Hours Before</option>
                       <option>36 Hours Before</option>
                       <option>48 Hours Before</option>
                       <option>Never (Always charged)</option>
                    </select>
                 </div>
                 <div className="h-px bg-gray-50"></div>
                 <div className="flex items-center justify-between group">
                    <div className="max-w-md">
                       <h5 className="text-sm font-black text-gray-900 mb-1 italic tracking-tight">Dual-Confirmation Workflow</h5>
                       <p className="text-xs text-gray-500 font-medium">Require both customer and professional to mark job as complete.</p>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                       <input type="checkbox" defaultChecked className="sr-only peer" />
                       <div className="w-14 h-8 bg-gray-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                    </div>
                 </div>
                 <div className="h-px bg-gray-50"></div>
                 <div className="flex items-center justify-between group">
                    <div className="max-w-md">
                       <h5 className="text-sm font-black text-gray-900 mb-1 italic tracking-tight">Automatic Payout Trigger</h5>
                       <p className="text-xs text-gray-500 font-medium">Number of hours to wait after job completion before releasing funds.</p>
                    </div>
                     <select className="bg-gray-50 border border-gray-100 p-4 rounded-[18px] text-sm font-black outline-none transition-all focus:ring-4 focus:ring-primary/10 min-w-[200px]">
                       <option>24 Hours After</option>
                       <option>Instant (On Completion)</option>
                       <option>Manual Review Only</option>
                    </select>
                 </div>
              </div>
           </div>

           {/* Dangerous Section */}
             <div className="bg-red-50 p-10 rounded-[32px] border border-red-100 space-y-6">
                <h4 className="text-lg font-black text-red-600 tracking-tight flex items-center gap-3">
                   <ShieldAlert size={20} />
                   Critical System Actions
                </h4>
                <div className="flex items-center gap-4">
                   <button className="bg-white hover:bg-red-500 hover:text-white border border-red-200 text-red-500 font-black text-[10px] uppercase tracking-widest px-6 py-4 rounded-xl transition-all shadow-soft">Maintenance Mode</button>
                   <button className="bg-white hover:bg-red-500 hover:text-white border border-red-200 text-red-500 font-black text-[10px] uppercase tracking-widest px-6 py-4 rounded-xl transition-all shadow-soft">Wipe Session Data</button>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
