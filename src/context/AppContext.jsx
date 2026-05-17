import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PATIENTS, INITIAL_ALERTS, MOCK_DOCTORS, EYE_TREATMENTS } from '../data/mockData';
import toast from 'react-hot-toast';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Initialize state from local storage or mock data
  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem('ocutrack_patients');
    const parsed = saved ? JSON.parse(saved) : INITIAL_PATIENTS;
    return parsed.map((p, idx) => ({
      recoveryAccessSent: idx % 2 === 0,
      lastOpened: idx % 3 === 0 ? 'Today 9:30 AM' : idx % 3 === 1 ? 'Yesterday 4:00 PM' : 'Not opened yet',
      medicineUpdated: idx % 2 === 0 ? '✓ Yes' : 'No',
      patientUpdatedSymptoms: idx === 0 || idx === 2 ? '✓ Yes' : 'No',
      ...p
    }));
  });

  const [alerts, setAlerts] = useState(() => {
    const saved = localStorage.getItem('ocutrack_alerts');
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  // Theme settings
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('ocutrack_theme');
    return saved || 'light';
  });

  // Doctor Filter State for Dashboard & Directories
  const [doctorFilter, setDoctorFilter] = useState('All');

  // Hardcode default hospital user profile for reference (NO login gates)
  const currentUser = {
    id: 'DR101',
    name: 'Dr. Rakesh Sharma',
    specialty: 'Cataract & Refractive Surgeon',
    hospital: 'Drishti Eye Care Hospital'
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('ocutrack_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('ocutrack_alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('ocutrack_theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  // Auth Operations - Hardcoded to active success (No security requested)
  const loginDoctor = () => true;
  const logoutDoctor = () => {};

  // Add Patient Follow-up Record
  const addPatient = (patientData) => {
    const randomId = `PT-${Math.floor(1000 + Math.random() * 9000)}`;
    
    // Find assigned doctor details
    const doc = MOCK_DOCTORS.find(d => d.name === patientData.doctorAssigned) || MOCK_DOCTORS[0];

    // Build automated reminder log schedules based on medicine timings
    const autoReminders = [];
    if (patientData.medications && patientData.medications.length > 0) {
      patientData.medications.forEach((med, idx) => {
        med.timings.forEach(time => {
          autoReminders.push({
            id: `rem-auto-${Math.floor(100000 + Math.random() * 900000)}`,
            time: time,
            type: 'WhatsApp',
            status: 'Scheduled',
            message: `Time for your ${med.name} eye drop medication (${med.dosage}). Keep recovering perfectly!`
          });
        });
      });
    }

    // Default follow-up reminder
    autoReminders.push({
      id: `rem-follow-${Math.floor(100000 + Math.random() * 900000)}`,
      time: '10:00 AM',
      type: 'WhatsApp',
      status: 'Scheduled',
      message: `Friendly follow-up reminder: Your clinic check-up appointment is scheduled with ${doc.name} on ${patientData.followupDate || 'next week'}.`
    });

    const newPatient = {
      id: randomId,
      name: patientData.name,
      age: patientData.age,
      gender: patientData.gender,
      phone: patientData.phone,
      emergencyContact: patientData.emergencyContact || '',
      treatmentType: patientData.treatmentType,
      surgeryDate: patientData.surgeryDate || new Date().toISOString().split('T')[0],
      doctorAssigned: doc.name,
      doctorId: doc.id,
      recoveryProgress: 10, // Initial recovery state
      symptomStatus: 'Stable',
      lastMedicationTaken: 'None recorded',
      followupStatus: 'Upcoming',
      followupDate: patientData.followupDate || new Date().toISOString().split('T')[0],
      reminderPreference: 'WhatsApp',
      medications: patientData.medications || [],
      precautions: patientData.precautions || [],
      symptomsHistory: [],
      complianceHistory: [
        { date: new Date().toISOString().split('T')[0], compliance: 0 }
      ],
      remindersHistory: autoReminders,
      consultationHistory: [
        { date: patientData.surgeryDate || new Date().toISOString().split('T')[0], type: 'Hospital Visit', notes: `${patientData.treatmentType} successfully completed.` }
      ],
      recoveryAccessSent: false,
      lastOpened: 'Not opened yet',
      medicineUpdated: 'No',
      patientUpdatedSymptoms: 'No'
    };

    setPatients(prev => [newPatient, ...prev]);

    toast.success(`Follow-up schedule created for ${patientData.name}!`, {
      icon: '📝',
      style: {
        borderRadius: '12px',
        background: theme === 'dark' ? '#1e293b' : '#ffffff',
        color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      }
    });

    return randomId;
  };

  // Update Medication Checklist & Adherence Progress (Patient Portal)
  const updatePatientMedication = (patientId, medicationId, timingsIndex, isTaken) => {
    setPatients(prev => prev.map(patient => {
      if (patient.id === patientId) {
        const updatedMedications = patient.medications.map(med => {
          if (med.id === medicationId) {
            const newTakenToday = [...med.takenToday];
            newTakenToday[timingsIndex] = isTaken;
            return { ...med, takenToday: newTakenToday };
          }
          return med;
          
        });

        // Compute adherence statistics
        let totalDrops = 0;
        let takenDrops = 0;
        updatedMedications.forEach(med => {
          med.takenToday.forEach(taken => {
            totalDrops++;
            if (taken) takenDrops++;
          });
        });

        const dailyCompliance = totalDrops > 0 ? Math.round((takenDrops / totalDrops) * 100) : 100;
        const lastMedName = patient.medications.find(m => m.id === medicationId)?.name || 'Medication';
        const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        // Update compliance timeline
        const todayStr = new Date().toISOString().split('T')[0];
        let updatedComplianceHistory = [...patient.complianceHistory];
        const todayIndex = updatedComplianceHistory.findIndex(h => h.date === todayStr);

        if (todayIndex >= 0) {
          updatedComplianceHistory[todayIndex] = { ...updatedComplianceHistory[todayIndex], compliance: dailyCompliance };
        } else {
          updatedComplianceHistory.push({ date: todayStr, compliance: dailyCompliance });
        }

        // Adjust general patient status
        let symptomStatus = patient.symptomStatus;
        if (dailyCompliance < 50) {
          symptomStatus = 'Needs Follow-Up';
        }

        return {
          ...patient,
          medications: updatedMedications,
          complianceHistory: updatedComplianceHistory,
          symptomStatus,
          lastMedicationTaken: isTaken ? `${lastMedName} - Today ${currentTime}` : patient.lastMedicationTaken,
          lastOpened: 'Just now',
          medicineUpdated: '✓ Yes'
        };
      }
      return patient;
    }));
  };

  // Submit Patient Recovery Update with Eye Image (Patient Portal)
  const reportPatientDiscomfort = (patientId, symptomsArray, description, eyeImage = null) => {
    if (symptomsArray.length === 0 && !description.trim() && !eyeImage) {
      toast.error('Please select at least one symptom or describe your issue.');
      return false;
    }

    const patient = patients.find(p => p.id === patientId);
    if (!patient) return false;

    const todayStr = new Date().toISOString().split('T')[0];
    
    // Calculate days elapsed after surgery
    const surgDate = new Date(patient.surgeryDate);
    const todayDate = new Date();
    const daysElapsed = Math.max(1, Math.round((todayDate - surgDate) / (1000 * 60 * 60 * 24)));

    // 1. Add to patient history
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        const newSymptomRecord = {
          date: todayStr,
          symptoms: symptomsArray,
          notes: description || 'Routine recovery check-in.',
          eyeImage: eyeImage
        };

        // Determine symptom status without AI decisions (Stable vs Needs Follow-Up vs Urgent)
        let status = 'Stable';
        if (symptomsArray.includes('Pain') || symptomsArray.includes('Blurry Vision') || symptomsArray.includes('Swelling')) {
          status = 'Urgent';
        } else if (symptomsArray.length > 0) {
          status = 'Needs Follow-Up';
        }

        return {
          ...p,
          symptomStatus: status,
          symptomsHistory: [newSymptomRecord, ...p.symptomsHistory],
          lastOpened: 'Just now',
          patientUpdatedSymptoms: '✓ Yes'
        };
      }
      return p;
    }));

    // 2. Generate a standard alert ticket for clinical review (NO AI classifications)
    const newAlert = {
      id: `AL-${Math.floor(100 + Math.random() * 900)}`,
      patientId: patient.id,
      patientName: patient.name,
      age: patient.age,
      treatmentType: patient.treatmentType,
      doctorAssigned: patient.doctorAssigned,
      reportedAt: new Date().toISOString(),
      dayAfterSurgery: daysElapsed,
      symptoms: symptomsArray,
      description: description || 'Patient checked in via mobile portal.',
      eyeImage: eyeImage || 'https://images.unsplash.com/photo-1544482590-761584c2ffc2?w=300&auto=format&fit=crop&q=60',
      status: 'Pending'
    };

    setAlerts(prev => [newAlert, ...prev]);
    return true;
  };

  // Review / Archive alert (Doctor Side)
  const markAlertReviewed = (alertId) => {
    setAlerts(prev => prev.map(alert => {
      if (alert.id === alertId) {
        return { ...alert, status: 'Reviewed' };
      }
      return alert;
    }));

    toast.success('Recovery update reviewed and archived.', {
      icon: '✅',
      style: {
        borderRadius: '12px',
        background: theme === 'dark' ? '#1e293b' : '#ffffff',
        color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      }
    });
  };

  // Add Clinical consultation logs (Doctor Side)
  const addConsultationLog = (patientId, type, notes) => {
    if (!notes.trim()) return;

    setPatients(prev => prev.map(patient => {
      if (patient.id === patientId) {
        const newLog = {
          date: new Date().toISOString().split('T')[0],
          type,
          notes
        };

        return {
          ...patient,
          consultationHistory: [newLog, ...patient.consultationHistory]
        };
      }
      return patient;
    }));

    toast.success('Consultation log recorded in history!', {
      icon: '💬',
      style: {
        borderRadius: '12px',
        background: theme === 'dark' ? '#1e293b' : '#ffffff',
        color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      }
    });
  };

  // Reschedule Follow-up Appointment (Doctor Side)
  const rescheduleAppointment = (patientId, newDate) => {
    setPatients(prev => prev.map(patient => {
      if (patient.id === patientId) {
        const newReminder = {
          id: `rem-resch-${Math.floor(100000 + Math.random() * 900000)}`,
          time: '10:00 AM',
          type: 'WhatsApp',
          status: 'Scheduled',
          message: `OcuTrack Care: Your check-up appointment has been rescheduled to ${newDate} with ${patient.doctorAssigned}.`
        };

        return {
          ...patient,
          followupDate: newDate,
          followupStatus: 'Upcoming',
          remindersHistory: [newReminder, ...patient.remindersHistory]
        };
      }
      return patient;
    }));

    toast.success(`Check-up rescheduled to ${newDate}!`, {
      icon: '📅',
      style: {
        borderRadius: '12px',
        background: theme === 'dark' ? '#1e293b' : '#ffffff',
        color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      }
    });
  };

  // Send Recovery Access Link
  const sendRecoveryAccess = (patientId) => {
    setPatients(prev => prev.map(patient => {
      if (patient.id === patientId) {
        return {
          ...patient,
          recoveryAccessSent: true,
          lastAccessSentTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return patient;
    }));
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AppContext.Provider value={{
      patients,
      alerts,
      currentUser,
      theme,
      doctorFilter,
      setDoctorFilter,
      loginDoctor,
      logoutDoctor,
      addPatient,
      updatePatientMedication,
      reportPatientDiscomfort,
      markAlertReviewed,
      rescheduleAppointment,
      addConsultationLog,
      sendRecoveryAccess,
      toggleTheme,
      treatmentsList: EYE_TREATMENTS
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
