import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
      ${isActive
        ? 'bg-acid text-ink-950 font-semibold shadow-lg shadow-acid/20'
        : 'text-ink-300 hover:text-white hover:bg-ink-700'
      }`
    }
  >
    <span className="text-lg">{icon}</span>
    <span>{label}</span>
  </NavLink>
);

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const hasTeam = !!user?.teamId;

  return (
    <div className="min-h-screen bg-ink-950 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-ink-900 border-r border-ink-700 flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>

        {/* Logo */}
        <div className="p-6 border-b border-ink-700">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-acid rounded-lg flex items-center justify-center">
              <span className="text-ink-950 font-display font-bold text-sm">S</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-white text-lg leading-none">StandUp</h1>
              <p className="text-ink-400 text-xs mt-0.5">Daily sync tool</p>
            </div>
          </div>
        </div>

        {/* Team badge */}
        {hasTeam && (
          <div className="mx-4 mt-4 px-3 py-2 rounded-lg bg-ink-800 border border-ink-600">
            <p className="text-ink-400 text-xs uppercase tracking-wider mb-1">Team</p>
            <p className="text-white text-sm font-medium truncate">{user.teamId?.name || 'My Team'}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block
              ${user.role === 'manager' ? 'bg-acid/20 text-acid' : 'bg-sky-bright/20 text-sky-bright'}`}>
              {user.role}
            </span>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <NavItem to="/dashboard" icon="⚡" label="Dashboard" />
          {!hasTeam && <NavItem to="/team-setup" icon="🏗️" label="Join / Create Team" />}
          {hasTeam && (
            <>
              <NavItem to="/submit" icon="✏️" label="Submit Update" />
              <NavItem to="/feed" icon="📋" label="Team Feed" />
              <NavItem to="/history" icon="🕒" label="My History" />
            </>
          )}
        </nav>

        {/* User footer */}
        <div className="p-4 border-t border-ink-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-acid/30 to-sky-bright/30 flex items-center justify-center border border-ink-600">
              <span className="text-white font-display font-bold text-sm">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name}</p>
              <p className="text-ink-400 text-xs truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded-lg text-ink-400 hover:text-coral hover:bg-coral/10 text-sm transition-all duration-200"
          >
            → Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Mobile topbar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-ink-700 bg-ink-900">
          <button onClick={() => setSidebarOpen(true)} className="text-ink-300 hover:text-white">
            ☰
          </button>
          <span className="font-display font-bold text-white">StandUp</span>
          <div className="w-8 h-8 rounded-full bg-acid/20 flex items-center justify-center">
            <span className="text-acid font-bold text-sm">{user?.name?.charAt(0)?.toUpperCase()}</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
