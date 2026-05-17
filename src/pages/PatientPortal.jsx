import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Eye, ArrowRight, User } from 'lucide-react';
import { motion } from 'framer-motion';

const PatientPortal = () => {
  const { patients } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090d16] flex items-center justify-center p-4 sm:p-6 transition-colors duration-300">
      <div className="w-full max-w-[480px] bg-white dark:bg-slate-900 rounded-2xl shadow-premium border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 space-y-8">
        
        {/* LOGO & TRUSTED CLINICAL GREETING */}
        <div className="flex flex-col items-center space-y-4 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-100/50">
            Preview patient recovery experience
          </span>
          
          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-blue-400 flex items-center justify-center shadow-xs">
            <Eye className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Drishti Eye Care
            </h1>
            <p className="text-sm font-semibold text-slate-455 dark:text-slate-400">
              Select patient profile to preview companion portal:
            </p>
          </div>
        </div>

        {/* LIST OF PATIENT PROFILES */}
        <div className="space-y-3">
          {patients.map(patient => (
            <motion.button
              whileTap={{ scale: 0.98 }}
              key={patient.id}
              onClick={() => navigate(`/patient/${patient.id}`)}
              className="w-full p-4.5 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-blue-500 rounded-xl flex items-center justify-between transition-all text-left shadow-xs"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-[#2563EB] dark:text-blue-400 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                    {patient.name}
                  </h2>
                  <p className="text-[11px] font-semibold text-slate-450 dark:text-slate-550 mt-1 uppercase tracking-wide">
                    {patient.treatmentType}
                  </p>
                </div>
              </div>
              
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900 text-[#2563EB] dark:text-blue-350 flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* INSTITUTION FOOTER */}
        <div className="pt-5 border-t border-slate-100 dark:border-slate-800 text-center text-[11px] text-slate-400 font-bold uppercase tracking-wider">
          🏥 Drishti Eye Hospital Clinic
        </div>

      </div>
    </div>
  );
};

export default PatientPortal;
