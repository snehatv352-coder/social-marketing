import React from 'react';
import { Sparkles, Share2, Download, RefreshCw, Layers, CheckCircle2, Sliders, Calendar } from 'lucide-react';

interface NavbarProps {
  onNewCampaign: () => void;
  onExport: () => void;
  hasCampaign: boolean;
  isGenerating: boolean;
  activeView: 'calendar' | 'strategy' | 'brief' | 'schedule';
  setActiveView: (view: 'calendar' | 'strategy' | 'brief' | 'schedule') => void;
  brandName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNewCampaign,
  onExport,
  hasCampaign,
  isGenerating,
  activeView,
  setActiveView,
  brandName
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white px-4 lg:px-8 py-3.5 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold text-lg text-white tracking-tight">Social Media Marketing Agent</h1>
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                AI Powered
              </span>
            </div>
            <p className="text-xs text-slate-400">7-Day Content Strategy & Calendar Generator</p>
          </div>
        </div>

        {/* View Switcher Tabs (When campaign exists) */}
        {hasCampaign && (
          <nav className="flex items-center space-x-1 bg-slate-850 p-1 rounded-xl border border-slate-800 text-xs font-medium self-start md:self-auto">
            <button
              onClick={() => setActiveView('calendar')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeView === 'calendar'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>7-Day Calendar</span>
            </button>
            <button
              onClick={() => setActiveView('brief')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeView === 'brief'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Brand Brief</span>
            </button>
            <button
              onClick={() => setActiveView('strategy')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeView === 'strategy'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Strategy</span>
            </button>
            <button
              onClick={() => setActiveView('schedule')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeView === 'schedule'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Timing & Growth</span>
            </button>
          </nav>
        )}

        {/* Action Controls */}
        <div className="flex items-center space-x-2 self-end md:self-auto">
          {hasCampaign && (
            <button
              onClick={onExport}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              <span>Export Brief</span>
            </button>
          )}

          <button
            onClick={onNewCampaign}
            disabled={isGenerating}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-lg shadow-sm shadow-indigo-500/20 border border-indigo-500/30 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{hasCampaign ? 'New Campaign Brief' : 'Create Campaign'}</span>
          </button>
        </div>

      </div>
    </header>
  );
};
