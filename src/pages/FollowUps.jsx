import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Phone, 
  User, 
  SlidersHorizontal,
  ChevronRight,
  RefreshCw,
  Eye,
  Sliders,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FollowUps = () => {
  const { patients, rescheduleAppointment } = useApp();
  const [activeTab, setActiveTab] = useState('All');
  
  // Reschedule target states
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [newDate, setNewDate] = useState('');

  // Segregate lists
  const upcomingFollowups = patients.filter(p => p.followupStatus === 'Upcoming').sort((a,b) => new Date(a.followupDate) - new Date(b.followupDate));
  const overdueFollowups = patients.filter(p => p.followupStatus === 'Overdue');
  const completedFollowups = patients.filter(p => p.followupStatus === 'Completed');

  const filteredList = () => {
    switch (activeTab) {
      case 'Upcoming': return upcomingFollowups;
      case 'Overdue': return overdueFollowups;
      case 'Completed': return completedFollowups;
      default: return [...overdueFollowups, ...upcomingFollowups, ...completedFollowups];
    }
  };

  const handleRescheduleSubmit = (patientId) => {
    if (newDate) {
      rescheduleAppointment(patientId, newDate);
      setSelectedPatientId(null);
      setNewDate('');
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Ocular Follow-Ups</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">
            Oversee clinic appointment pipelines, triage overdue recoveries, and schedule pressure checks.
          </p>
        </div>
      </div>

      {/* OVERDUE CRITICAL ALERTER CARD */}
      {overdueFollowups.length > 0 && (
        <div className="p-5 bg-rose-500/5 dark:bg-rose-950/10 border border-rose-500/20 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-rose-500" />
          <div className="flex gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-500 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                Critical Checklist Alert: {overdueFollowups.length} Patient{overdueFollowups.length > 1 ? 's are' : ' is'} Overdue for Follow-up!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xl">
                Ocular pressures (IOPs) and post-op incisions are not verified. Contact them immediately to reschedule.
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('Overdue')}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors shrink-0 self-end md:self-auto"
          >
            Review Overdue List
          </button>
        </div>
      )}

      {/* TAB SELECTOR CONTROLS */}
      <div className="glass-card rounded-2xl p-2.5 shadow-sm">
        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
          {[
            { id: 'All', name: 'All Scheduled', count: patients.length },
            { id: 'Overdue', name: 'Overdue Checkups', count: overdueFollowups.length, badgeColor: 'bg-rose-500' },
            { id: 'Upcoming', name: 'Upcoming Visits', count: upcomingFollowups.length, badgeColor: 'bg-blue-500' },
            { id: 'Completed', name: 'Completed Visits', count: completedFollowups.length, badgeColor: 'bg-emerald-500' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-medical-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              <span>{tab.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                activeTab === tab.id ? 'bg-white text-slate-800' : 'bg-slate-100 dark:bg-slate-850 text-slate-500'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="p-4 md:p-6 min-h-[300px]">
          {filteredList().length === 0 ? (
            <div className="text-center py-16 flex flex-col items-center justify-center">
              <Calendar className="w-12 h-12 text-slate-355 text-slate-300 dark:text-slate-700 mb-3 animate-bounce" />
              <h4 className="text-sm font-bold">No follow-ups found</h4>
              <p className="text-xs text-slate-400 mt-1">There are no clinic visits recorded in this queue.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredList().map(p => (
                <div key={p.id} className="p-5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800 rounded-2xl flex flex-col justify-between hover:shadow-premium transition-all">
                  
                  <div className="flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-medical-50 dark:bg-medical-950 flex items-center justify-center font-bold text-medical-600 dark:text-medical-400 shrink-0">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                          {p.name}
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${
                            p.followupStatus === 'Upcoming' 
                              ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/20' 
                              : p.followupStatus === 'Completed' 
                              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' 
                              : 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 animate-pulse'
                          }`}>
                            {p.followupStatus}
                          </span>
                        </h4>
                        <p className="text-[10px] text-slate-400 font-semibold">
                          ID: {p.id} • Phone: {p.phone} • Assigned: {p.doctorAssigned}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Scheduled Date</span>
                      <span className="text-sm font-extrabold text-slate-850 dark:text-white flex items-center gap-1.5 mt-0.5">
                        <Calendar className="w-4 h-4 text-medical-500" />
                        {p.followupDate}
                      </span>
                    </div>

                  </div>

                  {/* Rescheduling Form Controls */}
                  <div className="mt-4 pt-3.5 border-t border-slate-200/20 dark:border-slate-800/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Primary treatment: <span className="font-bold text-slate-800 dark:text-slate-200">{p.treatmentType}</span>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <a 
                        href={`tel:${p.phone}`} 
                        className="px-3.5 py-1.5 rounded-xl border border-slate-250 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5" /> Call Patient
                      </a>
                      
                      {p.followupStatus !== 'Completed' && (
                        <>
                          {selectedPatientId === p.id ? (
                            <div className="flex items-center gap-2">
                              <input 
                                type="date" 
                                value={newDate}
                                onChange={(e) => setNewDate(e.target.value)}
                                className="bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-850 focus:border-medical-500 rounded-xl px-2.5 py-1.5 text-xs font-semibold dark:text-white"
                                required
                              />
                              <button
                                onClick={() => handleRescheduleSubmit(p.id)}
                                className="px-3 py-1.5 bg-medical-500 hover:bg-medical-600 text-white rounded-xl font-bold text-xs"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setSelectedPatientId(null)}
                                className="px-2 py-1.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-400 font-semibold"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => { setSelectedPatientId(p.id); setNewDate(p.followupDate); }}
                              className="px-3.5 py-1.5 rounded-xl bg-medical-50 dark:bg-medical-950 text-medical-600 dark:text-medical-400 hover:bg-medical-500 hover:text-white font-bold text-xs transition-all"
                            >
                              Reschedule Appointment
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default FollowUps;
