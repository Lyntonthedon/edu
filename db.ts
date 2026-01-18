
import { Student, Teacher, FeeRecord, Admin, SchoolProfile, AuditLog, InventoryItem, LibraryBook, TransportRoute, Dormitory, DisciplineIncident, ClassStream, Assessment, ExamRecord, SubjectTeacherAssignment } from './types';

const STORAGE_KEYS = {
  ADMINS: 'ke_admins',
  STUDENTS: 'ke_students',
  TEACHERS: 'ke_teachers',
  FEES: 'ke_fees',
  SESSION: 'ke_session',
  PROFILE: 'ke_profile',
  AUDIT: 'ke_audit',
  INVENTORY: 'ke_inventory',
  LIBRARY: 'ke_library',
  TRANSPORT: 'ke_transport',
  BOARDING: 'ke_boarding',
  DISCIPLINE: 'ke_discipline',
  CLASSES: 'ke_classes',
  ASSESSMENTS: 'ke_assessments',
  EXAMS: 'ke_exams',
  ASSIGNMENTS: 'ke_assignments'
};

export const db = {
  log: (action: string) => {
    const user = db.getSession()?.username || 'System';
    const logs: AuditLog[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDIT) || '[]');
    logs.unshift({ id: Date.now().toString(), timestamp: new Date().toISOString(), user, action });
    localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify(logs.slice(0, 100)));
  },

  getProfile: (): SchoolProfile => JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE) || '{"name":"EduManager Pro","motto":"Excellence in Learning","email":"","phone":"","address":"","nemisCode":"","bankDetails":"","county":"","subCounty":""}'),
  saveProfile: (p: SchoolProfile) => {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(p));
    db.log('Updated School Profile');
  },

  getAdmins: (): Admin[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMINS) || '[]'),
  saveAdmin: (admin: Admin) => {
    const data = db.getAdmins();
    const idx = data.findIndex(a => a.id === admin.id);
    if (idx > -1) data[idx] = admin; else data.push(admin);
    localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(data));
    db.log(`Saved admin: ${admin.username}`);
  },
  deleteAdmin: (id: string) => {
    const data = db.getAdmins().filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(data));
    db.log(`Deleted admin ID: ${id}`);
  },
  getSession: (): Admin | null => JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || 'null'),
  setSession: (admin: Admin | null) => localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(admin)),

  getStudents: (): Student[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]'),
  saveStudent: (s: Student) => {
    const data = db.getStudents();
    const idx = data.findIndex(i => i.id === s.id);
    if (idx > -1) data[idx] = s; else data.push(s);
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(data));
    db.log(`Saved student: ${s.name}`);
  },

  getTeachers: (): Teacher[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.TEACHERS) || '[]'),
  saveTeacher: (t: Teacher) => {
    const data = db.getTeachers();
    const idx = data.findIndex(i => i.id === t.id);
    if (idx > -1) data[idx] = t; else data.push(t);
    localStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(data));
    db.log(`Saved teacher: ${t.name}`);
  },
  deleteTeacher: (id: string) => {
    const data = db.getTeachers().filter(t => t.id !== id);
    localStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(data));
    db.log(`Deleted teacher ID: ${id}`);
  },

  getAssignments: (): SubjectTeacherAssignment[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS) || '[]'),
  saveAssignment: (a: SubjectTeacherAssignment) => {
    const data = db.getAssignments();
    data.push(a);
    localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(data));
    db.log(`Assigned teacher to subject: ${a.subject}`);
  },
  deleteAssignment: (id: string) => {
    const data = db.getAssignments().filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(data));
  },

  getFees: (): FeeRecord[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.FEES) || '[]'),
  saveFee: (f: FeeRecord) => {
    const data = db.getFees();
    data.push(f);
    localStorage.setItem(STORAGE_KEYS.FEES, JSON.stringify(data));
    
    const students = db.getStudents();
    const sIdx = students.findIndex(s => s.id === f.studentId);
    if (sIdx > -1) {
      students[sIdx].paidFees += f.amount;
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    }
    db.log(`Payment: KES ${f.amount} for Student ID ${f.studentId}`);
  },

  getLibrary: (): LibraryBook[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.LIBRARY) || '[]'),
  saveBook: (b: LibraryBook) => {
    const data = db.getLibrary();
    data.push(b);
    localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(data));
  },

  getInventory: (): InventoryItem[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.INVENTORY) || '[]'),
  saveInventory: (i: InventoryItem) => {
    const data = db.getInventory();
    data.push(i);
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(data));
  },

  getTransport: (): any[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSPORT) || '[]'),
  getBoarding: (): any[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.BOARDING) || '[]'),
  getDiscipline: (): DisciplineIncident[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.DISCIPLINE) || '[]'),
  saveDiscipline: (d: DisciplineIncident) => {
    const data = db.getDiscipline();
    data.push(d);
    localStorage.setItem(STORAGE_KEYS.DISCIPLINE, JSON.stringify(data));
  },

  getClasses: (): ClassStream[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.CLASSES) || '[]'),
  saveClass: (c: ClassStream) => {
    const data = db.getClasses();
    const idx = data.findIndex(cl => cl.id === c.id);
    if (idx > -1) data[idx] = c; else data.push(c);
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(data));
  },
  deleteClass: (id: string) => {
    const data = db.getClasses().filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(data));
    db.log(`Deleted class ID: ${id}`);
  },
  getAssessments: (): Assessment[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.ASSESSMENTS) || '[]'),
  saveAssessment: (a: Assessment) => {
    const data = db.getAssessments();
    data.push(a);
    localStorage.setItem(STORAGE_KEYS.ASSESSMENTS, JSON.stringify(data));
  },

  getExams: (): ExamRecord[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.EXAMS) || '[]'),
  saveExam: (e: ExamRecord) => {
    const data = db.getExams();
    data.push(e);
    localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(data));
    db.log(`Saved exam result for ${e.studentName}`);
  },

  getAuditLogs: (): AuditLog[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDIT) || '[]'),

  backup: () => {
    const backupData: any = {};
    Object.keys(STORAGE_KEYS).forEach(k => {
      backupData[k] = localStorage.getItem((STORAGE_KEYS as any)[k]);
    });
    const blob = new Blob([JSON.stringify(backupData)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EduManager_Full_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    db.log('Full system backup generated');
  },
  restore: (content: string): boolean => {
    try {
      const data = JSON.parse(content);
      Object.keys(data).forEach(k => {
        if (data[k]) localStorage.setItem(k, data[k]);
      });
      return true;
    } catch (e) {
      return false;
    }
  }
};
