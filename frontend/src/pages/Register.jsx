import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'member' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.role);
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-fade-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-acid rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-ink-950 font-display font-black text-2xl">S</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-white">Create account</h2>
          <p className="text-ink-400 mt-2">Join your remote team workspace</p>
        </div>

        <div className="glass rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-ink-300 mb-2 font-medium">Full name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Rahul Sharma"
                className="w-full bg-ink-800 border border-ink-600 rounded-xl px-4 py-3 text-white placeholder-ink-500 focus:outline-none focus:border-acid/60 focus:ring-1 focus:ring-acid/30 transition-all"
              />
            </div>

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
                placeholder="Min. 6 characters"
                className="w-full bg-ink-800 border border-ink-600 rounded-xl px-4 py-3 text-white placeholder-ink-500 focus:outline-none focus:border-acid/60 focus:ring-1 focus:ring-acid/30 transition-all"
              />
            </div>

            {/* Role selection */}
            <div>
              <label className="block text-sm text-ink-300 mb-3 font-medium">I am a...</label>
              <div className="grid grid-cols-2 gap-3">
                {['member', 'manager'].map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setForm({ ...form, role: r })}
                    className={`py-3 rounded-xl border text-sm font-medium transition-all duration-200 capitalize
                      ${form.role === r
                        ? 'border-acid bg-acid/10 text-acid'
                        : 'border-ink-600 text-ink-400 hover:border-ink-400'
                      }`}
                  >
                    {r === 'member' ? '👤 Team Member' : '👔 Manager'}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-acid text-ink-950 font-display font-bold py-3 rounded-xl hover:bg-acid-dim transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed text-sm tracking-wide"
            >
              {loading ? 'Creating account...' : 'Create account →'}
            </button>
          </form>
        </div>

        <p className="text-center text-ink-400 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-acid hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
