import React from 'react';
import { StatCard, StatusBadge } from '../components/CommonUI.tsx';
import { 
  Users, 
  UserCheck, 
  Briefcase, 
  CircleCheckBig, 
  CircleX, 
  DollarSign, 
  Activity, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Clock,
  ExternalLink
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { CHART_REVENUE_DATA, CHART_JOBS_DATA, MOCK_USERS, MOCK_JOBS, MOCK_AUDIT_LOGS } from '../utils/mockData';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-10 pb-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Platform Overview</h2>
          <p className="text-gray-500 font-medium text-lg">Here's what's happening on Solo today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-soft">
            <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Action Required</p>
              <h4 className="text-xl font-black text-gray-900">3 Verifications</h4>
            </div>
            <button className="ml-4 w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center justify-center transition-colors">
              <ArrowRight size={20} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Users" 
          value="12,842" 
          icon={Users} 
          trend={{ value: "12% inc", isUp: true }}
          color="primary"
        />
        <StatCard 
          title="Active Professionals" 
          value="3,420" 
          icon={UserCheck} 
          trend={{ value: "5% inc", isUp: true }}
          color="gray"
        />
        <StatCard 
          title="Completed Jobs" 
          value="48,210" 
          icon={CircleCheckBig} 
          trend={{ value: "8% inc", isUp: true }}
          color="gray"
        />
        <StatCard 
          title="Platform Fees" 
          value="$94,200" 
          icon={DollarSign} 
          trend={{ value: "18% inc", isUp: true }}
          color="primary"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Column */}
        <div className="lg:col-span-2 space-y-8">
           {/* Revenue Chart */}
          <div className="card h-[450px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-xl font-black text-gray-900 tracking-tight">Revenue Trend</h4>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Platform commissions & fees (Last 7 Days)</p>
              </div>
              <div className="flex bg-gray-50 p-1.5 rounded-xl">
                 <button className="px-5 py-2 text-xs font-black uppercase tracking-widest bg-white shadow-soft rounded-lg text-gray-900">Weekly</button>
                 <button className="px-5 py-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-600 transition-colors">Monthly</button>
              </div>
            </div>
            <div className="flex-1 w-full -ml-8 -mb-4">
              <ResponsiveContainer width="105%" height="100%">
                <AreaChart data={CHART_REVENUE_DATA} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#BEF264" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#BEF264" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                    dy={15}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '16px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                      padding: '12px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#BEF264" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {/* Secondary stats or mini charts */}
             <div className="card h-[320px] flex flex-col">
                <h4 className="text-lg font-black text-gray-900 tracking-tight mb-6">Job Success Rate</h4>
                <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CHART_JOBS_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                      />
                      <Bar dataKey="completed" fill="#BEF264" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
             </div>

             <div className="card h-[320px] flex flex-col justify-between">
                <div>
                   <h4 className="text-lg font-black text-gray-900 tracking-tight mb-2">Pending Refunds</h4>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Immediate attention required</p>
                </div>
                <div className="space-y-4">
                   {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-red-100 text-red-500 rounded-lg flex items-center justify-center">
                               <Clock size={16} />
                            </div>
                            <div>
                               <p className="text-xs font-bold text-gray-900">Job #REF-902{i}</p>
                               <p className="text-[10px] text-gray-500 font-medium">$120.40 • 2h ago</p>
                            </div>
                         </div>
                         <button className="p-1.5 text-primary-foreground hover:bg-white rounded-lg transition-all">
                            <ExternalLink size={14} />
                         </button>
                      </div>
                   ))}
                </div>
                <button className="w-full btn-secondary text-xs uppercase tracking-widest font-black py-3 mt-2">View Refund Queue</button>
             </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
           {/* Recent Activity */}
           <div className="card min-h-[500px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xl font-black text-gray-900 tracking-tight">Audit Trail</h4>
                <Activity size={20} className="text-primary" />
              </div>
              <div className="flex-1 space-y-8 relative after:absolute after:top-0 after:left-[19px] after:bottom-0 after:w-px after:bg-gray-100 px-1">
                 {MOCK_AUDIT_LOGS.map((log, idx) => (
                    <div key={log.id} className="relative z-10 flex gap-6 group">
                       <div className="w-10 h-10 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center shrink-0 group-hover:border-primary transition-colors duration-300">
                          <div className="w-2 h-2 bg-gray-300 rounded-full group-hover:bg-primary group-hover:scale-150 transition-all"></div>
                       </div>
                       <div className="flex-1">
                          <div className="flex items-center justify-between mb-1.5">
                             <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{log.adminName}</h5>
                             <span className="text-[10px] font-bold text-gray-400">{log.timestamp.split(' ')[1]}</span>
                          </div>
                          <p className="text-sm font-bold text-gray-900 mb-1">{log.action}</p>
                          <p className="text-xs text-gray-500 font-medium leading-relaxed">{log.details}</p>
                       </div>
                    </div>
                 ))}
                 {/* Visual placeholder for more logs */}
                 <div className="flex justify-center pt-4">
                    <button className="text-xs font-black text-primary-foreground uppercase tracking-widest hover:underline">View All Logs</button>
                 </div>
              </div>
           </div>

           {/* Quick Actions Card */}
           <div className="card bg-primary/10 border-primary/20">
              <h4 className="text-lg font-black text-gray-900 tracking-tight mb-6">Service Health</h4>
              <div className="space-y-6">
                 <div>
                    <div className="flex items-center justify-between mb-2.5">
                       <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Customer Satisfaction</p>
                       <span className="text-sm font-black">98.4%</span>
                    </div>
                    <div className="w-full h-2 bg-white/50 rounded-full overflow-hidden">
                       <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '98.4%' }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex items-center justify-between mb-2.5">
                       <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Professional Verification Rate</p>
                       <span className="text-sm font-black">74.2%</span>
                    </div>
                    <div className="w-full h-2 bg-white/50 rounded-full overflow-hidden">
                       <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '74.2%' }}></div>
                    </div>
                 </div>
              </div>
              <div className="mt-8 p-4 bg-white/40 border border-white/60 rounded-2xl">
                 <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Platform Tip</p>
                 <p className="text-xs font-medium text-gray-700 italic">"Peak booking times detected on weekends (2PM-6PM). Ensure support staff is ready."</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
