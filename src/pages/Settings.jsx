import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings as SettingsIcon, 
  User, 
  Building2, 
  Bell, 
  Moon, 
  Sun, 
  Check, 
  Lock, 
  Sparkles,
  Smartphone,
  Save
} from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const { currentUser, theme, toggleTheme } = useApp();

  // Settings Local States
  const [hospitalName, setHospitalName] = useState('Drishti Eye Care Hospital');
  const [dispatchInterval, setDispatchInterval] = useState('60');
  const [remType, setRemType] = useState('WhatsApp');
  const [waTemplate, setWaTemplate] = useState('Namaste {Name}! Time for your {Medicine} eye drop medication ({Dosage} drop). Keep recovering perfectly!');
  const [smsTemplate, setSmsTemplate] = useState('Drishti Eye Care: Reminder for {Name} to take {Medicine} ({Dosage}).');

  // Interactive saving handler
  const handleSave = (e) => {
    e.preventDefault();
    toast.success('System configuration saved successfully!', {
      style: {
        borderRadius: '12px',
        background: theme === 'dark' ? '#1e293b' : '#ffffff',
        color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      }
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Portal Configuration</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">
            Customize eye clinic settings, modify automated drops message templates, and manage physician credentials.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column Settings (Col-Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Hospital Profile Card */}
          <div className="glass-card rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Building2 className="w-5 h-5 text-medical-500" />
              <h3 className="text-base font-bold">Hospital Profile & Branding</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Hospital Name</label>
                <input 
                  type="text" 
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:border-medical-500 rounded-xl py-2 px-3 text-xs font-semibold outline-hidden dark:text-white"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Clinic Location</label>
                <input 
                  type="text" 
                  defaultValue="New Delhi, India"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:border-medical-500 rounded-xl py-2 px-3 text-xs font-semibold outline-hidden dark:text-white"
                  required
                />
              </div>
            </div>
          </div>

          {/* Automated Reminders templates customizer */}
          <div className="glass-card rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Smartphone className="w-5 h-5 text-medical-500" />
              <h3 className="text-base font-bold">Messaging Template Customizer</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">WhatsApp Message Template</label>
                <textarea 
                  rows="3"
                  value={waTemplate}
                  onChange={(e) => setWaTemplate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:border-medical-500 rounded-xl py-2 px-3 text-xs outline-hidden text-slate-800 dark:text-white font-medium leading-relaxed"
                  required
                />
                <span className="text-[10px] text-slate-400 font-medium">Use markers like {`{Name}`} and {`{Medicine}`} for dynamic parsing in dispatches.</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">SMS Text Template</label>
                <textarea 
                  rows="2"
                  value={smsTemplate}
                  onChange={(e) => setSmsTemplate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:border-medical-500 rounded-xl py-2 px-3 text-xs outline-hidden text-slate-800 dark:text-white font-medium leading-relaxed"
                  required
                />
              </div>
            </div>
          </div>

          {/* Reminder Dispatch frequencies */}
          <div className="glass-card rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Bell className="w-5 h-5 text-medical-500" />
              <h3 className="text-base font-bold">Cron Dispatch Intervals</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Queue Verification Period</label>
                <select
                  value={dispatchInterval}
                  onChange={(e) => setDispatchInterval(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:border-medical-500 rounded-xl py-2 px-3 text-xs font-bold outline-hidden dark:text-white"
                >
                  <option value="15">Every 15 Minutes</option>
                  <option value="30">Every 30 Minutes</option>
                  <option value="60">Hourly Queues (Default)</option>
                  <option value="360">Twice Daily dispatches</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Alert Delivery Channels</label>
                <div className="flex items-center gap-4 py-2 text-xs font-bold text-slate-500">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-medical-500" /> WhatsApp
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-medical-500" /> SMS Text
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-medical-500 hover:bg-medical-600 text-white font-bold text-xs tracking-wider shadow-md hover:scale-[1.01] transition-all flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" /> Save System Variables
            </button>
          </div>

        </div>

        {/* Right Column (Theme controls + Staff Profile Card) */}
        <div className="space-y-6">
          
          {/* Theme Toggler Settings */}
          <div className="glass-card rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
              <h3 className="text-base font-bold">Interface Style</h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { if (theme==='dark') toggleTheme(); }}
                className={`py-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                  theme === 'light' 
                    ? 'bg-medical-50 border-medical-300 text-medical-600' 
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sun className="w-4 h-4" /> Light theme
              </button>
              <button
                type="button"
                onClick={() => { if (theme==='light') toggleTheme(); }}
                className={`py-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                  theme === 'dark' 
                    ? 'bg-slate-800 border-slate-700 text-white' 
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-750'
                }`}
              >
                <Moon className="w-4 h-4" /> Dark theme
              </button>
            </div>
          </div>

          {/* Active Doctor Profile Card */}
          <div className="glass-card rounded-3xl p-6 shadow-sm space-y-4 relative overflow-hidden bg-gradient-to-br from-medical-500/5 to-cyan-500/5">
            <div className="flex items-center gap-2 border-b border-slate-150 dark:border-slate-800/80 pb-3">
              <User className="w-5 h-5 text-medical-500" />
              <h3 className="text-base font-bold">Physician Account</h3>
            </div>

            <div className="space-y-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-medical-500 text-white font-bold flex items-center justify-center shrink-0">
                  {currentUser.name.split(' ').pop().charAt(0)}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-850 dark:text-white leading-tight">{currentUser.name}</h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">{currentUser.specialty}</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold">Hospital Physician ID</span>
                  <span className="font-extrabold text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-md">
                    {currentUser.id}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold">Registered hospital</span>
                  <span className="font-extrabold">{currentUser.hospital}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Clinician Specialist Directory */}
          <div className="glass-card rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Building2 className="w-5 h-5 text-indigo-500" />
              <h3 className="text-base font-bold">Drishti Medical Roster</h3>
            </div>

            <div className="space-y-3.5">
              {[
                { name: 'Dr. Rakesh Sharma', title: 'Cataract & Refractive Surgeon', initial: 'RS' },
                { name: 'Dr. Vivek Patel', title: 'Retina & Ocular Oncologist', initial: 'VP' },
                { name: 'Dr. Ananya Rao', title: 'Glaucoma & Cornea Specialist', initial: 'AR' },
                { name: 'Dr. Pradeep Kumar', title: 'Pediatric Ophthalmologist', initial: 'PK' }
              ].map((doc) => (
                <div key={doc.name} className="flex items-center gap-3 text-xs font-semibold">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold flex items-center justify-center shrink-0">
                    {doc.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-850 dark:text-white leading-none">{doc.name}</h4>
                    <span className="text-[10px] text-slate-450 dark:text-slate-500 font-medium block mt-1">{doc.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </form>
    </div>
  );
};

export default Settings;
