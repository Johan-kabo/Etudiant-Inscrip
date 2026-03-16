import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Student, Program } from '../types';

export const generateStudentReport = (students: Student[]) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.setTextColor(40);
  doc.text('Rapport des Étudiants - TAAJ Corp', 14, 22);
  
  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(`Généré le: ${new Date().toLocaleDateString('fr-FR')}`, 14, 30);
  
  // Table
  const tableData = students.map(s => [
    `${s.firstName} ${s.lastName}`,
    s.email,
    s.program,
    s.level,
    s.status,
    s.registrationDate
  ]);
  
  autoTable(doc, {
    startY: 40,
    head: [['Nom Complet', 'Email', 'Programme', 'Niveau', 'Statut', 'Date Inscription']],
    body: tableData,
    theme: 'striped',
    headStyles: { fillColor: [245, 158, 11] }, // Amber 500
    styles: { fontSize: 9 },
  });
  
  doc.save(`rapport_etudiants_${new Date().getTime()}.pdf`);
};

export const generateProgramReport = (programs: Program[]) => {
  const doc = new jsPDF();
  
  doc.setFontSize(20);
  doc.text('Rapport des Programmes Académiques', 14, 22);
  
  doc.setFontSize(11);
  doc.text(`Généré le: ${new Date().toLocaleDateString('fr-FR')}`, 14, 30);
  
  const tableData = programs.map(p => [
    p.code,
    p.name,
    p.duration,
    p.description
  ]);
  
  autoTable(doc, {
    startY: 40,
    head: [['Code', 'Nom', 'Durée', 'Description']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [79, 70, 229] }, // Indigo 600
  });
  
  doc.save(`rapport_programmes_${new Date().getTime()}.pdf`);
};
