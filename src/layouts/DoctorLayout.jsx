import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Activity, 
  Users, 
  Calendar, 
  Bell, 
  MessageSquare, 
  BarChart3, 
  Settings as SettingsIcon, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sun, 
  Moon,
  Eye,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DoctorLayout = ({ children }) => {
  const { currentUser, theme, toggleTheme, alerts } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const pendingAlertCount = alerts.filter(a => a.status === 'Pending').length;

  const menuItems = [
    { name: 'Follow-Up Dashboard', path: '/dashboard', icon: Activity },
    { name: 'Patients', path: '/patients', icon: Users },
    { name: 'Patient Preview', path: '/patient-portal', icon: ExternalLink },
    { name: 'Follow-Ups', path: '/followups', icon: Calendar },
    { name: 'Patient Recovery Updates', path: '/recovery-updates', icon: Bell, badge: pendingAlertCount },
    { name: 'Reminder Center', path: '/reminders', icon: MessageSquare },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#090d16] text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans">
      
      {/* DESKTOP SIDEBAR */}
      <motion.aside 
        animate={{ width: collapsed ? 80 : 280 }}
        className="hidden md:flex flex-col bg-white dark:bg-[#0f172a] border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 z-20 shadow-xs transition-colors duration-300 overflow-hidden shrink-0"
      >
        {/* LOGO AREA */}
        <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shadow-md shrink-0 animate-drop-pulse">
              <Eye className="w-5 h-5" />
            </div>
            {!collapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-bold tracking-tight"
              >
                <span className="text-[#2563EB] dark:text-blue-400 text-lg font-extrabold">OcuTrack Care</span>
                <span className="text-slate-400 text-[10px] block -mt-1 font-semibold">Eye Follow-Up Platform</span>
              </motion.div>
            )}
          </div>
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* CLINICAL HUB BRAND CARD */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-[#2563EB] dark:text-blue-300 font-extrabold shrink-0">
              D
            </div>
            {!collapsed && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="overflow-hidden"
              >
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">Drishti Eye Care</h4>
                <p className="text-[10px] text-slate-400 truncate font-semibold">New Delhi Clinic Hub</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* MENU */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/');
            const Icon = item.icon;
            return (
              <Link 
                key={item.name}
                to={item.path}
                className={`flex items-center justify-between py-3 rounded-xl transition-all duration-200 group px-3 ${
                  isActive 
                    ? 'bg-blue-50/65 dark:bg-blue-950/30 text-[#2563EB] dark:text-blue-400 font-bold shadow-xs border-l-4 border-[#2563EB] dark:border-blue-500 rounded-l-none pl-2'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 shrink-0 transition-colors ${
                    isActive ? 'text-[#2563EB] dark:text-blue-405' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'
                  }`} />
                  {!collapsed && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm">
                      {item.name}
                    </motion.span>
                  )}
                </div>
                {!collapsed && item.badge > 0 && (
                  <motion.span 
                    initial={{ scale: 0.8 }} 
                    animate={{ scale: 1 }} 
                    className="bg-rose-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                  >
                    {item.badge}
                  </motion.span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* BOTTOM UTILITIES */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
          <button 
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-5 h-5 text-amber-500" />
                {!collapsed && <span className="text-sm">Light Mode</span>}
              </>
            ) : (
              <>
                <Moon className="w-5 h-5 text-indigo-500" />
                {!collapsed && <span className="text-sm">Dark Mode</span>}
              </>
            )}
          </button>
        </div>
      </motion.aside>

      {/* MOBILE HEADER */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 shadow-sm transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-medical-500 flex items-center justify-center text-white shadow-sm shrink-0">
              <Eye className="w-4.5 h-4.5" />
            </div>
            <div>
              <h1 className="font-bold text-sm text-medical-600 dark:text-medical-400">OcuTrack Care</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
            </button>
            <button 
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 bg-black z-40 md:hidden"
              />
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 bottom-0 w-72 bg-white dark:bg-[#0f172a] border-l border-slate-200 dark:border-slate-800 z-50 p-5 flex flex-col md:hidden"
              >
                <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-medical-500 flex items-center justify-center text-white font-bold">
                      <Eye className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-slate-800 dark:text-white">OcuTrack Care</span>
                  </div>
                  <button 
                    onClick={() => setMobileOpen(false)}
                    className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-medical-100 dark:bg-medical-950 flex items-center justify-center text-medical-700 dark:text-medical-300 font-bold shrink-0">
                    D
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">Drishti Eye Care</h4>
                    <p className="text-[10px] text-slate-400 truncate">New Delhi Clinic Hub</p>
                  </div>
                </div>

                <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
                  {menuItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/');
                    const Icon = item.icon;
                    return (
                      <Link 
                        key={item.name}
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-3 py-3 rounded-xl transition-all ${
                          isActive 
                            ? 'bg-medical-50 dark:bg-medical-950/40 text-medical-600 dark:text-medical-400 font-bold'
                            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5 shrink-0" />
                          <span className="text-sm">{item.name}</span>
                        </div>
                        {item.badge > 0 && (
                          <span className="bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* VIEWPORT */}
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>

    </div>
  );
};

export default DoctorLayout;
