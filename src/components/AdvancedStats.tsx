import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { useFirestore } from '../hooks/useFirestore';
import { Student } from '../types';

const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#6366f1', '#ec4899', '#8b5cf6'];

export const AdvancedStats = () => {
  const { data: students, loading } = useFirestore<Student>('students');

  const programDistribution = students.reduce((acc: any[], student) => {
    const existing = acc.find(p => p.name === student.program);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: student.program, value: 1 });
    }
    return acc;
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Statistiques Avancées</h1>
        <p className="text-slate-500">Analyse détaillée des performances de TAAJ Corp.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Répartition par Filière</h3>
          <div className="h-[350px]">
            {loading ? (
              <div className="flex items-center justify-center h-full text-slate-400">Chargement...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={programDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {programDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Taux de Réussite par Niveau</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { level: 'L1', rate: 75 },
                { level: 'L2', rate: 82 },
                { level: 'L3', rate: 88 },
                { level: 'M1', rate: 92 },
                { level: 'M2', rate: 95 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="level" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                  unit="%"
                />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="rate" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="p-8 bg-slate-900 rounded-2xl text-white overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-2">Objectif 2026</h3>
          <p className="text-slate-400 text-sm max-w-md mb-6">
            Nous visons une augmentation de 25% du nombre d'étudiants internationaux d'ici la fin de l'année académique.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 w-[65%]"></div>
            </div>
            <span className="text-lg font-bold text-amber-500">65%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
