import React, { useState } from 'react';
import { BrandBriefInput, PresetProfile } from '../types';
import { PRESET_PROFILES } from '../data/presets';
import {
  Sparkles, Coffee, Zap, Heart, ShoppingBag, GraduationCap,
  HelpCircle, Plus, X, ArrowRight, AlertCircle, Check, Info, Settings2
} from 'lucide-react';

interface BrandBriefWizardProps {
  initialBrief?: BrandBriefInput;
  onSubmit: (brief: BrandBriefInput) => void;
  isGenerating: boolean;
}

const VOICE_PRESETS = [
  'Friendly & Approachable',
  'Professional & Authoritative',
  'Luxury & Sophisticated',
  'Playful & Witty',
  'Motivational & Inspiring',
  'Educational & Clear',
  'Bold & Direct',
  'Casual & Conversational'
];

const PLATFORM_OPTIONS = [
  'Instagram',
  'LinkedIn',
  'Facebook',
  'X (Twitter)',
  'TikTok',
  'Pinterest',
  'YouTube Shorts'
];

const THEME_SUGGESTIONS = [
  'Behind the Scenes',
  'Educational Tips & Guides',
  'Product Spotlights',
  'Customer Stories / Reviews',
  'Promotional Discounts',
  'Industry Trends',
  'Q&A / Interactive Polls',
  'Founder Story & Values',
  'Lifestyle & Aesthetic',
  'User Generated Content'
];

const GOAL_OPTIONS = [
  'Sales & Conversions',
  'Brand Awareness',
  'Audience Engagement & Community',
  'Lead Generation & Email List',
  'Follower Growth & Authority'
];

export const BrandBriefWizard: React.FC<BrandBriefWizardProps> = ({
  initialBrief,
  onSubmit,
  isGenerating
}) => {
  const defaultBrief: BrandBriefInput = initialBrief || {
    brandName: '',
    description: '',
    targetAudience: '',
    brandVoice: 'Friendly & Approachable',
    contentThemes: ['Educational Tips & Guides', 'Behind the Scenes', 'Product Spotlights'],
    platforms: ['Instagram', 'LinkedIn', 'Facebook'],
    mainGoal: 'Sales & Conversions',
    postingFrequency: '1 post / day',
    keywordsHashtags: '#SmallBusiness, #Growth, #BrandStrategy',
    avoidTopics: '',
    startDate: new Date().toISOString().split('T')[0]
  };

  const [form, setForm] = useState<BrandBriefInput>(defaultBrief);
  const [customTheme, setCustomTheme] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSelectPreset = (preset: PresetProfile) => {
    setForm({ ...preset.brief });
    setErrors({});
  };

  const togglePlatform = (p: string) => {
    const exists = form.platforms.includes(p);
    let updated: string[];
    if (exists) {
      updated = form.platforms.filter(x => x !== p);
    } else {
      updated = [...form.platforms, p];
    }
    setForm({ ...form, platforms: updated });
  };

  const toggleTheme = (t: string) => {
    const exists = form.contentThemes.includes(t);
    let updated: string[];
    if (exists) {
      updated = form.contentThemes.filter(x => x !== t);
    } else {
      updated = [...form.contentThemes, t];
    }
    setForm({ ...form, contentThemes: updated });
  };

  const handleAddCustomTheme = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTheme.trim()) return;
    if (!form.contentThemes.includes(customTheme.trim())) {
      setForm({ ...form, contentThemes: [...form.contentThemes, customTheme.trim()] });
    }
    setCustomTheme('');
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!form.brandName.trim()) newErrors.brandName = 'Brand name is required';
    if (!form.description.trim()) newErrors.description = 'Product or service description is required';
    if (!form.targetAudience.trim()) newErrors.targetAudience = 'Target audience is required';
    if (form.platforms.length === 0) newErrors.platforms = 'Select at least one social media platform';
    if (form.contentThemes.length === 0) newErrors.contentThemes = 'Select at least one content theme';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  const getPresetIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee': return <Coffee className="w-4 h-4 text-amber-400" />;
      case 'Zap': return <Zap className="w-4 h-4 text-cyan-400" />;
      case 'Heart': return <Heart className="w-4 h-4 text-rose-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-4 h-4 text-emerald-400" />;
      case 'GraduationCap': return <GraduationCap className="w-4 h-4 text-purple-400" />;
      default: return <Sparkles className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      
      {/* Header Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-semibold text-indigo-300 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Brand Brief Setup</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Social Media Marketing Agent
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Fill in your Brand Brief below. Our AI Marketing Agent will analyze your target audience, tone, and goals to build a structured 7-day content calendar.
        </p>
      </div>

      {/* Preset Quick Loader Buttons */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 mb-8 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Settings2 className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Or Choose a Sample Brand Brief (1-Click Load)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">Click to fill instant template</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {PRESET_PROFILES.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className="flex flex-col items-start p-3 bg-slate-800/80 hover:bg-slate-750 hover:border-indigo-500/50 border border-slate-700/80 rounded-xl transition-all text-left group"
            >
              <div className="flex items-center space-x-2 mb-1">
                {getPresetIcon(preset.iconName)}
                <span className="text-xs font-bold text-white group-hover:text-indigo-300 truncate">
                  {preset.title}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 line-clamp-1">{preset.industry}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Brand Brief Form */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden p-6 sm:p-8 space-y-8">
        
        {/* Section 1 & 2: Brand Name & Product/Service Description */}
        <div className="space-y-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-xs font-bold">1</span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Brand Basics</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                1. Brand Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Roast & Roots Coffee"
                value={form.brandName}
                onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border ${
                  errors.brandName ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all`}
              />
              {errors.brandName && <p className="mt-1 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.brandName}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                8. Preferred Posting Frequency & Start Date
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={form.postingFrequency}
                  onChange={(e) => setForm({ ...form, postingFrequency: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                >
                  <option value="1 post / day">1 post / day (Recommended)</option>
                  <option value="2 posts / day">2 posts / day</option>
                  <option value="Weekdays only">Mon - Fri only</option>
                </select>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              2. Product or Service Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              placeholder="What do you offer? What makes your product or service unique or high quality?"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border ${
                errors.description ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all`}
            />
            {errors.description && <p className="mt-1 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.description}</p>}
          </div>
        </div>

        {/* Section 3 & 4: Target Audience & Brand Voice */}
        <div className="space-y-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-xs font-bold">2</span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Audience & Voice</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              3. Target Audience <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={2}
              placeholder="Who are your ideal customers? Describe demographics, interests, pain points, or lifestyle (e.g., Remote professionals aged 25-40 who love sustainability)."
              value={form.targetAudience}
              onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border ${
                errors.targetAudience ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all`}
            />
            {errors.targetAudience && <p className="mt-1 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.targetAudience}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              4. Brand Voice (Tone of Voice)
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {VOICE_PRESETS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setForm({ ...form, brandVoice: v })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    form.brandVoice === v
                      ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-500/50'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Or write custom voice (e.g., Warm, witty, slightly sarcastic yet educational)"
              value={form.brandVoice}
              onChange={(e) => setForm({ ...form, brandVoice: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
            />
          </div>
        </div>

        {/* Section 5, 6 & 7: Themes, Platforms, Main Goal */}
        <div className="space-y-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-xs font-bold">3</span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Themes, Platforms & Goals</h3>
          </div>

          {/* Social Media Platforms */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              6. Social Media Platforms <span className="text-rose-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {PLATFORM_OPTIONS.map((p) => {
                const isSelected = form.platforms.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePlatform(p)}
                    className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                    <span>{p}</span>
                  </button>
                );
              })}
            </div>
            {errors.platforms && <p className="mt-1 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.platforms}</p>}
          </div>

          {/* Content Themes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              5. Main Content Themes / Pillars <span className="text-rose-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {THEME_SUGGESTIONS.map((t) => {
                const isSelected = form.contentThemes.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTheme(t)}
                    className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-purple-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isSelected ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    <span>{t}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Theme Adder */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add custom theme (e.g., Weekly Customer Case Studies)"
                value={customTheme}
                onChange={(e) => setCustomTheme(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddCustomTheme(e); }}
                className="flex-1 px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
              />
              <button
                type="button"
                onClick={handleAddCustomTheme}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all"
              >
                Add Theme
              </button>
            </div>
            {errors.contentThemes && <p className="mt-1 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.contentThemes}</p>}
          </div>

          {/* Main Goal */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              7. Main Marketing Goal
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {GOAL_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setForm({ ...form, mainGoal: g })}
                  className={`p-3 rounded-xl text-xs font-semibold border text-left transition-all ${
                    form.mainGoal === g
                      ? 'bg-indigo-500/10 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-bold'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section 9 & 10: Keywords, Hashtags & Avoid Topics */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-xs font-bold">4</span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Keywords & Safety Constraints</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                9. Important Keywords or Core Hashtags
              </label>
              <input
                type="text"
                placeholder="e.g. #SpecialtyCoffee, #EcoFriendly, #BrewingGuide"
                value={form.keywordsHashtags}
                onChange={(e) => setForm({ ...form, keywordsHashtags: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                10. Topics, Words, or Styles to Avoid
              </label>
              <input
                type="text"
                placeholder="e.g. Corporate jargon, political topics, aggressive sales pitches"
                value={form.avoidTopics}
                onChange={(e) => setForm({ ...form, avoidTopics: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs text-slate-500">
            <Info className="w-4 h-4 text-indigo-400 flex-shrink-0" />
            <span>Generates 7 distinct posts, captions, hashtags, schedule & brand strategy.</span>
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Generating Strategy & 7-Day Calendar...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate 7-Day Content Calendar</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
