
import React from 'react';

const HelpPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 py-10">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white text-3xl mx-auto shadow-xl shadow-indigo-200">
           <i className="fas fa-headset"></i>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">System Support & Help</h2>
        <p className="text-slate-500 max-w-lg mx-auto">Having trouble with Class allocations or Fee statements? Our technical support team is available 24/7 to assist you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border-2 border-indigo-50 shadow-sm relative overflow-hidden group">
           <div className="relative z-10">
              <h4 className="text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-2">Direct Contact</h4>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">WhatsApp / Call Support</h3>
              <div className="flex items-center space-x-4 p-4 bg-indigo-50 rounded-2xl">
                 <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-xl">
                    <i className="fab fa-whatsapp"></i>
                 </div>
                 <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">Customer Care</p>
                    <p className="text-xl font-black text-indigo-700">+254702319387</p>
                 </div>
              </div>
              <p className="mt-6 text-sm text-slate-500 leading-relaxed italic">"Excellence in educational management starts with professional support. Reach out for any system bugs or feature requests."</p>
           </div>
           <i className="fas fa-phone absolute -bottom-10 -right-10 text-9xl text-slate-50 opacity-10 rotate-12 group-hover:rotate-0 transition-transform"></i>
        </div>

        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
           <h4 className="text-indigo-400 font-black text-[10px] uppercase tracking-widest mb-2">Documentation</h4>
           <h3 className="text-2xl font-bold mb-6">Common Tasks</h3>
           <div className="space-y-4">
              {[
                { icon: 'fa-school', title: 'Registering a Stream', text: 'Go to Class Registry and define grades first.' },
                { icon: 'fa-user-plus', title: 'Learner Admission', text: 'Select a class before entering student details.' },
                { icon: 'fa-money-bill-wave', title: 'Fee Collection', text: 'Filter by "Has Balance" to find debtors quickly.' },
                { icon: 'fa-database', title: 'Database Backup', text: 'Export a JSON file weekly for safety.' }
              ].map((item, idx) => (
                <div key={idx} className="flex space-x-4 items-start p-3 hover:bg-white/5 rounded-2xl transition-all cursor-default">
                   <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                      <i className={`fas ${item.icon} text-xs`}></i>
                   </div>
                   <div>
                      <h5 className="font-bold text-sm">{item.title}</h5>
                      <p className="text-[11px] text-slate-400">{item.text}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="p-8 bg-amber-50 rounded-3xl border border-amber-100 flex items-center justify-between">
         <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center text-xl animate-pulse">
               <i className="fas fa-shield-alt"></i>
            </div>
            <div>
               <h4 className="font-bold text-amber-900">Offline Security Protocol</h4>
               <p className="text-xs text-amber-700">All data is stored locally. If you delete your browser cache, all data will be lost unless you have a backup.</p>
            </div>
         </div>
         <button onClick={() => window.print()} className="bg-white px-6 py-2 rounded-xl text-xs font-bold shadow-sm hover:shadow-md transition-all">Print Guide</button>
      </div>
    </div>
  );
};

export default HelpPage;
