import React from 'react';
import { ScheduleRecommendation } from '../types';
import { Clock, TrendingUp, Lightbulb, CheckCircle2, Zap, ArrowUpRight } from 'lucide-react';

interface ScheduleRecommendationsProps {
  schedule: ScheduleRecommendation[];
  suggestions: string[];
  growthHacks: string[];
}

export const ScheduleRecommendations: React.FC<ScheduleRecommendationsProps> = ({
  schedule,
  suggestions,
  growthHacks
}) => {
  return (
    <div className="space-y-6">
      
      {/* Top Banner - Section F */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center space-x-2 mb-2">
          <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-lg uppercase tracking-wider">
            Section F
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight">Recommended Posting Schedule & Timing</h2>
        </div>
        <p className="text-xs text-slate-300">
          Optimal timing windows based on active user demographics and platform algorithm peak windows.
        </p>
      </div>

      {/* Schedule Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {schedule.map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-bold text-sm text-slate-900 dark:text-white">{item.platform}</span>
              <Clock className="w-4 h-4 text-indigo-500" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Peak Engagement Windows</span>
              <div className="flex flex-wrap gap-2">
                {item.bestTimes.map((time, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-lg text-xs font-bold"
                  >
                    {time}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-2">
              {item.audienceRationale}
            </p>
          </div>
        ))}
      </div>

      {/* Section G: Content Improvement Suggestions */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
          <span className="px-2.5 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-lg uppercase tracking-wider">
            Section G
          </span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Content Improvement Suggestions</h3>
        </div>

        <div className="space-y-3">
          {suggestions.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start space-x-3 text-xs text-slate-800 dark:text-slate-200 leading-relaxed"
            >
              <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
              <div className="font-medium">{item}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Growth Hacks Card */}
      {growthHacks.length > 0 && (
        <div className="bg-gradient-to-r from-purple-900/30 via-indigo-900/30 to-slate-900 border border-purple-800/40 rounded-2xl p-6 space-y-3">
          <div className="flex items-center space-x-2 text-purple-300">
            <Zap className="w-5 h-5 text-amber-400 animate-bounce" />
            <h3 className="text-base font-bold text-white">Advanced Organic Growth Hacks</h3>
          </div>

          <ul className="space-y-2 text-xs text-slate-200">
            {growthHacks.map((hack, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <ArrowUpRight className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                <span>{hack}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
};
