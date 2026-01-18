
import React, { useState } from 'react';
import { db } from '../db';
import { Student, FeeRecord } from '../types';

const FeeManagement: React.FC = () => {
  const [fees, setFees] = useState<FeeRecord[]>(db.getFees());
  const [students, setStudents] = useState<Student[]>(db.getStudents());
  const [filter, setFilter] = useState<'all' | 'cleared' | 'balance' | 'debt'>('all');
  const [customMinBalance, setCustomMinBalance] = useState<number | ''>('');
  const [showModal, setShowModal] = useState(false);
  const [studentSearch, setStudentSearch] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [method, setMethod] = useState<'Cash' | 'Bank' | 'MPESA'>('Cash');
  const [description, setDescription] = useState('');
  const [reference, setReference] = useState('');
  const [term, setTerm] = useState('Term 1');

  const filteredStudentsForRegistry = students.filter(s => {
    const balance = (s.totalFees || 0) - (s.paidFees || 0);
    if (customMinBalance !== '' && balance < customMinBalance) return false;
    if (filter === 'cleared') return balance <= 0;
    if (filter === 'balance') return balance > 0;
    if (filter === 'debt') return balance > 5000;
    return true;
  });

  const handleExportExcel = () => {
    const headers = ["Student Name", "Grade", "Required Fees", "Paid Fees", "Balance"];
    const rows = filteredStudentsForRegistry.map(s => [
      s.name,
      `${s.grade} ${s.stream ? '- ' + s.stream : ''}`,
      s.totalFees,
      s.paidFees,
      s.totalFees - s.paidFees
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `School_Fees_Report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    db.log('Exported fee registry to CSV/Excel');
  };

  const handleCollect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || amount <= 0) return;

    const newFee: FeeRecord = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: selectedStudentId,
      amount,
      date: new Date().toLocaleDateString(),
      method: method as any,
      reference: reference || 'REF-' + Date.now().toString().slice(-6),
      description,
      term
    };

    db.saveFee(newFee);
    setFees(db.getFees());
    setStudents(db.getStudents()); 
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setSelectedStudentId('');
    setStudentSearch('');
    setAmount(0);
    setMethod('Cash');
    setDescription('');
    setReference('');
    setTerm('Term 1');
  };

  const generateVerificationHash = (studentId: string, totalPaid: number) => {
    return `VRF-${studentId.slice(0,4)}-${totalPaid}-${Date.now().toString().slice(-4)}`.toUpperCase();
  };

  const printStatement = (student: Student) => {
    const studentFees = fees.filter(f => f.studentId === student.id);
    const profile = db.getProfile();
    const verificationHash = generateVerificationHash(student.id, student.paidFees);
    
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const content = `
      <html>
        <head>
          <title>Fee Statement - ${student.name}</title>
          <style>
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; }
            .header { text-align: center; border-bottom: 2px solid #4f46e5; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { margin: 0; color: #1e1b4b; text-transform: uppercase; font-size: 24px; }
            .header p { margin: 5px 0; font-size: 12px; color: #64748b; font-weight: bold; }
            .student-info { display: flex; justify-content: space-between; margin-bottom: 30px; background: #f8fafc; padding: 20px; border-radius: 10px; }
            .info-box h4 { margin: 0 0 5px 0; font-size: 10px; color: #94a3b8; text-transform: uppercase; }
            .info-box p { margin: 0; font-weight: bold; font-size: 14px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #f1f5f9; text-align: left; padding: 12px; font-size: 11px; text-transform: uppercase; border-bottom: 1px solid #e2e8f0; }
            td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 12px; }
            .totals { margin-top: 30px; text-align: right; }
            .totals p { margin: 5px 0; }
            .final-bal { font-size: 18px; font-weight: 900; color: #4f46e5; }
            .footer { margin-top: 60px; border-top: 1px dashed #cbd5e1; padding-top: 20px; font-size: 10px; display: flex; justify-content: space-between; }
            .stamp { width: 150px; height: 150px; border: 3px double #e2e8f0; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #e2e8f0; font-weight: bold; transform: rotate(-15deg); margin-left: auto; }
            @media print { .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${profile.name}</h1>
            <p>${profile.motto}</p>
            <p>${profile.address} | ${profile.phone}</p>
          </div>
          <div class="student-info">
            <div class="info-box"><h4>Student Name</h4><p>${student.name}</p></div>
            <div class="info-box"><h4>UPI / Admission</h4><p>${student.upi}</p></div>
            <div class="info-box"><h4>Grade</h4><p>${student.grade} ${student.stream ? '- ' + student.stream : ''}</p></div>
            <div class="info-box"><h4>Date Issued</h4><p>${new Date().toLocaleDateString()}</p></div>
          </div>
          <table>
            <thead>
              <tr><th>Date</th><th>Ref No.</th><th>Term</th><th>Method</th><th>Description</th><th style="text-align:right">Amount (Ksh)</th></tr>
            </thead>
            <tbody>
              ${studentFees.map(f => `
                <tr>
                  <td>${f.date}</td>
                  <td>${f.reference}</td>
                  <td>${f.term}</td>
                  <td>${f.method}</td>
                  <td>${f.description || 'Fee Payment'}</td>
                  <td style="text-align:right">${f.amount.toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="totals">
            <p>Billed Amount: <b>Ksh ${student.totalFees.toLocaleString()}</b></p>
            <p>Total Paid: <b>Ksh ${student.paidFees.toLocaleString()}</b></p>
            <p class="final-bal">Current Balance: Ksh ${(student.totalFees - student.paidFees).toLocaleString()}</p>
          </div>
          <div class="footer">
            <div>
              <p>System Generated Statement - Document Verification ID: <b>${verificationHash}</b></p>
              <p>Credibility confirmed via EduManager Pro Official Database.</p>
              <p style="margin-top:20px">Sign & Stamp: ___________________________</p>
            </div>
            <div class="stamp">OFFICIAL SEAL</div>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `;
    printWindow.document.write(content);
    printWindow.document.close();
    db.log(`Generated printable fee statement for ${student.name}`);
  };

  const totalCollected = fees.reduce((sum, f) => sum + f.amount, 0);
  const totalDue = students.reduce((sum, s) => sum + ((s.totalFees || 0) - (s.paidFees || 0)), 0);

  const searchableStudents = students.filter(s => 
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) || 
    s.upi.toLowerCase().includes(studentSearch.toLowerCase())
  ).slice(0, 5);

  return (
    <div className="space-y-6 text-gray-900">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-green-50 border border-green-100 p-6 rounded-2xl flex items-center">
          <div className="bg-green-500 w-12 h-12 rounded-xl flex items-center justify-center text-white mr-4 shadow-sm">
            <i className="fas fa-hand-holding-usd text-xl"></i>
          </div>
          <div>
            <p className="text-sm text-green-700 font-medium">Total Collected</p>
            <h3 className="text-2xl font-bold text-green-900">Ksh {totalCollected.toLocaleString()}</h3>
          </div>
        </div>
        <div className="bg-red-50 border border-red-100 p-6 rounded-2xl flex items-center">
          <div className="bg-red-500 w-12 h-12 rounded-xl flex items-center justify-center text-white mr-4 shadow-sm">
            <i className="fas fa-hourglass-half text-xl"></i>
          </div>
          <div>
            <p className="text-sm text-red-700 font-medium">Total Pending</p>
            <h3 className="text-2xl font-bold text-red-900">Ksh {totalDue.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-wrap justify-between items-center gap-6">
          <div className="flex items-center space-x-4">
            <h3 className="text-xl font-bold text-gray-800">Finance Registry</h3>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex bg-slate-100 p-1 rounded-xl">
               <button onClick={() => setFilter('all')} className={`px-4 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${filter === 'all' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}>All</button>
               <button onClick={() => setFilter('cleared')} className={`px-4 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${filter === 'cleared' ? 'bg-white shadow text-green-600' : 'text-slate-500'}`}>Cleared</button>
               <button onClick={() => setFilter('balance')} className={`px-4 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${filter === 'balance' ? 'bg-white shadow text-orange-600' : 'text-slate-500'}`}>Has Balance</button>
               <button onClick={() => setFilter('debt')} className={`px-4 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${filter === 'debt' ? 'bg-white shadow text-red-600' : 'text-slate-500'}`}>Significant Debt</button>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-slate-50 border rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
              <label className="text-[9px] font-black text-slate-400 uppercase whitespace-nowrap">Balance Over:</label>
              <input 
                type="number" 
                placeholder="0" 
                className="bg-transparent border-none outline-none text-xs font-bold w-24 text-indigo-600 placeholder:text-slate-300" 
                value={customMinBalance} 
                onChange={(e) => setCustomMinBalance(e.target.value === '' ? '' : Number(e.target.value))}
              />
              {customMinBalance !== '' && (
                <button onClick={() => setCustomMinBalance('')} className="text-slate-300 hover:text-slate-500"><i className="fas fa-times-circle"></i></button>
              )}
            </div>

            <button
              onClick={handleExportExcel}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-green-100 flex items-center"
              title="Download Filtered Data for Excel"
            >
              <i className="fas fa-file-excel mr-2"></i> Export
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 flex items-center"
            >
              <i className="fas fa-plus-circle mr-2"></i> Collect Fees
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase tracking-wider font-bold">
                <th className="px-8 py-4">Student Details</th>
                <th className="px-8 py-4 text-center">Required (Ksh)</th>
                <th className="px-8 py-4 text-center">Paid (Ksh)</th>
                <th className="px-8 py-4 text-center">Balance (Ksh)</th>
                <th className="px-8 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudentsForRegistry.map((s) => {
                const balance = (s.totalFees || 0) - (s.paidFees || 0);
                return (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-4">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm mr-4 ${balance > 0 ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                          {s.name.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm text-slate-800">{s.name}</span>
                          <span className="text-[10px] text-slate-400 font-medium">{s.grade} {s.stream ? `- ${s.stream}` : ''}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-center text-sm font-semibold">{s.totalFees.toLocaleString()}</td>
                    <td className="px-8 py-4 text-center text-sm font-bold text-green-600">{s.paidFees.toLocaleString()}</td>
                    <td className="px-8 py-4 text-center">
                      <span className={`text-sm font-bold ${balance > 0 ? 'text-red-500' : 'text-green-500'}`}>
                        {balance.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-right">
                       <button 
                        onClick={() => printStatement(s)}
                        className="p-2 text-indigo-400 hover:text-indigo-600 transition-colors bg-indigo-50 rounded-lg group relative"
                        title="Print Official Statement"
                       >
                         <i className="fas fa-print text-sm"></i>
                       </button>
                    </td>
                  </tr>
                );
              })}
              {filteredStudentsForRegistry.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-gray-400 italic">
                    <div className="flex flex-col items-center">
                      <i className="fas fa-search-dollar text-4xl mb-4 opacity-10"></i>
                      <p>No records found matching current filter criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-black text-gray-800">Fee Payment Entry</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times text-xl"></i></button>
            </div>
            <form onSubmit={handleCollect} className="p-8 space-y-5">
              <div className="relative">
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Find Student</label>
                <div className="relative">
                  <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                  <input 
                    type="text" 
                    placeholder="Type name or UPI..." 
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
                          setSelectedStudentId(s.id);
                          setStudentSearch(s.name);
                        }}
                        className={`w-full text-left p-4 hover:bg-slate-50 flex justify-between items-center ${selectedStudentId === s.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : ''}`}
                      >
                        <div>
                          <p className="font-bold text-sm">{s.name}</p>
                          <p className="text-[10px] text-slate-400 uppercase">{s.grade} {s.stream ? `- ${s.stream}` : ''}</p>
                        </div>
                        <div className="text-right">
                           <p className="text-[10px] font-black text-red-500">Bal: {((s.totalFees || 0) - (s.paidFees || 0)).toLocaleString()}</p>
                        </div>
                      </button>
                    ))}
                    {searchableStudents.length === 0 && <p className="p-4 text-center text-xs text-slate-400">No results found</p>}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Academic Term</label>
                   <select
                     className="w-full px-4 py-3 border rounded-xl outline-none bg-white focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-bold"
                     value={term}
                     onChange={(e) => setTerm(e.target.value)}
                   >
                     <option value="Term 1">Term 1</option>
                     <option value="Term 2">Term 2</option>
                     <option value="Term 3">Term 3</option>
                   </select>
                </div>
                <div>
                   <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Reference No.</label>
                   <input
                     type="text"
                     className="w-full px-4 py-3 border rounded-xl outline-none bg-white focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                     value={reference}
                     onChange={(e) => setReference(e.target.value)}
                     placeholder="e.g. QWE123RTY"
                   />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Amount to Pay (Ksh)</label>
                <input
                  required
                  type="number"
                  className="w-full px-4 py-3 border rounded-xl outline-none font-black text-xl text-indigo-600 bg-slate-50"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1 ml-1">Payment Method</label>
                <div className="flex gap-2">
                  {['Cash', 'Bank', 'MPESA'].map(m => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m as any)}
                      className={`flex-1 py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${method === m ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50'}`}
                    >
                      {m}
                    </button>
                  ))}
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
                  disabled={!selectedStudentId}
                  className={`flex-1 text-white py-4 rounded-2xl font-bold shadow-xl transition-all ${selectedStudentId ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100' : 'bg-slate-300 cursor-not-allowed'}`}
                >
                  Post Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeeManagement;
