import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TeamSetup from './pages/TeamSetup.jsx';
import SubmitUpdate from './pages/SubmitUpdate.jsx';
import TeamFeed from './pages/TeamFeed.jsx';
import MyHistory from './pages/MyHistory.jsx';
import Layout from './components/Layout.jsx';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return !user ? children : <Navigate to="/dashboard" />;
};

const LoadingScreen = () => (
  <div className="min-h-screen bg-ink-950 flex items-center justify-center">
    <div className="text-center">
      <div className="w-12 h-12 border-2 border-acid border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-ink-300 font-body text-sm">Loading...</p>
    </div>
  </div>
);

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="team-setup" element={<TeamSetup />} />
        <Route path="submit" element={<SubmitUpdate />} />
        <Route path="feed" element={<TeamFeed />} />
        <Route path="history" element={<MyHistory />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#141430',
              color: '#e8e8f4',
              border: '1px solid rgba(200,255,0,0.2)',
              fontFamily: "'DM Sans', sans-serif"
            },
            success: { iconTheme: { primary: '#c8ff00', secondary: '#0a0a1e' } },
            error: { iconTheme: { primary: '#ff6b6b', secondary: '#0a0a1e' } }
          }}
        />
      </Router>
    </AuthProvider>
  );
}

export default App;
