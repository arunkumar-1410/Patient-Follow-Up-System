import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Eye, Shield, Lock, User, ArrowRight, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const { loginDoctor, currentUser, theme, toggleTheme } = useApp();
  const navigate = useNavigate();
  const [doctorId, setDoctorId] = useState('');
  const [password, setPassword] = useState('password123'); // Demo password default
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect to dashboard
  React.useEffect(() => {
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!doctorId.trim()) {
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      const success = loginDoctor(doctorId, password);
      setIsLoading(false);
      if (success) {
        navigate('/dashboard');
      }
    }, 800);
  };

  const autofill = (id) => {
    setDoctorId(id);
    setPassword('password123');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f8fafc] dark:bg-[#020617] text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full bg-medical-50/50 dark:bg-medical-950/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-cyan-50/50 dark:bg-cyan-950/10 blur-[120px] pointer-events-none" />

      {/* THEME TOGGLE BUTTON */}
      <button 
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:scale-105 transition-all z-10"
      >
        {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-indigo-500" />}
      </button>

      {/* LEFT SIDE: Promotional Branding */}
      <div className="hidden md:flex flex-col justify-between w-[45%] bg-gradient-to-br from-medical-600 to-medical-800 dark:from-medical-950 dark:to-slate-950 p-12 text-white relative">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <Eye className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">OcuTrack AI</h1>
            <p className="text-[10px] text-medical-200 tracking-widest uppercase font-semibold">Eye Care Intelligence</p>
          </div>
        </div>

        <div className="my-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-white/10 text-white border border-white/20 text-xs px-3 py-1 rounded-full font-semibold">
              Clinic Operations Portal
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight leading-tight mt-4">
              Advanced Patient <br />
              <span className="text-medical-200">Follow-Up System</span>
            </h2>
            <p className="text-sm text-medical-100/80 mt-4 leading-relaxed max-w-sm">
              Helping Indian ophthalmologists monitor medication compliance, recover surgery patients faster, and review AI-triggered risk reports seamlessly.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 pt-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 backdrop-blur-xs">
              <h4 className="font-bold text-lg text-medical-200">89%</h4>
              <p className="text-xs text-medical-100/70 mt-0.5">Average compliance increase</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 backdrop-blur-xs">
              <h4 className="font-bold text-lg text-medical-200">2x</h4>
              <p className="text-xs text-medical-100/70 mt-0.5">Faster symptom reaction time</p>
            </div>
          </div>
        </div>

        <div className="text-xs text-medical-200/50 flex justify-between">
          <span>© Drishti Eye Care Hospital</span>
          <span>Version 3.1.0</span>
        </div>
      </div>

      {/* RIGHT SIDE: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-[460px] bg-white dark:bg-slate-900 md:dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-8 md:p-10 shadow-premium dark:shadow-2xl backdrop-filter backdrop-blur-md relative"
        >
          {/* Mobile hospital header */}
          <div className="flex items-center gap-3 md:hidden mb-6">
            <div className="w-10 h-10 rounded-lg bg-medical-500 flex items-center justify-center text-white">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-800 dark:text-white leading-tight">Drishti Eye Hospital</h2>
              <span className="text-[10px] text-slate-400">OcuTrack Patient Follow-Up</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Staff Portal Login</h3>
            <p className="text-sm text-slate-400 mt-1.5 font-medium">Enter your hospital credentials to manage patients.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Staff ID */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Hospital Staff ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-5 h-5" />
                </div>
                <input 
                  type="text" 
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  placeholder="e.g. EC1024"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 focus:ring-2 focus:ring-medical-500/20 rounded-2xl py-3 pl-11 pr-4 text-sm font-semibold outline-hidden transition-all dark:text-white"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Password</label>
                <a href="#forgot" className="text-xs text-medical-600 dark:text-medical-400 font-semibold hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 focus:ring-2 focus:ring-medical-500/20 rounded-2xl py-3 pl-11 pr-4 text-sm font-semibold outline-hidden transition-all dark:text-white"
                  required
                />
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded-md border-slate-300 dark:border-slate-700 text-medical-500 focus:ring-medical-500/30 w-4.5 h-4.5 accent-medical-500"
                />
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Keep me logged in</span>
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-medical-500 hover:bg-medical-600 text-white rounded-2xl py-3.5 font-bold text-sm tracking-wide shadow-md shadow-medical-100 dark:shadow-none hover:shadow-lg transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Verify Credentials <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Demo Section */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              <Shield className="w-4 h-4 text-medical-500" />
              <span>Demo Accounts (Autofill)</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => autofill('EC1024')}
                className="text-[11px] font-bold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-medical-300 hover:text-medical-600 transition-colors flex flex-col items-start"
              >
                <span className="text-slate-700 dark:text-slate-300 font-semibold">EC1024</span>
                <span className="text-[9px] text-slate-400 font-normal">Dr. Rakesh (Cataract)</span>
              </button>
              <button 
                onClick={() => autofill('EC2035')}
                className="text-[11px] font-bold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-medical-300 hover:text-medical-600 transition-colors flex flex-col items-start"
              >
                <span className="text-slate-700 dark:text-slate-300 font-semibold">EC2035</span>
                <span className="text-[9px] text-slate-400 font-normal">Dr. Ananya (Glaucoma)</span>
              </button>
              <button 
                onClick={() => autofill('OP7845')}
                className="text-[11px] font-bold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-medical-300 hover:text-medical-600 transition-colors flex flex-col items-start"
              >
                <span className="text-slate-700 dark:text-slate-300 font-semibold">OP7845</span>
                <span className="text-[9px] text-slate-400 font-normal">Dr. Vivek (Retina)</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default Login;
