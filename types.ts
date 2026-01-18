
export interface Admin {
  id: string;
  username: string;
  fullName: string;
  role: 'SuperAdmin' | 'Principal' | 'Accountant' | 'Teacher' | 'Registrar' | 'Librarian';
  password?: string;
}

export interface SchoolProfile {
  name: string;
  motto: string;
  email: string;
  phone: string;
  address: string;
  nemisCode: string;
  bankDetails: string;
  county: string;
  subCounty: string;
}

export interface Student {
  id: string;
  name: string;
  nemisNumber: string;
  birthCertId: string;
  nhifNumber?: string;
  upi: string;
  grade: string;
  stream: string;
  classId?: string;
  gender: 'Male' | 'Female';
  parentName: string;
  parentContact: string;
  enrollmentDate: string;
  cbcProfile: string;
  status: 'Active' | 'Withdrawn' | 'Candidate';
  totalFees: number;
  paidFees: number;
}

export interface Teacher {
  id: string;
  name: string;
  tscNumber: string;
  idNumber: string;
  subjectAreas: string[];
  joiningDate: string;
  qualification: string;
  contact: string;
  salary: number;
  role: 'TSC' | 'BOM';
  designation: string;
}

export interface SubjectTeacherAssignment {
  id: string;
  classId: string;
  teacherId: string;
  subject: string;
}

export interface ExamRecord {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  score: number;
  maxScore: number;
  examDate: string;
  term: 'Term 1' | 'Term 2' | 'Final';
}

export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  status: 'Available' | 'Issued' | 'Lost';
  copies: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  barcode?: string;
  category: string;
  quantity: number;
  condition: 'Good' | 'Fair' | 'Poor';
  location: string;
}

export interface ClassStream {
  id: string;
  grade: string;
  name: string;
  teacherId?: string; // This represents the Class Teacher
  termFee: number;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  method: 'MPESA' | 'Bank' | 'Cash';
  reference: string;
  description: string;
  term: string;
}

export interface Assessment {
  id: string;
  studentId: string;
  learningArea: string;
  term: string;
  rubric: 'EE' | 'ME' | 'AE' | 'BE';
  comments: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
}

// Fix for missing types referenced in db.ts and DisciplineManagement.tsx
export interface TransportRoute {
  id: string;
  routeName: string;
  vehicleNumber: string;
  driverName: string;
  capacity: number;
}

export interface Dormitory {
  id: string;
  name: string;
  capacity: number;
  gender: 'Male' | 'Female';
}

export interface DisciplineIncident {
  id: string;
  studentId: string;
  date: string;
  incidentType: string;
  actionTaken: string;
  status: 'Pending' | 'Resolved';
}

export type View = 'dashboard' | 'students' | 'teachers' | 'academics' | 'finance' | 'library' | 'inventory' | 'transport' | 'boarding' | 'discipline' | 'settings' | 'audit' | 'classes' | 'help';
