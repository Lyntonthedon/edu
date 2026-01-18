
import React, { useState } from 'react';
import { db } from '../db';
import { LibraryBook } from '../types';

const LibraryManagement: React.FC = () => {
  const [books, setBooks] = useState<LibraryBook[]>(db.getLibrary());
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Partial<LibraryBook>>({});

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const book: LibraryBook = {
      id: Math.random().toString(36).substr(2, 9),
      isbn: formData.isbn || '',
      title: formData.title || '',
      author: formData.author || '',
      category: formData.category || 'General',
      status: 'Available',
      copies: formData.copies || 1
    };
    db.saveBook(book);
    setBooks(db.getLibrary());
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-8 rounded-3xl text-white flex justify-between items-center overflow-hidden relative">
         <div className="relative z-10">
            <h2 className="text-2xl font-black">Library Resource Center</h2>
            <p className="text-slate-400 text-sm mt-1">Catalog, track issues, and manage educational literature.</p>
         </div>
         <button onClick={() => setShowModal(true)} className="bg-indigo-600 px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 relative z-10 transition-all">
            <i className="fas fa-plus mr-2"></i> Register New Book
         </button>
         <i className="fas fa-book absolute -right-4 -bottom-4 text-9xl text-white/5 rotate-12"></i>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {books.map(b => (
           <div key={b.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-12 bg-indigo-50 text-indigo-600 flex items-center justify-center rounded-lg mb-4">
                 <i className="fas fa-book-open"></i>
              </div>
              <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{b.title}</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{b.author}</p>
              <div className="mt-4 flex justify-between items-center">
                 <span className="px-2 py-1 bg-green-100 text-green-700 text-[9px] font-black rounded uppercase">{b.status}</span>
                 <span className="text-[10px] font-bold text-slate-500">ISBN: {b.isbn}</span>
              </div>
           </div>
         ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl overflow-hidden">
              <div className="p-8 border-b bg-slate-50 flex justify-between items-center">
                 <h3 className="text-lg font-black text-slate-800">Book Registration</h3>
                 <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times"></i></button>
              </div>
              <form onSubmit={handleSave} className="p-8 space-y-4">
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase">ISBN / Local ID</label>
                    <input required className="w-full p-3 border rounded-xl" value={formData.isbn || ''} onChange={e => setFormData({...formData, isbn: e.target.value})} />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase">Book Title</label>
                    <input required className="w-full p-3 border rounded-xl" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase">Author</label>
                    <input required className="w-full p-3 border rounded-xl" value={formData.author || ''} onChange={e => setFormData({...formData, author: e.target.value})} />
                 </div>
                 <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold mt-4 shadow-xl shadow-indigo-200">Add to Catalog</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default LibraryManagement;
