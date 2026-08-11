import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, Lock, Mail, ArrowRight, ShieldCheck, UserCheck, GraduationCap } from 'lucide-react';

export const LoginPage = () => {
  const { login, switchRole } = useAuth();
  const [email, setEmail] = useState('aarav.sharma@campus.edu');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (res.success) {
      const role = res.user.role;
      if (role === 'student') navigate('/student/dashboard');
      else if (role === 'organizer') navigate('/organizer/dashboard');
      else if (role === 'admin') navigate('/admin/dashboard');
    } else {
      setError(res.message);
    }
  };

  const quickDemoLogin = (demoRole) => {
    switchRole(demoRole);
    if (demoRole === 'student') navigate('/student/dashboard');
    else if (demoRole === 'organizer') navigate('/organizer/dashboard');
    else if (demoRole === 'admin') navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white mx-auto flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Sign In to Campus Portal
          </h2>
          <p className="text-xs text-slate-500">
            Select your role or enter credentials to access your dashboard
          </p>
        </div>

        {/* Demo Quick Logins */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
            One-Click Demo Account Login
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => quickDemoLogin('student')}
              className="p-2.5 rounded-xl bg-white hover:bg-brand-50 border border-slate-200 text-xs font-bold text-slate-700 flex flex-col items-center space-y-1 transition-colors"
            >
              <GraduationCap className="w-4 h-4 text-brand-600" />
              <span>Student</span>
            </button>
            <button
              onClick={() => quickDemoLogin('organizer')}
              className="p-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 text-xs font-bold text-slate-700 flex flex-col items-center space-y-1 transition-colors"
            >
              <UserCheck className="w-4 h-4 text-amber-600" />
              <span>Organizer</span>
            </button>
            <button
              onClick={() => quickDemoLogin('admin')}
              className="p-2.5 rounded-xl bg-white hover:bg-purple-50 border border-slate-200 text-xs font-bold text-slate-700 flex flex-col items-center space-y-1 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-purple-600" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl">
            {error}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Campus Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                placeholder="student@campus.edu"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-slate-700">Password</label>
              <Link to="/forgot-password" className="text-[11px] font-semibold text-brand-600 hover:underline">
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-500/25 flex items-center justify-center space-x-2 transition-colors"
          >
            <span>Log In</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 border-t border-slate-100 pt-4">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-brand-600 hover:underline">
            Sign up now
          </Link>
        </div>

      </div>
    </div>
  );
};
