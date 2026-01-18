
import React, { useState } from 'react';
import { db } from '../db';
import { DisciplineIncident, Student } from '../types';

const DisciplineManagement: React.FC = () => {
  const [incidents, setIncidents] = useState<DisciplineIncident[]>(db.getDiscipline());
  const [students] = useState<Student[]>(db.getStudents());
  const [showModal, setShowModal] = useState(false);
  const [studentSearch, setStudentSearch] = useState('');
  const [formData, setFormData] = useState<Partial<DisciplineIncident>>({
    status: 'Pending'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentId) return;

    const incident: DisciplineIncident = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: formData.studentId || '',
      date: new Date().toISOString(),
      incidentType: formData.incidentType || '',
      actionTaken: formData.actionTaken || '',
      status: formData.status as any
    };
    db.saveDiscipline(incident);
    setIncidents(db.getDiscipline());
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({ status: 'Pending' });
    setStudentSearch('');
  };

  const searchableStudents = students.filter(s => 
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) || 
    s.upi.toLowerCase().includes(studentSearch.toLowerCase())
  ).slice(0, 5);

  return (
    <div className="space-y-6 text-gray-900">
      <div className="bg-amber-600 p-8 rounded-3xl text-white flex justify-between items-center shadow-xl">
         <div>
            <h2 className="text-2xl font-black">Discipline & Counseling</h2>
            <p className="text-amber-100 text-sm mt-1">Track behavioral incidents and positive reinforcement records.</p>
         </div>
         <button onClick={() => setShowModal(true)} className="bg-white text-amber-600 px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-slate-50 transition-all">
            <i className="fas fa-plus mr-2"></i> Log New Incident
         </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
         <table className="w-full text-left">
            <thead>
               <tr className="bg-slate-50 text-[10px] text-slate-400 uppercase font-black tracking-widest border-b">
                  <th className="px-8 py-4">Learner Name</th>
                  <th className="px-8 py-4">Incident Category</th>
                  <th className="px-8 py-4">Action Taken</th>
                  <th className="px-8 py-4 text-right">Status</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               {incidents.map(i => {
                 const s = students.find(st => st.id === i.studentId);
                 return (
                   <tr key={i.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-4">
                         <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-800">{s?.name || 'Unknown Student'}</span>
                            <span className="text-[10px] text-slate-400">{s?.grade}</span>
                         </div>
                      </td>
                      <td className="px-8 py-4 text-sm text-slate-600">{i.incidentType}</td>
                      <td className="px-8 py-4 text-xs italic text-slate-400">{i.actionTaken}</td>
                      <td className="px-8 py-4 text-right">
                         <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase ${i.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{i.status}</span>
                      </td>
                   </tr>
                 );
               })}
               {incidents.length === 0 && (
                 <tr>
                    <td colSpan={4} className="py-20 text-center text-slate-300 italic">No incidents recorded this term. Excellent behavior!</td>
                 </tr>
               )}
            </tbody>
         </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl animate-in zoom-in duration-200">
              <div className="p-8 border-b bg-slate-50 flex justify-between items-center">
                 <h3 className="text-xl font-black text-slate-800">Incident Logging</h3>
                 <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times text-xl"></i></button>
              </div>
              <form onSubmit={handleSave} className="p-8 space-y-5">
                 <div className="relative">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block mb-1">Select Learner</label>
                    <div className="relative">
                       <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                       <input 
                         type="text" 
                         placeholder="Search by name or Admission..." 
                         className="w-full pl-10 pr-4 py-3 border rounded-xl outline-none bg-white focus:ring-2 focus:ring-amber-500 text-sm font-bold"
                         value={studentSearch}
                         onChange={(e) => setStudentSearch(e.target.value)}
                       />
                    </div>
                    {studentSearch && (
                      <div className="absolute z-10 w-full mt-2 bg-white border rounded-2xl shadow-xl overflow-hidden divide-y">
                        {searchableStudents.map(s => (
                          <button 
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, studentId: s.id });
                              setStudentSearch(s.name);
                            }}
                            className={`w-full text-left p-4 hover:bg-amber-50 flex justify-between items-center ${formData.studentId === s.id ? 'bg-amber-50 border-l-4 border-l-amber-600' : ''}`}
                          >
                            <div>
                              <p className="font-bold text-sm">{s.name}</p>
                              <p className="text-[10px] text-slate-400 uppercase">{s.grade}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block mb-1">Incident Description</label>
                    <input required className="w-full p-3 border rounded-xl text-sm" value={formData.incidentType || ''} onChange={e => setFormData({...formData, incidentType: e.target.value})} placeholder="e.g. Uniform violation, Tardiness" />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 block mb-1">Intervention Taken</label>
                    <textarea required className="w-full p-3 border rounded-xl text-sm" rows={3} value={formData.actionTaken || ''} onChange={e => setFormData({...formData, actionTaken: e.target.value})} placeholder="e.g. Guidance session, verbal warning"></textarea>
                 </div>
                 <div className="pt-4 flex gap-4">
                    <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all">Cancel</button>
                    <button 
                      type="submit" 
                      disabled={!formData.studentId}
                      className={`flex-1 py-4 text-white rounded-2xl font-bold shadow-xl transition-all ${formData.studentId ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-100' : 'bg-slate-300 cursor-not-allowed'}`}
                    >
                       Record Log
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default DisciplineManagement;
