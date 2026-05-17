import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  Check, 
  Heart, 
  Bell, 
  Eye,
  Sliders,
  Sparkles,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

const AddPatient = () => {
  const { addPatient, treatmentsList, theme } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // 1. Patient Demographics & Medical Diagnosis
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  
  const [diagnosis, setDiagnosis] = useState('Senile Cataract - Right Eye');
  const [treatmentType, setTreatmentType] = useState('Cataract Surgery');
  const [surgeryDate, setSurgeryDate] = useState(new Date().toISOString().split('T')[0]);
  const [doctorAssigned, setDoctorAssigned] = useState('Dr. Rakesh Sharma');

  // 2. Medication Setup
  const [medications, setMedications] = useState([
    { id: 'm-init-1', name: 'Pred Forte', type: 'Eye Drop', dosage: '1 drop', timings: ['8 AM', '2 PM', '8 PM'] },
    { id: 'm-init-2', name: 'Moxifloxacin', type: 'Eye Drop', dosage: '1 drop', timings: ['9 AM', '9 PM'] }
  ]);

  // 3. Precautions & Follow-up frequency
  const [precautions, setPrecautions] = useState([
    'Avoid rubbing the treated eye',
    'Wear protective sunglasses outdoors',
    'Do not splash tap water directly in eye'
  ]);
  const [newPrecautionText, setNewPrecautionText] = useState('');
  
  const [followupDate, setFollowupDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().split('T')[0];
  });
  const [followupFrequency, setFollowupFrequency] = useState('Weekly Check');
  const [reminderPreference, setReminderPreference] = useState('WhatsApp');

  // Default precautions mapping when treatment type changes
  useEffect(() => {
    const selected = treatmentsList.find(t => t.name === treatmentType);
    if (selected) {
      setPrecautions(selected.primaryPrecautions);
      // Auto-set follow-up target date based on treatment recovery window
      const date = new Date(surgeryDate);
      date.setDate(date.getDate() + 7);
      setFollowupDate(date.toISOString().split('T')[0]);
    }
  }, [treatmentType, surgeryDate, treatmentsList]);

  // Medications management
  const handleAddMedication = () => {
    const newMed = {
      id: `m-custom-${Math.random()}`,
      name: '',
      type: 'Eye Drop',
      dosage: '1 drop',
      timings: ['8 AM'],
    };
    setMedications(prev => [...prev, newMed]);
  };

  const handleUpdateMed = (id, field, value) => {
    setMedications(prev => prev.map(m => {
      if (m.id === id) {
        return { ...m, [field]: value };
      }
      return m;
    }));
  };

  const handleRemoveMed = (id) => {
    setMedications(prev => prev.filter(m => m.id !== id));
  };

  // Precaution checklist management
  const handleTogglePrecautionPreset = (presetText) => {
    if (precautions.includes(presetText)) {
      setPrecautions(prev => prev.filter(p => p !== presetText));
    } else {
      setPrecautions(prev => [...prev, presetText]);
    }
  };

  const handleAddCustomPrecaution = () => {
    if (newPrecautionText.trim() && !precautions.includes(newPrecautionText.trim())) {
      setPrecautions(prev => [...prev, newPrecautionText.trim()]);
      setNewPrecautionText('');
    }
  };

  const handleRemovePrecaution = (index) => {
    setPrecautions(prev => prev.filter((_, i) => i !== index));
  };

  // Submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || !phone) {
      setStep(1);
      return;
    }

    const patientData = {
      name,
      age: parseInt(age),
      gender,
      phone,
      emergencyContact,
      diagnosis,
      treatmentType,
      surgeryDate,
      doctorAssigned,
      medications,
      precautions,
      followupDate,
      followupFrequency,
      reminderPreference
    };

    // Trigger state context creation
    const newId = addPatient(patientData);
    navigate(`/patient/${newId}/manage`);
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const presets = [
    'Avoid rubbing the treated eye',
    'Wear protective sunglasses outdoors',
    'Do not splash tap water directly in eye',
    'Limit digital screen time (phone/TV)',
    'Do not lift heavy weights',
    'Avoid sleeping on the side of surgery'
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header back button */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/patients')}
          className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Setup Follow-Up Patient</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">
            Register patient, set drop schedule, and configure safety alerts.
          </p>
        </div>
      </div>

      {/* Progress Tracker Banner */}
      <div className="glass-card rounded-2xl p-4 flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 bottom-0 left-0 bg-medical-500/10 transition-all duration-300 pointer-events-none" style={{ width: `${(step / 3) * 100}%` }} />
        {[
          { label: 'Details & Diagnosis', icon: User },
          { label: 'Medications Setup', icon: Clock },
          { label: 'Follow-Up & Precautions', icon: Heart }
        ].map((s, idx) => {
          const active = step >= idx + 1;
          const current = step === idx + 1;
          const Icon = s.icon;
          return (
            <div key={idx} className="flex items-center gap-2.5 z-10">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                current 
                  ? 'bg-medical-500 text-white animate-pulse shadow-md shadow-medical-100 dark:shadow-none' 
                  : active 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
              }`}>
                {active && step > idx + 1 ? <Check className="w-4 h-4" /> : idx + 1}
              </div>
              <span className={`text-xs font-bold hidden sm:inline ${current ? 'text-medical-600 dark:text-medical-400' : active ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400'}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* STEP CONTAINER */}
      <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
        
        {/* STEP 1: Details & Medical Diagnosis */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <User className="w-5 h-5 text-medical-500" />
              <h3 className="text-base font-bold">1. Patient Details & Diagnosis</h3>
            </div>

            {/* Demographics Group */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Patient Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
                  required
                />
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Age (Years)</label>
                <input 
                  type="number" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 58"
                  min="1"
                  max="120"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
                  required
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gender</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Male', 'Female', 'Other'].map(g => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        gender === g 
                          ? 'bg-medical-50 border-medical-300 text-medical-600 dark:bg-medical-950 dark:border-medical-700 dark:text-medical-400' 
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Phone */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mobile Number (WhatsApp Enabled)</label>
                <input 
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
                  required
                />
              </div>

              {/* Emergency Contact */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Emergency Contact (Spouse/Child)</label>
                <input 
                  type="text" 
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  placeholder="e.g. +91 98765 00001 (Spouse)"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
                />
              </div>
            </div>

            {/* Medical Setup */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-slate-100 dark:border-slate-800">
              {/* Diagnosis Description */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Diagnosis Details</label>
                <input 
                  type="text" 
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="e.g. Nuclear Sclerosis Cataract Grade 2 - Left Eye"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
                  required
                />
              </div>

              {/* Assigned Doctor Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Eye Surgeon / Doctor</label>
                <select
                  value={doctorAssigned}
                  onChange={(e) => setDoctorAssigned(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden dark:text-white cursor-pointer"
                >
                  <option value="Dr. Rakesh Sharma">Dr. Rakesh Sharma (Cataract)</option>
                  <option value="Dr. Vivek Patel">Dr. Vivek Patel (LASIK & Cornea)</option>
                  <option value="Dr. Ananya Rao">Dr. Ananya Rao (Glaucoma Specialist)</option>
                  <option value="Dr. Pradeep Kumar">Dr. Pradeep Kumar (Retina Specialist)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Treatment Type Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Surgical Procedure</label>
                <select
                  value={treatmentType}
                  onChange={(e) => setTreatmentType(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden dark:text-white cursor-pointer"
                >
                  <option value="Cataract Surgery">Cataract Surgery</option>
                  <option value="LASIK Surgery">LASIK Surgery</option>
                  <option value="Glaucoma Therapy">Glaucoma Therapy</option>
                  <option value="Dry Eye Therapy">Dry Eye Therapy</option>
                  <option value="Retina Checkup & Laser">Retina Checkup</option>
                </select>
              </div>

              {/* Surgery Date */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Procedure / Surgery Date</label>
                <input 
                  type="date" 
                  value={surgeryDate}
                  onChange={(e) => setSurgeryDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={nextStep}
                disabled={!name || !age || !phone || !diagnosis}
                className="px-6 py-2.5 rounded-xl bg-medical-500 hover:bg-medical-600 text-white font-bold text-xs tracking-wide shadow-md disabled:opacity-40"
              >
                Setup Drop Medications &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Medication Setup */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-medical-500" />
                <h3 className="text-base font-bold">2. Medication Setup</h3>
              </div>
              <button
                type="button"
                onClick={handleAddMedication}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-medical-50 dark:bg-medical-950 text-medical-600 dark:text-medical-400 hover:bg-medical-500 hover:text-white rounded-lg font-bold text-xs transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Medication
              </button>
            </div>

            {medications.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-400 font-medium">No medications set. Add at least one drop or tablet.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                {medications.map((med) => (
                  <div key={med.id} className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center relative">
                    <button
                      type="button"
                      onClick={() => handleRemoveMed(med.id)}
                      className="absolute top-4 right-4 md:static p-2 hover:bg-rose-50 rounded-lg text-slate-400 hover:text-rose-600 transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-3 w-full">
                      {/* Medicine Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Medicine Name</label>
                        <input 
                          type="text" 
                          value={med.name}
                          onChange={(e) => handleUpdateMed(med.id, 'name', e.target.value)}
                          placeholder="e.g. Pred Forte / Timolol"
                          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2 px-3 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white"
                          required
                        />
                      </div>

                      {/* Category Type */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Category Type</label>
                        <select 
                          value={med.type}
                          onChange={(e) => handleUpdateMed(med.id, 'type', e.target.value)}
                          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2 px-3 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white cursor-pointer"
                        >
                          <option value="Eye Drop">Eye Drop</option>
                          <option value="Tablet">Tablet</option>
                          <option value="Ointment">Gel / Ointment</option>
                          <option value="Capsule">Capsule</option>
                        </select>
                      </div>

                      {/* Dosage */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Dosage Strength</label>
                        <input 
                          type="text" 
                          value={med.dosage}
                          onChange={(e) => handleUpdateMed(med.id, 'dosage', e.target.value)}
                          placeholder="e.g. 1 drop / 1 tab"
                          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2 px-3 text-xs font-semibold outline-hidden focus:border-medical-500 dark:text-white"
                        />
                      </div>

                      {/* Timings selector */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Daily Frequency</label>
                        <div className="flex flex-wrap gap-1">
                          {['8 AM', '12 PM', '2 PM', '8 PM', '9 PM'].map(t => {
                            const isSelected = med.timings.includes(t);
                            return (
                              <button
                                key={t}
                                type="button"
                                onClick={() => {
                                  const updatedTimings = isSelected 
                                    ? med.timings.filter(x => x !== t) 
                                    : [...med.timings, t].sort();
                                  handleUpdateMed(med.id, 'timings', updatedTimings);
                                }}
                                className={`text-[9px] font-extrabold px-2 py-1 rounded-md border transition-colors ${
                                  isSelected 
                                    ? 'bg-medical-500 border-medical-500 text-white' 
                                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400'
                                }`}
                              >
                                {t}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={prevStep}
                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 font-bold text-xs"
              >
                &larr; General Details
              </button>
              <button
                type="button"
                onClick={nextStep}
                disabled={medications.some(m => !m.name)}
                className="px-5 py-2.5 rounded-xl bg-medical-500 hover:bg-medical-600 text-white font-bold text-xs tracking-wide shadow-md disabled:opacity-40"
              >
                Setup Safety & Follow-Up &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Safety & Follow Up Schedule */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Heart className="w-5 h-5 text-medical-500" />
              <h3 className="text-base font-bold">3. Follow-Up & Precautions</h3>
            </div>

            {/* Visit Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Next visit date */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Next Clinic Follow-Up
                </label>
                <input 
                  type="date" 
                  value={followupDate}
                  onChange={(e) => setFollowupDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white cursor-pointer"
                  required
                />
              </div>

              {/* Follow-up frequency */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Follow-Up Frequency</label>
                <select
                  value={followupFrequency}
                  onChange={(e) => setFollowupFrequency(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2.5 px-4 text-xs font-semibold outline-hidden dark:text-white cursor-pointer"
                >
                  <option value="Daily Check">Daily Check</option>
                  <option value="Every 3 Days">Every 3 Days</option>
                  <option value="Weekly Check">Weekly Check</option>
                  <option value="Bi-weekly Check">Bi-weekly Check</option>
                  <option value="Monthly Check">Monthly Check</option>
                </select>
              </div>

              {/* Automated preference */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Bell className="w-4 h-4 text-slate-400" />
                  Auto Reminders
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {['WhatsApp', 'SMS', 'Both'].map(pref => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setReminderPreference(pref)}
                      className={`py-2 rounded-xl text-[10px] font-extrabold border transition-all ${
                        reminderPreference === pref 
                          ? 'bg-medical-50 border-medical-300 text-medical-600 dark:bg-medical-950 dark:border-medical-700 dark:text-medical-400' 
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Safety instructions toggle presets */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-slate-400" />
                Select Patient Precautions & Safety Instructions
              </label>

              {/* Preset toggles */}
              <div className="flex flex-wrap gap-2">
                {presets.map(preset => {
                  const isSelected = precautions.includes(preset);
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleTogglePrecautionPreset(preset)}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-full border transition-all ${
                        isSelected 
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-600 dark:bg-indigo-950 dark:border-indigo-900 dark:text-indigo-400' 
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>

              {/* Add Custom precaution */}
              <div className="flex gap-2 pt-2">
                <input 
                  type="text" 
                  value={newPrecautionText}
                  onChange={(e) => setNewPrecautionText(e.target.value)}
                  placeholder="Add custom warning (e.g. sleep with eye shield)..."
                  className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-medical-500 rounded-xl py-2 px-4 text-xs font-semibold outline-hidden transition-all dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleAddCustomPrecaution}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-xl font-bold text-xs shrink-0"
                >
                  Add Custom
                </button>
              </div>

              {/* Active precautions review */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 max-h-[160px] overflow-y-auto pr-1">
                {precautions.map((p, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 truncate pr-4">{p}</span>
                    <button
                      type="button"
                      onClick={() => handleRemovePrecaution(idx)}
                      className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-md transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={prevStep}
                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 font-bold text-xs"
              >
                &larr; Drop Setup
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs tracking-wider shadow-md hover:scale-[1.01] transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 animate-pulse" /> Launch Smart Recovery Plan
              </button>
            </div>
          </div>
        )}

      </form>

      {/* AUTOMATIC REMINDERS NOTICE CARD */}
      <div className="glass-card rounded-2xl p-4.5 bg-sky-50/30 dark:bg-slate-900/40 border border-sky-100/50 dark:border-slate-800/80 flex items-start gap-3">
        <div className="p-2 rounded-xl bg-sky-500 text-white shrink-0">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">OcuTrack Care Automated Notification Feeds</h4>
          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
            By registering a recovery plan, OcuTrack Care automatically generates daily cron-based reminder schedules. 
            No manual action is required. Standard reminders, e.g. 
            <span className="italic font-bold text-medical-600 dark:text-medical-400"> "Time for your Pred Forte eye drop..."</span> and 
            <span className="italic font-bold text-medical-600 dark:text-medical-400"> "Follow-up tomorrow with Dr. Rakesh Sharma"</span> are logged immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddPatient;
