/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrandBriefInput, MarketingCampaignResult, PostItem } from './types';
import { Navbar } from './components/Navbar';
import { BrandBriefWizard } from './components/BrandBriefWizard';
import { BrandBriefSummary } from './components/BrandBriefSummary';
import { ContentStrategyCard } from './components/ContentStrategyCard';
import { CalendarTable } from './components/CalendarTable';
import { DetailedCaptionsView } from './components/DetailedCaptionsView';
import { HashtagMatrix } from './components/HashtagMatrix';
import { ScheduleRecommendations } from './components/ScheduleRecommendations';
import { PostPreviewModal } from './components/PostPreviewModal';
import { RefineCaptionModal } from './components/RefineCaptionModal';
import { ExportModal } from './components/ExportModal';
import { generateSmartCampaign } from './utils/fallbackGenerator';
import { Sparkles, Calendar, Layers, Sliders, MessageSquare, Hash, Clock, Download, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [campaign, setCampaign] = useState<MarketingCampaignResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeView, setActiveView] = useState<'calendar' | 'brief' | 'strategy' | 'captions' | 'hashtags' | 'schedule' | 'all'>('all');
  
  // Modals state
  const [previewPost, setPreviewPost] = useState<PostItem | null>(null);
  const [refinePost, setRefinePost] = useState<PostItem | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showWizard, setShowWizard] = useState(true);

  // Load saved campaign on mount if exists
  useEffect(() => {
    const saved = localStorage.getItem('smm_agent_active_campaign');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.calendar) {
          setCampaign(parsed);
          setShowWizard(false);
        }
      } catch (e) {
        console.error('Failed to parse saved campaign', e);
      }
    }
  }, []);

  // Save campaign to localStorage whenever updated
  useEffect(() => {
    if (campaign) {
      localStorage.setItem('smm_agent_active_campaign', JSON.stringify(campaign));
    }
  }, [campaign]);

  const handleGenerateCampaign = async (brief: BrandBriefInput) => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(brief)
      });

      const data = await response.json();
      if (data.campaign) {
        setCampaign(data.campaign);
        setShowWizard(false);
        setActiveView('all');
      } else {
        // Fallback generator
        const fallback = generateSmartCampaign(brief);
        setCampaign(fallback);
        setShowWizard(false);
        setActiveView('all');
      }
    } catch (err) {
      console.error('Error generating campaign:', err);
      const fallback = generateSmartCampaign(brief);
      setCampaign(fallback);
      setShowWizard(false);
      setActiveView('all');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUpdatePost = (updatedPost: PostItem) => {
    if (!campaign) return;
    const updatedCalendar = campaign.calendar.map(p =>
      p.id === updatedPost.id ? updatedPost : p
    );
    setCampaign({
      ...campaign,
      calendar: updatedCalendar
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation Bar */}
      <Navbar
        onNewCampaign={() => setShowWizard(true)}
        onExport={() => setShowExportModal(true)}
        hasCampaign={!!campaign}
        isGenerating={isGenerating}
        activeView={activeView as any}
        setActiveView={(v) => { setActiveView(v as any); setShowWizard(false); }}
        brandName={campaign?.brief.brandName}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Wizard Form View */}
        {showWizard || !campaign ? (
          <BrandBriefWizard
            initialBrief={campaign?.brief}
            onSubmit={handleGenerateCampaign}
            isGenerating={isGenerating}
          />
        ) : (
          <div className="space-y-10">
            
            {/* View Sub-Navigation Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 flex flex-wrap items-center justify-between gap-2 shadow-lg">
              <div className="flex flex-wrap items-center gap-1 text-xs font-semibold">
                <button
                  onClick={() => setActiveView('all')}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeView === 'all'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Full Strategy Overview
                </button>
                <button
                  onClick={() => setActiveView('brief')}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeView === 'brief'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  A. Brand Brief
                </button>
                <button
                  onClick={() => setActiveView('strategy')}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeView === 'strategy'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  B. Content Strategy
                </button>
                <button
                  onClick={() => setActiveView('calendar')}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeView === 'calendar'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  C. 7-Day Calendar
                </button>
                <button
                  onClick={() => setActiveView('captions')}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeView === 'captions'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  D. Detailed Captions
                </button>
                <button
                  onClick={() => setActiveView('hashtags')}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeView === 'hashtags'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  E. Hashtag Strategy
                </button>
                <button
                  onClick={() => setActiveView('schedule')}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeView === 'schedule'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  F & G. Schedule & Growth
                </button>
              </div>

              <div className="flex items-center space-x-2 pr-2">
                <button
                  onClick={() => setShowWizard(true)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center space-x-1"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Edit Brief</span>
                </button>
              </div>
            </div>

            {/* SECTION DISPLAY SWITCHER */}

            {/* FULL ALL-IN-ONE VIEW */}
            {activeView === 'all' && (
              <div className="space-y-12">
                <BrandBriefSummary analysis={campaign.analysis} brief={campaign.brief} />
                <ContentStrategyCard strategy={campaign.strategy} brandVoice={campaign.brief.brandVoice} avoidTopics={campaign.brief.avoidTopics} />
                <CalendarTable
                  calendar={campaign.calendar}
                  onSelectPostPreview={(p) => setPreviewPost(p)}
                  onSelectRefinePost={(p) => setRefinePost(p)}
                  onUpdatePost={handleUpdatePost}
                />
                <DetailedCaptionsView
                  calendar={campaign.calendar}
                  onSelectPostPreview={(p) => setPreviewPost(p)}
                  onSelectRefinePost={(p) => setRefinePost(p)}
                />
                <HashtagMatrix calendar={campaign.calendar} />
                <ScheduleRecommendations
                  schedule={campaign.schedule}
                  suggestions={campaign.improvementSuggestions}
                  growthHacks={campaign.growthHacks}
                />
              </div>
            )}

            {/* INDIVIDUAL SECTIONS */}
            {activeView === 'brief' && (
              <BrandBriefSummary analysis={campaign.analysis} brief={campaign.brief} />
            )}

            {activeView === 'strategy' && (
              <ContentStrategyCard strategy={campaign.strategy} brandVoice={campaign.brief.brandVoice} avoidTopics={campaign.brief.avoidTopics} />
            )}

            {activeView === 'calendar' && (
              <CalendarTable
                calendar={campaign.calendar}
                onSelectPostPreview={(p) => setPreviewPost(p)}
                onSelectRefinePost={(p) => setRefinePost(p)}
                onUpdatePost={handleUpdatePost}
              />
            )}

            {activeView === 'captions' && (
              <DetailedCaptionsView
                calendar={campaign.calendar}
                onSelectPostPreview={(p) => setPreviewPost(p)}
                onSelectRefinePost={(p) => setRefinePost(p)}
              />
            )}

            {activeView === 'hashtags' && (
              <HashtagMatrix calendar={campaign.calendar} />
            )}

            {activeView === 'schedule' && (
              <ScheduleRecommendations
                schedule={campaign.schedule}
                suggestions={campaign.improvementSuggestions}
                growthHacks={campaign.growthHacks}
              />
            )}

          </div>
        )}

      </main>

      {/* MODALS */}
      {previewPost && campaign && (
        <PostPreviewModal
          post={previewPost}
          brandName={campaign.brief.brandName}
          onClose={() => setPreviewPost(null)}
        />
      )}

      {refinePost && campaign && (
        <RefineCaptionModal
          post={refinePost}
          brandName={campaign.brief.brandName}
          brandVoice={campaign.brief.brandVoice}
          onClose={() => setRefinePost(null)}
          onApplyRefine={(updatedPost) => handleUpdatePost(updatedPost)}
        />
      )}

      {showExportModal && campaign && (
        <ExportModal
          campaign={campaign}
          onClose={() => setShowExportModal(false)}
        />
      )}

    </div>
  );
}
