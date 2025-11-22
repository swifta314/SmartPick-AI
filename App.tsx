import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import RoundupBuilder from './components/RoundupBuilder';
import { Roundup, ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [roundups, setRoundups] = useState<Roundup[]>([]);

  // Simulate fetching initial data or loading from local storage
  useEffect(() => {
    const saved = localStorage.getItem('smartpick_roundups');
    if (saved) {
      setRoundups(JSON.parse(saved));
    }
  }, []);

  // Save whenever roundups change
  useEffect(() => {
    localStorage.setItem('smartpick_roundups', JSON.stringify(roundups));
  }, [roundups]);

  const handleRoundupComplete = (newRoundup: Roundup) => {
    setRoundups([newRoundup, ...roundups]);
    // Show toast here in a real app
    alert("Roundup Saved Successfully!");
    setView('dashboard');
  };

  const renderContent = () => {
    switch (view) {
      case 'dashboard':
        return (
          <Dashboard 
            roundups={roundups} 
            onCreateNew={() => setView('builder')} 
          />
        );
      case 'builder':
        return (
          <RoundupBuilder 
            onComplete={handleRoundupComplete}
            onCancel={() => setView('dashboard')}
          />
        );
      case 'settings':
        return (
          <div className="p-12 bg-white rounded-xl border border-slate-200 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Settings</h2>
            <p className="text-slate-500">Manage your API keys, affiliate tags, and billing here.</p>
            <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-200 inline-block text-left w-full max-w-md">
                <label className="block text-sm font-medium text-slate-700 mb-1">Google Gemini API Key</label>
                <div className="text-xs text-slate-400 mb-2">Configured via Environment Variables</div>
                <input type="password" value="************************" disabled className="w-full p-2 border border-slate-300 rounded bg-slate-100 text-slate-500" />
            </div>
          </div>
        );
      default:
        return <Dashboard roundups={roundups} onCreateNew={() => setView('builder')} />;
    }
  };

  return (
    <Layout view={view} setView={setView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
