import React, { useEffect, useState } from 'react';
import { updateAPI } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const UpdateCard = ({ update }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      className={`glass glass-hover rounded-xl p-5 transition-all duration-200 cursor-pointer
        ${update.hasBlocker ? 'border border-coral/30 blocker-glow' : ''}`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-acid/30 to-sky-bright/30 flex items-center justify-center border border-ink-600 flex-shrink-0">
            <span className="text-white font-display font-bold text-sm">
              {update.userId?.name?.charAt(0)?.toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-white font-medium text-sm">{update.userId?.name}</p>
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                update.userId?.role === 'manager'
                  ? 'bg-acid/10 text-acid'
                  : 'bg-sky-bright/10 text-sky-bright'
              }`}>
                {update.userId?.role}
              </span>
              {update.hasBlocker && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-coral/10 text-coral border border-coral/20">
                  🚧 Blocker
                </span>
              )}
            </div>
          </div>
        </div>
        <span className="text-ink-500 text-xs">{expanded ? '▲' : '▼'}</span>
      </div>

      {/* Preview */}
      {!expanded && (
        <p className="text-ink-400 text-sm truncate pl-12">
          Today: {update.today}
        </p>
      )}

      {/* Expanded */}
      {expanded && (
        <div className="pl-12 space-y-3 mt-3 animate-slide-in">
          <div>
            <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">⬅️ Yesterday</p>
            <p className="text-ink-200 text-sm leading-relaxed">{update.yesterday}</p>
          </div>
          <div>
            <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">➡️ Today</p>
            <p className="text-ink-200 text-sm leading-relaxed">{update.today}</p>
          </div>
          {update.blockers && (
            <div className={`p-3 rounded-lg ${update.hasBlocker ? 'bg-coral/10 border border-coral/20' : 'bg-ink-800'}`}>
              <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">🚧 Blockers</p>
              <p className={`text-sm leading-relaxed ${update.hasBlocker ? 'text-coral' : 'text-ink-400'}`}>
                {update.blockers || 'None'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default function TeamFeed() {
  const [feed, setFeed] = useState({});
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(7);
  const [total, setTotal] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    const fetchFeed = async () => {
      setLoading(true);
      try {
        const res = await updateAPI.teamFeed(days);
        setFeed(res.data.updates);
        setTotal(res.data.total);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeed();
  }, [days]);

  const dates = Object.keys(feed).sort((a, b) => new Date(b) - new Date(a));
  const blockerCount = Object.values(feed).flat().filter(u => u.hasBlocker).length;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (dateStr === today) return 'Today';
    if (dateStr === yesterday) return 'Yesterday';
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  return (
    <div className="p-6 lg:p-10 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 animate-fade-up">
        <div>
          <h1 className="font-display text-3xl font-black text-white">Team Feed</h1>
          <p className="text-ink-400 mt-1">
            {user?.teamId?.name} · {total} updates
            {blockerCount > 0 && (
              <span className="ml-2 text-coral font-medium">· {blockerCount} blocker{blockerCount > 1 ? 's' : ''} ⚠️</span>
            )}
          </p>
        </div>
        <select
          value={days}
          onChange={e => setDays(Number(e.target.value))}
          className="bg-ink-800 border border-ink-600 text-ink-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-acid/60"
        >
          <option value={1}>Today</option>
          <option value={7}>Last 7 days</option>
          <option value={14}>Last 14 days</option>
          <option value={30}>Last 30 days</option>
        </select>
      </div>

      {/* Active Blockers Banner */}
      {blockerCount > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-coral/10 border border-coral/30 animate-fade-up">
          <p className="text-coral font-medium text-sm flex items-center gap-2">
            <span>🚧</span>
            {blockerCount} team member{blockerCount > 1 ? 's have' : ' has'} active blockers — click to expand
          </p>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-acid border-t-transparent rounded-full animate-spin" />
        </div>
      ) : dates.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-ink-400">No updates in this period</p>
        </div>
      ) : (
        <div className="space-y-8">
          {dates.map(date => (
            <div key={date} className="animate-fade-up">
              <div className="flex items-center gap-3 mb-4">
                <h2 className="font-display font-bold text-white text-lg">{formatDate(date)}</h2>
                <div className="flex-1 h-px bg-ink-700" />
                <span className="text-ink-500 text-xs font-mono">{feed[date].length} update{feed[date].length !== 1 ? 's' : ''}</span>
              </div>
              <div className="space-y-3">
                {feed[date]
                  .sort((a, b) => b.hasBlocker - a.hasBlocker) // blockers first
                  .map(update => (
                    <UpdateCard key={update._id} update={update} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
