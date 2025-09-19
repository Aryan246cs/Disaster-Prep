import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AppNav from './components/AppNav';
import AppFooter from './components/AppFooter';
import MotionPage from './components/MotionPage';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Alerts from './pages/Alerts';
import Drills from './pages/Drills';
import Leaderboard from './pages/Leaderboard';
import Emergency from './pages/Emergency';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Signup from './pages/Signup';
import RequireAuth from './components/RequireAuth';
import RoleGuard from './components/RoleGuard';

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MotionPage><Home /></MotionPage>} />
        <Route path="/learn" element={<MotionPage><Learn /></MotionPage>} />
        <Route path="/alerts" element={<MotionPage><Alerts /></MotionPage>} />
        <Route path="/drills" element={<MotionPage><Drills /></MotionPage>} />
        <Route path="/leaderboard" element={<MotionPage><Leaderboard /></MotionPage>} />
        <Route path="/emergency" element={<MotionPage><Emergency /></MotionPage>} />
        <Route path="/login" element={<MotionPage><Login /></MotionPage>} />
        <Route path="/signup" element={<MotionPage><Signup /></MotionPage>} />
        <Route path="/admin" element={<MotionPage><RequireAuth><RoleGuard role="admin"><Admin /></RoleGuard></RequireAuth></MotionPage>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <AppNav />
        <main className="flex-grow-1">
          <div className="app-bg">
            <div className="container py-3">
              <AppRoutes />
            </div>
          </div>
        </main>
        <AppFooter />
      </div>
    </BrowserRouter>
  );
}

export default App;


