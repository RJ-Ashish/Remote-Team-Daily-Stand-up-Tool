import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { updateAPI } from '../utils/api.js';

const StatCard = ({ label, value, icon, color }) => (
  <div className="glass rounded-2xl p-6 glass-hover transition-all duration-200">
    <div className="flex items-start justify-between mb-4">
      <span className="text-2xl">{icon}</span>
      <span className={`text-xs px-2 py-1 rounded-full font-mono ${color}`}>LIVE</span>
    </div>
    <p className="text-4xl font-display font-black text-white mb-1">{value ?? '—'}</p>
    <p className="text-ink-400 text-sm">{label}</p>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [todayUpdate, setTodayUpdate] = useState(null);
  const [loading, setLoading] = useState(true);

  const hasTeam = !!user?.teamId;
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  useEffect(() => {
    if (!hasTeam) { setLoading(false); return; }
    const fetchData = async () => {
      try {
        const [statsRes, todayRes] = await Promise.all([
          updateAPI.stats(),
          updateAPI.todayUpdate()
        ]);
        setStats(statsRes.data.stats);
        setTodayUpdate(todayRes.data.update);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [hasTeam]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8 animate-fade-up">
        <p className="text-ink-400 text-sm font-mono mb-1">{today}</p>
        <h1 className="font-display text-3xl lg:text-4xl font-black text-white">
          {greeting}, <span className="text-acid">{user?.name?.split(' ')[0]}</span> 👋
        </h1>
        {hasTeam && (
          <p className="text-ink-400 mt-2">
            Team: <span className="text-ink-200 font-medium">{user.teamId?.name}</span>
            <span className="ml-2 text-xs font-mono text-ink-500">
              [{user.teamId?.code}]
            </span>
          </p>
        )}
      </div>

      {/* No team state */}
      {!hasTeam && (
        <div className="glass rounded-2xl p-10 text-center animate-fade-up border border-acid/20">
          <div className="text-6xl mb-4">🏗️</div>
          <h2 className="font-display text-2xl font-bold text-white mb-2">You're not in a team yet</h2>
          <p className="text-ink-400 mb-6">Create a new team or join an existing one to start submitting stand-ups.</p>
          <Link
            to="/team-setup"
            className="inline-block bg-acid text-ink-950 font-display font-bold px-8 py-3 rounded-xl hover:bg-acid-dim transition-all"
          >
            Set up your team →
          </Link>
        </div>
      )}

      {/* Stats */}
      {hasTeam && !loading && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-up">
            <StatCard
              label="Updates today"
              value={stats?.todayUpdates}
              icon="📅"
              color="bg-acid/10 text-acid"
            />
            <StatCard
              label="Updates this week"
              value={stats?.weekUpdates}
              icon="📈"
              color="bg-sky-bright/10 text-sky-bright"
            />
            <StatCard
              label="Active blockers"
              value={stats?.activeBlockers}
              icon="🚧"
              color={stats?.activeBlockers > 0 ? "bg-coral/10 text-coral" : "bg-acid/10 text-acid"}
            />
          </div>

          {/* Today's update status */}
          <div className="glass rounded-2xl p-6 mb-6 animate-fade-up">
            <h2 className="font-display text-lg font-bold text-white mb-4">Today's Update</h2>
            {todayUpdate ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-acid mb-4">
                  <span>✅</span>
                  <span className="text-sm font-medium">You've submitted your stand-up for today</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Yesterday', value: todayUpdate.yesterday, icon: '⬅️' },
                    { label: 'Today', value: todayUpdate.today, icon: '➡️' },
                    { label: 'Blockers', value: todayUpdate.blockers || 'None', icon: '🚧', isBlocker: todayUpdate.hasBlocker }
                  ].map(item => (
                    <div key={item.label} className={`p-4 rounded-xl border ${item.isBlocker ? 'border-coral/30 bg-coral/5' : 'border-ink-600 bg-ink-800/50'}`}>
                      <p className="text-xs text-ink-400 uppercase tracking-wider mb-2">{item.icon} {item.label}</p>
                      <p className="text-ink-200 text-sm leading-relaxed">{item.value}</p>
                    </div>
                  ))}
                </div>
                <Link to="/submit" className="inline-block text-sm text-ink-400 hover:text-acid transition-colors mt-2">
                  ✏️ Edit today's update
                </Link>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-ink-400 mb-4">You haven't submitted your stand-up yet today.</p>
                <Link
                  to="/submit"
                  className="inline-block bg-acid text-ink-950 font-display font-bold px-6 py-2.5 rounded-xl hover:bg-acid-dim transition-all text-sm"
                >
                  Submit now →
                </Link>
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-up">
            <Link to="/feed" className="glass glass-hover rounded-2xl p-6 flex items-center gap-4 group">
              <div className="w-12 h-12 bg-sky-bright/10 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">📋</div>
              <div>
                <p className="font-display font-bold text-white">Team Feed</p>
                <p className="text-ink-400 text-sm">See all team updates</p>
              </div>
            </Link>
            <Link to="/history" className="glass glass-hover rounded-2xl p-6 flex items-center gap-4 group">
              <div className="w-12 h-12 bg-acid/10 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">🕒</div>
              <div>
                <p className="font-display font-bold text-white">My History</p>
                <p className="text-ink-400 text-sm">View past updates</p>
              </div>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
