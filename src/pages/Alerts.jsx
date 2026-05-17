import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Bell, 
  CheckCircle2, 
  Phone, 
  Calendar, 
  ExternalLink,
  ChevronRight,
  Filter,
  User,
  Activity,
  Video,
  Hospital,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Alerts = () => {
  const { alerts, markAlertReviewed } = useApp();
  const navigate = useNavigate();

  // Filter States
  const [filterStatus, setFilterStatus] = useState('Pending');
  const [doctorFilter, setDoctorFilter] = useState('All');
  const [treatmentFilter, setTreatmentFilter] = useState('All');
  const [sortRecency, setSortRecency] = useState('newest');

  // Filtered Patient Recovery Updates
  const filteredAlerts = alerts.filter(a => {
    const matchesStatus = filterStatus === 'All' || a.status === filterStatus;
    const matchesDoctor = doctorFilter === 'All' || a.doctorAssigned === doctorFilter;
    const matchesTreatment = treatmentFilter === 'All' || a.treatmentType === treatmentFilter;
    return matchesStatus && matchesDoctor && matchesTreatment;
  }).sort((a, b) => {
    const dateA = new Date(a.reportedAt);
    const dateB = new Date(b.reportedAt);
    return sortRecency === 'newest' ? dateB - dateA : dateA - dateB;
  });

  const handleCallPatient = (patientName, phone) => {
    toast.success(`Calling ${patientName} (${phone})...`, {
      icon: '📞',
      style: { borderRadius: '12px' }
    });
  };

  const handleVideoCall = (patientName) => {
    toast.success(`Opening video consultation link for ${patientName}...`, {
      icon: '📹',
      style: { borderRadius: '12px' }
    });
  };

  const handleScheduleHospitalVisit = (patientName) => {
    toast.success(`Clinic appointment booked for ${patientName}. Notified front-desk.`, {
      icon: '🏥',
      style: { borderRadius: '12px' }
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* HEADER HERO */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Patient Recovery Updates</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-xs mt-1">
          Monitor clinical update logs, symptom checklists, and diagnostic eye images submitted directly by patients.
        </p>
      </div>

      {/* SEARCH FILTER CONTROL DECK */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xs space-y-4 border border-slate-200 dark:border-slate-800">
        
        {/* Row 1: Triage Status tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Status:</span>
            <div className="flex bg-slate-50 dark:bg-slate-950 p-1 rounded-xl">
              {['Pending', 'Reviewed', 'All'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    filterStatus === status 
                      ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-xs' 
                      : 'text-slate-450 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  {status === 'Pending' ? `Active Updates (${alerts.filter(a => a.status === 'Pending').length})` : status}
                </button>
              ))}
            </div>
          </div>

          {/* Recency Sort */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Sort By:</span>
            <select
              value={sortRecency}
              onChange={(e) => setSortRecency(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold outline-hidden cursor-pointer"
            >
              <option value="newest">Most Recent</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Row 2: Doctor and Treatment Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-1">
          {/* Doctor filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Assigned Surgeon</label>
            <select
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-semibold outline-hidden cursor-pointer"
            >
              <option value="All">All Drishti Physicians</option>
              <option value="Dr. Rakesh Sharma">Dr. Rakesh Sharma</option>
              <option value="Dr. Vivek Patel">Dr. Vivek Patel</option>
              <option value="Dr. Ananya Rao">Dr. Ananya Rao</option>
              <option value="Dr. Pradeep Kumar">Dr. Pradeep Kumar</option>
            </select>
          </div>

          {/* Procedure filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Treatment Type</label>
            <select
              value={treatmentFilter}
              onChange={(e) => setTreatmentFilter(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-semibold outline-hidden cursor-pointer"
            >
              <option value="All">All Treatments</option>
              <option value="Cataract Surgery">Cataract Surgery</option>
              <option value="LASIK Surgery">LASIK Surgery</option>
              <option value="Glaucoma Therapy">Glaucoma Therapy</option>
              <option value="Dry Eye Therapy">Dry Eye Therapy</option>
              <option value="Retina Checkup">Retina Checkup</option>
            </select>
          </div>
        </div>

      </div>

      {/* TICKETS TIMELINE GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredAlerts.length === 0 ? (
            <div className="xl:col-span-2 text-center py-20 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mb-3" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">All Updates Reviewed</h3>
              <p className="text-xs text-slate-400 max-w-xs mt-1">
                There are no pending patient updates to review.
              </p>
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-850 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header: Demographics */}
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                          {alert.patientName}
                        </h3>
                        <div className="flex flex-col gap-1 mt-1.5 text-xs text-slate-500 dark:text-slate-450">
                          <div>
                            <span className="font-semibold">Doctor:</span> {alert.doctorAssigned}
                          </div>
                          <div>
                            <span className="font-semibold">Treatment:</span> {alert.treatmentType}
                          </div>
                          <div className="text-blue-600 dark:text-blue-400 font-bold uppercase text-[10px] tracking-wide">
                            Day after treatment: Day {alert.dayAfterSurgery || 3}
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-md text-slate-500">
                        Log ID: {alert.id}
                      </span>
                    </div>

                    {/* Reported Symptoms */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">Patient Reported</span>
                      <div className="flex flex-wrap gap-1.5">
                        {alert.symptoms.length > 0 ? (
                          alert.symptoms.map(s => (
                            <span key={s} className="text-xs font-semibold px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400 italic font-semibold">No active discomfort reported</span>
                        )}
                      </div>
                    </div>

                    {/* Message & Image grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start pt-1">
                      
                      {/* Notes message */}
                      <div className="md:col-span-2 p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl text-xs text-slate-700 dark:text-slate-350 italic border border-slate-200/60 dark:border-slate-850">
                        {alert.description ? `"${alert.description}"` : 'No written message provided.'}
                      </div>

                      {/* Eyeball snap image preview */}
                      <div className="relative rounded-xl overflow-hidden aspect-video md:aspect-square border border-slate-250 dark:border-slate-800 bg-slate-100 flex items-center justify-center shrink-0 shadow-xs">
                        {alert.eyeImage ? (
                          <img 
                            src={alert.eyeImage} 
                            alt="Diagnostic eyeball snap" 
                            className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-all" 
                            onClick={() => toast.success('Loading visual details zoom...')}
                          />
                        ) : (
                          <div className="text-center p-2 text-slate-400 text-[10px] font-bold">
                            <ImageIcon className="w-5 h-5 mx-auto text-slate-300 mb-1" />
                            No Photo
                          </div>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* Actions Bar Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[10px] text-slate-400 font-bold">
                      Reported: {new Date(alert.reportedAt).toLocaleDateString()} at {new Date(alert.reportedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      {/* Call Patient */}
                      <button
                        onClick={() => handleCallPatient(alert.patientName, '+91 98765 43210')}
                        className="px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
                        title="Call Patient"
                      >
                        <Phone className="w-3.5 h-3.5" /> Call Patient
                      </button>

                      {/* Video Consult */}
                      <button
                        onClick={() => handleVideoCall(alert.patientName)}
                        className="px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
                        title="Video Consult"
                      >
                        <Video className="w-3.5 h-3.5" /> Video Consult
                      </button>

                      {/* Schedule Visit */}
                      <button
                        onClick={() => handleScheduleHospitalVisit(alert.patientName)}
                        className="px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
                        title="Schedule Visit"
                      >
                        <Hospital className="w-3.5 h-3.5" /> Schedule Visit
                      </button>

                      {/* Open Profile */}
                      <Link
                        to={`/patient/${alert.patientId}/manage`}
                        className="inline-flex items-center gap-1 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-300 font-bold text-xs"
                      >
                        Open Profile
                      </Link>

                      {/* Review State Archive Action */}
                      {alert.status === 'Pending' ? (
                        <button
                          onClick={() => markAlertReviewed(alert.id)}
                          className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 font-bold text-xs text-white shadow-xs"
                        >
                          Review
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-2 text-xs text-emerald-600 dark:text-emerald-400 font-extrabold bg-emerald-50 dark:bg-emerald-950/20 rounded-lg border border-emerald-100">
                          ✓ Reviewed
                        </span>
                      )}
                    </div>
                  </div>

                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default Alerts;
