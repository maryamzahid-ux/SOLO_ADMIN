import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Users, 
  CircleCheck, 
  Briefcase, 
  CreditCard, 
  SquareX, 
  AlertCircle, 
  History, 
  Settings,
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'User Management', icon: Users, path: '/users' },
    { name: 'Verification Queue', icon: CircleCheck, path: '/verification' },
    { name: 'Booking Management', icon: Briefcase, path: '/bookings' },
    { name: 'Payments & Revenue', icon: CreditCard, path: '/payments' },
    { name: 'Cancellations & Refunds', icon: SquareX, path: '/cancellations' },
    { name: 'Disputes', icon: AlertCircle, path: '/disputes' },
    { name: 'Audit Logs', icon: History, path: '/audit-logs' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="w-72 bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="p-8 pb-10 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-soft">
          <ShieldCheck size={24} className="text-gray-900" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 leading-tight">Solo</h1>
          <p className="text-[10px] uppercase tracking-[0.1em] font-semibold text-gray-400">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              isActive ? "nav-item-active" : "nav-item"
            }
          >
            <item.icon size={20} />
            <span className="text-sm font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-50">
        <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary-foreground text-sm">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-semibold truncate">Jane Doe</p>
            <p className="text-[10px] text-gray-500 truncate">Super Admin</p>
          </div>
          <button className="text-gray-400 hover:text-gray-900 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
