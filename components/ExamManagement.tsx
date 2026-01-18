
import React, { useState } from 'react';
import { db } from '../db';
import { ExamRecord, Student } from '../types';

const ExamManagement: React.FC = () => {
  const [exams, setExams] = useState<ExamRecord[]>(db.getExams());
  const [students] = useState<Student[]>(db.getStudents());
  const [showModal, setShowModal] = useState(false);
  const [studentSearch, setStudentSearch] = useState('');

  const [formData, setFormData] = useState<Partial<ExamRecord>>({
    studentId: '',
    subject: '',
    score: 0,
    maxScore: 100,
    term: 'Term 1'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentId) return;

    const student = students.find(s => s.id === formData.studentId);
    
    const newExam: ExamRecord = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: formData.studentId,
      studentName: student?.name || 'Unknown',
      subject: formData.subject || '',
      score: Number(formData.score) || 0,
      maxScore: Number(formData.maxScore) || 100,
      examDate: new Date().toLocaleDateString(),
      term: (formData.term as any) || 'Term 1'
    };

    db.saveExam(newExam);
    setExams(db.getExams());
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({ studentId: '', subject: '', score: 0, maxScore: 100, term: 'Term 1' });
    setStudentSearch('');
  };

  const searchableStudents = students.filter(s => 
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) || 
    s.upi.toLowerCase().includes(studentSearch.toLowerCase())
  ).slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-gray-900">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800">Academic Records</h3>
        <button
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Add Grade
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">Subject</th>
              <th className="px-6 py-4">Term</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4">Percentage</th>
              <th className="px-6 py-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {exams.slice().reverse().map((exam) => {
              const percentage = Math.round((exam.score / exam.maxScore) * 100);
              const colorClass = percentage >= 80 ? 'text-green-600' : percentage >= 50 ? 'text-orange-600' : 'text-red-600';
              return (
                <tr key={exam.id}>
                  <td className="px-6 py-4 font-medium">{exam.studentName}</td>
                  <td className="px-6 py-4 text-gray-600">{exam.subject}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-bold">{exam.term}</span>
                  </td>
                  <td className="px-6 py-4 font-semibold">{exam.score} / {exam.maxScore}</td>
                  <td className={`px-6 py-4 font-bold ${colorClass}`}>{percentage}%</td>
                  <td className="px-6 py-4 text-gray-400 text-sm">{exam.examDate}</td>
                </tr>
              );
            })}
            {exams.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-400">No exam records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-black text-gray-800">Add Exam Result</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times text-xl"></i></button>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-5">
              <div className="relative">
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Search Student</label>
                <div className="relative">
                  <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                  <input 
                    type="text" 
                    placeholder="Search by name or UPI..." 
                    className="w-full pl-10 pr-4 py-3 border rounded-xl outline-none bg-white focus:ring-2 focus:ring-indigo-500 text-sm font-bold"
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
                        className={`w-full text-left p-4 hover:bg-slate-50 flex justify-between items-center ${formData.studentId === s.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : ''}`}
                      >
                        <div>
                          <p className="font-bold text-sm">{s.name}</p>
                          <p className="text-[10px] text-slate-400 uppercase">{s.grade} {s.stream ? `- ${s.stream}` : ''}</p>
                        </div>
                      </button>
                    ))}
                    {searchableStudents.length === 0 && <p className="p-4 text-center text-xs text-slate-400">No matching learners</p>}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Subject</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Mathematics"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Academic Term</label>
                  <select
                    className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold"
                    value={formData.term}
                    onChange={(e) => setFormData({ ...formData, term: e.target.value as any })}
                  >
                    <option value="Term 1">Term 1</option>
                    <option value="Term 2">Term 2</option>
                    <option value="Final">Final Exam</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Obtained Score</label>
                  <input
                    required
                    type="number"
                    className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-indigo-600"
                    value={formData.score}
                    onChange={(e) => setFormData({ ...formData, score: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Max Possible</label>
                  <input
                    required
                    type="number"
                    className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold"
                    value={formData.maxScore}
                    onChange={(e) => setFormData({ ...formData, maxScore: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="pt-6 flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!formData.studentId}
                  className={`flex-1 text-white py-4 rounded-2xl font-bold shadow-xl transition-all ${formData.studentId ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100' : 'bg-slate-300 cursor-not-allowed'}`}
                >
                  Record Result
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamManagement;
