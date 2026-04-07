import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isUp: boolean;
  };
  color?: string;
  description?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, color = "primary", description }) => {
  return (
    <motion.div 
      whileHover={{ y: -4, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.04)" }}
      className="card relative overflow-hidden group border-none shadow-soft"
    >
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">{title}</p>
          <h3 className="text-3xl font-black text-gray-900 tracking-tight">{value}</h3>
          {trend && (
            <div className={clsx(
              "flex items-center gap-1.5 mt-2.5 text-xs font-bold px-2 py-1 rounded-lg w-fit",
              trend.isUp ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
            )}>
              {trend.isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {trend.value}
            </div>
          )}
          {description && !trend && (
             <p className="text-xs text-gray-400 mt-2 font-medium">{description}</p>
          )}
        </div>
        <div className={clsx(
          "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110",
          color === "primary" ? "bg-primary/10 text-primary-foreground shadow-[0_0_15px_rgba(190,242,100,0.2)]" : "bg-gray-100 text-gray-600"
        )}>
          <Icon size={26} strokeWidth={2.5} />
        </div>
      </div>
      
      {/* Decorative gradient background elements */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all duration-500"></div>
    </motion.div>
  );
};

export const StatusBadge: React.FC<{ status: string; type?: 'user' | 'job' | 'payment' }> = ({ status, type }) => {
  const getStyles = () => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'completed':
      case 'succeeded':
      case 'resolved':
        return 'bg-green-50 text-green-700 border border-green-100';
      case 'pending':
      case 'in progress':
      case 'under review':
      case 'requested':
        return 'bg-orange-50 text-orange-700 border border-orange-100';
      case 'inactive':
      case 'suspended':
      case 'cancelled':
      case 'failed':
      case 'no-show':
        return 'bg-red-50 text-red-700 border border-red-100';
      default:
        return 'bg-gray-50 text-gray-600 border border-gray-100';
    }
  };

  return (
    <span className={clsx("px-3 py-1 text-[10px] uppercase font-black tracking-widest rounded-full leading-none", getStyles())}>
      {status}
    </span>
  );
};
