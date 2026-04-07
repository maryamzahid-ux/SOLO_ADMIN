import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-[20deg] origin-top translate-x-1/2 blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-primary/10 rounded-full blur-[120px] opacity-30"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[420px] z-10"
      >
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-primary rounded-[22px] flex items-center justify-center shadow-lg shadow-primary/20 mx-auto mb-6">
            <ShieldCheck size={36} className="text-gray-900" />
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Welcome Back</h1>
          <p className="text-gray-500 font-medium tracking-tight">Access the Solo App management panel</p>
        </div>

        <div className="bg-white rounded-[32px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Email Address</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                  <Mail size={18} />
                </div>
                <input 
                  type="email" 
                  defaultValue="admin@soloapp.com"
                  className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/50 group-hover:border-gray-300 rounded-[18px] py-3.5 pl-12 pr-4 text-sm font-medium transition-all outline-none"
                  placeholder="admin@soloapp.com"
                />
              </div>
            </div>

            <div className="space-y-2">
               <div className="flex items-center justify-between pl-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs font-bold text-primary-foreground hover:text-primary transition-colors">Forgot?</button>
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  defaultValue="password"
                  className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/50 group-hover:border-gray-300 rounded-[18px] py-3.5 pl-12 pr-12 text-sm font-medium transition-all outline-none"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="remember" className="w-5 h-5 rounded-lg border-gray-200 text-primary focus:ring-primary/20 accent-primary" />
              <label htmlFor="remember" className="text-sm font-bold text-gray-700 select-none">Remember this device</label>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-primary hover:bg-[#A3E635] disabled:bg-gray-100 disabled:text-gray-400 text-gray-900 font-black py-4 rounded-[18px] shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-3 transform active:scale-[0.98]"
            >
              {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Sign in to Dashboard"}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest px-8">
            Internal Platform Access Only. All actions are logged and audited for security.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
