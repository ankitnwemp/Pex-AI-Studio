
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useNavigate, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { CreateProjectWizard } from './pages/CreateProjectWizard';
import { ProjectDashboard } from './pages/ProjectDashboard';
import { BuildProposal } from './pages/BuildProposal';
import { ReviewProposal } from './pages/ReviewProposal';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('pex_auth') === 'true';
  });

  const login = () => {
    localStorage.setItem('pex_auth', 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('pex_auth');
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Landing onLogin={login} />} 
        />
        
        <Route element={isAuthenticated ? <Layout onLogout={logout} /> : <Navigate to="/" />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-project" element={<CreateProjectWizard />} />
          <Route path="/project/:id" element={<ProjectDashboard />} />
          <Route path="/project/:id/build" element={<BuildProposal />} />
          <Route path="/project/:id/review" element={<ReviewProposal />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
