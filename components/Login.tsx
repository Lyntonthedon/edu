
import React, { useState } from 'react';
import { db } from '../db';
import { Admin } from '../types';

interface LoginProps {
  onLogin: (user: Admin) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const admins = db.getAdmins();

    if (isRegistering) {
      if (admins.some(a => a.username === username)) {
        setError('Username already exists');
        return;
      }
      // Fixed: Included missing id and role properties
      const newAdmin: Admin = { 
        id: Math.random().toString(36).substr(2, 9),
        username, 
        password, 
        fullName,
        role: 'SuperAdmin'
      };
      db.saveAdmin(newAdmin);
      db.setSession(newAdmin);
      onLogin(newAdmin);
    } else {
      const admin = admins.find(a => a.username === username && a.password === password);
      if (admin) {
        db.setSession(admin);
        onLogin(admin);
      } else {
        setError('Invalid credentials');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-900 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 pb-0 flex justify-center">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl shadow-xl">
            <i className="fas fa-school"></i>
          </div>
        </div>
        
        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800">EduManager Pro</h2>
          <p className="text-gray-500 mt-2">Welcome back! Please enter your details.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-5">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium border border-red-100">
              <i className="fas fa-exclamation-triangle mr-2"></i> {error}
            </div>
          )}
          
          {isRegistering && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                required
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Username</label>
            <input
              required
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input
              required
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5"
          >
            {isRegistering ? 'Create Admin Account' : 'Sign In'}
          </button>

          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm">
              {isRegistering ? 'Already have an account?' : "Don't have an admin account?"}{' '}
              <button
                type="button"
                onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
                className="text-indigo-600 font-bold hover:underline"
              >
                {isRegistering ? 'Login here' : 'Register now'}
              </button>
            </p>
          </div>
        </form>
        
        <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
           <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Offline Enabled System</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
