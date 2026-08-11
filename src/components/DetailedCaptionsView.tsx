import React, { useState } from 'react';
import { PostItem } from '../types';
import { MessageSquare, Sparkles, Copy, Check, Eye, Hash, ArrowRight, Wand2, Lightbulb, Image as ImageIcon } from 'lucide-react';

interface DetailedCaptionsViewProps {
  calendar: PostItem[];
  onSelectPostPreview: (post: PostItem) => void;
  onSelectRefinePost: (post: PostItem) => void;
}

export const DetailedCaptionsView: React.FC<DetailedCaptionsViewProps> = ({
  calendar,
  onSelectPostPreview,
  onSelectRefinePost
}) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activePost = calendar[selectedDayIndex] || calendar[0];

  const handleCopy = (post: PostItem) => {
    const allTags = [
      ...post.hashtags.brand,
      ...post.hashtags.niche,
      ...post.hashtags.audience,
      ...post.hashtags.trending
    ].join(' ');

    const text = `${post.caption}\n\n${allTags}`;
    navigator.clipboard.writeText(text);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Helper to split caption into opening hook and body value
  const getCaptionParts = (caption: string) => {
    const lines = caption.split('\n');
    const hook = lines[0] || caption;
    const body = lines.slice(1).join('\n');
    return { hook, body };
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center space-x-2 mb-2">
          <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-lg uppercase tracking-wider">
            Section D
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight">Detailed Captions & Hook Analysis</h2>
        </div>
        <p className="text-xs text-slate-300">
          Tailored copy crafted to match brand voice, capture attention in feed scrolls, and prompt immediate action.
        </p>
      </div>

      {/* Day Selector Navigation Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {calendar.map((post, idx) => {
          const isActive = idx === selectedDayIndex;
          return (
            <button
              key={post.id}
              onClick={() => setSelectedDayIndex(idx)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              Day {post.dayNumber} ({post.dayName.slice(0, 3)})
            </button>
          );
        })}
      </div>

      {/* Active Selected Post Full Display */}
      {activePost && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 space-y-6">
          
          {/* Post Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold">
                  Day {activePost.dayNumber} • {activePost.dayName}
                </span>
                <span className="text-xs text-slate-500">{activePost.date} @ {activePost.time}</span>
                <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-md text-xs font-semibold">
                  {activePost.platform}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-2">
                {activePost.topic}
              </h3>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onSelectPostPreview(activePost)}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all shadow-sm"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Social Simulator Preview</span>
              </button>
              <button
                onClick={() => onSelectRefinePost(activePost)}
                className="px-3.5 py-2 bg-purple-600/10 hover:bg-purple-600/20 text-purple-600 dark:text-purple-300 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Polish</span>
              </button>
              <button
                onClick={() => handleCopy(activePost)}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all"
              >
                {copiedId === activePost.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === activePost.id ? 'Copied!' : 'Copy Copy'}</span>
              </button>
            </div>
          </div>

          {/* Caption Box with Hook Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left 2 Cols: Main Caption Text */}
            <div className="lg:col-span-2 space-y-4">
              
              {/* Opening Hook Card */}
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
                <div className="flex items-center space-x-1.5 text-amber-600 dark:text-amber-400 font-bold text-xs mb-1">
                  <Lightbulb className="w-4 h-4" />
                  <span>Opening Hook (Pattern Interrupt)</span>
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-amber-200">
                  {getCaptionParts(activePost.caption).hook}
                </p>
              </div>

              {/* Body Copy */}
              <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl p-5">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Body & Value Delivery
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed font-sans">
                  {getCaptionParts(activePost.caption).body || activePost.caption}
                </p>
              </div>

              {/* CTA Box */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block">
                    Call To Action
                  </span>
                  <p className="text-xs font-bold text-slate-900 dark:text-emerald-200">
                    {activePost.cta}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-500" />
              </div>

            </div>

            {/* Right 1 Col: Visual Prompt & Tips */}
            <div className="space-y-4">
              
              {/* Visual Asset Prompt */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl space-y-2">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <ImageIcon className="w-4 h-4 text-indigo-400" />
                  <span>Visual Asset Prompt</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{activePost.visualPrompt}"
                </p>
              </div>

              {/* Engagement Tip */}
              {activePost.engagementTip && (
                <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-1">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-purple-600 dark:text-purple-300">
                    <Wand2 className="w-4 h-4" />
                    <span>Engagement Growth Tip</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activePost.engagementTip}
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
