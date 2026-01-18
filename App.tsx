
import React, { useState, useEffect } from 'react';
import { db } from './db';
import { Admin, View, SchoolProfile } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StudentManagement from './components/StudentManagement';
import TeacherManagement from './components/TeacherManagement';
import FeeManagement from './components/FeeManagement';
import AcademicManagement from './components/AcademicManagement';
import LibraryManagement from './components/LibraryManagement';
import InventoryManagement from './components/InventoryManagement';
import TransportBoarding from './components/TransportBoarding';
import DisciplineManagement from './components/DisciplineManagement';
import SystemSettings from './components/SystemSettings';
import AuditHistory from './components/AuditHistory';
import ClassManagement from './components/ClassManagement';
import HelpPage from './components/HelpPage';
import PerformanceAnalytics from './components/PerformanceAnalytics';

const App: React.FC = () => {
  const [user, setUser] = useState<Admin | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [profile, setProfile] = useState<SchoolProfile>(db.getProfile());

  useEffect(() => {
    const session = db.getSession();
    if (session) setUser(session);
  }, []);

  if (!user) return <Login onLogin={setUser} />;

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'students': return <StudentManagement />;
      case 'teachers': return <TeacherManagement />;
      case 'classes': return <ClassManagement />;
      case 'finance': return <FeeManagement />;
      case 'academics': return <AcademicManagement />; 
      case 'library': return <LibraryManagement />;
      case 'inventory': return <InventoryManagement />;
      case 'transport':
      case 'boarding': return <TransportBoarding />;
      case 'discipline': return <DisciplineManagement />;
      case 'settings': return <SystemSettings onUpdate={setProfile} />;
      case 'audit': return <AuditHistory />;
      case 'help': return <HelpPage />;
      default: return <Dashboard />;
    }
  };

  const menuGroups = [
    {
      title: 'CORE ADMINISTRATION',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-line' },
        { id: 'classes', label: 'Classes & Streams', icon: 'fa-school' },
        { id: 'students', label: 'Learner Registry', icon: 'fa-user-graduate' },
        { id: 'teachers', label: 'Staff Management', icon: 'fa-user-tie' },
      ]
    },
    {
      title: 'ACADEMICS & FINANCE',
      items: [
        { id: 'academics', label: 'Progress Tracking', icon: 'fa-book-open' },
        { id: 'finance', label: 'Fees & Finance', icon: 'fa-money-bill-wave' },
        { id: 'library', label: 'Library Ops', icon: 'fa-book' },
      ]
    },
    {
      title: 'SYSTEM',
      items: [
        { id: 'settings', label: 'School Settings', icon: 'fa-cogs' },
        { id: 'audit', label: 'Audit Trail', icon: 'fa-history' },
        { id: 'help', label: 'Support & Help', icon: 'fa-question-circle' },
      ]
    }
  ];

  return (
    <div className="h-screen flex flex-col bg-slate-100 overflow-hidden select-none border-4 border-slate-900 shadow-2xl">
      <div className="h-8 bg-slate-950 flex items-center justify-between px-4 app-region-drag">
        <div className="flex items-center space-x-2">
          <i className="fas fa-shield-halved text-indigo-400 text-xs"></i>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">EduManager Pro — Desktop Edition</span>
        </div>
        <div className="flex items-center space-x-4">
           <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black text-green-500 uppercase">Local Database Active</span>
           </div>
        </div>
      </div>

      <div className="flex-1 flex min-w-0 overflow-hidden">
        <aside className={`bg-slate-900 text-white flex flex-col transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
          <div className="h-16 bg-slate-950 flex items-center px-5 shrink-0">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
               <i className="fas fa-graduation-cap text-sm"></i>
            </div>
            {isSidebarOpen && <span className="ml-3 font-bold text-sm tracking-tight">EDU<span className="text-indigo-400">MANAGER</span></span>}
          </div>

          <nav className="flex-1 py-4 px-3 space-y-6 overflow-y-auto custom-scrollbar">
            {menuGroups.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1">
                {isSidebarOpen && <p className="px-3 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">{group.title}</p>}
                {group.items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id as View)}
                    className={`w-full flex items-center p-2.5 rounded-lg transition-all ${currentView === item.id ? 'bg-indigo-600 shadow-lg text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}
                  >
                    <i className={`fas ${item.icon} w-5 text-center`}></i>
                    {isSidebarOpen && <span className="ml-3 text-xs font-bold">{item.label}</span>}
                  </button>
                ))}
              </div>
            ))}
          </nav>
          
          {isSidebarOpen && (
            <div className="p-4 border-t border-white/5">
              <div className="bg-white/5 p-3 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-slate-500 font-bold uppercase">System User</p>
                  <p className="text-[11px] font-bold text-slate-300 truncate w-32">{user.fullName}</p>
                </div>
                <button onClick={() => { db.setSession(null); window.location.reload(); }} className="text-slate-500 hover:text-red-400 transition-colors">
                  <i className="fas fa-sign-out-alt"></i>
                </button>
              </div>
            </div>
          )}
        </aside>

        <main className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white border-b px-8 flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center">
              <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="mr-6 text-slate-400 hover:text-indigo-600 transition-colors"><i className="fas fa-bars"></i></button>
              <div className="flex flex-col">
                <h1 className="text-sm font-black text-slate-800 uppercase tracking-widest leading-none mb-1">{profile.name}</h1>
                <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">{currentView}</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-slate-400 text-xs font-mono bg-slate-50 px-3 py-1.5 rounded-lg border">
                <i className="fas fa-calendar-day mr-2 text-indigo-400"></i>
                {new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}
              </div>
            </div>
          </header>
          <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
