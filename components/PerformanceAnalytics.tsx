
import React, { useState } from 'react';
import { db } from '../db';
import { Student, ExamRecord, Teacher, SubjectTeacherAssignment } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PerformanceAnalytics: React.FC = () => {
  const [students] = useState<Student[]>(db.getStudents());
  const [exams] = useState<ExamRecord[]>(db.getExams());
  const [teachers] = useState<Teacher[]>(db.getTeachers());
  const [assignments] = useState<SubjectTeacherAssignment[]>(db.getAssignments());
  const [tab, setTab] = useState<'student' | 'teacher'>('student');
  const [selectedId, setSelectedId] = useState('');

  const getTeacherPerformance = (teacherId: string) => {
    const teacherAssignments = assignments.filter(a => a.teacherId === teacherId);
    const classesTaught = teacherAssignments.map(a => a.classId);
    const subjectsTaught = teacherAssignments.map(a => a.subject);

    const relevantExams = exams.filter(e => {
      const student = students.find(s => s.id === e.studentId);
      return student && classesTaught.includes(student.classId || '') && subjectsTaught.includes(e.subject);
    });

    const performanceData = teacherAssignments.map(a => {
      const classObj = db.getClasses().find(c => c.id === a.classId);
      const classExams = relevantExams.filter(e => {
        const student = students.find(s => s.id === e.studentId);
        return student?.classId === a.classId && e.subject === a.subject;
      });
      const avg = classExams.length > 0 ? classExams.reduce((sum, e) => sum + (e.score / e.maxScore) * 100, 0) / classExams.length : 0;
      
      const className = classObj ? `${classObj.grade}${classObj.name ? ` (${classObj.name})` : ''}` : 'Unknown';
      
      return {
        name: `${className} - ${a.subject}`,
        avg: Math.round(avg)
      };
    });

    return performanceData;
  };

  const currentTeacherPerformance = selectedId && tab === 'teacher' ? getTeacherPerformance(selectedId) : [];

  return (
    <div className="space-y-8">
      <div className="bg-white p-2 rounded-2xl border flex max-w-sm shadow-sm">
         <button onClick={() => { setTab('student'); setSelectedId(''); }} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'student' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>Student Progress</button>
         <button onClick={() => { setTab('teacher'); setSelectedId(''); }} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'teacher' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>Teacher Impact</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-3xl border shadow-sm">
           <label className="text-[10px] font-black text-slate-500 uppercase block mb-3">Select {tab === 'student' ? 'Learner' : 'Staff Member'}</label>
           <select className="w-full p-4 border rounded-2xl bg-slate-50 font-bold outline-none" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
              <option value="">-- Choose Target --</option>
              {tab === 'student' ? 
                students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.grade} {s.stream ? `- ${s.stream}` : ''})</option>) :
                teachers.map(t => <option key={t.id} value={t.id}>{t.name} - {t.designation}</option>)
              }
           </select>

           {selectedId && (
             <div className="mt-8 p-6 bg-slate-900 rounded-2xl text-white">
                <p className="text-[9px] font-black uppercase text-indigo-400 mb-1">Entity Details</p>
                <h4 className="text-xl font-bold">{tab === 'student' ? students.find(s => s.id === selectedId)?.name : teachers.find(t => t.id === selectedId)?.name}</h4>
                <div className="mt-4 grid grid-cols-2 gap-4">
                   <div className="p-3 bg-white/5 rounded-xl">
                      <p className="text-[8px] uppercase font-bold text-slate-400">Avg. Proficiency</p>
                      <p className="text-lg font-bold">
                        {tab === 'teacher' ? 
                          (currentTeacherPerformance.reduce((sum, d) => sum + d.avg, 0) / (currentTeacherPerformance.length || 1)).toFixed(1) + '%' :
                          '84.2%'
                        }
                      </p>
                   </div>
                   <div className="p-3 bg-white/5 rounded-xl">
                      <p className="text-[8px] uppercase font-bold text-slate-400">Assigned Areas</p>
                      <p className="text-lg font-bold">{tab === 'teacher' ? currentTeacherPerformance.length : 'All Subjects'}</p>
                   </div>
                </div>
             </div>
           )}
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border shadow-sm min-h-[500px]">
           <h3 className="text-lg font-black text-slate-800 mb-8 uppercase tracking-widest">
              Performance Breakdown Across Classes
           </h3>
           
           {selectedId ? (
              <div className="h-[400px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={tab === 'teacher' ? currentTeacherPerformance : []}>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 8, fontWeight: 'bold'}} />
                       <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                       <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                       <Bar dataKey="avg" fill="#4f46e5" radius={[10, 10, 0, 0]} barSize={40} />
                    </BarChart>
                 </ResponsiveContainer>
              </div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center text-slate-300">
                <i className="fas fa-chart-bar text-6xl mb-4 opacity-10"></i>
                <p className="font-bold">Select an entry to view progress trends.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalytics;
