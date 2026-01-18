
import React, { useState } from 'react';
import { db } from '../db';
import { InventoryItem } from '../types';

const InventoryManagement: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>(db.getInventory());
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    condition: 'Good',
    quantity: 1
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const item: InventoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || '',
      barcode: formData.barcode || '',
      category: formData.category || 'General',
      quantity: formData.quantity || 1,
      condition: formData.condition as any,
      location: formData.location || 'Store A'
    };
    db.saveInventory(item);
    setItems(db.getInventory());
    setShowModal(false);
    setFormData({ condition: 'Good', quantity: 1 });
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-8 rounded-3xl text-white flex justify-between items-center shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-black">Equipment & Assets</h2>
          <p className="text-slate-400 text-sm mt-1">Track school property, stationery, and maintenance schedules.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)} 
          className="bg-indigo-600 px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all relative z-10"
        >
          <i className="fas fa-plus mr-2"></i> Register Asset
        </button>
        <i className="fas fa-boxes absolute -right-4 -bottom-4 text-9xl text-white/5 rotate-12"></i>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-[10px] text-slate-400 uppercase font-black tracking-widest border-b">
              <th className="px-8 py-4">Asset Name</th>
              <th className="px-8 py-4">Category</th>
              <th className="px-8 py-4">Location</th>
              <th className="px-8 py-4">Quantity</th>
              <th className="px-8 py-4 text-right">Condition</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 mr-3">
                      <i className="fas fa-box text-xs"></i>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{item.name}</p>
                      <p className="text-[9px] text-slate-400 font-mono">{item.barcode || 'NO-BARCODE'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-4 text-xs font-bold text-slate-500">{item.category}</td>
                <td className="px-8 py-4 text-xs text-slate-600">{item.location}</td>
                <td className="px-8 py-4 text-sm font-mono font-bold text-indigo-600">{item.quantity}</td>
                <td className="px-8 py-4 text-right">
                  <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase ${
                    item.condition === 'Good' ? 'bg-green-100 text-green-700' : 
                    item.condition === 'Fair' ? 'bg-amber-100 text-amber-700' : 
                    'bg-red-100 text-red-700'
                  }`}>
                    {item.condition}
                  </span>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="py-20 text-center text-slate-300 italic">No inventory items recorded.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-8 border-b bg-slate-50 flex justify-between items-center">
              <h3 className="text-lg font-black text-slate-800">New Asset Entry</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase">Item Name</label>
                <input required className="w-full p-3 border rounded-xl" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase">Category</label>
                  <select className="w-full p-3 border rounded-xl bg-white" value={formData.category || 'General'} onChange={e => setFormData({...formData, category: e.target.value})}>
                    <option value="Stationery">Stationery</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Lab Equipment">Lab Equipment</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase">Quantity</label>
                  <input type="number" required className="w-full p-3 border rounded-xl" value={formData.quantity || 1} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase">Condition</label>
                <div className="flex gap-2">
                  {['Good', 'Fair', 'Poor'].map(c => (
                    <button 
                      key={c}
                      type="button"
                      onClick={() => setFormData({...formData, condition: c as any})}
                      className={`flex-1 py-2 rounded-xl border text-[10px] font-black uppercase transition-all ${formData.condition === c ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-400 border-slate-200'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold mt-4 shadow-xl shadow-indigo-200">Register Item</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;
