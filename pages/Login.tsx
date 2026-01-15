
import React, { useState } from 'react';
import { ADMIN_CREDENTIALS } from '../constants';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      onLogin({ username, role: 'admin' });
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[#112240] p-10 rounded-3xl border border-[#1e293b] shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold serif text-[#cdad7d] mb-2">دخول المشرف</h1>
          <p className="text-slate-400">يرجى إدخال بيانات الاعتماد للوصول للوحة التحكم</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">اسم المستخدم</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">كلمة المرور</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none transition-colors"
              required
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center font-medium">{error}</p>}

          <button 
            type="submit"
            className="w-full py-4 bg-[#cdad7d] text-[#0a192f] rounded-xl font-bold text-lg hover:bg-[#b89b6e] transition-colors shadow-lg shadow-[#cdad7d]/10"
          >
            دخول
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
