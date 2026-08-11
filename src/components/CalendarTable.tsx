import React, { useState } from 'react';
import { PostItem } from '../types';
import {
  Calendar as CalendarIcon, Clock, Share2, Layers, Search, Filter,
  Eye, Edit3, Sparkles, Copy, Check, Hash, LayoutGrid, Table, ListFilter
} from 'lucide-react';

interface CalendarTableProps {
  calendar: PostItem[];
  onSelectPostPreview: (post: PostItem) => void;
  onSelectRefinePost: (post: PostItem) => void;
  onUpdatePost: (updatedPost: PostItem) => void;
}

export const CalendarTable: React.FC<CalendarTableProps> = ({
  calendar,
  onSelectPostPreview,
  onSelectRefinePost,
  onUpdatePost
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'timeline'>('table');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  // Available unique platforms & types
  const allPlatforms = ['All', ...Array.from(new Set(calendar.map(p => p.platform)))];
  const allTypes = ['All', ...Array.from(new Set(calendar.map(p => p.contentType)))];

  const filteredPosts = calendar.filter(post => {
    const matchesSearch =
      post.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.cta.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPlatform = platformFilter === 'All' || post.platform === platformFilter;
    const matchesType = typeFilter === 'All' || post.contentType === typeFilter;

    return matchesSearch && matchesPlatform && matchesType;
  });

  const handleCopyCaption = (post: PostItem) => {
    const allHashtags = [
      ...post.hashtags.brand,
      ...post.hashtags.niche,
      ...post.hashtags.audience,
      ...post.hashtags.trending
    ].join(' ');

    const fullText = `${post.caption}\n\n${allHashtags}`;
    navigator.clipboard.writeText(fullText);
    setCopiedPostId(post.id);
    setTimeout(() => setCopiedPostId(null), 2000);
  };

  const getPlatformBadgeColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/30';
      case 'linkedin': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30';
      case 'facebook': return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30';
      case 'x (twitter)':
      case 'twitter': return 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30';
      case 'tiktok': return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30';
      case 'pinterest': return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30';
      default: return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Section Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-lg uppercase tracking-wider">
                Section C
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">7-Day Social Media Content Calendar</h2>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Structured posting schedule optimized for engagement, variety, and conversions.
            </p>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center space-x-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'table' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Table View</span>
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'cards' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Card Grid</span>
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search topics, captions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-800/90 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Platform Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-800/90 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {allPlatforms.map(p => (
                <option key={p} value={p}>{p === 'All' ? 'All Platforms' : p}</option>
              ))}
            </select>
          </div>

          {/* Content Type Filter */}
          <div className="flex items-center space-x-2">
            <ListFilter className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-800/90 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {allTypes.map(t => (
                <option key={t} value={t}>{t === 'All' ? 'All Formats' : t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* VIEW 1: STRUCTURED TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-850 text-slate-700 dark:text-slate-300 text-[11px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <th className="py-3.5 px-4 w-24">Day</th>
                  <th className="py-3.5 px-4 w-32">Date & Time</th>
                  <th className="py-3.5 px-4 w-28">Platform</th>
                  <th className="py-3.5 px-4 w-32">Content Type</th>
                  <th className="py-3.5 px-4 w-48">Topic & Objective</th>
                  <th className="py-3.5 px-4">Caption Preview</th>
                  <th className="py-3.5 px-4 w-40">Hashtags</th>
                  <th className="py-3.5 px-4 w-36">Call-To-Action</th>
                  <th className="py-3.5 px-4 w-28 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {filteredPosts.map((post) => {
                  const combinedHashtags = [
                    ...post.hashtags.brand,
                    ...post.hashtags.niche
                  ].slice(0, 4).join(' ');

                  return (
                    <tr
                      key={post.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors group"
                    >
                      {/* Day */}
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white">
                        <span className="inline-block px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-extrabold text-[11px]">
                          Day {post.dayNumber}
                        </span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">{post.dayName}</span>
                      </td>

                      {/* Date & Time */}
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-300">
                        <div className="font-semibold text-slate-900 dark:text-white">{post.date}</div>
                        <div className="flex items-center text-[11px] text-slate-500 mt-0.5">
                          <Clock className="w-3 h-3 mr-1 text-indigo-400" />
                          {post.time}
                        </div>
                      </td>

                      {/* Platform */}
                      <td className="py-4 px-4">
                        <span className={`inline-block px-2.5 py-1 rounded-lg text-[11px] font-bold border ${getPlatformBadgeColor(post.platform)}`}>
                          {post.platform}
                        </span>
                      </td>

                      {/* Content Type */}
                      <td className="py-4 px-4 font-semibold text-slate-700 dark:text-slate-300">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]">
                          {post.contentType}
                        </span>
                      </td>

                      {/* Topic */}
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                          {post.topic}
                        </div>
                        <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 mt-1 inline-block">
                          🎯 {post.objective}
                        </span>
                      </td>

                      {/* Caption */}
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-300 max-w-xs">
                        <p className="line-clamp-3 text-[11px] leading-relaxed whitespace-pre-line font-sans">
                          {post.caption}
                        </p>
                      </td>

                      {/* Hashtags */}
                      <td className="py-4 px-4 text-indigo-600 dark:text-indigo-400 text-[11px] font-mono">
                        <p className="line-clamp-2">{combinedHashtags}</p>
                      </td>

                      {/* CTA */}
                      <td className="py-4 px-4 font-medium text-emerald-600 dark:text-emerald-400 text-[11px]">
                        {post.cta}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center space-x-1.5">
                          <button
                            onClick={() => onSelectPostPreview(post)}
                            title="Preview Social Post"
                            className="p-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onSelectRefinePost(post)}
                            title="Refine Caption with AI"
                            className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 transition-all"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleCopyCaption(post)}
                            title="Copy Caption & Hashtags"
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all"
                          >
                            {copiedPostId === post.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: CARD GRID VIEW */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
            const allTags = [
              ...post.hashtags.brand,
              ...post.hashtags.niche,
              ...post.hashtags.audience
            ].slice(0, 5).join(' ');

            return (
              <div
                key={post.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md overflow-hidden flex flex-col justify-between hover:border-indigo-500/50 transition-all group"
              >
                <div>
                  {/* Card Header */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold">
                        Day {post.dayNumber}
                      </span>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {post.dayName}
                      </span>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${getPlatformBadgeColor(post.platform)}`}>
                      {post.platform}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-medium flex items-center"><Clock className="w-3 h-3 mr-1 text-indigo-400" /> {post.time}</span>
                      <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[10px] font-semibold text-slate-700 dark:text-slate-300">{post.contentType}</span>
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                      {post.topic}
                    </h3>

                    <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60">
                      <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-4 whitespace-pre-line font-sans">
                        {post.caption}
                      </p>
                    </div>

                    <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-mono line-clamp-1">
                      {allTags}
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold truncate">
                        📣 {post.cta}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-3 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectPostPreview(post)}
                    className="flex-1 py-1.5 px-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center space-x-1 transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    onClick={() => onSelectRefinePost(post)}
                    className="flex-1 py-1.5 px-2 bg-purple-600/10 hover:bg-purple-600/20 text-purple-600 dark:text-purple-300 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Polish</span>
                  </button>
                  <button
                    onClick={() => handleCopyCaption(post)}
                    className="py-1.5 px-2.5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-semibold transition-all"
                  >
                    {copiedPostId === post.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
