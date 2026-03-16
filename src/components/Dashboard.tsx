import React from 'react';
import { 
  Users, 
  UserPlus, 
  BookOpen, 
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  FileDown
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { CHART_DATA } from '../constants';
import { cn } from '../lib/utils';
import { useFirestore } from '../hooks/useFirestore';
import { Student, Program } from '../types';
import { generateStudentReport } from '../services/reportService';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }: any) => (
  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <button className="text-slate-400 hover:text-slate-600">
        <MoreVertical className="w-5 h-5" />
      </button>
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <div className="flex items-end gap-3">
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        <div className={cn(
          "flex items-center text-xs font-semibold mb-1",
          trend === 'up' ? "text-emerald-500" : "text-rose-500"
        )}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {trendValue}
        </div>
      </div>
    </div>
  </div>
);

export const Dashboard = () => {
  const { data: students, loading: loadingStudents } = useFirestore<Student>('students');
  const { data: programs, loading: loadingPrograms } = useFirestore<Program>('programs');

  const stats = {
    totalStudents: students.length,
    newRegistrations: students.filter(s => {
      const regDate = new Date(s.registrationDate);
      const now = new Date();
      return regDate.getMonth() === now.getMonth() && regDate.getFullYear() === now.getFullYear();
    }).length,
    activePrograms: programs.length,
    revenue: students.length * 1500 // Mock revenue calculation
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500">Bienvenue sur la plateforme de gestion TAAJ Corp.</p>
        </div>
        <button 
          onClick={() => generateStudentReport(students)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-amber-500 rounded-xl hover:bg-amber-600 shadow-sm transition-all"
        >
          <FileDown className="w-4 h-4" />
          Générer un rapport
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Étudiants" 
          value={loadingStudents ? "..." : stats.totalStudents.toLocaleString()} 
          icon={Users} 
          trend="up" 
          trendValue="+12%" 
          color="bg-blue-500"
        />
        <StatCard 
          title="Nouvelles Inscriptions" 
          value={loadingStudents ? "..." : stats.newRegistrations} 
          icon={UserPlus} 
          trend="up" 
          trendValue="+5%" 
          color="bg-amber-500"
        />
        <StatCard 
          title="Programmes Actifs" 
          value={loadingPrograms ? "..." : stats.activePrograms} 
          icon={BookOpen} 
          trend="down" 
          trendValue="-2%" 
          color="bg-emerald-500"
        />
        <StatCard 
          title="Revenus Estimés" 
          value={loadingStudents ? "..." : `${stats.revenue.toLocaleString()} FCFA`} 
          icon={CreditCard} 
          trend="up" 
          trendValue="+18%" 
          color="bg-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Aperçu des Inscriptions</h3>
              <p className="text-sm text-slate-500">Évolution des inscriptions sur les 7 derniers mois</p>
            </div>
            <select className="text-sm font-medium text-slate-600 bg-slate-50 border-none rounded-lg focus:ring-0">
              <option>Cette année</option>
              <option>L'année dernière</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="registrations" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorReg)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Activités Récentes</h3>
          <div className="space-y-6">
            {students.slice(0, 5).map((student) => (
              <div key={student.id} className="flex items-center gap-4">
                <img 
                  src={student.avatar || `https://picsum.photos/seed/${student.id}/100/100`} 
                  alt={`${student.firstName} ${student.lastName}`} 
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {student.firstName} {student.lastName}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    Inscrit en {student.program}
                  </p>
                </div>
                <p className="text-[10px] font-medium text-slate-400">
                  {student.registrationDate}
                </p>
              </div>
            ))}
            {students.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-4">Aucune activité récente</p>
            )}
          </div>
          <button className="w-full mt-8 py-2.5 text-sm font-semibold text-slate-600 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
            Voir toutes les activités
          </button>
        </div>
      </div>
    </div>
  );
};
