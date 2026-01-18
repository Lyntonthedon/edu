
import React from 'react';
import { db } from '../db';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const Dashboard: React.FC = () => {
  const students = db.getStudents();
  const teachers = db.getTeachers();
  const fees = db.getFees();

  const totalRevenue = fees.reduce((sum, f) => sum + f.amount, 0);
  // Fixed: Ensure s.totalFees and s.paidFees are used safely
  const pendingFees = students.reduce((sum, s) => sum + ((s.totalFees || 0) - (s.paidFees || 0)), 0);

  const stats = [
    { label: 'Total Students', value: students.length, icon: 'fa-user-graduate', color: 'bg-blue-500' },
    { label: 'Total Teachers', value: teachers.length, icon: 'fa-chalkboard-teacher', color: 'bg-purple-500' },
    { label: 'Revenue (KES)', value: `Ksh ${totalRevenue.toLocaleString()}`, icon: 'fa-wallet', color: 'bg-green-500' },
    { label: 'Outstanding Fees', value: `Ksh ${pendingFees.toLocaleString()}`, icon: 'fa-exclamation-circle', color: 'bg-orange-500' },
  ];

  // Fixed: Adjusted gender data to only include 'Male' and 'Female' as per types.ts
  const genderData = [
    { name: 'Male', value: students.filter(s => s.gender === 'Male').length },
    { name: 'Female', value: students.filter(s => s.gender === 'Female').length },
  ].filter(d => d.value > 0);

  const COLORS = ['#3b82f6', '#ec4899', '#6366f1'];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
            <div className={`${stat.color} w-14 h-14 rounded-xl flex items-center justify-center text-white mr-5 shadow-lg shadow-gray-200`}>
              <i className={`fas ${stat.icon} text-2xl`}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-xl font-bold text-gray-800">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Enrollment Stats */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h4 className="text-lg font-bold text-gray-800 mb-6">Student Distribution</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            {genderData.map((d, i) => (
              <div key={i} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                <span className="text-xs text-gray-500 font-medium">{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Fees */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <h4 className="text-lg font-bold text-gray-800 mb-6">Recent Fee Transactions</h4>
          <div className="space-y-4">
            {fees.slice(-5).reverse().map((fee) => {
              const student = students.find(s => s.id === fee.studentId);
              return (
                <div key={fee.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold mr-3">
                      {student?.name.charAt(0) || '?'}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{student?.name || 'Deleted Student'}</p>
                      <p className="text-xs text-gray-500">{fee.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-600">+Ksh {fee.amount.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">{fee.method}</p>
                  </div>
                </div>
              );
            })}
            {fees.length === 0 && <p className="text-center text-gray-400 py-10">No transactions recorded yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
