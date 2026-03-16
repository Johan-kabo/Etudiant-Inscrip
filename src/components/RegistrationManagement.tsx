import React, { useState } from 'react';
import { 
  FileCheck, 
  Clock, 
  AlertCircle, 
  Search,
  CheckCircle2,
  XCircle,
  MoreVertical,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useFirestore } from '../hooks/useFirestore';
import { Student } from '../types';

export const RegistrationManagement = () => {
  const { data: students, loading } = useFirestore<Student>('students');
  const [searchTerm, setSearchTerm] = useState('');

  const registrations = students.map(s => ({
    id: `REG-${s.id.slice(0, 4)}`,
    student: `${s.firstName} ${s.lastName}`,
    program: s.program,
    date: s.registrationDate,
    status: s.status,
    amount: "1,500 FCFA",
    paymentStatus: s.status === 'Active' ? 'Paid' : 'Pending'
  }));

  const filteredRegistrations = registrations.filter(r => 
    r.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPaid = registrations.filter(r => r.paymentStatus === 'Paid').length * 1500;
  const totalPending = registrations.filter(r => r.paymentStatus === 'Pending').length * 1500;
  const paymentPercentage = registrations.length > 0 ? (registrations.filter(r => r.paymentStatus === 'Paid').length / registrations.length) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Suivi des Inscriptions</h1>
          <p className="text-slate-500">Gérez les dossiers d'inscription et les paiements.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Rechercher une inscription..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full py-2 pl-10 pr-4 text-sm bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-amber-500/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-4">
              {loading ? (
                <div className="py-20 text-center text-slate-400">Chargement...</div>
              ) : filteredRegistrations.map((reg) => (
                <div key={reg.id} className="group flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:border-amber-200 hover:shadow-sm transition-all">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-2.5 rounded-lg",
                      reg.paymentStatus === 'Paid' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    )}>
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-slate-900">{reg.student}</p>
                        <span className="text-[10px] font-bold text-slate-400">#{reg.id}</span>
                      </div>
                      <p className="text-xs text-slate-500">{reg.program} • {reg.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-bold text-slate-900">{reg.amount}</p>
                      <p className={cn(
                        "text-[10px] font-bold uppercase tracking-wider",
                        reg.paymentStatus === 'Paid' ? "text-emerald-500" : "text-amber-500"
                      )}>
                        {reg.paymentStatus === 'Paid' ? 'Payé' : 'En attente'}
                      </p>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-slate-600">
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
              {!loading && filteredRegistrations.length === 0 && (
                <p className="text-center py-10 text-slate-400">Aucune inscription trouvée</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-4">Résumé des Paiements</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Total Encaissé</span>
                <span className="text-sm font-bold text-emerald-600">{totalPaid.toLocaleString()} FCFA</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">En Attente</span>
                <span className="text-sm font-bold text-amber-600">{totalPending.toLocaleString()} FCFA</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${paymentPercentage}%` }}></div>
              </div>
              <p className="text-[10px] text-slate-400 text-center">{Math.round(paymentPercentage)}% des frais de scolarité réglés</p>
            </div>
          </div>

          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
            <div className="flex items-center gap-2 text-amber-700 mb-2">
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Rappel</span>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed">
              {students.filter(s => s.status === 'Pending').length} étudiants ont des dossiers en attente de validation.
            </p>
            <button className="mt-4 text-xs font-bold text-amber-700 hover:underline">
              Voir la liste →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
