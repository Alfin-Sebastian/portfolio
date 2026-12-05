import React, { useState } from 'react';
import { Lock, Eye, EyeOff, X, KeyRound, AlertCircle, Mail, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { usePortfolio } from '../context/PortfolioContext';

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }) {
  const { login, resetPasswordEmail } = usePortfolio();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [resetMsg, setResetMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both your admin email and password.');
      return;
    }

    setSubmitting(true);
    setError('');
    setResetMsg('');

    const result = await login(email, password);
    setSubmitting(false);

    if (result.success) {
      setPassword('');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#00F0FF', '#10B981', '#8B5CF6']
      });
      onLoginSuccess();
      onClose();
    } else {
      setError(result.error || 'Authentication failed.');
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setError('Enter your admin email address first to receive a password reset link.');
      return;
    }
    setError('');
    const res = await resetPasswordEmail(email);
    if (res.success) {
      setResetMsg(`Password reset email sent to ${email.trim()}.`);
    } else {
      setError(res.error || 'Could not send reset email.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="keep-dark w-full max-w-md rounded-3xl bg-[#0B0F1A] border border-cyan-500/40 p-6 sm:p-8 space-y-6 shadow-2xl relative text-slate-100">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white transition-colors"
          aria-label="Close admin login"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 text-center">
          <div className="w-12 h-12 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center mx-auto text-cyan-400 shadow-lg shadow-cyan-500/20">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Admin Sign In
          </h3>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Authenticated via Firebase Auth. Sign in with your authorized admin account to manage portfolio content.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin Email</span>
            </label>
            <input
              type="email"
              autoFocus
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
                setResetMsg('');
              }}
              placeholder="admin@example.com"
              className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none transition-colors font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-slate-300">Password</label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter your password..."
                className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none transition-colors pr-10 font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-mono flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {resetMsg && (
            <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{resetMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition-all disabled:opacity-60"
          >
            <KeyRound className="w-4 h-4" />
            <span>{submitting ? 'Signing in...' : 'Sign In to Admin CMS'}</span>
          </button>
        </form>

        <div className="pt-2 border-t border-white/10 text-center text-[11px] font-mono text-slate-500">
          Shortcut: <kbd className="px-1.5 py-0.5 rounded bg-dark-850 text-cyan-300 border border-white/10">Ctrl+Shift+A</kbd> or type <code className="text-cyan-300">admin</code> in CLI.
        </div>

      </div>
    </div>
  );
}
