import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  BookOpen, 
  Clock, 
  Code,
  Edit2,
  Trash2,
  MoreVertical,
  FileDown,
  Database
} from 'lucide-react';
import { MOCK_PROGRAMS } from '../constants';
import { cn } from '../lib/utils';
import { Program } from '../types';
import { useFirestore } from '../hooks/useFirestore';
import { generateProgramReport } from '../services/reportService';
import { ProgramModal } from './ProgramModal';

export const ProgramManagement = () => {
  const { data: programs, loading, add, remove } = useFirestore<Program>('programs');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredPrograms = programs.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSeedData = async () => {
    if (programs.length > 0) return;
    for (const program of MOCK_PROGRAMS) {
      const { id, ...rest } = program;
      await add(rest);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des Programmes</h1>
          <p className="text-slate-500">Configurez les filières et les cursus académiques.</p>
        </div>
        <div className="flex items-center gap-3">
          {programs.length === 0 && (
            <button 
              onClick={handleSeedData}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-all"
            >
              <Database className="w-4 h-4" />
              Initialiser
            </button>
          )}
          <button 
            onClick={() => generateProgramReport(filteredPrograms)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-amber-600 bg-amber-50 rounded-xl hover:bg-amber-100 transition-all"
          >
            <FileDown className="w-4 h-4" />
            Rapport PDF
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-amber-500 rounded-xl hover:bg-amber-600 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            Nouveau Programme
          </button>
        </div>
      </div>

      <ProgramModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={add} 
      />

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Rechercher un programme..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full py-2.5 pl-10 pr-4 text-sm bg-white border border-slate-100 rounded-xl focus:ring-2 focus:ring-amber-500/20 transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-slate-400">Chargement des programmes...</div>
        ) : filteredPrograms.map((program) => (
          <div key={program.id} className="group p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => remove(program.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 rounded">
                  {program.code}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{program.name}</h3>
              </div>
              <p className="text-sm text-slate-500 line-clamp-2">{program.description}</p>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                {program.duration}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Code className="w-3.5 h-3.5" />
                Code: {program.code}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
