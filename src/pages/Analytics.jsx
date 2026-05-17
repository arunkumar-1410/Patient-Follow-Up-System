import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Heart, 
  MessageSquare,
  Activity,
  Award,
  Users
} from 'lucide-react';

const Analytics = () => {
  const { patients, alerts, theme } = useApp();

  // 1. Calculate General Aggregations
  const totalPatients = patients.length;
  const highRiskCount = patients.filter(p => p.symptomStatus === 'Urgent').length;
  
  const avgCompliance = Math.round(
    patients.reduce((sum, p) => {
      const lastHist = p.complianceHistory[p.complianceHistory.length - 1];
      return sum + (lastHist ? lastHist.compliance : 0);
    }, 0) / (totalPatients || 1)
  );

  // 2. Symptoms frequency count calculation
  const symptomCounts = {
    'Mild Pain': 0,
    'Eye Redness': 0,
    'Blurry Vision': 0,
    'Swelling': 0,
    'Watering': 0,
    'Irritation': 0,
    'Burning Sensation': 0
  };

  patients.forEach(p => {
    p.symptomsHistory.forEach(sRecord => {
      sRecord.symptoms.forEach(sym => {
        if (symptomCounts[sym] !== undefined) {
          symptomCounts[sym]++;
        }
      });
    });
  });

  const symptomData = Object.keys(symptomCounts).map(key => ({
    name: key,
    Incidents: symptomCounts[key]
  })).sort((a,b) => b.Incidents - a.Incidents);

  // 3. Treatment Recovery Success Rate presets
  const recoveryRates = [
    { name: 'Cataract', Rate: 98 },
    { name: 'LASIK', Rate: 99.4 },
    { name: 'Glaucoma', Rate: 91 },
    { name: 'Dry Eye', Rate: 88 },
    { name: 'Retina Check', Rate: 94 }
  ];

  // 4. Time series adherence trends (May 11 - May 16)
  const timelineData = [
    { name: 'May 11', Adherence: 86, WhatsApp: 94, SMS: 88 },
    { name: 'May 12', Adherence: 84, WhatsApp: 92, SMS: 84 },
    { name: 'May 13', Adherence: 82, WhatsApp: 91, SMS: 81 },
    { name: 'May 14', Adherence: 89, WhatsApp: 96, SMS: 90 },
    { name: 'May 15', Adherence: 80, WhatsApp: 88, SMS: 79 },
    { name: 'May 16', Adherence: 78, WhatsApp: 86, SMS: 74 },
  ];

  // 5. Patient distribution by Treatment type
  const treatmentDistribution = patients.reduce((acc, p) => {
    const existing = acc.find(x => x.name === p.treatmentType);
    if (existing) {
      existing.value++;
    } else {
      acc.push({ name: p.treatmentType, value: 1 });
    }
    return acc;
  }, []);

  const COLORS = ['#0ea5e9', '#6366f1', '#10b981', '#f59e0b', '#f43f5e'];

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Ocular Clinical Insights</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">
            Aggregate audit logs of medication compliance benchmarks, triaged symptom metrics, and surgical recovery rates.
          </p>
        </div>
      </div>

      {/* THREE TILE STATS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-3xl p-6 shadow-sm flex items-center gap-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-medical-50 dark:bg-medical-950/40 text-medical-500 flex items-center justify-center shrink-0 shadow-xs">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Clinical Compliance Status</span>
            <h3 className="text-2xl font-black mt-1 text-emerald-600 dark:text-emerald-400">Excellent</h3>
            <span className="text-[9px] text-slate-400 block font-medium mt-0.5">Average clinic compliance is {avgCompliance}%</span>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 shadow-sm flex items-center gap-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center shrink-0 shadow-xs">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Urgent Symptom Alert Rate</span>
            <h3 className="text-2xl font-black mt-1 text-rose-600 dark:text-rose-400">
              {Math.round((highRiskCount / (totalPatients || 1)) * 100)}%
            </h3>
            <span className="text-[9px] text-slate-400 block font-medium mt-0.5">{highRiskCount} patients require urgent reviews</span>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 shadow-sm flex items-center gap-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center shrink-0 shadow-xs">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Active Monitoring Coverage</span>
            <h3 className="text-2xl font-black mt-1">{totalPatients} Patients</h3>
            <span className="text-[9px] text-slate-400 block font-medium mt-0.5">Fully connected recovery channels</span>
          </div>
        </div>
      </div>

      {/* PERFORMANCE GRAPHS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Compliance trend Area Chart */}
        <div className="glass-card rounded-3xl p-6 shadow-sm">
          <div>
            <h3 className="text-base font-bold tracking-tight">Ophthalmic Adherence Timeline</h3>
            <p className="text-xs text-slate-400 mt-0.5">Daily average compliance indexes segregating WhatsApp vs SMS messaging</p>
          </div>
          <div className="h-64 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: theme==='dark'?'#1e293b':'#ffffff', border: 'none', borderRadius: '12px' }} />
                <Legend />
                <Area type="monotone" dataKey="WhatsApp" stroke="#10b981" fillOpacity={1} fill="url(#colorWA)" name="WhatsApp Compliance %" />
                <Area type="monotone" dataKey="SMS" stroke="#6366f1" fillOpacity={0} name="SMS Compliance %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Symptoms incident Frequency horizontal Bar Chart */}
        <div className="glass-card rounded-3xl p-6 shadow-sm">
          <div>
            <h3 className="text-base font-bold tracking-tight">Symptom Discomfort Frequency</h3>
            <p className="text-xs text-slate-400 mt-0.5">Summary of patient discomfort complaints registered this month</p>
          </div>
          <div className="h-64 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={symptomData} layout="vertical" margin={{ top: 5, right: 5, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={10} tickLine={false} width={100} />
                <Tooltip contentStyle={{ backgroundColor: theme==='dark'?'#1e293b':'#ffffff', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="Incidents" fill="#f43f5e" radius={[0, 4, 4, 0]} name="Reported Incidents" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Surgical demographics */}
        <div className="glass-card rounded-3xl p-6 shadow-sm">
          <div>
            <h3 className="text-base font-bold tracking-tight">Surgery Type Demographics</h3>
            <p className="text-xs text-slate-400 mt-0.5">Stratification of patient records by diagnosis categories</p>
          </div>
          <div className="h-60 mt-6 flex items-center justify-center">
            {treatmentDistribution.length === 0 ? (
              <span className="text-xs text-slate-400 font-semibold">No records found</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={treatmentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {treatmentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: theme==='dark'?'#1e293b':'#ffffff', border: 'none', borderRadius: '12px' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Bar Chart: Recovery Success Rates */}
        <div className="glass-card rounded-3xl p-6 shadow-sm">
          <div>
            <h3 className="text-base font-bold tracking-tight">Recovery Success Rates</h3>
            <p className="text-xs text-slate-400 mt-0.5">Average clinic success rate indices by eye surgery type (%)</p>
          </div>
          <div className="h-60 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={recoveryRates} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[80, 100]} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: theme==='dark'?'#1e293b':'#ffffff', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="Rate" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Recovery success rate %">
                  {recoveryRates.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Analytics;
