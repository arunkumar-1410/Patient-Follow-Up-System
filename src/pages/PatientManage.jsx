import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  Activity, 
  Bell, 
  Clock, 
  AlertOctagon, 
  Phone, 
  CheckCircle2, 
  Settings, 
  Heart,
  MessageSquare,
  UserCheck,
  Check,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Upload,
  Video,
  FileText,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const PatientManage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { patients, alerts, markAlertReviewed, rescheduleAppointment, addConsultationLog, sendRecoveryAccess, theme } = useApp();

  const patient = patients.find(p => p.id === id);
  const activeTabParam = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(activeTabParam);

  // States
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [showRescheduleForm, setShowRescheduleForm] = useState(false);
  const [newConsultType, setNewConsultType] = useState('Hospital Visit');
  const [newConsultNotes, setNewConsultNotes] = useState('');
  const [showSendAccessModal, setShowSendAccessModal] = useState(false);
  const [dispatchChannel, setDispatchChannel] = useState('whatsapp');

  useEffect(() => {
    if (patient) {
      setRescheduleDate(patient.followupDate);
    }
  }, [patient]);

  if (!patient) {
    return (
      <div className="text-center py-20">
        <div className="max-w-md mx-auto glass-card rounded-3xl p-8 shadow-sm">
          <AlertOctagon className="w-12 h-12 text-rose-500 mx-auto mb-4 animate-bounce" />
          <h2 className="text-xl font-bold">Patient Record Not Found</h2>
          <p className="text-xs text-slate-400 mt-2">The record you are attempting to manage does not exist in OcuTrack.</p>
          <button onClick={() => navigate('/patients')} className="mt-6 px-4 py-2 bg-medical-500 hover:bg-medical-600 text-white rounded-xl font-bold text-xs">
            Return to Directory
          </button>
        </div>
      </div>
    );
  }

  // Active Pending alerts for this patient
  const patientAlerts = alerts.filter(a => a.patientId === patient.id && a.status === 'Pending');
  const lastCompliance = patient.complianceHistory[patient.complianceHistory.length - 1]?.compliance || 0;

  // Calculate days elapsed after surgery
  const surgDate = new Date(patient.surgeryDate);
  const todayDate = new Date();
  const daysElapsed = Math.max(1, Math.round((todayDate - surgDate) / (1000 * 60 * 60 * 24)));

  const handleReschedule = (e) => {
    e.preventDefault();
    if (rescheduleDate) {
      rescheduleAppointment(patient.id, rescheduleDate);
      setShowRescheduleForm(false);
    }
  };

  const handleAddConsultation = (e) => {
    e.preventDefault();
    if (newConsultNotes.trim()) {
      addConsultationLog(patient.id, newConsultType, newConsultNotes);
      setNewConsultNotes('');
    } else {
      toast.error('Please write some notes for this consultation.');
    }
  };

  const handleCallPatient = (patientName, phone) => {
    toast.success(`Calling ${patientName} (${phone})...`, {
      icon: '📞',
      style: { borderRadius: '12px' }
    });
  };

  const handleVideoCall = (patientName) => {
    toast.success(`Initializing secure video consult chamber with ${patientName}...`, {
      icon: '📹',
      style: { borderRadius: '12px' }
    });
  };

  // Timeline Milestones Days
  const milestones = [
    { day: 1, label: 'Day 1 Post-Op', desc: 'Initial corneal review & IOP check' },
    { day: 3, label: 'Day 3 Post-Op', desc: 'Lubricant response & comfort audit' },
    { day: 7, label: 'Day 7 Post-Op', desc: 'Visual acuity & suture observation' },
    { day: 14, label: 'Day 14 Post-Op', desc: 'Steroid drop tapering evaluation' },
    { day: 30, label: 'Day 30 Post-Op', desc: 'Final vision refractions & discharge' }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: User },
    { id: 'timeline', name: 'Recovery Timeline', icon: Award },
    { id: 'medications', name: 'Medications Ledger', icon: Clock },
    { id: 'followups', name: 'Follow-ups Log', icon: Calendar },
    { id: 'symptoms', name: 'Recovery Updates', icon: Activity, badge: patientAlerts.length },
    { id: 'consultations', name: 'Consultations Log', icon: FileText }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/patients')}
            className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex flex-wrap items-center gap-2">
              {patient.name}
              <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                patient.symptomStatus === 'Urgent' 
                  ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 animate-pulse' 
                  : patient.symptomStatus === 'Needs Follow-Up' 
                  ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400' 
                  : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
              }`}>
                {patient.symptomStatus} Triage
              </span>
              <span className="text-xs text-indigo-500 font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/30">
                Post-Op Day {daysElapsed}
              </span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium text-xs mt-0.5">
              ID: {patient.id} • {patient.age}y/o {patient.gender} • Diagnosis: <span className="font-semibold text-slate-850 dark:text-slate-200">{patient.diagnosis || 'Post-Op Observation'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button 
            onClick={() => setShowSendAccessModal(true)}
            className={`px-4 py-2 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-sm ${
              patient.recoveryAccessSent 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/50' 
                : 'bg-[#2563EB] hover:bg-blue-600 text-white'
            }`}
          >
            {patient.recoveryAccessSent ? '✓ Recovery Access Sent' : '📲 Send Recovery Access'}
          </button>
          <a 
            href={`/patient/${patient.id}`}
            target="_blank" 
            rel="noreferrer"
            className="px-4 py-2 border border-slate-200 dark:border-slate-805 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-200 hover:bg-slate-50 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
          >
            Open Mobile Patient Portal &rarr;
          </a>
        </div>
      </div>

      {/* DISCOMFORT ALERT TICKET */}
      <AnimatePresence>
        {patientAlerts.map(alert => (
          <motion.div 
            key={alert.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-5 bg-rose-50/40 dark:bg-rose-950/10 border border-rose-200/50 dark:border-rose-900/60 rounded-3xl flex flex-col md:flex-row justify-between gap-4 items-start md:items-center relative overflow-hidden"
          >
            <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-rose-500" />
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/50 text-rose-500 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 animate-bounce" />
              </div>
              <div className="space-y-1 text-xs">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Patient Discomfort Alert: {alert.symptoms.join(', ')}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 font-medium">
                  Reported on Day {alert.dayAfterSurgery} of recovery:
                </p>
                <p className="text-slate-700 dark:text-slate-300 italic font-semibold mt-1">
                  "{alert.description}"
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-auto shrink-0 pl-14 md:pl-0">
              <button 
                onClick={() => handleCallPatient(patient.name, patient.phone)}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 font-bold text-xs hover:bg-rose-500 hover:text-white transition-all flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" /> Voice Call
              </button>
              <button 
                onClick={() => markAlertReviewed(alert.id)}
                className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" /> Mark Reviewed
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* DETAILED WORKSPACE CARD */}
      <div className="glass-card rounded-3xl p-3 shadow-sm border border-slate-200/80 dark:border-slate-800/80">
        
        {/* TABS HEADER */}
        <div className="flex flex-wrap gap-1 border-b border-slate-100 dark:border-slate-800 pb-3">
          {tabs.map((tab) => {
            const ActiveIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchParams({ tab: tab.id });
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all relative ${
                  activeTab === tab.id
                    ? 'bg-medical-500 text-white shadow-md shadow-medical-100 dark:shadow-none'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                <ActiveIcon className="w-4 h-4" />
                <span>{tab.name}</span>
                {tab.badge > 0 && (
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                    activeTab === tab.id ? 'bg-white text-rose-600' : 'bg-rose-500 text-white'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB WORKSPACES CONTAINER */}
        <div className="p-4 md:p-6 min-h-[360px]">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-base font-bold">Clinical Adherence Overview</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Post-operative patient safety and compliance rates details.</p>
                </div>

                {/* Precautions list */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Patient Safety Checklist</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {patient.precautions.map((prec, idx) => (
                      <div key={idx} className="flex gap-2.5 p-3.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-100/50 dark:border-slate-800 rounded-xl text-xs font-semibold">
                        <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                        <span className="text-slate-600 dark:text-slate-300 leading-normal">{prec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compliance trend */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Compliance Trend Chart</h4>
                  <div className="h-56 bg-slate-50/50 dark:bg-slate-900/30 p-4 border border-slate-100 dark:border-slate-800/80 rounded-2xl">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={patient.complianceHistory} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} vertical={false} />
                        <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: theme==='dark'?'#1e293b':'#ffffff', border: 'none', borderRadius: '8px' }} />
                        <Line type="monotone" dataKey="compliance" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4 }} name="Compliance Score %" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Right Sidebar Widgets */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold">Details Profile</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Primary records and assigned clinical slots.</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-4.5 space-y-4 text-xs font-semibold">
                  <div>
                    <span className="text-slate-400 block mb-1">Primary Phone Contact</span>
                    <span className="font-bold flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      {patient.phone}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1">Emergency Contact Link</span>
                    <span className="font-bold">{patient.emergencyContact || 'Not recorded'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1">Surgical Procedure</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{patient.treatmentType}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1">Assigned Clinician</span>
                    <span className="font-bold text-medical-600 dark:text-medical-400">{patient.doctorAssigned}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1">Reminders Preference</span>
                    <span className="px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 rounded-md font-bold">
                      {patient.reminderPreference || 'WhatsApp'} Delivery
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RECOVERY TIMELINE */}
          {activeTab === 'timeline' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold">Ocular Recovery Milestones</h3>
                <p className="text-xs text-slate-400 mt-0.5">Chronological eye healing milestones and checks post-surgery.</p>
              </div>

              {/* Animated Progress Meter Bar */}
              <div className="relative pt-6 pb-4">
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full w-full relative overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (daysElapsed / 30) * 100)}%` }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-medical-400 to-indigo-500 rounded-full"
                  />
                </div>

                {/* Timeline Grid Points */}
                <div className="grid grid-cols-5 gap-2 mt-6">
                  {milestones.map((m) => {
                    const isPassed = daysElapsed >= m.day;
                    const isActive = daysElapsed < milestones.find((x, i) => milestones[i - 1]?.day === m.day)?.day || (m.day === 30 && daysElapsed >= 30);
                    const currentActive = isPassed && (m.day === 30 ? daysElapsed >= 30 : daysElapsed < milestones[milestones.findIndex(x => x.day === m.day) + 1]?.day);
                    
                    return (
                      <div key={m.day} className="text-center space-y-2 flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border transition-all ${
                          isPassed 
                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-100 dark:shadow-none'
                            : currentActive
                            ? 'bg-medical-500 border-medical-500 text-white animate-pulse'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}>
                          {isPassed ? <Check className="w-4 h-4" /> : `D${m.day}`}
                        </div>
                        <div>
                          <span className={`text-[10px] font-bold block ${isPassed ? 'text-slate-850 dark:text-white' : 'text-slate-400'}`}>
                            {m.label}
                          </span>
                          <span className="text-[8px] text-slate-400 dark:text-slate-500 hidden sm:block max-w-[120px] leading-relaxed mx-auto">
                            {m.desc}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recovery Status Alert Notice */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-350">
                ⭐ <span className="font-extrabold text-slate-950 dark:text-white">Milestone Status:</span> Patient is currently on <span className="text-indigo-500 font-extrabold">Day {daysElapsed}</span> post-surgery. 
                {daysElapsed >= 30 
                  ? " The critical 30-day clinical recovery window has successfully completed. Proceed with visual refraction exams." 
                  : ` Currently tracking toward the Day ${milestones.find(m => m.day > daysElapsed)?.day || 30} milestone. Monitor eye drop compliance closely.`
                }
              </div>
            </div>
          )}

          {/* TAB 3: MEDICATIONS */}
          {activeTab === 'medications' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold">Prescribed Medications & Compliance Ledger</h3>
                <p className="text-xs text-slate-400 mt-0.5">Lubricant/steroid schedule tracker and daily drop confirmations.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {patient.medications.map((med) => {
                  const takenCount = med.takenToday?.filter(Boolean).length || 0;
                  const complianceScore = Math.round((takenCount / med.timings.length) * 100);
                  
                  return (
                    <div key={med.id} className="p-5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800 rounded-2xl flex flex-col justify-between hover:shadow-premium transition-all">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{med.name}</h4>
                            <span className="text-[9px] font-extrabold text-medical-600 dark:text-medical-400 uppercase bg-medical-50 dark:bg-medical-950/40 px-2 py-0.5 rounded-md mt-1 inline-block">
                              {med.type || 'Eye Drop'}
                            </span>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            complianceScore === 100 
                              ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400' 
                              : complianceScore >= 50
                              ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400'
                              : 'bg-rose-50 dark:bg-rose-950/20 text-rose-600'
                          }`}>
                            {complianceScore}% Today
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-semibold mb-4">Prescribed Dosage: {med.dosage || '1 drop'}</p>
                      </div>

                      {/* Timings log details */}
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Compliance Checkpoints</span>
                        <div className="flex gap-2">
                          {med.timings.map((time, idx) => {
                            const taken = med.takenToday ? med.takenToday[idx] : false;
                            return (
                              <div 
                                key={time} 
                                className={`flex-1 p-2 border rounded-xl flex flex-col items-center justify-center transition-colors ${
                                  taken 
                                    ? 'bg-emerald-50 border-emerald-300 dark:bg-emerald-950/30 dark:border-emerald-800' 
                                    : 'bg-white border-slate-200 dark:bg-slate-950 dark:border-slate-800'
                                }`}
                              >
                                <span className={`text-[9px] font-bold ${taken ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                                  {time}
                                </span>
                                <div className="mt-1">
                                  {taken ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                  ) : (
                                    <Clock className="w-4 h-4 text-slate-300 dark:text-slate-700" />
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: FOLLOW-UPS LOG */}
          {activeTab === 'followups' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h3 className="text-base font-bold">Follow-Up Clinic Visits Scheduler</h3>
                <p className="text-xs text-slate-400 mt-0.5">Manage scheduled visits, reschedule dates, or check overdue checks.</p>
              </div>

              {/* Main scheduled card */}
              <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                      patient.followupStatus === 'Upcoming' 
                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 border border-blue-200/20' 
                        : patient.followupStatus === 'Completed' 
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30' 
                        : 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 animate-pulse'
                    }`}>
                      {patient.followupStatus} Clinic Visit
                    </span>
                    <h4 className="text-xl font-black text-slate-850 dark:text-white">{patient.followupDate}</h4>
                    <p className="text-xs text-slate-400 font-semibold">Scheduled recurrence: {patient.followupFrequency || 'Weekly Check'}</p>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleCallPatient(patient.name, patient.phone)}
                      className="p-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-400 hover:text-emerald-500 rounded-xl transition-colors"
                      title="Call Patient"
                    >
                      <Phone className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setShowRescheduleForm(!showRescheduleForm)}
                      className="px-3.5 py-2 rounded-xl bg-medical-50 dark:bg-medical-950/40 text-medical-600 dark:text-medical-400 hover:bg-medical-500 hover:text-white font-bold text-xs transition-colors"
                    >
                      {showRescheduleForm ? 'Close Form' : 'Reschedule Visit'}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {showRescheduleForm && (
                    <motion.form 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      onSubmit={handleReschedule}
                      className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-850 space-y-3"
                    >
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Set New Visit Date</label>
                      <div className="flex gap-2">
                        <input 
                          type="date" 
                          value={rescheduleDate}
                          onChange={(e) => setRescheduleDate(e.target.value)}
                          className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl px-4 py-2.5 text-xs font-semibold dark:text-white flex-1"
                          required
                        />
                        <button
                          type="submit"
                          className="px-4 py-2.5 bg-medical-500 hover:bg-medical-600 text-white font-bold text-xs rounded-xl shadow-xs"
                        >
                          Confirm Schedule
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* TAB 5: RECOVERY UPDATES PANEL */}
          {activeTab === 'symptoms' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold">Patient Recovery Updates & Eyeball Photos</h3>
                <p className="text-xs text-slate-400 mt-0.5">Review discomfort tickets and visual eyeball snapshots submitted by the patient.</p>
              </div>

              {patient.symptomsHistory.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                  <h4 className="text-xs font-bold">No Discomfort Tickets</h4>
                  <p className="text-xs text-slate-400">Patient has not reported any postoperative recovery issues.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {patient.symptomsHistory.map((symptom, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl space-y-4">
                      
                      {/* Title block */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-sm text-slate-900 dark:text-white">{symptom.date}</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/30">
                              Discomfort Reported
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Logged on Day {daysElapsed} of healing</p>
                        </div>

                        {/* Symptoms array tags */}
                        <div className="flex flex-wrap gap-1">
                          {symptom.symptoms.map(s => (
                            <span key={s} className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Detail content & Image attachment */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* Notes */}
                        <div className="md:col-span-2 space-y-3">
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Patient Notes</span>
                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 italic leading-relaxed mt-1">
                              "{symptom.notes}"
                            </p>
                          </div>

                          {/* Quick Clinical action triggers */}
                          <div className="pt-2 flex flex-wrap gap-2">
                            <button
                              onClick={() => handleCallPatient(patient.name, patient.phone)}
                              className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] flex items-center gap-1 transition-all"
                            >
                              <Phone className="w-3 h-3" /> Voice Consultation
                            </button>
                            <button
                              onClick={() => handleVideoCall(patient.name)}
                              className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 text-blue-600 dark:text-blue-400 font-bold text-[10px] flex items-center gap-1 transition-all"
                            >
                              <Video className="w-3 h-3" /> Video Tele-Consult
                            </button>
                          </div>
                        </div>

                        {/* Eyeball image container */}
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Uploaded Eyeball Photo</span>
                          <div className="mt-1 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 aspect-4/3 flex items-center justify-center group shadow-sm">
                            {symptom.eyeImage ? (
                              <img 
                                src={symptom.eyeImage} 
                                alt="Eyeball diagnostic preview" 
                                className="w-full h-full object-cover group-hover:scale-105 transition-all cursor-zoom-in"
                                onClick={() => toast.success('Displaying visual detail zoom-in...')}
                              />
                            ) : (
                              <div className="text-center p-3 text-slate-400">
                                <Activity className="w-6 h-6 mx-auto text-slate-300 mb-1" />
                                <span className="text-[9px] font-bold block">No Photo Attached</span>
                              </div>
                            )}
                          </div>
                        </div>

                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: CONSULTATION HISTORY */}
          {activeTab === 'consultations' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold">Clinical Consultation History</h3>
                <p className="text-xs text-slate-400 mt-0.5">Chronological ledger of surgical notes, check-ups, and consult summaries.</p>
              </div>

              {/* Log new consultation form */}
              <form onSubmit={handleAddConsultation} className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Log New Consultation Summary</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Consult Type selection */}
                  <div className="sm:col-span-1">
                    <select
                      value={newConsultType}
                      onChange={(e) => setNewConsultType(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white cursor-pointer"
                    >
                      <option value="Hospital Visit">Hospital Visit</option>
                      <option value="Video Consult">Video Consult</option>
                      <option value="Phone Checkup">Phone Checkup</option>
                    </select>
                  </div>

                  {/* Consult Notes text box */}
                  <div className="sm:col-span-2 flex gap-2">
                    <input
                      type="text"
                      placeholder="Write notes (e.g. Corneal check stable, tapering drops)..."
                      value={newConsultNotes}
                      onChange={(e) => setNewConsultNotes(e.target.value)}
                      className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white"
                      required
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-xl font-bold text-xs shrink-0 flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" /> Save Log
                    </button>
                  </div>
                </div>
              </form>

              {/* Consultation Ledger logs list */}
              {patient.consultationHistory && patient.consultationHistory.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-400 font-medium">No prior consultation logs recorded.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {patient.consultationHistory?.map((log, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-start gap-4 text-xs font-semibold">
                      <div className="p-2.5 rounded-xl bg-medical-50 dark:bg-medical-950/40 text-medical-600 shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-850 dark:text-white">{log.type}</span>
                          <span className="text-[9px] font-bold text-slate-450 dark:text-slate-500">{log.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
                          {log.notes}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* SEND RECOVERY ACCESS MOCK SIMULATOR MODAL */}
      {showSendAccessModal && (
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
                  setShowSendAccessModal(false);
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
                    https://ocutrackcare.com/patient/{patient.id}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(`https://ocutrackcare.com/patient/${patient.id}`);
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
                <p className="text-[10px] text-slate-450 font-medium">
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
                    <p>Hello {patient.name},</p>
                    <p>Your eye recovery portal is ready.</p>
                    <p>Track medicines, follow-ups, precautions, and report eye discomfort here.</p>
                    <p>Open your recovery portal below:</p>
                  </div>
                  
                  <div className="mt-3 p-2.5 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/60 dark:border-indigo-900/50 rounded-xl text-xs font-bold text-[#2563EB] dark:text-indigo-400 select-all cursor-pointer break-all">
                    https://ocutrackcare.com/patient/{patient.id}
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
                  defaultValue={patient.phone} 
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
                  setShowSendAccessModal(false);
                  setDispatchChannel('whatsapp');
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-950 font-bold text-xs transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  sendRecoveryAccess(patient.id);
                  toast.success(`Recovery access sent successfully via ${dispatchChannel === 'whatsapp' ? 'WhatsApp' : 'SMS'} to ${patient.phone}!`, {
                    icon: '🚀',
                    style: { borderRadius: '12px' }
                  });
                  setShowSendAccessModal(false);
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

export default PatientManage;
