import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { updateAPI } from '../utils/api.js';

export default function MyHistory() {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await updateAPI.myUpdates();
        setUpdates(res.data.updates);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (dateStr === today) return { label: 'Today', sub: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) };
    if (dateStr === yesterday) return { label: 'Yesterday', sub: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) };
    return {
      label: date.toLocaleDateString('en-US', { weekday: 'short' }),
      sub: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
  };

  if (loading) return (
    <div className="p-10 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-acid border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="p-6 lg:p-10 max-w-3xl mx-auto">
      <div className="mb-8 animate-fade-up">
        <h1 className="font-display text-3xl font-black text-white">My History</h1>
        <p className="text-ink-400 mt-1">{updates.length} update{updates.length !== 1 ? 's' : ''} logged</p>
      </div>

      {updates.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="text-5xl mb-4">📝</div>
          <p className="text-ink-400 mb-4">No updates yet. Start your first stand-up!</p>
          <Link
            to="/submit"
            className="inline-block bg-acid text-ink-950 font-display font-bold px-6 py-2.5 rounded-xl hover:bg-acid-dim transition-all text-sm"
          >
            Submit now →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {updates.map((update, i) => {
            const { label, sub } = formatDate(update.date);
            const isOpen = expanded === update._id;
            return (
              <div
                key={update._id}
                className={`glass rounded-2xl overflow-hidden transition-all duration-200 animate-fade-up
                  ${update.hasBlocker ? 'border border-coral/20' : ''}`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Header row */}
                <button
                  onClick={() => setExpanded(isOpen ? null : update._id)}
                  className="w-full flex items-center gap-5 p-5 text-left hover:bg-ink-800/40 transition-all"
                >
                  {/* Date badge */}
                  <div className="flex-shrink-0 w-14 text-center">
                    <p className="font-display font-black text-white text-lg leading-none">{label}</p>
                    <p className="text-ink-500 text-xs mt-0.5">{sub}</p>
                  </div>

                  <div className="w-px h-10 bg-ink-600" />

                  {/* Preview */}
                  <div className="flex-1 min-w-0">
                    <p className="text-ink-200 text-sm truncate">{update.today}</p>
                    {update.hasBlocker && (
                      <span className="text-xs text-coral mt-1 flex items-center gap-1">
                        <span>🚧</span> Has blocker
                      </span>
                    )}
                  </div>

                  <span className="text-ink-500 text-sm flex-shrink-0">{isOpen ? '▲' : '▼'}</span>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="px-5 pb-5 border-t border-ink-700 pt-4 animate-slide-in">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-ink-500 uppercase tracking-wider mb-2">⬅️ Yesterday</p>
                        <p className="text-ink-200 text-sm leading-relaxed">{update.yesterday}</p>
                      </div>
                      <div>
                        <p className="text-xs text-ink-500 uppercase tracking-wider mb-2">➡️ Today</p>
                        <p className="text-ink-200 text-sm leading-relaxed">{update.today}</p>
                      </div>
                      <div className={`rounded-xl p-3 ${update.hasBlocker ? 'bg-coral/10 border border-coral/20' : 'bg-ink-800'}`}>
                        <p className="text-xs text-ink-500 uppercase tracking-wider mb-2">🚧 Blockers</p>
                        <p className={`text-sm leading-relaxed ${update.hasBlocker ? 'text-coral' : 'text-ink-400'}`}>
                          {update.blockers || 'None'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
