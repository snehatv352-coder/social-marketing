import React, { useState } from 'react';
import { PostItem } from '../types';
import { Hash, Copy, Check, Sparkles, Layers } from 'lucide-react';

interface HashtagMatrixProps {
  calendar: PostItem[];
}

export const HashtagMatrix: React.FC<HashtagMatrixProps> = ({ calendar }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Aggregate all unique hashtags across calendar
  const allBrand = Array.from(new Set<string>(calendar.flatMap(p => p.hashtags.brand)));
  const allNiche = Array.from(new Set<string>(calendar.flatMap(p => p.hashtags.niche)));
  const allAudience = Array.from(new Set<string>(calendar.flatMap(p => p.hashtags.audience)));
  const allTrending = Array.from(new Set<string>(calendar.flatMap(p => p.hashtags.trending)));

  const handleCopySet = (key: string, hashtags: string[]) => {
    const text = hashtags.join(' ');
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const categories = [
    { key: 'brand', title: '1. Brand-Specific Hashtags', items: allBrand, desc: 'Unique tags for your brand identity and community.', color: 'border-indigo-500/40 bg-indigo-500/5 text-indigo-400' },
    { key: 'niche', title: '2. Niche Hashtags', items: allNiche, desc: 'Specific keywords directly related to your product category.', color: 'border-purple-500/40 bg-purple-500/5 text-purple-400' },
    { key: 'audience', title: '3. Audience-Related Hashtags', items: allAudience, desc: 'Tags searched by your ideal target demographic.', color: 'border-pink-500/40 bg-pink-500/5 text-pink-400' },
    { key: 'trending', title: '4. Trending / Relevant Hashtags', items: allTrending, desc: 'Broader tags to expand top-of-funnel reach.', color: 'border-emerald-500/40 bg-emerald-500/5 text-emerald-400' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-lg uppercase tracking-wider">
                Section E
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">Hashtag Matrix & Strategy</h2>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Categorized hashtag sets balanced for high relevance, niche targeting, and organic reach.
            </p>
          </div>

          <button
            onClick={() => handleCopySet('all', [...allBrand, ...allNiche, ...allAudience, ...allTrending])}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center space-x-1.5 transition-all self-start sm:self-auto"
          >
            {copiedKey === 'all' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copiedKey === 'all' ? 'Copied Master Set!' : 'Copy Master Hashtag Set'}</span>
          </button>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((cat) => (
          <div
            key={cat.key}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Hash className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{cat.title}</h3>
                </div>

                <button
                  onClick={() => handleCopySet(cat.key, cat.items)}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold flex items-center space-x-1 transition-all"
                >
                  {copiedKey === cat.key ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === cat.key ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                {cat.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {cat.items.map((tag, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-medium border ${cat.color}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
