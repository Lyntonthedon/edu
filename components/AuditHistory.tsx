
import React from 'react';
import { db } from '../db';

const AuditHistory: React.FC = () => {
  const logs = db.getAuditLogs();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight">System Audit Logs</h3>
          <p className="text-sm text-slate-500">Traceable history of all administrative actions and data modifications.</p>
        </div>
        <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
          {logs.length} Entries Recorded
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5">User</th>
                <th className="px-8 py-5">Action Performed</th>
                <th className="px-8 py-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-700">
                        {new Date(log.timestamp).toLocaleDateString()}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs mr-3">
                        {log.user.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-semibold text-slate-800">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center">
                      <i className="fas fa-dot-circle text-indigo-400 mr-3 text-[8px]"></i>
                      <span className="text-sm text-slate-600">{log.action}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">
                      Success
                    </span>
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center text-slate-400 italic">
                    <div className="flex flex-col items-center">
                      <i className="fas fa-history text-4xl mb-4 text-slate-200"></i>
                      <p>No system logs found yet. Actions will appear here as they happen.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex items-start">
        <i className="fas fa-shield-alt text-amber-500 mt-1 mr-4 text-xl"></i>
        <div>
          <h4 className="text-sm font-bold text-amber-900">Data Integrity Note</h4>
          <p className="text-xs text-amber-700 mt-1">
            Audit logs are immutable and stored locally. For security compliance, ensure you perform regular backups via the <b>System Settings</b> module.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuditHistory;
