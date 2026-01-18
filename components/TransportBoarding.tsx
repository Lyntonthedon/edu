
import React, { useState } from 'react';
import { db } from '../db';

const TransportBoarding: React.FC = () => {
  const [boarding] = useState(db.getBoarding());
  const [transport] = useState(db.getTransport());
  const [tab, setTab] = useState<'transport' | 'boarding'>('transport');

  return (
    <div className="space-y-6">
      <div className="bg-white p-2 rounded-2xl border flex max-w-sm shadow-sm">
         <button onClick={() => setTab('transport')} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'transport' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>Logistics & Routes</button>
         <button onClick={() => setTab('boarding')} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'boarding' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>Dorms & Boarding</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {tab === 'transport' ? (
           <>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm col-span-1">
                 <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">Route Summary</h4>
                 <div className="space-y-4">
                    <div className="p-4 bg-indigo-50 rounded-2xl flex justify-between items-center">
                       <span className="text-xs font-bold text-slate-600">Active Routes</span>
                       <span className="text-xl font-black text-indigo-600">0</span>
                    </div>
                    <p className="text-[10px] text-slate-400 text-center italic">Register vehicles and routes in settings to begin allocation.</p>
                 </div>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm col-span-2 flex flex-col items-center justify-center text-slate-300">
                 <i className="fas fa-bus text-6xl mb-4 opacity-10"></i>
                 <p className="text-sm font-bold">No active transport data.</p>
              </div>
           </>
         ) : (
           <>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm col-span-1">
                 <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">Hostel Capacity</h4>
                 <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-2xl flex justify-between items-center">
                       <span className="text-xs font-bold text-slate-600">Dormitories</span>
                       <span className="text-xl font-black text-green-600">0</span>
                    </div>
                    <p className="text-[10px] text-slate-400 text-center italic">Add dorms to track bed occupancy and meal management.</p>
                 </div>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm col-span-2 flex flex-col items-center justify-center text-slate-300">
                 <i className="fas fa-hotel text-6xl mb-4 opacity-10"></i>
                 <p className="text-sm font-bold">No dormitory allocation records.</p>
              </div>
           </>
         )}
      </div>
    </div>
  );
};

export default TransportBoarding;
