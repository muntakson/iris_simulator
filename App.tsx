import React, { useState } from 'react';
import { AppTab } from './types';
import IrisSimulator from './components/IrisSimulator';
import EngineeringChat from './components/EngineeringChat';
import ConceptVisualizer from './components/ConceptVisualizer';
import { Aperture, Cpu, Image as ImageIcon, LayoutDashboard, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.SIMULATOR:
        return <IrisSimulator />;
      case AppTab.ASSISTANT:
        return <EngineeringChat />;
      case AppTab.VISUALIZER:
        return <ConceptVisualizer />;
      case AppTab.DASHBOARD:
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-safety-yellow selection:text-slate-900 flex flex-col md:flex-row overflow-hidden">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col shadow-2xl z-10">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-safety-yellow to-yellow-600 rounded-lg flex items-center justify-center text-slate-900 shadow-lg shadow-yellow-500/20">
            <Aperture className="w-6 h-6 animate-spin-slow" style={{ animationDuration: '10s' }} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">CoilWrap</h1>
            <p className="text-xs text-safety-yellow font-medium">Iris Architect</p>
          </div>
        </div>

        <div className="flex-1 py-6 px-3 space-y-2">
          <NavButton 
            active={activeTab === AppTab.DASHBOARD} 
            onClick={() => setActiveTab(AppTab.DASHBOARD)}
            icon={<LayoutDashboard className="w-5 h-5" />}
            label="Project Overview"
          />
          <NavButton 
            active={activeTab === AppTab.SIMULATOR} 
            onClick={() => setActiveTab(AppTab.SIMULATOR)}
            icon={<Aperture className="w-5 h-5" />}
            label="Kinematic Simulator"
          />
          <NavButton 
            active={activeTab === AppTab.VISUALIZER} 
            onClick={() => setActiveTab(AppTab.VISUALIZER)}
            icon={<ImageIcon className="w-5 h-5" />}
            label="Concept Visualizer"
          />
          <NavButton 
            active={activeTab === AppTab.ASSISTANT} 
            onClick={() => setActiveTab(AppTab.ASSISTANT)}
            icon={<Cpu className="w-5 h-5" />}
            label="Engineering Assistant"
          />
        </div>

        <div className="p-4 border-t border-slate-800">
           <div className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
                AI
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">Powered by Gemini</p>
                <p className="text-[10px] text-slate-400 truncate">Pro 3.0 & Flash 2.5</p>
              </div>
           </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 overflow-hidden h-screen">
        <div className="h-full max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
      active 
        ? 'bg-slate-800 text-safety-yellow border border-slate-700 shadow-lg' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
    }`}
  >
    <span className={`${active ? 'text-safety-yellow' : 'text-slate-500 group-hover:text-slate-300'}`}>
      {icon}
    </span>
    <span className="font-medium text-sm">{label}</span>
    {active && <ChevronRight className="w-4 h-4 ml-auto text-safety-yellow opacity-50" />}
  </button>
);

const Dashboard: React.FC<{ setActiveTab: (tab: AppTab) => void }> = ({ setActiveTab }) => (
  <div className="h-full flex flex-col gap-6 overflow-y-auto pr-2">
    <header className="mb-4">
      <h2 className="text-3xl font-bold text-white mb-2">Project: Industrial Vinyl Iris</h2>
      <p className="text-slate-400 max-w-3xl">
        Developing an automated iris mechanism for packaging cold-rolled steel coils. 
        Objective is to scale up soap-wrapping kinematics to handle 1.5m - 2m diameter heavy coils.
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        onClick={() => setActiveTab(AppTab.SIMULATOR)}
        className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-safety-yellow/50 transition-all cursor-pointer group hover:shadow-xl hover:shadow-black/20"
      >
        <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4 border border-slate-700 group-hover:bg-slate-800 transition-colors">
          <Aperture className="w-6 h-6 text-safety-yellow" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-safety-yellow transition-colors">Simulation</h3>
        <p className="text-sm text-slate-400">Test mechanical parameters including leaf count, aperture range, and overlap ratio.</p>
      </div>

      <div 
        onClick={() => setActiveTab(AppTab.VISUALIZER)}
        className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-all cursor-pointer group hover:shadow-xl hover:shadow-black/20"
      >
        <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4 border border-slate-700 group-hover:bg-slate-800 transition-colors">
          <ImageIcon className="w-6 h-6 text-purple-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">Visualization</h3>
        <p className="text-sm text-slate-400">Generate photorealistic concepts of the machine assembly using generative AI.</p>
      </div>

      <div 
        onClick={() => setActiveTab(AppTab.ASSISTANT)}
        className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-all cursor-pointer group hover:shadow-xl hover:shadow-black/20"
      >
        <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4 border border-slate-700 group-hover:bg-slate-800 transition-colors">
          <Cpu className="w-6 h-6 text-blue-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Engineering AI</h3>
        <p className="text-sm text-slate-400">Consult with Gemini 3.0 Pro on material selection, torque calculations, and control logic.</p>
      </div>
    </div>

    <div className="mt-4 bg-slate-900 rounded-xl p-6 border border-slate-800">
      <h3 className="text-lg font-bold text-white mb-4">Development Status</h3>
      <div className="space-y-4">
        <StatusItem label="Mechanical Feasibility" status="In Progress" color="bg-yellow-500" />
        <StatusItem label="Drive Train Calculation" status="Pending" color="bg-slate-600" />
        <StatusItem label="Material Selection" status="Completed" color="bg-green-500" />
      </div>
    </div>
  </div>
);

const StatusItem: React.FC<{ label: string; status: string; color: string }> = ({ label, status, color }) => (
  <div className="flex items-center justify-between p-3 bg-slate-800 rounded border border-slate-700">
    <span className="text-sm font-medium text-slate-300">{label}</span>
    <span className="flex items-center gap-2 text-xs text-slate-400">
      <span className={`w-2 h-2 rounded-full ${color}`}></span>
      {status}
    </span>
  </div>
);

export default App;
