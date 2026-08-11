export interface BrandBriefInput {
  brandName: string;
  description: string;
  targetAudience: string;
  brandVoice: string;
  customVoice?: string;
  contentThemes: string[];
  platforms: string[];
  mainGoal: string;
  postingFrequency: string;
  keywordsHashtags: string;
  avoidTopics: string;
  startDate: string;
}

export interface ContentPillar {
  name: string;
  percentage: string;
  description: string;
}

export interface BrandBriefAnalysis {
  brandIdentity: string;
  targetAudienceSummary: string;
  brandVoiceGuidelines: string[];
  contentPillars: ContentPillar[];
  marketingGoalStrategy: string;
  recommendedContentStyle: string;
}

export interface PlatformGuideline {
  platform: string;
  advice: string;
  recommendedFormat: string;
}

export interface ContentStrategy {
  overallStrategy: string;
  toneAndStyleNotes: string;
  platformGuidelines: PlatformGuideline[];
  contentMixRatio: { type: string; ratio: string }[];
}

export interface PostHashtags {
  brand: string[];
  niche: string[];
  audience: string[];
  trending: string[];
}

export interface PostItem {
  id: string;
  dayNumber: number; // 1 to 7
  dayName: string; // "Monday", "Tuesday", etc.
  date: string; // "Aug 12, 2026"
  time: string; // "09:00 AM"
  platform: string; // "Instagram", "LinkedIn", "X (Twitter)", "Facebook", "TikTok"
  contentType: string; // "Reel", "Carousel", "Image", "Story", "Text post", "Poll"
  topic: string;
  objective: string; // "Sales", "Engagement", "Awareness", "Trust", "Leads"
  shortDescription: string;
  caption: string;
  cta: string;
  hashtags: PostHashtags;
  visualPrompt: string;
  imageKeywords: string;
  engagementTip?: string;
}

export interface ScheduleRecommendation {
  platform: string;
  bestTimes: string[];
  audienceRationale: string;
}

export interface MarketingCampaignResult {
  id: string;
  createdAt: number;
  brief: BrandBriefInput;
  analysis: BrandBriefAnalysis;
  strategy: ContentStrategy;
  calendar: PostItem[];
  schedule: ScheduleRecommendation[];
  improvementSuggestions: string[];
  growthHacks: string[];
}

export interface PresetProfile {
  id: string;
  title: string;
  industry: string;
  iconName: string;
  brief: BrandBriefInput;
}
