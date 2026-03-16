import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Edit2,
  Trash2,
  ExternalLink,
  FileDown,
  Database
} from 'lucide-react';
import { MOCK_STUDENTS } from '../constants';
import { cn } from '../lib/utils';
import { Student } from '../types';
import { useFirestore } from '../hooks/useFirestore';
import { generateStudentReport } from '../services/reportService';
import { StudentModal } from './StudentModal';

const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    Active: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Inactive: "bg-slate-50 text-slate-600 border-slate-100",
    Pending: "bg-amber-50 text-amber-600 border-amber-100",
  }[status as keyof typeof styles] || "bg-slate-50 text-slate-600 border-slate-100";

  return (
    <span className={cn("px-2.5 py-1 text-xs font-semibold rounded-full border", styles)}>
      {status}
    </span>
  );
};

export const StudentManagement = () => {
  const { data: students, loading, add, remove } = useFirestore<Student>('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredStudents = students.filter(s => 
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSeedData = async () => {
    if (students.length > 0) return;
    for (const student of MOCK_STUDENTS) {
      const { id, ...rest } = student;
      await add(rest);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des Étudiants</h1>
          <p className="text-slate-500">Gérez les dossiers et les inscriptions de vos étudiants.</p>
        </div>
        <div className="flex items-center gap-3">
          {students.length === 0 && (
            <button 
              onClick={handleSeedData}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-all"
            >
              <Database className="w-4 h-4" />
              Initialiser Données
            </button>
          )}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-amber-500 rounded-xl hover:bg-amber-600 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            Nouvel Étudiant
          </button>
        </div>
      </div>

      <StudentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={add} 
      />

      <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher par nom, email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2 pl-10 pr-4 text-sm bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-amber-500/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
            <button 
              onClick={() => generateStudentReport(filteredStudents)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-amber-600 bg-amber-50 border border-amber-100 rounded-lg hover:bg-amber-100 transition-colors"
            >
              <FileDown className="w-4 h-4" />
              Générer PDF
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-20 text-center text-slate-400">Chargement des données...</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="px-4 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Étudiant</th>
                  <th className="px-4 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Programme</th>
                  <th className="px-4 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Niveau</th>
                  <th className="px-4 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Statut</th>
                  <th className="px-4 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date d'inscription</th>
                  <th className="px-4 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={student.avatar || `https://picsum.photos/seed/${student.id}/100/100`} 
                          alt="" 
                          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-sm font-bold text-slate-900">{student.firstName} {student.lastName}</p>
                          <p className="text-xs text-slate-500">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-slate-700">{student.program}</p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-1 text-xs font-bold bg-slate-100 text-slate-600 rounded">
                        {student.level}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={student.status} />
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm text-slate-500">{student.registrationDate}</p>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => remove(student.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            Affichage de <span className="font-semibold text-slate-900">1</span> à <span className="font-semibold text-slate-900">{filteredStudents.length}</span> sur <span className="font-semibold text-slate-900">{students.length}</span> étudiants
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 disabled:opacity-50" disabled>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-sm font-bold bg-amber-500 text-white rounded-lg">1</button>
            <button className="w-8 h-8 flex items-center justify-center text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-lg">2</button>
            <button className="p-2 text-slate-400 hover:text-slate-600">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
