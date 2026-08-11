import React from 'react';
import { BrandBriefAnalysis, BrandBriefInput } from '../types';
import { Layers, Target, Mic, PieChart, Flag, Sparkles, CheckCircle2 } from 'lucide-react';

interface BrandBriefSummaryProps {
  analysis: BrandBriefAnalysis;
  brief: BrandBriefInput;
}

export const BrandBriefSummary: React.FC<BrandBriefSummaryProps> = ({ analysis, brief }) => {
  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-lg uppercase tracking-wider">
                Section A
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">Brand Brief Analysis</h2>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Synthesized strategic profile for <span className="font-semibold text-indigo-300">{brief.brandName}</span>
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-slate-200">Goal: <strong className="text-white">{brief.mainGoal}</strong></span>
          </div>
        </div>

        <p className="text-sm text-slate-200 leading-relaxed bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
          {analysis.brandIdentity}
        </p>
      </div>

      {/* Grid: Target Audience, Brand Voice, Marketing Goal */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Target Audience */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <Target className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Target Audience</h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {analysis.targetAudienceSummary}
          </p>
        </div>

        {/* Brand Voice Guidelines */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-purple-600 dark:text-purple-400">
            <Mic className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Brand Voice Guidelines</h3>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            {analysis.brandVoiceGuidelines.map((rule, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Marketing Goal Strategy */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400">
            <Flag className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Marketing Goal Alignment</h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {analysis.marketingGoalStrategy}
          </p>
        </div>

      </div>

      {/* Content Pillars Visual Percentage Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <PieChart className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Core Content Pillars</h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">100% Weekly Content Allocation</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {analysis.contentPillars.map((pillar, idx) => {
            const colors = [
              'bg-indigo-500 text-indigo-100 border-indigo-400/30',
              'bg-purple-500 text-purple-100 border-purple-400/30',
              'bg-pink-500 text-pink-100 border-pink-400/30',
              'bg-emerald-500 text-emerald-100 border-emerald-400/30'
            ];
            const colorClass = colors[idx % colors.length];

            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{pillar.name}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold border ${colorClass}`}>
                    {pillar.percentage}
                  </span>
                </div>
                
                {/* Visual Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-500"
                    style={{ width: pillar.percentage }}
                  />
                </div>

                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommended Content Style */}
      <div className="bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/50 rounded-2xl p-5 flex items-start space-x-3">
        <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300">
            Recommended Visual & Creative Style
          </h4>
          <p className="text-xs text-indigo-800 dark:text-indigo-200 mt-1 leading-relaxed">
            {analysis.recommendedContentStyle}
          </p>
        </div>
      </div>

    </div>
  );
};
