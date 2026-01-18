
import React, { useState } from 'react';
import { db } from '../db';
import { ClassStream, Teacher, SubjectTeacherAssignment } from '../types';

const ClassManagement: React.FC = () => {
  const [classes, setClasses] = useState<ClassStream[]>(db.getClasses());
  const [teachers] = useState<Teacher[]>(db.getTeachers());
  const [assignments, setAssignments] = useState<SubjectTeacherAssignment[]>(db.getAssignments());
  const [showModal, setShowModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<ClassStream>>({});
  const [assignData, setAssignData] = useState({ teacherId: '', subject: '' });

  const handleSaveClass = (e: React.FormEvent) => {
    e.preventDefault();
    const newClass: ClassStream = {
      id: formData.id || Math.random().toString(36).substr(2, 9),
      grade: formData.grade || '',
      name: formData.name || '', // Stream is optional
      termFee: Number(formData.termFee) || 0,
      teacherId: formData.teacherId || ''
    };
    db.saveClass(newClass);
    setClasses(db.getClasses());
    setShowModal(false);
    setFormData({});
  };

  const handleAssignTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showAssignModal) return;
    const assignment: SubjectTeacherAssignment = {
      id: Math.random().toString(36).substr(2, 9),
      classId: showAssignModal,
      teacherId: assignData.teacherId,
      subject: assignData.subject
    };
    db.saveAssignment(assignment);
    setAssignments(db.getAssignments());
    setShowAssignModal(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-8 rounded-3xl border shadow-sm">
        <div>
           <h2 className="text-2xl font-black">Grade & Stream Registry</h2>
           <p className="text-slate-500 text-sm">Assign Class Teachers and Subject Tutors for each stream.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold shadow-lg">
           + New Grade/Stream
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map(c => (
          <div key={c.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center font-bold text-lg">{c.grade.charAt(0)}</div>
              {c.name && <span className="bg-indigo-600 text-white text-[9px] font-black px-2 py-1 rounded uppercase tracking-widest">STREAM: {c.name}</span>}
            </div>
            <h3 className="text-xl font-bold text-slate-800">{c.grade} {c.name ? `- ${c.name}` : ''}</h3>
            
            <div className="mt-6 space-y-4">
               <div className="flex items-center text-sm p-3 bg-slate-50 rounded-2xl">
                  <i className="fas fa-user-tie mr-3 text-slate-400"></i>
                  <div className="overflow-hidden">
                    <p className="text-[9px] font-black text-slate-400 uppercase">Class Teacher</p>
                    <p className="font-bold text-slate-700 truncate">{teachers.find(t => t.id === c.teacherId)?.name || 'Unassigned'}</p>
                  </div>
               </div>
               
               <div className="space-y-2">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Subject Teachers</p>
                  <div className="flex flex-wrap gap-2">
                    {assignments.filter(a => a.classId === c.id).map(a => (
                      <div key={a.id} className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl text-[10px] font-bold border border-indigo-100 flex items-center">
                        <span className="mr-2 opacity-60">{a.subject}:</span> {teachers.find(t => t.id === a.teacherId)?.name}
                      </div>
                    ))}
                    <button onClick={() => setShowAssignModal(c.id)} className="w-8 h-8 rounded-full border-2 border-dashed border-slate-200 text-slate-300 hover:border-indigo-400 hover:text-indigo-400 transition-all flex items-center justify-center">
                      <i className="fas fa-plus text-xs"></i>
                    </button>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl p-8">
              <h3 className="text-xl font-black mb-6 text-slate-800">Register New Grade</h3>
              <form onSubmit={handleSaveClass} className="space-y-4">
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 mb-1 block">Level / Grade</label>
                    <input required placeholder="e.g. Grade 1 or Form 1" className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, grade: e.target.value})} />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 mb-1 block">Stream Name (Optional)</label>
                    <input placeholder="e.g. North, Blue, or Alpha" className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, name: e.target.value})} />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 mb-1 block">Annual/Term Fee (Ksh)</label>
                    <input type="number" placeholder="Enter amount" className="w-full p-3 border rounded-xl font-bold text-indigo-600" onChange={e => setFormData({...formData, termFee: Number(e.target.value)})} />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 mb-1 block">Class Teacher</label>
                    <select className="w-full p-3 border rounded-xl bg-white" onChange={e => setFormData({...formData, teacherId: e.target.value})}>
                        <option value="">-- Select Teacher --</option>
                        {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                 </div>
                 <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold mt-4 shadow-xl shadow-indigo-100">Register Class Entry</button>
                 <button type="button" onClick={() => setShowModal(false)} className="w-full py-2 text-slate-400 font-bold text-sm">Cancel</button>
              </form>
           </div>
        </div>
      )}

      {showAssignModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl p-8">
              <h3 className="text-xl font-black mb-6 text-slate-800">Assign Subject Teacher</h3>
              <form onSubmit={handleAssignTeacher} className="space-y-4">
                 <select required className="w-full p-3 border rounded-xl bg-white" onChange={e => setAssignData({...assignData, teacherId: e.target.value})}>
                    <option value="">-- Choose Teacher --</option>
                    {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                 </select>
                 <input required placeholder="Subject (e.g. Mathematics)" className="w-full p-3 border rounded-xl" onChange={e => setAssignData({...assignData, subject: e.target.value})} />
                 <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold">Assign to Subject</button>
                 <button type="button" onClick={() => setShowAssignModal(null)} className="w-full py-2 text-slate-400 font-bold">Cancel</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default ClassManagement;
