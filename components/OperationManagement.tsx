
import React, { useState, useEffect } from 'react';
import { db } from '../db';

const OperationManagement: React.FC = () => {
  const [assets, setAssets] = useState<any[]>([]);
  const [tab, setTab] = useState<'inventory' | 'library'>('inventory');

  useEffect(() => {
    if (tab === 'inventory') {
      setAssets(db.getInventory());
    } else {
      setAssets(db.getLibrary());
    }
  }, [tab]);

  return (
    <div className="space-y-6">
      <div className="bg-white p-2 rounded-2xl shadow-sm border flex max-w-sm">
        <button onClick={() => setTab('inventory')} className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${tab === 'inventory' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800'}`}>Inventory</button>
        <button onClick={() => setTab('library')} className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${tab === 'library' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800'}`}>Library</button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b flex justify-between items-center">
           <h3 className="text-xl font-bold text-slate-800 capitalize">{tab} Registry</h3>
           <button className="bg-slate-900 text-white px-6 py-2 rounded-xl text-sm font-bold">+ Add Item</button>
        </div>
        <div className="p-8">
           <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] text-slate-400 uppercase font-bold tracking-widest border-b">
                   <th className="pb-4">Item Description</th>
                   <th className="pb-4">Category</th>
                   <th className="pb-4">Stock / Count</th>
                   <th className="pb-4">Status / Condition</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                 {assets.map((item: any) => (
                   <tr key={item.id} className="hover:bg-slate-50">
                     <td className="py-4 font-bold text-slate-800">{item.name || item.title}</td>
                     <td className="py-4 text-slate-500">{item.category}</td>
                     <td className="py-4 font-mono text-indigo-600">{item.quantity || item.copies}</td>
                     <td className="py-4 capitalize">
                       <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${item.condition === 'Good' || item.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                         {item.condition || item.status}
                       </span>
                     </td>
                   </tr>
                 ))}
                 {assets.length === 0 ? (
                   <tr>
                     <td colSpan={4} className="py-20 text-center text-slate-400 italic">No records found in {tab}</td>
                   </tr>
                 ) : null}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};

export default OperationManagement;
