import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  BellRing, 
  ArrowRight,
  TrendingUp,
  Activity,
  Heart,
  Eye,
  Plus,
  Phone,
  Video,
  Clock,
  ChevronDown
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { patients, alerts, theme, doctorFilter, setDoctorFilter, rescheduleAppointment, sendRecoveryAccess } = useApp();
  const navigate = useNavigate();
  const [dispatchModalPatient, setDispatchModalPatient] = useState(null);
  const [dispatchChannel, setDispatchChannel] = useState('whatsapp');
  const [activeQueueTab, setActiveQueueTab] = useState("today");

  // 1. Live Filter by Doctor
  const filteredPatients = doctorFilter === 'All' 
    ? patients 
    : patients.filter(p => p.doctorAssigned === doctorFilter);

  const filteredAlerts = doctorFilter === 'All' 
    ? alerts 
    : alerts.filter(a => a.doctorAssigned === doctorFilter);

  // 2. Statistics Calculations
  const totalPatients = filteredPatients.length;
  
  // Today's Follow-ups: target date is 2026-05-20 (our primary cohort date)
  const todaysFollowups = filteredPatients.filter(p => p.followupDate === '2026-05-20');
  const todaysFollowupsCount = todaysFollowups.length;

  // Medication Adherence Rate
  const avgCompliance = Math.round(
    filteredPatients.reduce((sum, p) => {
      const lastHist = p.complianceHistory[p.complianceHistory.length - 1];
      return sum + (lastHist ? lastHist.compliance : 0);
    }, 0) / (totalPatients || 1)
  );

  // Recovering Patients (Stable & high recovery progress)
  const recoveringCount = filteredPatients.filter(p => p.symptomStatus === 'Stable' && p.recoveryProgress > 60).length;

  // Missed Eye Drops (Compliance below 60%)
  const missedDropsCount = filteredPatients.filter(p => {
    const lastHist = p.complianceHistory[p.complianceHistory.length - 1];
    return lastHist && lastHist.compliance < 60;
  }).length;

  // Active Pending Alert Updates
  const pendingUpdatesCount = filteredAlerts.filter(a => a.status === 'Pending').length;

  // 3. Format Charts Data
  const complianceTrendData = [
    { name: 'May 11', compliance: 86 },
    { name: 'May 12', compliance: 84 },
    { name: 'May 13', compliance: 82 },
    { name: 'May 14', compliance: 89 },
    { name: 'May 15', compliance: 80 },
    { name: 'May 16', compliance: 78 },
  ];


  // 4. Interactive Call Triggers
  const handleCallPatient = (patientName, number) => {
    toast.success(`Calling ${patientName} (${number})...`, {
      icon: '📞',
      style: { borderRadius: '12px' }
    });
  };

  const handleVideoConsult = (patientName) => {
    toast.success(`Initializing encrypted video consultation room for ${patientName}...`, {
      icon: '📹',
      style: { borderRadius: '12px' }
    });
  };

  // 5. Follow-Up Queue Divisions
  const todayQueue = filteredPatients.filter(p => p.followupDate === '2026-05-20');
  const upcomingQueue = filteredPatients.filter(p => p.followupStatus === 'Upcoming' && p.followupDate !== '2026-05-20');
  const missedQueue = filteredPatients.filter(p => p.followupStatus === 'Overdue');
  const medicationMissedQueue = filteredPatients.filter(p => {
    const lastHist = p.complianceHistory[p.complianceHistory.length - 1];
    return lastHist && lastHist.compliance < 70;
  });

  const getQueueList = () => {
    switch (activeQueueTab) {
      case 'today': return todayQueue;
      case 'upcoming': return upcomingQueue;
      case 'missed': return missedQueue;
      case 'medMissed': return medicationMissedQueue;
      default: return todayQueue;
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Patient Follow-Up Command Center</h1>
          <p className="text-slate-500 dark:text-slate-400 font-semibold text-xs mt-1">
            Track recovery progress, medicines, follow-ups, and patient recovery updates.
          </p>
        </div>

        {/* TOP FILTER BAR */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="pl-4 pr-10 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold shadow-xs cursor-pointer hover:border-blue-400 transition-all appearance-none"
            >
              <option value="All">All Doctors</option>
              <option value="Dr. Rakesh Sharma">Dr. Rakesh Sharma</option>
              <option value="Dr. Vivek Patel">Dr. Vivek Patel</option>
              <option value="Dr. Ananya Rao">Dr. Ananya Rao</option>
              <option value="Dr. Pradeep Kumar">Dr. Pradeep Kumar</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          <button 
            onClick={() => navigate('/patients/add')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs tracking-wide shadow-md hover:scale-[1.02] transition-all"
          >
            <Plus className="w-4.5 h-4.5" /> Add Patient Setup
          </button>
        </div>
      </div>

      {/* STATS TILES GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {/* STAT 1: Total Patients */}
        <div className="bg-blue-50/40 dark:bg-blue-950/15 border border-blue-200/50 dark:border-blue-900/40 rounded-2xl p-4 flex flex-col justify-between hover:shadow-premium transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Total Patients</span>
            <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-500"><Users className="w-4 h-4" /></div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalPatients}</h3>
            <span className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold block mt-0.5">Assigned cohort</span>
          </div>
        </div>

        {/* STAT 2: Today's Follow-Ups */}
        <div className="bg-teal-50/40 dark:bg-teal-950/15 border border-teal-200/50 dark:border-teal-900/40 rounded-2xl p-4 flex flex-col justify-between hover:shadow-premium transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Today's Follow-Ups</span>
            <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400"><Calendar className="w-4 h-4" /></div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-teal-600 dark:text-teal-400">{todaysFollowupsCount}</h3>
            <span className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold block mt-0.5">Scheduled checks</span>
          </div>
        </div>

        {/* STAT 3: Medicine Adherence */}
        <div className="bg-emerald-50/40 dark:bg-emerald-950/15 border border-emerald-200/50 dark:border-emerald-900/40 rounded-2xl p-4 flex flex-col justify-between hover:shadow-premium transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Medicine Adherence</span>
            <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-450"><CheckCircle2 className="w-4 h-4" /></div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{avgCompliance || 0}%</h3>
            <span className="text-[9px] text-emerald-500 font-semibold block mt-0.5">⭐ Adherence score</span>
          </div>
        </div>

        {/* STAT 4: Active Recovery */}
        <div className="bg-sky-50/40 dark:bg-sky-950/15 border border-sky-200/50 dark:border-sky-900/40 rounded-2xl p-4 flex flex-col justify-between hover:shadow-premium transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Active Recovery</span>
            <div className="p-1.5 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400"><Heart className="w-4 h-4" /></div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-sky-600 dark:text-sky-400">{recoveringCount}</h3>
            <span className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold block mt-0.5">Stable profiles</span>
          </div>
        </div>

        {/* STAT 5: Missed Drops */}
        <div className="bg-amber-50/40 dark:bg-amber-950/15 border border-amber-200/50 dark:border-amber-900/40 rounded-2xl p-4 flex flex-col justify-between hover:shadow-premium transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Missed drops</span>
            <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400"><AlertTriangle className="w-4 h-4" /></div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{missedDropsCount}</h3>
            <span className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold block mt-0.5">Adherence &lt; 60%</span>
          </div>
        </div>

        {/* STAT 6: Recovery Updates */}
        <div 
          onClick={() => navigate('/recovery-updates')}
          className={`bg-purple-50/40 dark:bg-purple-950/15 border border-purple-200/50 dark:border-purple-900/40 rounded-2xl p-4 flex flex-col justify-between hover:shadow-premium transition-all cursor-pointer ${
            pendingUpdatesCount > 0 ? 'ring-2 ring-purple-500/50' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Recovery Updates</span>
            <div className={`p-1.5 rounded-lg ${pendingUpdatesCount > 0 ? 'bg-purple-500 text-white animate-pulse' : 'bg-purple-100 dark:bg-purple-950 text-purple-600'}`}>
              <BellRing className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className={`text-2xl font-extrabold ${pendingUpdatesCount > 0 ? 'text-purple-600 dark:text-purple-400' : 'text-slate-600 dark:text-slate-400'}`}>
              {pendingUpdatesCount}
            </h3>
            <span className="text-[9px] text-slate-455 dark:text-slate-500 font-semibold block mt-0.5">Pending triage</span>
          </div>
        </div>
      </div>

      {/* CHARTS CONTAINER GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Compliance trends */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold tracking-tight">Post-Op Recovery Adherence Trend</h3>
              <p className="text-xs text-slate-400 mt-0.5">Clinic-wide medicine adherence score trend</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-medical-50 dark:bg-medical-950/40 text-medical-600 dark:text-medical-400 rounded-lg">6 Days Trend</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={complianceTrendData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCompliance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[50, 100]} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
                    border: 'none', 
                    borderRadius: '12px',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)'
                  }} 
                />
                <Area type="monotone" dataKey="compliance" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorCompliance)" name="Medication Compliance %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Follow-Up Overview */}
        <div className="glass-card rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold tracking-tight text-slate-800 dark:text-slate-200">Follow-Up Overview</h3>
            <p className="text-xs text-slate-400 mt-0.5">Audit of clinic follow-up engagement metrics</p>
          </div>
          
          <div className="space-y-4.5 my-6 flex-1 flex flex-col justify-center">
            {/* Completed */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-650 dark:text-slate-400">Completed Visits</span>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400">18</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '69%' }} />
              </div>
            </div>

            {/* Upcoming */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-650 dark:text-slate-400">Upcoming Visits</span>
                <span className="font-extrabold text-[#2563EB] dark:text-blue-400">6</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-[#2563EB] h-full rounded-full" style={{ width: '23%' }} />
              </div>
            </div>

            {/* Missed */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-650 dark:text-slate-400">Missed Visits</span>
                <span className="font-extrabold text-rose-500">2</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '8%' }} />
              </div>
            </div>
          </div>

          <div className="pt-3.5 border-t border-slate-150 dark:border-slate-800 text-[10px] text-slate-400 font-bold uppercase tracking-wider text-center">
            📊 Total Scheduled: 26 Checks
          </div>
        </div>

      </div>

      {/* FOLLOW-UP QUEUE SECTION */}
      <div className="glass-card rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold tracking-tight">Patient Follow-Up Queue</h3>
            <p className="text-xs text-slate-400 mt-0.5">Organize post-op consults and medication audits</p>
          </div>

          {/* Queue Tab Switches */}
          <div className="flex flex-wrap bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-200/30">
            <button
              onClick={() => setActiveQueueTab("today")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === "today" 
                  ? 'bg-white dark:bg-slate-900 text-medical-600 dark:text-medical-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Today ({todayQueue.length})
            </button>
            <button
              onClick={() => setActiveQueueTab("upcoming")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === "upcoming" 
                  ? 'bg-white dark:bg-slate-900 text-medical-600 dark:text-medical-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Upcoming ({upcomingQueue.length})
            </button>
            <button
              onClick={() => setActiveQueueTab("missed")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === "missed" 
                  ? 'bg-white dark:bg-slate-900 text-medical-600 dark:text-medical-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Missed ({missedQueue.length})
            </button>
            <button
              onClick={() => setActiveQueueTab("medMissed")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === "medMissed" 
                  ? 'bg-white dark:bg-slate-900 text-medical-600 dark:text-medical-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Med Missed ({medicationMissedQueue.length})
            </button>
          </div>
        </div>

        {/* QUEUE CARDS LAYOUT */}
        {getQueueList().length === 0 ? (
          <div className="text-center py-12 flex flex-col items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mb-2" />
            <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">Queue is Clear</h4>
            <p className="text-xs text-slate-400">No patients are listed in this segment right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getQueueList().map(p => {
              const lastHist = p.complianceHistory[p.complianceHistory.length - 1];
              const complianceScore = lastHist ? lastHist.compliance : 0;
              
              return (
                <div 
                  key={p.id} 
                  className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-4.5 flex flex-col justify-between hover:shadow-premium transition-all"
                >
                  <div>
                    {/* Patient credentials */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{p.name}</h4>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5">ID: {p.id} • {p.age}y/o • {p.gender}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        p.symptomStatus === 'Urgent' 
                          ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400'
                          : p.symptomStatus === 'Needs Follow-Up'
                          ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400'
                          : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {p.symptomStatus}
                      </span>
                    </div>

                    {/* Surgical metrics */}
                    <div className="mt-4 grid grid-cols-2 gap-3 pb-4 border-b border-slate-100 dark:border-slate-800/50">
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Surgery Type</span>
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{p.treatmentType}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Assigned Doctor</span>
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{p.doctorAssigned}</span>
                      </div>
                    </div>

                    {/* Adherence and check dates */}
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <div>
                        <span className="text-[9px] text-slate-400 font-semibold block uppercase">Recovery %</span>
                        <span className="text-xs font-extrabold text-indigo-500">{p.recoveryProgress}%</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-semibold block uppercase">Adherence %</span>
                        <span className={`text-xs font-extrabold ${complianceScore >= 85 ? 'text-emerald-500' : 'text-rose-500'}`}>{complianceScore}%</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-semibold block uppercase">Next Check</span>
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{p.followupDate}</span>
                      </div>
                    </div>

                    {/* Patient Portal Engagement Panel */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                      <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block mb-2">Portal Engagement</span>
                      <div className="grid grid-cols-2 gap-2">
                        {/* Recovery Access */}
                        <div className={`p-1.5 rounded-lg border text-[10px] font-bold flex items-center justify-between transition-all ${
                          p.recoveryAccessSent 
                            ? 'bg-emerald-50/50 border-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-450' 
                            : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                        }`}>
                          <span className="text-slate-400 uppercase tracking-widest text-[8px] font-extrabold">Access</span>
                          <span>{p.recoveryAccessSent ? '✓ Sent' : 'Not Sent'}</span>
                        </div>

                        {/* Last Active */}
                        <div className={`p-1.5 rounded-lg border text-[10px] font-bold flex items-center justify-between transition-all ${
                          p.lastOpened && p.lastOpened !== 'Not opened yet'
                            ? 'bg-blue-50/50 border-blue-100 text-blue-600 dark:bg-blue-950/20 dark:border-blue-900/50 dark:text-blue-450' 
                            : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                        }`}>
                          <span className="text-slate-400 uppercase tracking-widest text-[8px] font-extrabold">Opened</span>
                          <span className="truncate max-w-[55px]" title={p.lastOpened}>{p.lastOpened === 'Not opened yet' ? 'Never' : p.lastOpened}</span>
                        </div>

                        {/* Medicine Updated */}
                        <div className={`p-1.5 rounded-lg border text-[10px] font-bold flex items-center justify-between transition-all ${
                          p.medicineUpdated === '✓ Yes'
                            ? 'bg-emerald-50/50 border-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-450' 
                            : 'bg-amber-50/40 border-amber-100 dark:border-slate-800 text-amber-600 dark:text-amber-500'
                        }`}>
                          <span className="text-slate-400 uppercase tracking-widest text-[8px] font-extrabold">Drops</span>
                          <span>{p.medicineUpdated === '✓ Yes' ? '✓ Updated' : 'Pending'}</span>
                        </div>

                        {/* Portal Status */}
                        <div className={`p-1.5 rounded-lg border text-[10px] font-bold flex items-center justify-between transition-all ${
                          p.recoveryAccessSent 
                            ? 'bg-indigo-50/50 border-indigo-100 text-indigo-600 dark:bg-indigo-950/20 dark:border-indigo-900/50 dark:text-indigo-455' 
                            : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                        }`}>
                          <span className="text-slate-400 uppercase tracking-widest text-[8px] font-extrabold">Status</span>
                          <span>{p.recoveryAccessSent ? 'Active' : 'Not Active'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/50 grid grid-cols-4 gap-2">
                    <Link
                      to={`/patient/${p.id}/manage`}
                      className="py-2 bg-slate-100 dark:bg-slate-800 hover:bg-medical-100 dark:hover:bg-medical-950/40 text-slate-500 hover:text-medical-600 dark:hover:text-medical-400 font-bold text-xs rounded-xl flex items-center justify-center transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleCallPatient(p.name, p.phone)}
                      className="py-2 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-emerald-950/40 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 font-bold text-xs rounded-xl flex items-center justify-center transition-colors"
                      title="Voice Call"
                    >
                      <Phone className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleVideoConsult(p.name)}
                      className="py-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-950/40 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 font-bold text-xs rounded-xl flex items-center justify-center transition-colors"
                      title="Video Consult"
                    >
                      <Video className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate(`/patient/${p.id}/manage?tab=followups`)}
                      className="py-2 bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-950/40 text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 font-bold text-xs rounded-xl flex items-center justify-center transition-colors"
                      title="Schedule Hospital Visit"
                    >
                      <Clock className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Send Access Link Button */}
                  <div className="mt-3">
                    <button
                      onClick={() => setDispatchModalPatient(p)}
                      className={`w-full py-2 px-3 font-bold text-[10px] rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-xs border ${
                        p.recoveryAccessSent 
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-250 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40' 
                          : 'bg-[#2563EB]/10 hover:bg-[#2563EB]/15 text-[#2563EB] border-transparent'
                      }`}
                    >
                      📲 {p.recoveryAccessSent ? 'Resend Recovery Access' : 'Send Recovery Access'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

             {/* SEND RECOVERY ACCESS MOCK SIMULATOR MODAL */}
      {dispatchModalPatient && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl max-w-md w-full space-y-5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  📲 Send Recovery Access
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Deploy secure recovery portal for patient self-monitoring
                </p>
              </div>
              <button 
                onClick={() => {
                  setDispatchModalPatient(null);
                  setDispatchChannel('whatsapp');
                }}
                className="text-slate-400 hover:text-slate-650 dark:hover:text-slate-205 font-bold p-1 text-sm outline-hidden"
              >
                ✕
              </button>
            </div>

            {/* CHANNEL SELECTOR */}
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Select Delivery Channel</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setDispatchChannel('whatsapp')}
                  className={`py-2 px-2.5 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all ${
                    dispatchChannel === 'whatsapp'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-600 dark:bg-emerald-950/20 dark:border-emerald-800/80 dark:text-emerald-400 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-805 text-slate-500'
                  }`}
                >
                  <span className="text-base">🟢</span>
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDispatchChannel('sms')}
                  className={`py-2 px-2.5 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all ${
                    dispatchChannel === 'sms'
                      ? 'bg-blue-50 border-blue-300 text-blue-600 dark:bg-blue-950/20 dark:border-blue-800/80 dark:text-blue-400 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-805 text-slate-500'
                  }`}
                >
                  <span className="text-base">💬</span>
                  <span>SMS text</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDispatchChannel('copy')}
                  className={`py-2 px-2.5 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all ${
                    dispatchChannel === 'copy'
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-650 dark:bg-indigo-950/20 dark:border-indigo-800/80 dark:text-indigo-400 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-805 text-slate-500'
                  }`}
                >
                  <span className="text-base">🔗</span>
                  <span>Copy Link</span>
                </button>
              </div>
            </div>

            {/* CHANNEL CONTENT */}
            {dispatchChannel === 'copy' ? (
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <span>Patient Recovery URL</span>
                  <span className="text-indigo-500 font-extrabold">1-Click Copy Ready</span>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-805 rounded-xl p-3 flex items-center justify-between shadow-xs">
                  <span className="text-xs font-bold text-slate-805 dark:text-slate-100 select-all overflow-hidden text-ellipsis whitespace-nowrap mr-2">
                    https://ocutrackcare.com/patient/{dispatchModalPatient.id}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(`https://ocutrackcare.com/patient/${dispatchModalPatient.id}`);
                      toast.success('Patient recovery link copied to clipboard!', {
                        icon: '📋',
                        style: { borderRadius: '12px' }
                      });
                    }}
                    className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-[10px] shrink-0 transition-colors"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-[10px] text-slate-455 font-medium">
                  Copy this link to paste manually into patient files or third-party communications.
                </p>
              </div>
            ) : (
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <span>{dispatchChannel === 'whatsapp' ? 'WhatsApp Template Preview' : 'SMS Text Preview'}</span>
                  <span className="text-emerald-500">● Live Preview</span>
                </div>
                
                <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl p-3.5 text-xs text-slate-850 dark:text-slate-350 shadow-xs relative">
                  <div className="font-semibold text-slate-850 dark:text-slate-200 leading-relaxed space-y-2">
                    <p>Hello {dispatchModalPatient.name},</p>
                    <p>Your eye recovery portal is ready.</p>
                    <p>Track medicines, follow-ups, precautions, and report eye discomfort here.</p>
                    <p>Open your recovery portal below:</p>
                  </div>
                  
                  <div className="mt-3 p-2.5 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/60 dark:border-indigo-900/50 rounded-xl text-xs font-bold text-[#2563EB] dark:text-indigo-400 select-all cursor-pointer break-all">
                    https://ocutrackcare.com/patient/{dispatchModalPatient.id}
                  </div>
                  
                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-center">
                    <span className="text-[11px] text-[#2563EB] dark:text-indigo-400 font-extrabold uppercase tracking-wide">
                      [Open Recovery Portal]
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Recipient Phone Number</label>
                <input 
                  type="text" 
                  defaultValue={dispatchModalPatient.phone} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl py-2.5 px-3.5 text-xs font-bold text-slate-800 dark:text-white outline-hidden"
                  readOnly
                />
              </div>
              <div className="text-[11px] text-slate-450 dark:text-slate-450 leading-relaxed bg-blue-50/40 dark:bg-blue-950/10 p-3 rounded-xl border border-blue-100/30 dark:border-blue-900/30">
                💡 <strong>PWA Shortcut Enabled:</strong> When the patient opens this recovery link, they will be greeted with a browser-supported prompt to pin OcuTrack Care to their home screen for easy 1-click access.
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => {
                  setDispatchModalPatient(null);
                  setDispatchChannel('whatsapp');
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-950 font-bold text-xs transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  sendRecoveryAccess(dispatchModalPatient.id);
                  toast.success(`Recovery access sent successfully via ${dispatchChannel === 'whatsapp' ? 'WhatsApp' : 'SMS'} to ${dispatchModalPatient.phone}!`, {
                    icon: '🚀',
                    style: { borderRadius: '12px' }
                  });
                  setDispatchModalPatient(null);
                  setDispatchChannel('whatsapp');
                }}
                className="flex-1 py-2.5 rounded-xl bg-medical-500 hover:bg-medical-600 text-white font-bold text-xs shadow-md shadow-medical-100 dark:shadow-none transition-all hover:scale-[1.02]"
              >
                {dispatchChannel === 'copy' ? 'Mark Sent & Close' : `Send via ${dispatchChannel === 'whatsapp' ? 'WhatsApp' : 'SMS'}`}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
