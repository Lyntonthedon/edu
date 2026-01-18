
import React, { useState } from 'react';
import { db } from '../db';
import { Teacher } from '../types';

const TeacherManagement: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(db.getTeachers());
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  // Use a local state for the form that includes 'subject' for the UI, then map to Teacher type
  const [formData, setFormData] = useState<any>({
    name: '',
    subject: '',
    qualification: '',
    contact: '',
    salary: 0,
    tscNumber: '',
    idNumber: '',
    role: 'BOM',
    designation: ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Map the form data to the Teacher interface
    const newTeacher: Teacher = {
      id: editingTeacher?.id || Math.random().toString(36).substr(2, 9),
      name: formData.name || '',
      tscNumber: formData.tscNumber || 'N/A',
      idNumber: formData.idNumber || 'PENDING',
      subjectAreas: [formData.subject || 'General'],
      qualification: formData.qualification || '',
      contact: formData.contact || '',
      joiningDate: editingTeacher?.joiningDate || new Date().toLocaleDateString(),
      salary: Number(formData.salary) || 0,
      role: (formData.role as any) || 'BOM',
      designation: formData.designation || (formData.role === 'TSC' ? 'TSC Teacher' : 'BOM Staff')
    };

    db.saveTeacher(newTeacher);
    setTeachers(db.getTeachers());
    setShowModal(false);
    setEditingTeacher(null);
    setFormData({ name: '', subject: '', qualification: '', contact: '', salary: 0, tscNumber: '', idNumber: '', role: 'BOM', designation: '' });
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this teacher record?')) {
      db.deleteTeacher(id);
      setTeachers(db.getTeachers());
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-gray-900">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800">Faculty Records</h3>
        <button
          onClick={() => { setEditingTeacher(null); setFormData({ name: '', subject: '', qualification: '', contact: '', salary: 0, tscNumber: '', idNumber: '', role: 'BOM', designation: '' }); setShowModal(true); }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Add Faculty
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {teachers.map((teacher) => (
          <div key={teacher.id} className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow relative group bg-white">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center font-bold text-xl">
                {teacher.name.charAt(0)}
              </div>
              <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => { 
                  setEditingTeacher(teacher); 
                  setFormData({
                    ...teacher,
                    subject: teacher.subjectAreas[0] || ''
                  }); 
                  setShowModal(true); 
                }} className="p-2 text-indigo-600"><i className="fas fa-edit"></i></button>
                <button onClick={() => handleDelete(teacher.id)} className="p-2 text-red-600"><i className="fas fa-trash"></i></button>
              </div>
            </div>
            <h4 className="text-lg font-bold text-gray-900">{teacher.name}</h4>
            <div className="flex items-center space-x-2 mb-3">
              <p className="text-indigo-600 font-medium text-sm">{teacher.subjectAreas[0]}</p>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold rounded uppercase">{teacher.role}</span>
            </div>
            <div className="space-y-2 text-sm text-gray-500">
              <p><i className="fas fa-id-card w-5"></i> TSC: {teacher.tscNumber}</p>
              <p><i className="fas fa-graduation-cap w-5"></i> {teacher.qualification}</p>
              <p><i className="fas fa-phone w-5"></i> {teacher.contact}</p>
              <p><i className="fas fa-calendar-alt w-5"></i> Joined: {teacher.joiningDate}</p>
              <p className="text-gray-900 font-semibold"><i className="fas fa-money-bill-wave w-5"></i> Ksh {teacher.salary.toLocaleString()}/mo</p>
            </div>
          </div>
        ))}
        {teachers.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-400 italic">No faculty records found. Add your first teacher.</div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">{editingTeacher ? 'Edit Teacher' : 'New Teacher'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Employment Role</label>
                  <select
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    value={formData.role || 'BOM'}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                  >
                    <option value="BOM">BOM Staff</option>
                    <option value="TSC">TSC Teacher</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Main Subject</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    value={formData.subject || ''}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">TSC Number (If any)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    value={formData.tscNumber || ''}
                    onChange={(e) => setFormData({ ...formData, tscNumber: e.target.value })}
                    placeholder="N/A"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Qualification</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    value={formData.qualification || ''}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Monthly Salary (Ksh)</label>
                  <input
                    required
                    type="number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    value={formData.salary || 0}
                    onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Phone</label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  value={formData.contact || ''}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 font-bold"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherManagement;
