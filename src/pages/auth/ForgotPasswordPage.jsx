import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-md w-full space-y-6 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center">
        
        {!submitted ? (
          <>
            <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-600 mx-auto flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Reset Your Password</h2>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Enter your registered campus email address and we'll send you a password reset link.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-left pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Campus Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="student@campus.edu"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-500/25 flex items-center justify-center space-x-2 transition-colors"
              >
                <span>Send Reset Instructions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="space-y-4 py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Instructions Sent!</h3>
            <p className="text-xs text-slate-600 max-w-xs mx-auto">
              We have dispatched a password reset link to <strong>{email}</strong>. Check your inbox.
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 text-xs">
          <Link to="/login" className="font-bold text-brand-600 hover:underline">
            ← Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
};
