
import React, { useState, useRef } from 'react';
import { db } from '../db';
import { SchoolProfile, Admin } from '../types';

interface Props { onUpdate: (p: SchoolProfile) => void; }

const SystemSettings: React.FC<Props> = ({ onUpdate }) => {
  const [profile, setProfile] = useState<SchoolProfile>(db.getProfile());
  const [admins, setAdmins] = useState<Admin[]>(db.getAdmins());
  const [currentUser] = useState<Admin | null>(db.getSession());
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [newAdmin, setNewAdmin] = useState<Partial<Admin>>({ role: 'Teacher' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    db.saveProfile(profile);
    onUpdate(profile);
    alert('School Profile Updated Successfully');
  };

  const handleAddAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdmin.username || !newAdmin.fullName || !newAdmin.password) return;
    
    const admin: Admin = {
      id: Math.random().toString(36).substr(2, 9),
      username: newAdmin.username,
      fullName: newAdmin.fullName,
      password: newAdmin.password,
      role: newAdmin.role as any || 'Teacher'
    };

    db.saveAdmin(admin);
    setAdmins(db.getAdmins());
    setShowAdminModal(false);
    setNewAdmin({ role: 'Teacher' });
  };

  const handleDeleteAdmin = (id: string) => {
    if (id === currentUser?.id) {
      alert("You cannot delete your own account.");
      return;
    }
    if (confirm('Are you sure you want to remove this administrator? They will lose all access immediately.')) {
      db.deleteAdmin(id);
      setAdmins(db.getAdmins());
    }
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (db.restore(content)) {
        alert('System restored successfully! The application will now reload.');
        window.location.reload();
      } else {
        alert('Failed to restore. Please ensure you are using a valid backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* App Header Status */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-3xl p-10 text-white shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tight">System Core Configuration</h2>
          <p className="text-indigo-200 mt-2">Manage your local database, school identity, and user access levels.</p>
        </div>
        <div className="relative z-10 text-right">
          <div className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-1">Database State</div>
          <div className="bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-1 rounded-lg font-bold text-sm inline-flex items-center">
            <i className="fas fa-check-circle mr-2"></i> Synced & Secure
          </div>
        </div>
        <i className="fas fa-server absolute -bottom-10 -right-10 text-[180px] text-white/5 rotate-12"></i>
      </div>

      {/* User Access Control Section */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b flex justify-between items-center bg-slate-50">
           <div>
              <h3 className="text-xl font-bold text-slate-800">User Access Control</h3>
              <p className="text-sm text-slate-500">Manage administrative staff accounts and roles for this desktop installation.</p>
           </div>
           <button onClick={() => setShowAdminModal(true)} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 flex items-center">
              <i className="fas fa-user-plus mr-2"></i> Add New User
           </button>
        </div>
        <div className="overflow-x-auto">
           <table className="w-full text-left">
              <thead>
                 <tr className="bg-white border-b text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                    <th className="px-8 py-4">Full Name</th>
                    <th className="px-8 py-4">Username</th>
                    <th className="px-8 py-4">System Role</th>
                    <th className="px-8 py-4 text-right">Action</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                 {admins.map(admin => (
                    <tr key={admin.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-8 py-4">
                          <div className="flex items-center">
                             <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs mr-3">{admin.fullName.charAt(0)}</div>
                             <span className="font-bold text-slate-700 text-sm">{admin.fullName}</span>
                          </div>
                       </td>
                       <td className="px-8 py-4 text-sm font-mono text-slate-500">{admin.username}</td>
                       <td className="px-8 py-4">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${admin.role === 'SuperAdmin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>{admin.role}</span>
                       </td>
                       <td className="px-8 py-4 text-right">
                          <button 
                            onClick={() => handleDeleteAdmin(admin.id)}
                            className="text-slate-300 hover:text-red-500 p-2 transition-colors"
                            title="Delete User"
                          >
                             <i className="fas fa-trash-alt"></i>
                          </button>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </section>

      {/* School Profile Section */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 px-8 py-6">
           <h3 className="text-xl font-bold text-white">School Profile Configuration</h3>
           <p className="text-slate-400 text-sm">Official identity used on report cards and finance receipts.</p>
        </div>
        <form onSubmit={handleSaveProfile} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase">School Name</label>
              <input type="text" className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase">NEMIS Code</label>
              <input type="text" className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={profile.nemisCode} onChange={e => setProfile({...profile, nemisCode: e.target.value})} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase">School Motto</label>
            <input type="text" className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={profile.motto} onChange={e => setProfile({...profile, motto: e.target.value})} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Contact Email</label>
              <input type="email" className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Phone Number</label>
              <input type="text" className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase">Location Address</label>
            <textarea className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" rows={3} value={profile.address} onChange={e => setProfile({...profile, address: e.target.value})}></textarea>
          </div>
          <div className="pt-6 border-t flex justify-end">
            <button type="submit" className="bg-indigo-600 text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">Update Official Profile</button>
          </div>
        </form>
      </section>

      {/* Maintenance Section */}
      <section className="bg-slate-50 rounded-3xl border border-slate-200 p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="space-y-3">
            <h4 className="font-bold text-slate-800">Database Backup</h4>
            <p className="text-sm text-slate-500">Export your data to a secure external drive or cloud storage.</p>
            <button onClick={() => db.backup()} className="px-6 py-3 bg-white border border-slate-300 rounded-xl font-bold text-slate-700 hover:bg-slate-100 transition-all w-full flex items-center justify-center">
              <i className="fas fa-file-export mr-2"></i> Export Database (.json)
            </button>
         </div>
         <div className="space-y-3">
            <h4 className="font-bold text-slate-800">Emergency Restore</h4>
            <p className="text-sm text-slate-500">Recover your data from a previously exported backup file.</p>
            <input type="file" accept=".json" ref={fileInputRef} className="hidden" onChange={handleRestore} />
            <button onClick={() => fileInputRef.current?.click()} className="px-6 py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-all w-full flex items-center justify-center">
              <i className="fas fa-file-import mr-2"></i> Import Recovery File
            </button>
         </div>
      </section>

      {/* Admin User Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
           <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-8 border-b bg-slate-50 flex justify-between items-center">
                 <h3 className="text-xl font-bold text-slate-800">Create Access Account</h3>
                 <button onClick={() => setShowAdminModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors"><i className="fas fa-times text-xl"></i></button>
              </div>
              <form onSubmit={handleAddAdmin} className="p-8 space-y-5">
                 <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Full Legal Name</label>
                    <input required type="text" className="w-full p-3 border rounded-xl" value={newAdmin.fullName || ''} onChange={e => setNewAdmin({...newAdmin, fullName: e.target.value})} placeholder="e.g. Mary Jane" />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">System Username</label>
                    <input required type="text" className="w-full p-3 border rounded-xl font-mono" value={newAdmin.username || ''} onChange={e => setNewAdmin({...newAdmin, username: e.target.value})} placeholder="mary_j" />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Access Password</label>
                    <input required type="password" minLength={4} className="w-full p-3 border rounded-xl" value={newAdmin.password || ''} onChange={e => setNewAdmin({...newAdmin, password: e.target.value})} placeholder="••••••••" />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Assigned Role</label>
                    <select required className="w-full p-3 border rounded-xl bg-white" value={newAdmin.role} onChange={e => setNewAdmin({...newAdmin, role: e.target.value as any})}>
                       <option value="Teacher">Teacher</option>
                       <option value="Accountant">Accountant</option>
                       <option value="Registrar">Registrar</option>
                       <option value="SuperAdmin">SuperAdmin</option>
                    </select>
                 </div>
                 <div className="pt-4 flex gap-4">
                    <button type="button" onClick={() => setShowAdminModal(false)} className="flex-1 py-4 border-2 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                    <button type="submit" className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100">Create User</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default SystemSettings;
