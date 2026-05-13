import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { teamAPI } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

export default function TeamSetup() {
  const [mode, setMode] = useState(null); // 'create' | 'join'
  const [teamName, setTeamName] = useState('');
  const [teamCode, setTeamCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { refreshUser } = useAuth();
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await teamAPI.create({ name: teamName });
      await refreshUser();
      toast.success(`Team "${res.data.team.name}" created! Code: ${res.data.team.code}`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create team');
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await teamAPI.join({ code: teamCode });
      await refreshUser();
      toast.success(`Joined team "${res.data.team.name}"!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to join team');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-10 max-w-2xl mx-auto">
      <div className="mb-8 animate-fade-up">
        <h1 className="font-display text-3xl font-black text-white">Team Setup</h1>
        <p className="text-ink-400 mt-2">Create a new team or join an existing one with a code.</p>
      </div>

      {!mode && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-fade-up">
          <button
            onClick={() => setMode('create')}
            className="glass glass-hover rounded-2xl p-8 text-left group border-2 border-transparent hover:border-acid/30 transition-all duration-200"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">🏗️</div>
            <h2 className="font-display text-xl font-bold text-white mb-2">Create a Team</h2>
            <p className="text-ink-400 text-sm leading-relaxed">
              Start a new team workspace. You'll be assigned as manager and get a shareable team code.
            </p>
            <p className="text-acid text-sm mt-4 font-medium">Create team →</p>
          </button>

          <button
            onClick={() => setMode('join')}
            className="glass glass-hover rounded-2xl p-8 text-left group border-2 border-transparent hover:border-sky-bright/30 transition-all duration-200"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">🔗</div>
            <h2 className="font-display text-xl font-bold text-white mb-2">Join a Team</h2>
            <p className="text-ink-400 text-sm leading-relaxed">
              Got a team code from your manager? Enter it to join your team and start submitting updates.
            </p>
            <p className="text-sky-bright text-sm mt-4 font-medium">Join team →</p>
          </button>
        </div>
      )}

      {mode === 'create' && (
        <div className="glass rounded-2xl p-8 animate-fade-up">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setMode(null)} className="text-ink-400 hover:text-white transition-colors">
              ← Back
            </button>
            <h2 className="font-display text-xl font-bold text-white">Create Team</h2>
          </div>
          <form onSubmit={handleCreate} className="space-y-5">
            <div>
              <label className="block text-sm text-ink-300 mb-2 font-medium">Team Name</label>
              <input
                type="text"
                required
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                placeholder="e.g. Backend Squad, Design Team..."
                className="w-full bg-ink-800 border border-ink-600 rounded-xl px-4 py-3 text-white placeholder-ink-500 focus:outline-none focus:border-acid/60 focus:ring-1 focus:ring-acid/30 transition-all"
              />
            </div>
            <div className="bg-acid/5 border border-acid/20 rounded-xl p-4">
              <p className="text-acid text-sm font-medium mb-1">📋 Note</p>
              <p className="text-ink-300 text-sm">A unique 6-character code will be generated automatically. Share it with your team members to let them join.</p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-acid text-ink-950 font-display font-bold py-3 rounded-xl hover:bg-acid-dim transition-all disabled:opacity-60"
            >
              {loading ? 'Creating...' : 'Create Team →'}
            </button>
          </form>
        </div>
      )}

      {mode === 'join' && (
        <div className="glass rounded-2xl p-8 animate-fade-up">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setMode(null)} className="text-ink-400 hover:text-white transition-colors">
              ← Back
            </button>
            <h2 className="font-display text-xl font-bold text-white">Join Team</h2>
          </div>
          <form onSubmit={handleJoin} className="space-y-5">
            <div>
              <label className="block text-sm text-ink-300 mb-2 font-medium">Team Code</label>
              <input
                type="text"
                required
                value={teamCode}
                onChange={e => setTeamCode(e.target.value.toUpperCase())}
                placeholder="e.g. ABC123"
                maxLength={6}
                className="w-full bg-ink-800 border border-ink-600 rounded-xl px-4 py-3 text-white placeholder-ink-500 focus:outline-none focus:border-sky-bright/60 focus:ring-1 focus:ring-sky-bright/30 transition-all font-mono text-lg tracking-widest text-center uppercase"
              />
              <p className="text-ink-500 text-xs mt-2 text-center">Ask your manager for the 6-character team code</p>
            </div>
            <button
              type="submit"
              disabled={loading || teamCode.length !== 6}
              className="w-full bg-sky-bright text-ink-950 font-display font-bold py-3 rounded-xl hover:bg-sky-dim transition-all disabled:opacity-60"
            >
              {loading ? 'Joining...' : 'Join Team →'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
