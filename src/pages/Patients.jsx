import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Activity, 
  ExternalLink,
  SlidersHorizontal,
  RefreshCw,
  Calendar,
  User,
  Heart
} from 'lucide-react';
import { motion } from 'framer-motion';

const Patients = () => {
  const { patients, theme } = useApp();
  const navigate = useNavigate();

  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [doctorFilterState, setDoctorFilterState] = useState('All');
  const [treatmentFilter, setTreatmentFilter] = useState('All');
  const [symptomFilter, setSymptomFilter] = useState('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Clear filters
  const resetFilters = () => {
    setSearchTerm('');
    setDoctorFilterState('All');
    setTreatmentFilter('All');
    setSymptomFilter('All');
    setCurrentPage(1);
  };

  // Filtered Patients List
  const filteredPatients = patients.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm);
      
    const matchesDoctor = doctorFilterState === 'All' || p.doctorAssigned === doctorFilterState;
    const matchesTreatment = treatmentFilter === 'All' || p.treatmentType === treatmentFilter;
    const matchesSymptom = symptomFilter === 'All' || p.symptomStatus === symptomFilter;

    return matchesSearch && matchesDoctor && matchesTreatment && matchesSymptom;
  });

  // Pagination calculation
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredPatients.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const getSymptomBadgeColor = (status) => {
    switch (status) {
      case 'Stable':
        return 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200/30';
      case 'Needs Follow-Up':
        return 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-200/30';
      case 'Urgent':
        return 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border border-rose-200/30 animate-pulse';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-500';
    }
  };

  // Modal State for Simulated WhatsApp Link Dispatch
  const [dispatchModalPatient, setDispatchModalPatient] = useState(null);
  const [dispatchChannel, setDispatchChannel] = useState('whatsapp');
  const { sendRecoveryAccess } = useApp();

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Ocular Patients Registry</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">
            Search, filter, and monitor medication compliance across all post-operative follow-up records.
          </p>
        </div>
        <button 
          onClick={() => navigate('/patients/add')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-medical-500 hover:bg-medical-600 text-white font-bold text-sm shadow-md shadow-medical-200 dark:shadow-none hover:scale-[1.02] transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Patient Setup
        </button>
      </div>

      {/* FILTER CONTROLS */}
      <div className="glass-card rounded-2xl p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Search Box */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4.5 h-4.5" />
            </div>
            <input 
              type="text" 
              placeholder="Search by name, ID, phone..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 focus:ring-2 focus:ring-medical-500/20 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
            />
          </div>

          {/* Doctor Filter */}
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={doctorFilterState}
              onChange={(e) => { setDoctorFilterState(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white cursor-pointer"
            >
              <option value="All">All Doctors</option>
              <option value="Dr. Rakesh Sharma">Dr. Rakesh Sharma</option>
              <option value="Dr. Vivek Patel">Dr. Vivek Patel</option>
              <option value="Dr. Ananya Rao">Dr. Ananya Rao</option>
              <option value="Dr. Pradeep Kumar">Dr. Pradeep Kumar</option>
            </select>
          </div>

          {/* Treatment Filter */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={treatmentFilter}
              onChange={(e) => { setTreatmentFilter(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white cursor-pointer"
            >
              <option value="All">All Treatments</option>
              <option value="Cataract Surgery">Cataract Surgery</option>
              <option value="LASIK Surgery">LASIK Surgery</option>
              <option value="Glaucoma Therapy">Glaucoma Therapy</option>
              <option value="Dry Eye Therapy">Dry Eye Therapy</option>
              <option value="Retina Checkup & Laser">Retina Checkup</option>
            </select>
          </div>

          {/* Symptom Status Filter */}
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={symptomFilter}
              onChange={(e) => { setSymptomFilter(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white cursor-pointer"
            >
              <option value="All">All Symptom Statuses</option>
              <option value="Stable">Stable (Green)</option>
              <option value="Needs Follow-Up">Needs Follow-Up (Yellow)</option>
              <option value="Urgent">Urgent (Red)</option>
            </select>
          </div>

        </div>

        {/* Filters Summary & Reset */}
        {(searchTerm || doctorFilterState !== 'All' || treatmentFilter !== 'All' || symptomFilter !== 'All') && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-400 font-medium">
              Found <span className="font-bold text-medical-600 dark:text-medical-400">{filteredPatients.length}</span> matching patients
            </div>
            <button 
              onClick={resetFilters}
              className="text-xs font-bold text-slate-400 hover:text-rose-500 flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* PATIENT DATA TABLE CONTAINER */}
      <div className="glass-card rounded-3xl shadow-sm overflow-hidden border border-slate-200/80 dark:border-slate-800/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1350px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                <th className="p-5">Patient ID</th>
                <th className="p-5">Name</th>
                <th className="p-5">Treatment Type</th>
                <th className="p-5 text-center">Recovery Access</th>
                <th className="p-5 text-center">Last Opened</th>
                <th className="p-5 text-center">Medicine Checked</th>
                <th className="p-5 text-center">Symptom Checked</th>
                <th className="p-5 text-center">Compliance</th>
                <th className="p-5 text-center">Follow-Up Status</th>
                <th className="p-5 text-center">Symptom Status</th>
                <th className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-20 text-center">
                    <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                      <SlidersHorizontal className="w-10 h-10 text-slate-300 dark:text-slate-700 mb-3" />
                      <h3 className="text-sm font-bold">No matching profiles</h3>
                      <p className="text-xs text-slate-400 mt-1">Try relaxing your search terms or selector dropdowns.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                currentItems.map((p) => {
                  const lastCompliance = p.complianceHistory[p.complianceHistory.length - 1]?.compliance || 0;
                  return (
                    <tr key={p.id} className="text-xs font-semibold group hover:bg-slate-50/40 dark:hover:bg-slate-900/10 transition-colors">
                      {/* Patient ID */}
                      <td className="p-5 font-bold text-slate-500 dark:text-slate-400">
                        {p.id}
                      </td>

                      {/* Name */}
                      <td className="p-5">
                        <div className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-medical-600 transition-colors">
                          {p.name}
                        </div>
                        <div className="text-[10px] text-slate-400 font-medium">
                          {p.age} y/o • {p.gender}
                        </div>
                      </td>

                      {/* Treatment Type */}
                      <td className="p-5 font-semibold text-slate-800 dark:text-slate-200">
                        {p.treatmentType}
                      </td>

                      {/* Recovery Access (Sent / Send Link) */}
                      <td className="p-5 text-center">
                        {p.recoveryAccessSent ? (
                          <div className="flex flex-col items-center gap-0.5 justify-center">
                            <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-250/20">
                              ✓ Sent
                            </span>
                            <button 
                              onClick={() => setDispatchModalPatient(p)}
                              className="text-[8px] text-slate-400 font-bold hover:text-medical-500 mt-0.5 underline transition-colors"
                            >
                              Resend access
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => setDispatchModalPatient(p)}
                            className="inline-flex px-2.5 py-1 rounded-lg text-[9px] font-extrabold bg-[#2563EB] text-white hover:bg-blue-600 shadow-xs transition-all hover:scale-[1.03]"
                          >
                            Send Link
                          </button>
                        )}
                      </td>

                      {/* Last Opened */}
                      <td className="p-5 text-center font-bold text-slate-700 dark:text-slate-350">
                        <span className={p.lastOpened.includes('Today') || p.lastOpened === 'Just now' ? 'text-indigo-650 dark:text-indigo-400' : 'text-slate-500'}>
                          {p.lastOpened}
                        </span>
                      </td>

                      {/* Medicine Updated */}
                      <td className="p-5 text-center">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                          p.medicineUpdated === '✓ Yes' 
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-250/20' 
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-400 border border-slate-100 dark:border-slate-800'
                        }`}>
                          {p.medicineUpdated}
                        </span>
                      </td>

                      {/* Patient Updated Symptoms */}
                      <td className="p-5 text-center">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                          p.patientUpdatedSymptoms === '✓ Yes' 
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-250/20' 
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-400 border border-slate-100 dark:border-slate-800'
                        }`}>
                          {p.patientUpdatedSymptoms}
                        </span>
                      </td>

                      {/* Eye Drop Compliance */}
                      <td className="p-5 text-center">
                        <div className={`font-bold ${lastCompliance >= 85 ? 'text-emerald-600' : lastCompliance >= 50 ? 'text-amber-600' : 'text-rose-600'} mb-1`}>
                          {lastCompliance}%
                        </div>
                        <div className="w-20 bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mx-auto overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              lastCompliance >= 85 ? 'bg-emerald-500' : lastCompliance >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${lastCompliance}%` }}
                          />
                        </div>
                      </td>

                      {/* Follow Up Status */}
                      <td className="p-5 text-center">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          p.followupStatus === 'Upcoming' 
                            ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-600' 
                            : p.followupStatus === 'Completed' 
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600' 
                            : 'bg-rose-50 dark:bg-rose-950/20 text-rose-600'
                        }`}>
                          {p.followupStatus}
                        </span>
                        <span className="block text-[8px] text-slate-400 mt-1 font-semibold">{p.followupDate}</span>
                      </td>

                      {/* Symptom Status */}
                      <td className="p-5 text-center">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[9px] font-bold ${getSymptomBadgeColor(p.symptomStatus)}`}>
                          {p.symptomStatus}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a 
                            href={`/patient/${p.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-medical-300 hover:bg-medical-50 text-slate-400 hover:text-medical-600 transition-colors"
                            title="Open Patient Portal (Mobile Mockup)"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <Link 
                            to={`/patient/${p.id}/manage`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-medical-50 dark:bg-medical-950/40 text-medical-600 dark:text-medical-400 hover:bg-medical-500 hover:text-white font-bold text-xs shadow-xs border border-transparent transition-all hover:scale-105"
                          >
                            <Activity className="w-3.5 h-3.5 animate-pulse" /> Manage
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION WRAPPER */}
        {totalPages > 1 && (
          <div className="p-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 text-xs">
            <span className="text-slate-400 font-medium">
              Showing <span className="font-bold text-slate-700 dark:text-white">{indexOfFirstItem + 1}</span> to <span className="font-bold text-slate-700 dark:text-white">{Math.min(indexOfLastItem, filteredPatients.length)}</span> of <span className="font-bold text-slate-700 dark:text-white">{filteredPatients.length}</span> patients
            </span>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-1.5 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-400 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => paginate(page)}
                  className={`w-7.5 h-7.5 rounded-lg font-bold text-xs transition-colors ${
                    currentPage === page 
                      ? 'bg-medical-500 text-white' 
                      : 'border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button 
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-1.5 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-400 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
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
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold p-1 text-sm outline-hidden"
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
                <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl p-3 flex items-center justify-between shadow-xs">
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
                  <div className="font-semibold text-slate-805 dark:text-slate-200 leading-relaxed space-y-2">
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

export default Patients;
