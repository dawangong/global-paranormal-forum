import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { Archives } from './pages/Archives';
import { Events } from './pages/Events';
import { Forum } from './pages/Forum';
import { Oracle } from './pages/Oracle';
import { AppProvider } from './contexts/AppContext';

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-20 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/oracle" element={<Oracle />} />
        </Routes>
      </main>

      {/* Ambient background glow - visible mostly in dark mode */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden opacity-0 dark:opacity-100 transition-opacity duration-500">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-decay-green/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
};

export default App;