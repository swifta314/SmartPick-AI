import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, PenTool, Settings, LogOut, Layers } from 'lucide-react';

interface LayoutProps {
  view: ViewState;
  setView: (view: ViewState) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ view, setView, children }) => {
  const NavItem = ({ target, icon: Icon, label }: { target: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => setView(target)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
        view === target 
          ? 'bg-indigo-50 text-indigo-600 font-medium' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="flex items-center space-x-2 text-indigo-600">
            <Layers size={28} />
            <span className="text-xl font-bold text-slate-900 tracking-tight">SmartPick AI</span>
          </div>
        </div>

        <div className="flex-1 px-4 py-6">
          <nav className="space-y-1">
            <NavItem target="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem target="builder" icon={PenTool} label="New Roundup" />
            <NavItem target="settings" icon={Settings} label="Settings" />
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center p-3 bg-slate-50 rounded-lg mb-3">
            <div className="h-8 w-8 rounded-full bg-slate-300 flex items-center justify-center text-white font-bold">
              JD
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-slate-900">John Doe</p>
              <p className="text-xs text-slate-500">Pro Plan</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center space-x-2 p-2 text-slate-500 hover:text-red-600 text-sm transition-colors">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4">
          <span className="text-lg font-bold text-slate-900">SmartPick AI</span>
          <button className="p-2 text-slate-600">
            <LayoutDashboard size={24} />
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
