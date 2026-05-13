import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex w-1/2 bg-ink-900 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-64 h-64 bg-acid/5 rounded-full blur-3xl" />
          <div className="absolute bottom-32 right-10 w-80 h-80 bg-sky-bright/5 rounded-full blur-3xl" />
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c8ff00" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-acid rounded-xl flex items-center justify-center">
              <span className="text-ink-950 font-display font-black text-lg">S</span>
            </div>
            <span className="font-display font-bold text-white text-2xl">StandUp</span>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="font-display text-5xl font-black text-white leading-tight">
              Async stand-ups<br />
              <span className="text-acid">that actually work.</span>
            </h2>
            <p className="text-ink-300 mt-4 text-lg leading-relaxed">
              No more timezone juggling. Log updates when you're ready, not when a calendar says so.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'No meetings', icon: '🚫' },
              { label: 'Track blockers', icon: '⚠️' },
              { label: 'Team visibility', icon: '👁️' }
            ].map(item => (
              <div key={item.label} className="glass rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-ink-300 text-xs font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-ink-500 text-sm">© 2024 StandUp Tool</p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-bold text-white">Sign in</h2>
            <p className="text-ink-400 mt-2">Continue to your team workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-ink-300 mb-2 font-medium">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full bg-ink-800 border border-ink-600 rounded-xl px-4 py-3 text-white placeholder-ink-500 focus:outline-none focus:border-acid/60 focus:ring-1 focus:ring-acid/30 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-ink-300 mb-2 font-medium">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-ink-800 border border-ink-600 rounded-xl px-4 py-3 text-white placeholder-ink-500 focus:outline-none focus:border-acid/60 focus:ring-1 focus:ring-acid/30 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-acid text-ink-950 font-display font-bold py-3 rounded-xl hover:bg-acid-dim transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed mt-2 text-sm tracking-wide"
            >
              {loading ? 'Signing in...' : 'Sign in →'}
            </button>
          </form>

          <p className="text-center text-ink-400 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-acid hover:underline font-medium">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
