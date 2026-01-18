
import React, { useState, useEffect } from 'react';
import { db } from '../db';
import { Student, Assessment } from '../types';

const AcademicManagement: React.FC = () => {
  const [students] = useState(db.getStudents());
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [activeTerm, setActiveTerm] = useState('Term 1');
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');

  const rubrics = [
    { code: 'EE', label: 'Exceeding Expectation', color: 'bg-green-600' },
    { code: 'ME', label: 'Meeting Expectation', color: 'bg-blue-600' },
    { code: 'AE', label: 'Approaching Expectation', color: 'bg-yellow-600' },
    { code: 'BE', label: 'Below Expectation', color: 'bg-red-600' },
  ];

  const learningAreas = [
    'Environmental Activities',
    'Hygiene and Nutrition',
    'Religious Education',
    'Mathematical Activities',
    'Language Activities',
    'Creative & Psychomotor'
  ];

  useEffect(() => {
    if (selectedStudent) {
      const allAssessments = db.getAssessments();
      const studentAssessments = allAssessments.filter(
        a => a.studentId === selectedStudent.id && a.term === activeTerm
      );
      
      const initialSelections: Record<string, string> = {};
      studentAssessments.forEach(a => {
        initialSelections[a.learningArea] = a.rubric;
      });
      setSelections(initialSelections);
    } else {
      setSelections({});
    }
  }, [selectedStudent, activeTerm]);

  const handleSave = () => {
    if (!selectedStudent) return;
    if (Object.keys(selections).length === 0) return;

    Object.entries(selections).forEach(([area, rubric]) => {
      const assessment: Assessment = {
        id: Math.random().toString(36).substr(2, 9),
        studentId: selectedStudent.id,
        learningArea: area,
        term: activeTerm,
        rubric: rubric as any,
        comments: ''
      };
      db.saveAssessment(assessment);
    });

    alert(`Performance records for ${selectedStudent.name} saved successfully.`);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.upi.toLowerCase().includes(search.toLowerCase()) ||
    s.grade.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight">Academic Progress Entry</h3>
          <p className="text-sm text-slate-500">Record learner assessment rubrics for {activeTerm}</p>
        </div>
        <div className="flex space-x-2">
           {['Term 1', 'Term 2', 'Term 3'].map(t => (
             <button 
              key={t} 
              onClick={() => setActiveTerm(t)} 
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTerm === t ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
             >
               {t}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-200 h-[600px] flex flex-col overflow-hidden">
          <div className="p-4 border-b bg-slate-50">
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input 
                type="text" 
                placeholder="Find student by name..." 
                className="w-full pl-8 pr-4 py-2.5 bg-white border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar divide-y">
            {filteredStudents.map(s => (
              <button 
                key={s.id} 
                onClick={() => setSelectedStudent(s)}
                className={`w-full text-left p-4 hover:bg-slate-50 transition-colors flex items-center group ${selectedStudent?.id === s.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : ''}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs mr-3 transition-colors ${selectedStudent?.id === s.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {s.name.charAt(0)}
                </div>
                <div>
                  <p className={`font-bold text-sm ${selectedStudent?.id === s.id ? 'text-indigo-900' : 'text-slate-800'}`}>{s.name}</p>
                  <p className="text-[10px] text-slate-500 uppercase font-medium">{s.grade} {s.stream ? `- ${s.stream}` : ''}</p>
                </div>
              </button>
            ))}
            {filteredStudents.length === 0 && (
              <div className="p-10 text-center text-slate-400">
                <i className="fas fa-user-slash text-2xl mb-2 opacity-10"></i>
                <p className="text-xs font-medium">No learners match your search.</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          {selectedStudent ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex justify-between items-start mb-8">
                 <div>
                    <h4 className="text-xl font-bold text-slate-800">{selectedStudent.name}</h4>
                    <p className="text-sm text-slate-500">Official Profile Registry ID: <span className="font-mono text-indigo-600">{selectedStudent.upi}</span></p>
                 </div>
                 <div className="flex space-x-2">
                    {rubrics.map(r => (
                      <div key={r.code} className="flex flex-col items-center group">
                        <span className={`w-8 h-8 rounded-lg ${r.color} text-white flex items-center justify-center font-bold text-xs shadow-sm`} title={r.label}>{r.code}</span>
                        <span className="text-[8px] text-slate-400 mt-1 uppercase font-black">{r.code}</span>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="space-y-4">
                {learningAreas.map(area => (
                  <div key={area} className="p-5 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors flex items-center justify-between">
                    <div className="flex items-center">
                       <div className="w-1.5 h-1.5 rounded-full bg-indigo-200 mr-4"></div>
                       <span className="font-bold text-slate-700 text-sm">{area}</span>
                    </div>
                    <div className="flex space-x-3">
                       {rubrics.map(r => (
                         <label key={r.code} className="cursor-pointer group">
                            <input 
                              type="radio" 
                              name={area} 
                              className="hidden peer" 
                              checked={selections[area] === r.code}
                              onChange={() => setSelections(prev => ({...prev, [area]: r.code}))}
                            />
                            <div className="w-11 h-11 border-2 border-slate-100 rounded-xl flex items-center justify-center text-slate-300 font-black text-xs hover:border-indigo-400 hover:text-indigo-400 peer-checked:bg-indigo-600 peer-checked:text-white peer-checked:border-indigo-600 transition-all shadow-sm">
                              {r.code}
                            </div>
                         </label>
                       ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-8 mt-8 border-t flex items-center justify-between">
                <div className="text-xs text-slate-400 font-medium italic">
                  * All records are stored locally on this workstation.
                </div>
                <button 
                  onClick={handleSave}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center space-x-3"
                >
                  <i className="fas fa-save"></i>
                  <span>Commit Progress Record</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400">
               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <i className="fas fa-search text-3xl text-slate-200"></i>
               </div>
               <p className="font-black text-xs uppercase tracking-widest">Select a learner to manage assessments</p>
               <p className="text-[10px] mt-2 text-slate-300">Choose from the left registry to begin performance tracking.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AcademicManagement;
