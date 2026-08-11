import React from 'react';
import { ContentStrategy } from '../types';
import { Sliders, Share2, Layers, CheckCircle2, ShieldAlert } from 'lucide-react';

interface ContentStrategyCardProps {
  strategy: ContentStrategy;
  brandVoice: string;
  avoidTopics?: string;
}

export const ContentStrategyCard: React.FC<ContentStrategyCardProps> = ({
  strategy,
  brandVoice,
  avoidTopics
}) => {
  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center space-x-2 mb-2">
          <span className="px-2.5 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-lg uppercase tracking-wider">
            Section B
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight">Content Strategy Framework</h2>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed mt-2">
          {strategy.overallStrategy}
        </p>
      </div>

      {/* Grid: Tone Guidelines & Avoid Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-purple-600 dark:text-purple-400">
            <Sliders className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Tone & Execution Style</h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {strategy.toneAndStyleNotes}
          </p>
        </div>

        {avoidTopics && (
          <div className="bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Brand Safety & Topics to Avoid</h3>
            </div>
            <p className="text-xs text-rose-800 dark:text-rose-200 leading-relaxed">
              {avoidTopics}
            </p>
          </div>
        )}
      </div>

      {/* Platform Specific Guidelines Cards */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 mb-4">
          <Share2 className="w-5 h-5" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Platform-Specific Content Rules</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {strategy.platformGuidelines.map((p, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 space-y-2"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                <span className="font-bold text-xs text-indigo-600 dark:text-indigo-300">{p.platform}</span>
                <span className="text-[10px] font-semibold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-md">
                  {p.recommendedFormat}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {p.advice}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Content Mix Ratio */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-purple-600 dark:text-purple-400 mb-4">
          <Layers className="w-5 h-5" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Content Mix Distribution</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {strategy.contentMixRatio.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-800/30 rounded-xl text-center"
            >
              <span className="block text-xl font-extrabold text-purple-600 dark:text-purple-400">
                {item.ratio}
              </span>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {item.type}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
