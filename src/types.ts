export type StudentStatus = 'Active' | 'Inactive' | 'Pending';

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  registrationDate: string;
  program: string;
  level: string;
  status: StudentStatus;
  avatar?: string;
}

export interface Program {
  id: string;
  name: string;
  code: string;
  description: string;
  duration: string;
}

export interface DashboardStats {
  totalStudents: number;
  newRegistrations: number;
  activePrograms: number;
  revenue: number;
}
