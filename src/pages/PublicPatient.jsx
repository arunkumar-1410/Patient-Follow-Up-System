import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Eye, 
  Clock, 
  Check, 
  Phone, 
  Camera, 
  AlertTriangle,
  Sun,
  CloudSun,
  Moon,
  Shield,
  HelpCircle,
  Upload,
  User,
  Calendar,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const PublicPatient = () => {
  const { id } = useParams();
  const { patients, updatePatientMedication, reportPatientDiscomfort } = useApp();

  const patient = patients.find(p => p.id === id);

  // PWA Shortcut Promotion States
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPWABanner, setShowPWABanner] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    // Show banner after 2 seconds for organic loading feel
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem('pwa-prompt-dismissed');
      if (!dismissed) {
        setShowPWABanner(true);
      }
    }, 2000);

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPWABanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleAddShortcut = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`PWA Prompt Outcome: ${outcome}`);
      setDeferredPrompt(null);
      setShowPWABanner(false);
    } else {
      setShowInstructions(true);
    }
  };

  const handleDismissPWA = () => {
    setShowPWABanner(false);
    sessionStorage.setItem('pwa-prompt-dismissed', 'true');
  };

  // Input states
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [description, setDescription] = useState('');
  const [eyePhoto, setEyePhoto] = useState(null);
  
  // Real-time notification indicators
  const [isSaved, setIsSaved] = useState(false);
  const [photoSent, setPhotoSent] = useState(false);

  // Background Auto-Send debouncer
  useEffect(() => {
    if (!patient) return;

    if (selectedSymptoms.length > 0 || description.trim()) {
      const saveTimer = setTimeout(() => {
        reportPatientDiscomfort(patient.id, selectedSymptoms, description, eyePhoto);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2500);
      }, 700);

      return () => clearTimeout(saveTimer);
    }
  }, [selectedSymptoms, description]);

  if (!patient) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl p-8 text-center border border-slate-200 shadow-sm">
          <AlertTriangle className="w-10 h-10 text-[#EF4444] mx-auto mb-3" />
          <h2 className="text-lg font-bold text-slate-800">Error</h2>
          <p className="text-xs text-slate-400 mt-1">Profile not found.</p>
        </div>
      </div>
    );
  }

  // Calculate compliance statistics for today
  let totalDrops = 0;
  let takenDrops = 0;
  patient.medications.forEach(med => {
    med.timings.forEach(time => {
      totalDrops++;
      if (med.takenToday[med.timings.indexOf(time)]) {
        takenDrops++;
      }
    });
  });

  const compliancePercentage = totalDrops > 0 ? Math.round((takenDrops / totalDrops) * 100) : 100;

  // Flattened medication schedules
  const flatMeds = [];
  patient.medications.forEach(med => {
    med.timings.forEach((time, timingIdx) => {
      flatMeds.push({
        medId: med.id,
        medName: med.name,
        timeString: time,
        timingIdx: timingIdx,
        taken: med.takenToday[timingIdx]
      });
    });
  });

  const getTimingDetails = (time) => {
    const t = time.toLowerCase();
    if (t.includes('morning') || t.includes('am') || t.includes('8:00')) {
      return { 
        label: 'Morning', 
        icon: <Sun className="w-3.5 h-3.5" />, 
        borderStyle: 'border-l-4 border-amber-400',
        bgStyle: 'bg-amber-500/5 hover:bg-amber-500/10'
      };
    }
    if (t.includes('afternoon') || t.includes('pm') && (t.includes('2:00') || t.includes('12:00'))) {
      return { 
        label: 'Afternoon', 
        icon: <CloudSun className="w-3.5 h-3.5" />, 
        borderStyle: 'border-l-4 border-cyan-400',
        bgStyle: 'bg-cyan-500/5 hover:bg-cyan-500/10'
      };
    }
    return { 
      label: 'Night', 
      icon: <Moon className="w-3.5 h-3.5" />, 
      borderStyle: 'border-l-4 border-indigo-400',
      bgStyle: 'bg-indigo-500/5 hover:bg-indigo-500/10'
    };
  };

  const handleSymptomToggle = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(prev => prev.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms(prev => [...prev, symptom]);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setEyePhoto(url);
      setPhotoSent(true);
      reportPatientDiscomfort(patient.id, selectedSymptoms, description, url);
      toast.success('Photo sent!', { id: 'photo-toast' });
    }
  };

  const symptomList = [
    { label: 'Pain', val: 'Pain' },
    { label: 'Redness', val: 'Redness' },
    { label: 'Burning', val: 'Burning' },
    { label: 'Watering', val: 'Watering' },
    { label: 'Blurred Vision', val: 'Blurry Vision' },
    { label: 'Swelling', val: 'Swelling' }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070b13] flex justify-center items-start sm:py-8 transition-colors duration-300">
      
      {/* RESPONSIVE LAYOUT WRAPPER */}
      <div className="w-full sm:max-w-[500px] bg-white dark:bg-slate-900 min-h-screen sm:min-h-[820px] sm:rounded-2xl sm:border sm:border-slate-200/80 sm:dark:border-slate-800 sm:shadow-premium flex flex-col relative overflow-hidden pb-12">
        
        {/* PREMIUM TOP HEADER CARD */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 pt-7 pb-8 rounded-b-[28px] shadow-md flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                <Eye className="w-4 h-4 text-white" />
              </div>
              <h1 className="font-extrabold text-sm tracking-wide uppercase text-blue-50">
                Drishti Eye Care
              </h1>
            </div>
            <span className="bg-white/15 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border border-white/10">
              Hospital Portal
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black tracking-tight text-white leading-tight">
              Hello, {patient.name}
            </h2>
            <p className="text-xs font-semibold text-blue-100">
              Assigned Surgeon: {patient.doctorAssigned}
            </p>
          </div>
        </div>

        {/* VIEWPORT CONTROLS */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">

          {/* TODAY STATUS CARD WITH GRADIENT PROGRESS */}
          <div className="bg-[#eff6ff] dark:bg-slate-950/60 border border-blue-100/60 dark:border-slate-850 rounded-2xl p-5 flex items-center justify-between shadow-xs">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest block">Today</span>
              <span className="text-lg font-black text-slate-850 dark:text-white block">{compliancePercentage}% Done</span>
            </div>
            
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  className="stroke-slate-200 dark:stroke-slate-800 fill-transparent"
                  strokeWidth="4"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  className="stroke-[#10B981] fill-transparent transition-all duration-500 shadow-sm"
                  strokeWidth="4"
                  strokeDasharray={2 * Math.PI * 23}
                  strokeDashoffset={2 * Math.PI * 23 - (compliancePercentage / 100) * 2 * Math.PI * 23}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-xs font-black text-[#10B981]">{compliancePercentage}%</div>
            </div>
          </div>

          {/* MEDICINES SECTION */}
          <div className="space-y-3.5">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Clock className="w-4.5 h-4.5 text-[#2563EB]" /> Today's Medicines
            </h3>

            <div className="space-y-3">
              {flatMeds.map((medItem, index) => {
                const details = getTimingDetails(medItem.timeString);
                return (
                  <div 
                    key={`${medItem.medId}-${index}`} 
                    className={`p-4 bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-2xl flex items-center justify-between gap-3 shadow-xs transition-all ${details.borderStyle} ${details.bgStyle}`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[#2563EB] dark:text-sky-400">
                        {details.icon}
                        <span className="text-[10px] font-black uppercase tracking-wider block">
                          {details.label}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-base text-slate-850 dark:text-white mt-1 leading-tight">
                        {medItem.medName}
                      </h4>
                      <p className="text-xs font-semibold text-slate-450 dark:text-slate-500 mt-1">
                        Time: {medItem.timeString}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        updatePatientMedication(patient.id, medItem.medId, medItem.timingIdx, !medItem.taken);
                        toast.success(medItem.taken ? 'Removed confirmation' : 'Medication Checked!', {
                          id: 'med-toast',
                          style: { borderRadius: '8px' }
                        });
                      }}
                      className={`px-4 py-2.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 shrink-0 ${
                        medItem.taken 
                          ? 'bg-[#10B981] text-white hover:bg-emerald-600 shadow-xs font-extrabold' 
                          : 'bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-100'
                      }`}
                    >
                      {medItem.taken ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" /> Taken
                        </>
                      ) : (
                        '✓ Taken'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ISSUE REPORTING SECTION (AUTO SEND WITH SUBTLE RED TINT) */}
          <div className="bg-[#FEF2F2]/60 dark:bg-rose-950/5 border border-[#FEE2E2] dark:border-rose-900/20 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                Any Problem?
              </h3>
              {(isSaved || selectedSymptoms.length > 0 || description.trim()) && (
                <span className="text-[10px] font-bold text-[#10B981] bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-0.5 rounded-md border border-emerald-100 shadow-xs">
                  ✓ Clinic informed
                </span>
              )}
            </div>

            {/* Selector Grid */}
            <div className="grid grid-cols-2 gap-2">
              {symptomList.map(opt => {
                const isSelected = selectedSymptoms.includes(opt.val);
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => handleSymptomToggle(opt.val)}
                    className={`py-3 px-2 rounded-xl font-bold text-xs border transition-all text-center ${
                      isSelected 
                        ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-xs' 
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Visual Eyeball Photo attachment block with DASHED BLUE TINT border */}
            <div className="space-y-2 pt-1 border-t border-slate-200/50 dark:border-slate-800">
              <span className="text-[10px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest block">Eye Photo</span>
              
              <div className="flex gap-2 items-center">
                <label className="flex-1 border-2 border-dashed border-blue-200 dark:border-blue-800 bg-[#eff6ff]/30 rounded-xl p-3.5 cursor-pointer flex flex-col items-center justify-center transition-colors hover:bg-blue-50/20 shrink-0">
                  <Camera className="w-5 h-5 text-blue-500" />
                  <span className="text-xs font-bold text-blue-600 mt-1">Upload Photo</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handlePhotoUpload} 
                    className="hidden" 
                  />
                </label>

                {eyePhoto && (
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 relative bg-slate-100 flex items-center justify-center shrink-0 shadow-xs">
                    <img src={eyePhoto} alt="Eye preview" className="w-full h-full object-cover" />
                    <button 
                      type="button" 
                      onClick={() => { setEyePhoto(null); setPhotoSent(false); }} 
                      className="absolute top-0 right-0 bg-black/60 text-white text-[8px] font-black px-1 rounded-bl-md"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              {photoSent && eyePhoto && (
                <span className="text-[11px] font-bold text-[#10B981] block">✓ Sent</span>
              )}
            </div>

            {/* Optional message input */}
            <div className="pt-1">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell problem..."
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 px-3 text-xs font-semibold outline-hidden focus:border-blue-500 dark:text-white"
              />
            </div>
          </div>

          {/* NEXT VISIT SECTION (HOSPITAL BLUE TINT WITH CALENDAR ICON) */}
          <div className="bg-[#eff6ff]/40 dark:bg-blue-950/10 border border-blue-100/50 dark:border-slate-850 rounded-2xl p-5 flex items-center justify-between shadow-xs">
            <div className="space-y-1.5">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest block">Next Visit</span>
              <h4 className="text-xl font-black text-slate-850 dark:text-white">
                {patient.followupDate ? new Date(patient.followupDate).toLocaleDateString([], { day: 'numeric', month: 'short' }) : '21 May'}
              </h4>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-500">
                Doctor: {patient.doctorAssigned}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-100/60 dark:bg-blue-950 text-blue-600 dark:text-blue-300 flex items-center justify-center shrink-0 shadow-xs">
              <Calendar className="w-5 h-5" />
            </div>
          </div>

          {/* PRECAUTIONS RULES WITH MULTI-COLORED PROFESSIONAL TINTS */}
          <div className="space-y-3.5">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Shield className="w-4.5 h-4.5 text-[#2563EB]" /> Precautions
            </h3>

            <div className="grid grid-cols-1 gap-2.5">
              {[
                { text: 'Wear glasses', style: 'bg-blue-50/50 border-blue-100 text-blue-800 dark:bg-blue-950/20 dark:border-blue-900 dark:text-blue-200' },
                { text: 'Do not rub eyes', style: 'bg-slate-50 border-slate-200 text-slate-800 dark:bg-slate-950/20 dark:border-slate-850 dark:text-slate-200' },
                { text: 'Avoid dust', style: 'bg-amber-50/50 border-amber-100 text-amber-800 dark:bg-amber-950/20 dark:border-amber-900 dark:text-amber-200' },
                { text: 'Less screen time', style: 'bg-purple-50/50 border-purple-100 text-purple-800 dark:bg-purple-950/20 dark:border-purple-900 dark:text-purple-200' },
                { text: 'No swimming', style: 'bg-cyan-50/50 border-cyan-100 text-cyan-800 dark:bg-cyan-950/20 dark:border-cyan-900 dark:text-cyan-200' }
              ].map((item, idx) => (
                <div key={idx} className={`p-3.5 border rounded-xl text-xs font-extrabold flex items-center gap-3 shadow-xs ${item.style}`}>
                  <div className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* HELP SUPPORT SECTION WITH FULL-WIDTH BLUE GRADIENT BUTTON */}
          <div className="bg-[#F8FAFC] dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3.5 shadow-xs">
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Support Desk</span>
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-350 mt-0.5">
                Need Help?
              </h3>
            </div>
            
            <a
              href="tel:+919876543210"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-xs text-center flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 hover:shadow-lg transition-all"
            >
              Contact Clinic
            </a>
          </div>

        </div>

        {/* Tidy minimal footer */}
        <footer className="py-4 text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-[#F8FAFC] dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850 shrink-0">
          OcuTrack Care • Drishti Eye Hospital
        </footer>

        {/* PWA SLIDE-UP BOTTOM SHEET */}
        {showPWABanner && (
          <div className="absolute bottom-12 left-0 right-0 z-40 p-4 animate-slide-up">
            <div className="bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-900/60 rounded-3xl p-5 shadow-2xl flex flex-col gap-3.5 relative">
              <button
                type="button"
                onClick={handleDismissPWA}
                className="absolute top-3.5 right-3.5 text-slate-400 hover:text-slate-655 dark:hover:text-slate-205 font-bold p-1 text-xs outline-hidden"
                title="Dismiss"
              >
                ✕
              </button>
              
              <div className="flex gap-3.5 items-start">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-100/50 dark:border-blue-900/30">
                  <Sparkles className="w-5 h-5 text-indigo-500 animate-pulse" />
                </div>
                <div className="space-y-1 pr-6 text-left">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                    Add OcuTrack Care to your home screen
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-455 dark:text-slate-400 leading-snug">
                    Easy access for medicines and follow-ups.
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleDismissPWA}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-950 font-bold text-xs transition-colors text-center"
                >
                  Later
                </button>
                <button
                  type="button"
                  onClick={handleAddShortcut}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-black text-xs shadow-md shadow-blue-500/10 hover:shadow-lg transition-all text-center"
                >
                  Add Shortcut
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PWA MANUAL INSTRUCTIONS MODAL */}
        {showInstructions && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center z-50 p-4 transition-all">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl w-full max-w-sm space-y-4 animate-slide-up text-left">
              <div className="flex justify-between items-start">
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  📲 Add to Home Screen
                </h4>
                <button 
                  type="button"
                  onClick={() => setShowInstructions(false)}
                  className="text-slate-400 hover:text-slate-650 dark:hover:text-slate-205 font-extrabold p-1 text-xs outline-hidden"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-350">
                <div className="flex gap-3 items-start bg-blue-50/50 dark:bg-blue-950/20 p-3 rounded-xl border border-blue-100/50 dark:border-blue-900/40">
                  <span className="text-base shrink-0">🍏</span>
                  <div>
                    <p className="font-extrabold text-slate-850 dark:text-slate-200">Apple Safari (iOS):</p>
                    <p className="mt-1 leading-relaxed text-[11px]">
                      1. Tap the <strong className="text-[#2563EB]">Share</strong> icon at the bottom browser menu.<br/>
                      2. Scroll down and choose <strong>"Add to Home Screen"</strong>.<br/>
                      3. Tap <strong>"Add"</strong> in the top-right corner.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3 items-start bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-205 dark:border-slate-805">
                  <span className="text-base shrink-0">🤖</span>
                  <div>
                    <p className="font-extrabold text-slate-850 dark:text-slate-200">Google Chrome / Android:</p>
                    <p className="mt-1 leading-relaxed text-[11px]">
                      1. Tap the <strong className="text-[#2563EB]">Menu</strong> icon (3 dots) in the top-right corner.<br/>
                      2. Tap <strong>"Add to Home screen"</strong> or <strong>"Install app"</strong>.
                    </p>
                  </div>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => setShowInstructions(false)}
                className="w-full py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors"
              >
                Got It, Thanks!
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};

export default PublicPatient;
