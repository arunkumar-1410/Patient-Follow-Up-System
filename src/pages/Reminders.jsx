import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MessageSquare, 
  Send, 
  CheckCheck, 
  AlertCircle, 
  Clock, 
  SlidersHorizontal,
  Sparkles,
  BarChart3,
  Smartphone,
  Eye,
  Check
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { motion } from 'framer-motion';

const Reminders = () => {
  const { patients, theme } = useApp();
  const [filterChannel, setFilterChannel] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  // Compile all reminders history from all patients
  const allReminders = patients.reduce((acc, patient) => {
    const rems = patient.remindersHistory.map(r => ({
      ...r,
      patientId: patient.id,
      patientName: patient.name,
      phone: patient.phone
    }));
    return [...acc, ...rems];
  }, []).sort((a,b) => b.id.localeCompare(a.id)); // Sort by newest

  // Filter reminders
  const filteredReminders = allReminders.filter(r => {
    const matchesChannel = filterChannel === 'All' || r.type === filterChannel;
    const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
    return matchesChannel && matchesStatus;
  });

  // Recharts Metrics
  const complianceStats = [
    { name: 'WhatsApp', Sent: 145, Delivered: 142, Failed: 3 },
    { name: 'SMS Text', Sent: 95, Delivered: 88, Failed: 7 }
  ];

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Reminders Command Center</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">
            Track SMS & WhatsApp eye-drop alarm queues, analyze channel effectiveness, and review simulated dispatches.
          </p>
        </div>
      </div>

      {/* QUICK ANALYTICS METRICS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Statistics Panels */}
        <div className="glass-card rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold tracking-tight">Reminder Delivery Performance</h3>
            <p className="text-xs text-slate-400 mt-0.5">Average dispatch compliance metrics across SMS/WhatsApp queues</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Deliverability</span>
              <h4 className="text-2xl font-black text-emerald-500 mt-1">95.8%</h4>
              <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">230/240 Sent</span>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Failed Deliv.</span>
              <h4 className="text-2xl font-black text-rose-500 mt-1">4.2%</h4>
              <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">10 Alerts Red</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Current system integrates with <span className="text-medical-600 dark:text-medical-400 font-bold">Twilio & Meta Cloud API</span>.
          </div>
        </div>

        {/* Recharts Bar Graph */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold tracking-tight">Messaging Channels Success Rate</h3>
              <p className="text-xs text-slate-400 mt-0.5">Comparison metrics of SMS vs WhatsApp delivered logs</p>
            </div>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complianceStats} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: theme==='dark'?'#1e293b':'#ffffff', border: 'none', borderRadius: '12px' }} />
                <Legend fontSize={10} />
                <Bar dataKey="Delivered" fill="#10b981" radius={[4, 4, 0, 0]} name="Successful" />
                <Bar dataKey="Failed" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Failed Logs" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* FILTER CONTROL CARD */}
      <div className="glass-card rounded-2xl p-4 shadow-sm flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-4.5 h-4.5 text-slate-400" />
          
          <select
            value={filterChannel}
            onChange={(e) => setFilterChannel(e.target.value)}
            className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2 text-xs font-bold outline-hidden focus:border-medical-500 dark:text-white"
          >
            <option value="All">All Channels</option>
            <option value="WhatsApp">WhatsApp Only</option>
            <option value="SMS">SMS Message</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2 text-xs font-bold outline-hidden focus:border-medical-500 dark:text-white"
          >
            <option value="All">All Statuses</option>
            <option value="Delivered">Delivered successfully</option>
            <option value="Scheduled">Scheduled Queues</option>
            <option value="Failed">Failed dispatches</option>
          </select>
        </div>
      </div>

      {/* LOGS GRID - INCORPORATES WHATSAPP SIMULATION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dispatch Log Feed Table (Col-Span 2) */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 shadow-sm overflow-hidden flex flex-col">
          <div className="mb-4">
            <h3 className="text-base font-bold tracking-tight">Active Reminders Queue logs</h3>
            <p className="text-xs text-slate-400 mt-0.5">Chronological ledger of droppers notifications sent to patients</p>
          </div>

          <div className="overflow-x-auto flex-1 max-h-[460px] overflow-y-auto pr-1">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  <th className="pb-3">Patient</th>
                  <th className="pb-3">Reminder Channel & Msg</th>
                  <th className="pb-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {filteredReminders.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-16 text-center text-xs text-slate-400">
                      No matching dispatches found.
                    </td>
                  </tr>
                ) : (
                  filteredReminders.map((rem) => (
                    <tr key={rem.id} className="text-xs font-semibold group hover:bg-slate-50/50 dark:hover:bg-slate-900/20">
                      <td className="py-4.5 pr-4 shrink-0">
                        <div className="font-bold text-slate-900 dark:text-white">{rem.patientName}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{rem.phone}</div>
                      </td>
                      <td className="py-4.5 pr-4">
                        <div className="font-bold flex items-center gap-1 text-slate-700 dark:text-slate-300">
                          {rem.type} ({rem.time})
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium leading-relaxed max-w-sm mt-0.5">
                          "{rem.message}"
                        </p>
                      </td>
                      <td className="py-4.5 text-center shrink-0">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          rem.status === 'Delivered' 
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' 
                            : rem.status === 'Failed' 
                            ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 animate-pulse'
                            : 'bg-blue-50 text-blue-600 dark:bg-blue-950/20'
                        }`}>
                          {rem.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* WHATSAPP VISUAL PREVIEW SIMULATOR CARD */}
        <div className="glass-card rounded-3xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden bg-slate-50 dark:bg-[#090d16]">
          <div>
            <h3 className="text-base font-bold tracking-tight flex items-center gap-1.5">
              <Smartphone className="w-5 h-5 text-medical-500" /> WhatsApp Live Simulator
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Simulated rendering of what surgery patients see on their phones</p>
          </div>

          {/* Simulated WhatsApp Frame */}
          <div className="my-6 flex-1 flex flex-col justify-end bg-[#efeae2] dark:bg-[#0b141a] rounded-3xl border border-slate-350 dark:border-slate-800 p-4 min-h-[300px] shadow-inner relative">
            {/* WA Top Title Bar */}
            <div className="absolute top-0 left-0 right-0 bg-[#075e54] dark:bg-[#202c33] text-white py-2.5 px-4 flex items-center gap-2 rounded-t-3xl shadow-sm">
              <div className="w-7 h-7 bg-white/25 rounded-full flex items-center justify-center font-bold text-xs">
                D
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold leading-tight">Drishti Eye Hospital</h4>
                <span className="text-[8px] text-teal-200 dark:text-emerald-400 font-medium block">Online • Official Business</span>
              </div>
            </div>

            {/* Chats Bubbles Container */}
            <div className="space-y-3.5 mt-8 max-h-[220px] overflow-y-auto pr-1">
              
              {/* Patient Bubble */}
              <div className="flex justify-start">
                <div className="max-w-[85%] bg-white dark:bg-[#202c33] rounded-2xl rounded-tl-xs p-3 text-[11px] leading-relaxed shadow-xs relative">
                  <span className="text-slate-400 block text-[9px] mb-0.5">Today • Scheduled Daily Dropper Alert</span>
                  <p className="text-slate-800 dark:text-slate-200 font-medium">
                    Namaste Ravi! Time for your <strong className="text-medical-600 dark:text-medical-400">Pred Forte (Steroid)</strong> eye drop medication (1 drop in the right eye). 
                  </p>
                  <div className="mt-2 p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div>
                      <strong className="text-[9px] block text-slate-800 dark:text-slate-200">Personal Recovery Portal</strong>
                      <span className="text-[8px] text-slate-400">Click to record drop taken</span>
                    </div>
                    <span className="text-[8px] font-bold text-medical-600 dark:text-medical-400 hover:underline">
                      Open Portal &rarr;
                    </span>
                  </div>
                  {/* Delivery time tickers */}
                  <span className="text-[8px] text-slate-400 absolute right-2 bottom-1 flex items-center gap-0.5">
                    08:00 AM <CheckCheck className="w-3 h-3 text-[#34b7f1]" />
                  </span>
                </div>
              </div>

            </div>
          </div>

          <div className="text-[10px] text-slate-400 text-center font-medium leading-relaxed">
            WhatsApp official templates are pre-approved by Meta for high compliance deliverability.
          </div>
        </div>

      </div>

    </div>
  );
};

export default Reminders;
