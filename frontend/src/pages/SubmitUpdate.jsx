import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateAPI } from '../utils/api.js';
import toast from 'react-hot-toast';

export default function SubmitUpdate() {
  const [form, setForm] = useState({ yesterday: '', today: '', blockers: '' });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [isEdit, setIsEdit] = useState(false);
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  useEffect(() => {
    const fetchToday = async () => {
      try {
        const res = await updateAPI.todayUpdate();
        if (res.data.update) {
          setForm({
            yesterday: res.data.update.yesterday,
            today: res.data.update.today,
            blockers: res.data.update.blockers || ''
          });
          setIsEdit(true);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setFetching(false);
      }
    };
    fetchToday();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.yesterday.trim() || !form.today.trim()) {
      toast.error('Please fill in Yesterday and Today fields');
      return;
    }
    setLoading(true);
    try {
      await updateAPI.submit(form);
      toast.success(isEdit ? 'Update modified!' : 'Stand-up submitted! 🎉');
      navigate('/feed');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      key: 'yesterday',
      label: 'What did you do yesterday?',
      placeholder: 'e.g. Fixed the login bug, reviewed PRs, attended design review...',
      icon: '⬅️',
      color: 'focus:border-sky-bright/60 focus:ring-sky-bright/20'
    },
    {
      key: 'today',
      label: "What are you doing today?",
      placeholder: 'e.g. Working on API integration, writing unit tests, updating docs...',
      icon: '➡️',
      color: 'focus:border-acid/60 focus:ring-acid/20'
    },
    {
      key: 'blockers',
      label: 'Any blockers? (optional)',
      placeholder: 'e.g. Waiting for backend endpoint, need design approval... or leave blank if none',
      icon: '🚧',
      color: 'focus:border-coral/60 focus:ring-coral/20'
    }
  ];

  if (fetching) return (
    <div className="p-10 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-acid border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="p-6 lg:p-10 max-w-2xl mx-auto">
      <div className="mb-8 animate-fade-up">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">✏️</span>
          <h1 className="font-display text-3xl font-black text-white">
            {isEdit ? 'Edit Stand-up' : "Today's Stand-up"}
          </h1>
        </div>
        <p className="text-ink-400 text-sm font-mono">{today}</p>
        {isEdit && (
          <div className="mt-3 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-sky-bright/10 text-sky-bright border border-sky-bright/20">
            <span>ℹ️</span> You've already submitted today — editing your update
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 animate-fade-up">
        {fields.map((field, i) => (
          <div
            key={field.key}
            className="glass rounded-2xl p-6"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <label className="flex items-center gap-2 text-sm font-medium text-ink-200 mb-3">
              <span>{field.icon}</span>
              <span>{field.label}</span>
            </label>
            <textarea
              value={form[field.key]}
              onChange={e => setForm({ ...form, [field.key]: e.target.value })}
              placeholder={field.placeholder}
              rows={3}
              className={`w-full bg-ink-800 border border-ink-600 rounded-xl px-4 py-3 text-white placeholder-ink-500 focus:outline-none focus:ring-1 transition-all resize-none ${field.color}`}
            />
            {field.key === 'blockers' && form.blockers.trim() && form.blockers.trim().toLowerCase() !== 'none' && (
              <div className="mt-2 flex items-center gap-2 text-coral text-xs">
                <span>⚠️</span>
                <span>This will be flagged as a blocker for your manager</span>
              </div>
            )}
          </div>
        ))}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-xl border border-ink-600 text-ink-400 hover:text-white hover:border-ink-400 transition-all font-medium text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-acid text-ink-950 font-display font-bold py-3 rounded-xl hover:bg-acid-dim transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : isEdit ? 'Save Changes →' : 'Submit Stand-up →'}
          </button>
        </div>
      </form>
    </div>
  );
}
