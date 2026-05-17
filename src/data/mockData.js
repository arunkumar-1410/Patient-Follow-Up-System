export const MOCK_DOCTORS = [
  { id: 'DR101', name: 'Dr. Rakesh Sharma', specialty: 'Cataract & Refractive Surgeon', hospital: 'Drishti Eye Care Hospital' },
  { id: 'DR102', name: 'Dr. Vivek Patel', specialty: 'Retina & Ocular Oncologist', hospital: 'Drishti Eye Care Hospital' },
  { id: 'DR103', name: 'Dr. Ananya Rao', specialty: 'Glaucoma & Cornea Specialist', hospital: 'Drishti Eye Care Hospital' },
  { id: 'DR104', name: 'Dr. Pradeep Kumar', specialty: 'Pediatric Ophthalmologist', hospital: 'Drishti Eye Care Hospital' }
];

export const EYE_TREATMENTS = [
  { id: 'cataract', name: 'Cataract Surgery', recoveryWeeks: 4, primaryPrecautions: ['Avoid rubbing eyes', 'Wear sunglasses outdoors', 'Avoid splashing water', 'Limit screen time'] },
  { id: 'lasik', name: 'LASIK Surgery', recoveryWeeks: 2, primaryPrecautions: ['Wear sunglasses outdoors', 'Limit screen time', 'Avoid rubbing eyes', 'Use prescribed tears regularly'] },
  { id: 'glaucoma', name: 'Glaucoma Therapy', recoveryWeeks: 12, primaryPrecautions: ['Use prescribed eye drops regularly', 'Avoid heavy lifting', 'Maintain regular pressure checks'] },
  { id: 'dryeye', name: 'Dry Eye Therapy', recoveryWeeks: 6, primaryPrecautions: ['Limit screen time', 'Use artificial tears every 2 hours', 'Avoid direct AC/fan draft'] },
  { id: 'retina', name: 'Retina Checkup & Laser', recoveryWeeks: 3, primaryPrecautions: ['Avoid strenuous exercise', 'Wear protective lenses', 'Rest eyes frequently'] },
];

export const INITIAL_PATIENTS = [
  {
    id: 'PT-9081',
    name: 'Ravi Kumar',
    age: 58,
    gender: 'Male',
    phone: '+91 98765 43210',
    emergencyContact: '+91 98765 00001',
    treatmentType: 'Cataract Surgery',
    surgeryDate: '2026-05-13',
    doctorAssigned: 'Dr. Rakesh Sharma',
    doctorId: 'DR101',
    recoveryProgress: 72,
    symptomStatus: 'Needs Follow-Up', // Stable, Needs Follow-Up, Urgent
    lastMedicationTaken: 'Pred Forte - Today 8:00 AM',
    followupStatus: 'Upcoming', // Upcoming, Overdue, Completed
    followupDate: '2026-05-20',
    reminderPreference: 'Both', // WhatsApp, SMS, Both
    medications: [
      { id: 'm1', name: 'Pred Forte (Steroid)', dosage: '1 drop', timings: ['8 AM', '2 PM', '8 PM'], takenToday: [true, false, true] },
      { id: 'm2', name: 'Moxifloxacin (Antibiotic)', dosage: '1 drop', timings: ['9 AM', '9 PM'], takenToday: [true, true] },
      { id: 'm3', name: 'Refresh Tears (Lubricant)', dosage: '1 drop', timings: ['10 AM', '2 PM', '6 PM', '10 PM'], takenToday: [true, true, false, false] }
    ],
    symptomsHistory: [
      { date: '2026-05-14', symptoms: ['Watering', 'Irritation'], notes: 'Happens mostly after taking Pred Forte eye drops.' },
      { date: '2026-05-16', symptoms: ['Pain', 'Redness', 'Burning'], notes: 'Mild eye burning and redness after drops application.', eyeImage: 'https://images.unsplash.com/photo-1544482590-761584c2ffc2?w=300&auto=format&fit=crop&q=60' }
    ],
    complianceHistory: [
      { date: '2026-05-13', compliance: 100 },
      { date: '2026-05-14', compliance: 88 },
      { date: '2026-05-15', compliance: 75 },
      { date: '2026-05-16', compliance: 66 },
    ],
    remindersHistory: [
      { id: 'rem-1', time: '8:00 AM', type: 'WhatsApp', status: 'Delivered', message: 'Namaste Ravi Kumar! Time for your Pred Forte eye drop medication (1 drop). Keep recovering perfectly!' },
      { id: 'rem-2', time: '9:00 AM', type: 'SMS', status: 'Delivered', message: 'Drishti Eye Care: Reminder for Ravi Kumar to take Moxifloxacin (1 drop).' },
      { id: 'rem-3', time: '2:00 PM', type: 'WhatsApp', status: 'Delivered', message: 'Namaste Ravi Kumar! Time for your Pred Forte drops. Check your recovery status on the portal!' }
    ],
    precautions: [
      'Avoid rubbing eyes completely',
      'Wear sunglasses outdoors',
      'Avoid dust exposure',
      'Limit screen exposure'
    ],
    consultationHistory: [
      { date: '2026-05-13', type: 'Hospital Visit', notes: 'Cataract surgery completed successfully on the right eye. Placed eye shield.' },
      { date: '2026-05-14', type: 'Phone Consultation', notes: 'Patient reported minor watering. Instructed to keep shield on during sleep.' }
    ]
  },
  {
    id: 'PT-2432',
    name: 'Priya Sharma',
    age: 29,
    gender: 'Female',
    phone: '+91 99887 76655',
    emergencyContact: '+91 99887 00002',
    treatmentType: 'LASIK Surgery',
    surgeryDate: '2026-05-15',
    doctorAssigned: 'Dr. Rakesh Sharma',
    doctorId: 'DR101',
    recoveryProgress: 95,
    symptomStatus: 'Stable',
    lastMedicationTaken: 'Refresh Tears - Today 12:00 PM',
    followupStatus: 'Completed',
    followupDate: '2026-05-16',
    reminderPreference: 'WhatsApp',
    medications: [
      { id: 'm4', name: 'Refresh Tears (Lubricant)', dosage: '1 drop', timings: ['8 AM', '12 PM', '4 PM', '8 PM'], takenToday: [true, true, true, true] },
      { id: 'm5', name: 'Moxifloxacin (Antibiotic)', dosage: '1 drop', timings: ['9 AM', '9 PM'], takenToday: [true, true] }
    ],
    symptomsHistory: [],
    complianceHistory: [
      { date: '2026-05-15', compliance: 100 },
      { date: '2026-05-16', compliance: 100 }
    ],
    remindersHistory: [
      { id: 'rem-5', time: '8:00 AM', type: 'WhatsApp', status: 'Delivered', message: 'Namaste Priya Sharma! Time for your Refresh Tears eye drop medication (1 drop).' }
    ],
    precautions: [
      'Wear sunglasses outdoors',
      'Avoid dust exposure',
      'Limit screen exposure'
    ],
    consultationHistory: [
      { date: '2026-05-15', type: 'Hospital Visit', notes: 'Refractive correction performed successfully. Incision looks solid.' },
      { date: '2026-05-16', type: 'Hospital Visit', notes: 'First post-op follow-up visit. Flap is fully stable, visual acuity is 6/6.' }
    ]
  },
  {
    id: 'PT-7654',
    name: 'Arjun Reddy',
    age: 45,
    gender: 'Male',
    phone: '+91 76543 21098',
    emergencyContact: '+91 76543 00003',
    treatmentType: 'Glaucoma Therapy',
    surgeryDate: '2026-05-10',
    doctorAssigned: 'Dr. Ananya Rao',
    doctorId: 'DR103',
    recoveryProgress: 45,
    symptomStatus: 'Urgent',
    lastMedicationTaken: 'None today',
    followupStatus: 'Overdue',
    followupDate: '2026-05-15',
    reminderPreference: 'SMS',
    medications: [
      { id: 'm6', name: 'Travoprost (Pressure Reducer)', dosage: '1 drop', timings: ['9 PM'], takenToday: [false] },
      { id: 'm7', name: 'Timolol Maleate', dosage: '1 drop', timings: ['8 AM', '8 PM'], takenToday: [false, false] }
    ],
    symptomsHistory: [
      { date: '2026-05-15', symptoms: ['Pain', 'Blurry Vision', 'Swelling'], notes: 'Foggy vision in the right eye accompanied by dull pain.', eyeImage: 'https://images.unsplash.com/photo-1544482590-761584c2ffc2?w=300&auto=format&fit=crop&q=60' }
    ],
    complianceHistory: [
      { date: '2026-05-13', compliance: 66 },
      { date: '2026-05-14', compliance: 33 },
      { date: '2026-05-15', compliance: 0 },
      { date: '2026-05-16', compliance: 0 }
    ],
    remindersHistory: [
      { id: 'rem-6', time: '8:00 AM', type: 'SMS', status: 'Delivered', message: 'Drishti Eye Care: Reminder for Arjun Reddy to take Timolol Maleate (1 drop).' }
    ],
    precautions: [
      'Avoid heavy lifting',
      'Use prescribed eye drops regularly',
      'Report blurry vision immediately'
    ],
    consultationHistory: [
      { date: '2026-05-10', type: 'Hospital Visit', notes: 'Trabeculectomy performed on the right eye to manage IOP.' }
    ]
  },
  {
    id: 'PT-3849',
    name: 'Lakshmi Devi',
    age: 67,
    gender: 'Female',
    phone: '+91 88776 65544',
    emergencyContact: '+91 88776 00004',
    treatmentType: 'Cataract Surgery',
    surgeryDate: '2026-05-12',
    doctorAssigned: 'Dr. Vivek Patel',
    doctorId: 'DR102',
    recoveryProgress: 88,
    symptomStatus: 'Stable',
    lastMedicationTaken: 'Pred Forte - Today 2:00 PM',
    followupStatus: 'Upcoming',
    followupDate: '2026-05-22',
    reminderPreference: 'Both',
    medications: [
      { id: 'm8', name: 'Pred Forte (Steroid)', dosage: '1 drop', timings: ['8 AM', '2 PM', '8 PM'], takenToday: [true, true, true] },
      { id: 'm9', name: 'Moxifloxacin (Antibiotic)', dosage: '1 drop', timings: ['9 AM', '9 PM'], takenToday: [true, true] }
    ],
    symptomsHistory: [
      { date: '2026-05-14', symptoms: ['Watering'], notes: 'Mild tearing in the left eye during screen reading.' }
    ],
    complianceHistory: [
      { date: '2026-05-12', compliance: 100 },
      { date: '2026-05-13', compliance: 100 },
      { date: '2026-05-14', compliance: 80 },
      { date: '2026-05-15', compliance: 100 },
      { date: '2026-05-16', compliance: 100 }
    ],
    remindersHistory: [],
    precautions: [
      'Avoid rubbing eyes completely',
      'Wear sunglasses outdoors',
      'Avoid dust exposure'
    ],
    consultationHistory: [
      { date: '2026-05-12', type: 'Hospital Visit', notes: 'Left eye lens placement completed without complications.' }
    ]
  },
  {
    id: 'PT-5291',
    name: 'Sneha Patel',
    age: 34,
    gender: 'Female',
    phone: '+91 97654 32109',
    emergencyContact: '+91 97654 00005',
    treatmentType: 'Dry Eye Therapy',
    surgeryDate: '2026-05-14',
    doctorAssigned: 'Dr. Ananya Rao',
    doctorId: 'DR103',
    recoveryProgress: 90,
    symptomStatus: 'Stable',
    lastMedicationTaken: 'Refresh Tears - Today 4:00 PM',
    followupStatus: 'Upcoming',
    followupDate: '2026-05-30',
    reminderPreference: 'WhatsApp',
    medications: [
      { id: 'm10', name: 'Refresh Tears (Lubricant)', dosage: '1 drop', timings: ['8 AM', '12 PM', '4 PM', '8 PM'], takenToday: [true, true, true, false] },
      { id: 'm11', name: 'Restasis (Immunomodulator)', dosage: '1 drop', timings: ['9 AM', '9 PM'], takenToday: [true, false] }
    ],
    symptomsHistory: [],
    complianceHistory: [
      { date: '2026-05-14', compliance: 100 },
      { date: '2026-05-15', compliance: 100 },
      { date: '2026-05-16', compliance: 85 }
    ],
    remindersHistory: [],
    precautions: [
      'Limit screen exposure',
      'Avoid rubbing eyes completely'
    ],
    consultationHistory: [
      { date: '2026-05-14', type: 'Hospital Visit', notes: 'Diagnosed severe dry eye syndrome. Initiated lubricant and restasis checks.' }
    ]
  },
  {
    id: 'PT-8812',
    name: 'Kiran Kumar',
    age: 62,
    gender: 'Male',
    phone: '+91 75643 89201',
    emergencyContact: '+91 75643 00006',
    treatmentType: 'Retina Checkup',
    surgeryDate: '2026-05-11',
    doctorAssigned: 'Dr. Vivek Patel',
    doctorId: 'DR102',
    recoveryProgress: 52,
    symptomStatus: 'Needs Follow-Up',
    lastMedicationTaken: 'Macugen - Today 8:00 AM',
    followupStatus: 'Upcoming',
    followupDate: '2026-05-21',
    reminderPreference: 'WhatsApp',
    medications: [
      { id: 'm12', name: 'Macugen Eye Drops', dosage: '1 drop', timings: ['8 AM', '8 PM'], takenToday: [true, false] },
      { id: 'm13', name: 'Bromsite (NSAID)', dosage: '1 drop', timings: ['10 AM'], takenToday: [false] }
    ],
    symptomsHistory: [
      { date: '2026-05-15', symptoms: ['Blurry Vision', 'Watering'], notes: 'Noticed minor shadow in left peripheral vision.' }
    ],
    complianceHistory: [
      { date: '2026-05-14', compliance: 100 },
      { date: '2026-05-15', compliance: 50 },
      { date: '2026-05-16', compliance: 33 }
    ],
    remindersHistory: [],
    precautions: [
      'Avoid heavy lifting',
      'Limit screen exposure',
      'Wear protective lenses'
    ],
    consultationHistory: [
      { date: '2026-05-11', type: 'Hospital Visit', notes: 'Vitreoretinal checkup and barrier laser sealing done.' }
    ]
  },
  {
    id: 'PT-1049',
    name: 'Meena Rani',
    age: 72,
    gender: 'Female',
    phone: '+91 91234 56789',
    emergencyContact: '+91 91234 00007',
    treatmentType: 'Cataract Surgery',
    surgeryDate: '2026-05-15',
    doctorAssigned: 'Dr. Pradeep Kumar',
    doctorId: 'DR104',
    recoveryProgress: 98,
    symptomStatus: 'Stable',
    lastMedicationTaken: 'Pred Forte - Today 8:00 PM',
    followupStatus: 'Upcoming',
    followupDate: '2026-05-25',
    reminderPreference: 'SMS',
    medications: [
      { id: 'm14', name: 'Pred Forte (Steroid)', dosage: '1 drop', timings: ['8 AM', '2 PM', '8 PM'], takenToday: [true, true, true] },
      { id: 'm15', name: 'Moxifloxacin (Antibiotic)', dosage: '1 drop', timings: ['9 AM', '9 PM'], takenToday: [true, true] }
    ],
    symptomsHistory: [],
    complianceHistory: [
      { date: '2026-05-15', compliance: 100 },
      { date: '2026-05-16', compliance: 100 }
    ],
    remindersHistory: [],
    precautions: [
      'Avoid rubbing eyes completely',
      'Wear sunglasses outdoors'
    ],
    consultationHistory: [
      { date: '2026-05-15', type: 'Hospital Visit', notes: 'Right eye manual SICS performed successfully.' }
    ]
  }
];

export const INITIAL_ALERTS = [
  {
    id: 'AL-101',
    patientId: 'PT-9081',
    patientName: 'Ravi Kumar',
    age: 58,
    treatmentType: 'Cataract Surgery',
    doctorAssigned: 'Dr. Rakesh Sharma',
    reportedAt: '2026-05-16T10:45:00Z',
    dayAfterSurgery: 3,
    symptoms: ['Pain', 'Redness', 'Burning'],
    description: 'Mild eye burning and redness after drops application.',
    eyeImage: 'https://images.unsplash.com/photo-1544482590-761584c2ffc2?w=300&auto=format&fit=crop&q=60',
    status: 'Pending' // Pending, Reviewed
  },
  {
    id: 'AL-102',
    patientId: 'PT-7654',
    patientName: 'Arjun Reddy',
    age: 45,
    treatmentType: 'Glaucoma Therapy',
    doctorAssigned: 'Dr. Ananya Rao',
    reportedAt: '2026-05-15T18:30:00Z',
    dayAfterSurgery: 5,
    symptoms: ['Pain', 'Blurry Vision', 'Swelling'],
    description: 'Foggy vision in the right eye accompanied by dull pain.',
    eyeImage: 'https://images.unsplash.com/photo-1544482590-761584c2ffc2?w=300&auto=format&fit=crop&q=60',
    status: 'Pending'
  }
];
