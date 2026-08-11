import React, { useState } from 'react';
import { PostItem } from '../types';
import {
  X, Heart, MessageCircle, Share2, Bookmark, MoreHorizontal,
  ThumbsUp, Repeat2, Send, Globe, Verified, Sparkles, Image as ImageIcon
} from 'lucide-react';

interface PostPreviewModalProps {
  post: PostItem;
  brandName: string;
  onClose: () => void;
}

export const PostPreviewModal: React.FC<PostPreviewModalProps> = ({
  post,
  brandName,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'instagram' | 'linkedin' | 'twitter' | 'facebook'>('instagram');

  const formattedBrandHandle = brandName.toLowerCase().replace(/\s+/g, '');

  const allHashtags = [
    ...post.hashtags.brand,
    ...post.hashtags.niche,
    ...post.hashtags.audience
  ].join(' ');

  // Sample stock visual matching image keywords
  const sampleVisualUrl = `https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl text-white">
        
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h3 className="font-bold text-sm text-white">Social Media Feed Preview</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Platform Simulator Tab Switcher */}
        <div className="flex border-b border-slate-800 bg-slate-900 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('instagram')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'instagram'
                ? 'border-pink-500 text-pink-400 font-bold bg-pink-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Instagram
          </button>
          <button
            onClick={() => setActiveTab('linkedin')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'linkedin'
                ? 'border-blue-500 text-blue-400 font-bold bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            LinkedIn
          </button>
          <button
            onClick={() => setActiveTab('twitter')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'twitter'
                ? 'border-sky-500 text-sky-400 font-bold bg-sky-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            X / Twitter
          </button>
          <button
            onClick={() => setActiveTab('facebook')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'facebook'
                ? 'border-indigo-500 text-indigo-400 font-bold bg-indigo-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Facebook
          </button>
        </div>

        {/* Modal Scrollable Feed Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          
          {/* INSTAGRAM PREVIEW */}
          {activeTab === 'instagram' && (
            <div className="bg-black border border-slate-800 rounded-2xl overflow-hidden shadow-xl max-w-sm mx-auto">
              {/* Profile Header */}
              <div className="p-3 flex items-center justify-between border-b border-slate-900">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-0.5">
                    <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center font-bold text-xs text-white uppercase">
                      {brandName.slice(0, 2)}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      {formattedBrandHandle} <Verified className="w-3 h-3 text-sky-400 fill-sky-400" />
                    </span>
                    <span className="text-[10px] text-slate-400 block">{post.contentType}</span>
                  </div>
                </div>
                <MoreHorizontal className="w-4 h-4 text-slate-400" />
              </div>

              {/* Visual Card Image */}
              <div className="relative aspect-square bg-slate-900 flex items-center justify-center overflow-hidden group">
                <img
                  src={sampleVisualUrl}
                  alt={post.topic}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider bg-indigo-600/80 px-2 py-0.5 rounded">
                    {post.contentType}
                  </span>
                  <p className="text-xs font-bold mt-1 line-clamp-1">{post.topic}</p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-3 space-y-2">
                <div className="flex items-center justify-between text-slate-200">
                  <div className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                    <MessageCircle className="w-5 h-5" />
                    <Send className="w-5 h-5" />
                  </div>
                  <Bookmark className="w-5 h-5" />
                </div>

                <div className="text-xs font-bold text-white">1,482 likes</div>

                {/* Caption & Hashtags */}
                <div className="text-xs text-slate-200 leading-relaxed font-sans space-y-1">
                  <span className="font-bold text-white mr-1.5">{formattedBrandHandle}</span>
                  <p className="whitespace-pre-line text-xs text-slate-300">{post.caption}</p>
                  <p className="text-sky-400 text-[11px] font-mono mt-2">{allHashtags}</p>
                </div>

                <div className="text-[10px] text-slate-500 uppercase mt-2">
                  {post.date} • {post.time}
                </div>
              </div>
            </div>
          )}

          {/* LINKEDIN PREVIEW */}
          {activeTab === 'linkedin' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm">
                  {brandName.slice(0, 2)}
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="font-bold text-xs text-white">{brandName}</span>
                    <span className="text-[10px] text-slate-400">• 1st</span>
                  </div>
                  <p className="text-[10px] text-slate-400">{post.topic}</p>
                  <div className="flex items-center text-[10px] text-slate-500 space-x-1">
                    <span>Just now</span>
                    <span>•</span>
                    <Globe className="w-3 h-3" />
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-200 whitespace-pre-line leading-relaxed font-sans">
                {post.caption}
                <div className="mt-2 text-blue-400 font-mono text-[11px]">{allHashtags}</div>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                <img src={sampleVisualUrl} alt="LinkedIn Asset" className="w-full h-48 object-cover" />
                <div className="p-3 bg-slate-950">
                  <span className="text-[10px] text-blue-400 font-bold uppercase">{post.contentType}</span>
                  <h4 className="text-xs font-bold text-white mt-0.5">{post.topic}</h4>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-semibold">
                <button className="flex items-center space-x-1 hover:text-blue-400"><ThumbsUp className="w-4 h-4" /> <span>Like</span></button>
                <button className="flex items-center space-x-1 hover:text-blue-400"><MessageCircle className="w-4 h-4" /> <span>Comment</span></button>
                <button className="flex items-center space-x-1 hover:text-blue-400"><Repeat2 className="w-4 h-4" /> <span>Repost</span></button>
                <button className="flex items-center space-x-1 hover:text-blue-400"><Send className="w-4 h-4" /> <span>Send</span></button>
              </div>
            </div>
          )}

          {/* TWITTER PREVIEW */}
          {activeTab === 'twitter' && (
            <div className="bg-black border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-full bg-sky-500 font-bold flex items-center justify-center text-white text-xs">
                    {brandName.slice(0, 2)}
                  </div>
                  <div>
                    <span className="font-bold text-xs text-white flex items-center gap-1">
                      {brandName} <Verified className="w-3.5 h-3.5 text-sky-400 fill-sky-400" />
                    </span>
                    <span className="text-[11px] text-slate-500">@{formattedBrandHandle}</span>
                  </div>
                </div>
                <MoreHorizontal className="w-4 h-4 text-slate-500" />
              </div>

              <p className="text-xs text-slate-200 whitespace-pre-line leading-relaxed font-sans">
                {post.caption}
              </p>

              <div className="text-sky-400 font-mono text-[11px]">{allHashtags}</div>

              <div className="rounded-xl overflow-hidden border border-slate-800">
                <img src={sampleVisualUrl} alt="Tweet Asset" className="w-full h-44 object-cover" />
              </div>

              <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-900">
                {post.time} • {post.date}
              </div>
            </div>
          )}

          {/* FACEBOOK PREVIEW */}
          {activeTab === 'facebook' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-full bg-indigo-600 font-bold flex items-center justify-center text-white text-xs">
                    {brandName.slice(0, 2)}
                  </div>
                  <div>
                    <span className="font-bold text-xs text-white">{brandName}</span>
                    <span className="text-[10px] text-slate-400 block">{post.date} @ {post.time}</span>
                  </div>
                </div>
                <MoreHorizontal className="w-4 h-4 text-slate-400" />
              </div>

              <p className="text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                {post.caption}
              </p>

              <div className="rounded-xl overflow-hidden border border-slate-800">
                <img src={sampleVisualUrl} alt="Facebook Asset" className="w-full h-48 object-cover" />
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-semibold">
                <button className="flex items-center space-x-1.5 hover:text-indigo-400"><ThumbsUp className="w-4 h-4" /> <span>Like</span></button>
                <button className="flex items-center space-x-1.5 hover:text-indigo-400"><MessageCircle className="w-4 h-4" /> <span>Comment</span></button>
                <button className="flex items-center space-x-1.5 hover:text-indigo-400"><Share2 className="w-4 h-4" /> <span>Share</span></button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
          <span>CTA Target: <strong className="text-white">{post.cta}</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all"
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
};
