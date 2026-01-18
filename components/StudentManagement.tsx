
import React, { useState } from 'react';
import { db } from '../db';
import { Student, ClassStream } from '../types';

const StudentManagement: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(db.getStudents());
  const [classes] = useState<ClassStream[]>(db.getClasses());
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState<Partial<Student>>({
    status: 'Active',
    gender: 'Male',
    classId: ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedClass = classes.find(c => c.id === formData.classId);
    
    const student: Student = {
      id: formData.id || Math.random().toString(36).substr(2, 9),
      name: formData.name || '',
      nemisNumber: formData.nemisNumber || 'PENDING',
      birthCertId: formData.birthCertId || 'PENDING',
      upi: formData.upi || 'PENDING',
      classId: formData.classId,
      grade: selectedClass?.grade || '',
      stream: selectedClass?.name || '',
      gender: formData.gender as any,
      parentName: formData.parentName || '',
      parentContact: formData.parentContact || '',
      enrollmentDate: new Date().toISOString(),
      cbcProfile: '',
      status: formData.status as any,
      totalFees: selectedClass?.termFee || 0,
      paidFees: formData.paidFees || 0
    };
    db.saveStudent(student);
    setStudents(db.getStudents());
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-black tracking-tight">Learner Database</h2>
           <p className="text-indigo-100 text-sm mt-1">Official student registry linked to Grade & optional Streams.</p>
        </div>
        <button onClick={() => { setFormData({ status: 'Active', gender: 'Male', classId: '' }); setShowModal(true); }} className="bg-white text-indigo-600 px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-slate-50 transition-all">
          <i className="fas fa-user-plus mr-2"></i> New Admission
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
           <div className="relative max-w-md w-full">
             <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
             <input type="text" placeholder="Search by Name, UPI or Class..." className="w-full pl-12 pr-4 py-3 bg-slate-50 border rounded-2xl outline-none" value={search} onChange={e => setSearch(e.target.value)} />
           </div>
        </div>
        <table className="w-full text-left">
           <thead>
             <tr className="bg-slate-50 text-[10px] text-slate-400 uppercase font-black tracking-widest border-b">
               <th className="px-8 py-4">Learner Profile</th>
               <th className="px-8 py-4">Assigned Grade</th>
               <th className="px-8 py-4 text-center">Fee Balance (Ksh)</th>
               <th className="px-8 py-4 text-right">Status</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-slate-100">
             {students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.grade.toLowerCase().includes(search.toLowerCase()) || s.stream.toLowerCase().includes(search.toLowerCase())).map(s => (
               <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                 <td className="px-8 py-4">
                   <div className="flex items-center">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-indigo-600 font-bold mr-4">{s.name.charAt(0)}</div>
                      <div>
                         <p className="text-sm font-bold text-slate-800">{s.name}</p>
                         <p className="text-[10px] text-slate-400 uppercase tracking-tighter">UPI: {s.upi}</p>
                      </div>
                   </div>
                 </td>
                 <td className="px-8 py-4">
                    <p className="text-xs font-bold text-indigo-600">{s.grade} {s.stream ? `- ${s.stream}` : ''}</p>
                 </td>
                 <td className="px-8 py-4 text-center">
                    <p className={`text-sm font-bold ${s.totalFees - s.paidFees > 0 ? 'text-red-500' : 'text-green-500'}`}>
                      {(s.totalFees - s.paidFees).toLocaleString()}
                    </p>
                 </td>
                 <td className="px-8 py-4 text-right">
                    <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{s.status}</span>
                 </td>
               </tr>
             ))}
             {students.length === 0 && (
               <tr>
                 <td colSpan={4} className="py-20 text-center text-slate-300 italic">No students registered yet.</td>
               </tr>
             )}
           </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-[2rem] w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
              <div className="p-8 border-b bg-white z-10 flex justify-between items-center">
                 <h3 className="text-xl font-black text-slate-800">Learner Admission</h3>
                 <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times text-xl"></i></button>
              </div>
              <form onSubmit={handleSave} className="p-8 space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block">Class Allocation</label>
                       <select required className="w-full p-3 border rounded-xl bg-white" value={formData.classId || ''} onChange={e => setFormData({...formData, classId: e.target.value})}>
                          <option value="">-- Choose Grade --</option>
                          {classes.map(c => <option key={c.id} value={c.id}>{c.grade} {c.name ? `(${c.name})` : ''}</option>)}
                       </select>
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block">Full Name</label>
                       <input required placeholder="Enter student's full name" className="w-full p-3 border rounded-xl" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                 </div>
                 <div className="grid grid-cols-3 gap-6">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block">Gender</label>
                       <select required className="w-full p-3 border rounded-xl bg-white" value={formData.gender || 'Male'} onChange={e => setFormData({...formData, gender: e.target.value as any})}>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                       </select>
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block">UPI</label>
                       <input placeholder="Personal ID" className="w-full p-3 border rounded-xl" value={formData.upi || ''} onChange={e => setFormData({...formData, upi: e.target.value})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block">Parent Contact</label>
                       <input required placeholder="Phone number" className="w-full p-3 border rounded-xl" value={formData.parentContact || ''} onChange={e => setFormData({...formData, parentContact: e.target.value})} />
                    </div>
                 </div>
                 <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100">Register Learner</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;
