import { BrandBriefInput, MarketingCampaignResult, PostItem } from '../types';

export function generateSmartCampaign(brief: BrandBriefInput): MarketingCampaignResult {
  const brand = brief.brandName || 'Your Brand';
  const voice = brief.brandVoice || 'Friendly & Professional';
  const goal = brief.mainGoal || 'Sales & Engagement';
  const platforms = brief.platforms.length > 0 ? brief.platforms : ['Instagram', 'LinkedIn', 'Facebook'];
  const p1 = platforms[0] || 'Instagram';
  const p2 = platforms[1] || p1;
  const p3 = platforms[2] || p1;

  const themes = brief.contentThemes.length > 0
    ? brief.contentThemes
    : ['Educational Tips', 'Behind the Scenes', 'Product Spotlight', 'Customer Testimonial', 'Special Offer'];

  const cleanHashtags = brief.keywordsHashtags
    ? brief.keywordsHashtags.split(',').map(h => h.trim().replace(/^#/, ''))
    : ['BrandGrowth', 'SmallBusiness', 'DigitalMarketing', 'MarketingStrategy'];

  const startDateObj = brief.startDate ? new Date(brief.startDate) : new Date();

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const defaultPosts: PostItem[] = [
    {
      id: 'day-1',
      dayNumber: 1,
      dayName: daysOfWeek[0],
      date: formatDate(offsetDate(startDateObj, 0)),
      time: '08:30 AM',
      platform: p1,
      contentType: 'Carousel / Multi-slide',
      topic: `5 Game-Changing Secrets to ${brief.description ? brief.description.slice(0, 35) + '...' : 'Achieve Your Goals'}`,
      objective: 'Educational / Awareness',
      shortDescription: `An interactive carousel breaking down the top 5 common misconceptions and actionable tips about ${themes[0] || 'our offer'}.`,
      caption: `🚀 Ever wonder why so many struggle to get real results with ${themes[0] || 'their daily routine'}?\n\nSwipe through ➡️ to discover 5 simple, proven steps that change everything for ${brief.targetAudience.slice(0, 40) || 'our community'}.\n\n💡 Pro Tip: Step #3 is the one 90% of people overlook!\n\nSave this post so you can reference it later, and drop a comment with your favorite tip below! 👇`,
      cta: 'Save this post & comment your favorite tip below!',
      hashtags: {
        brand: [`#${brand.replace(/\s+/g, '')}`, `#${brand.replace(/\s+/g, '')}Tips`],
        niche: [`#${cleanHashtags[0] || 'IndustryTips'}`, `#${cleanHashtags[1] || 'ExpertAdvice'}`],
        audience: ['#SmartChoices', '#DailyInspiration', '#CommunityFirst'],
        trending: ['#GrowthMindset', '#TrendingTips', '#WeeklyGoal']
      },
      visualPrompt: `Minimalist, clean graphic design with bold typography on a soft background featuring ${brand} branding and carousel indicator dots.`,
      imageKeywords: `${themes[0] || 'workspace'}, modern, clean`,
      engagementTip: 'Reply to every comment within the first 60 minutes to boost algorithmic reach!'
    },
    {
      id: 'day-2',
      dayNumber: 2,
      dayName: daysOfWeek[1],
      date: formatDate(offsetDate(startDateObj, 1)),
      time: '12:15 PM',
      platform: p2,
      contentType: 'Behind-The-Scenes Video / Story',
      topic: `Behind The Scenes: How We Create ${brand}'s Signature Experience`,
      objective: 'Trust & Engagement',
      shortDescription: `A genuine peek behind the curtain showing the craftsmanship, values, and passion behind ${brand}.`,
      caption: `✨ Real talk: People ask us how we maintain such uncompromising quality at ${brand}.\n\nHere is a raw, unedited look at our day-to-day process!\n\nFrom sourcing the finest materials to verifying every single detail, we don't take shortcuts because ${brief.targetAudience.slice(0, 30) || 'our customers'} deserve the best.\n\nWhich part of our process surprised you the most? Tell us in the comments! 💬`,
      cta: 'Comment below: What surprised you most about our process?',
      hashtags: {
        brand: [`#${brand.replace(/\s+/g, '')}`, `#Inside${brand.replace(/\s+/g, '')}`],
        niche: [`#BehindTheScenes`, `#Craftsmanship`, `#BehindTheBrand`],
        audience: ['#AuthenticBusiness', '#TransparencyMatters'],
        trending: ['#WorkInProgress', '#MakerLife']
      },
      visualPrompt: `Authentic candid photo or reel preview showing hands-on workspace activity at ${brand} with warm ambient lighting.`,
      imageKeywords: 'workshop, process, authentic, craft',
      engagementTip: 'Post a matching Story with a quick poll asking "Did you know we do this?"'
    },
    {
      id: 'day-3',
      dayNumber: 3,
      dayName: daysOfWeek[2],
      date: formatDate(offsetDate(startDateObj, 2)),
      time: '05:00 PM',
      platform: p1,
      contentType: 'Reel / Short Video',
      topic: `Problem vs. Solution: The Ultimate Upgrade for ${brief.targetAudience.slice(0, 30) || 'You'}`,
      objective: 'Sales & Conversion',
      shortDescription: 'A dynamic video highlighting the frustrating old way vs the seamless new way using our product/service.',
      caption: `Stop settling for the old, frustrating way! 🛑\n\nIf you're tired of ${brief.avoidTopics ? brief.avoidTopics.slice(0, 35) : 'wasting time and energy'}, there is a smarter way forward.\n\nWith ${brand}, you get:\n✅ Instant efficiency & peace of mind\n✅ Tailored solutions crafted for ${brief.targetAudience.slice(0, 30) || 'your needs'}\n✅ Proven results backed by our community\n\n👉 Tap the link in our bio to grab your exclusive offer today!`,
      cta: 'Tap the link in bio to claim your exclusive offer!',
      hashtags: {
        brand: [`#${brand.replace(/\s+/g, '')}`, `#${brand.replace(/\s+/g, '')}Offer`],
        niche: [`#${cleanHashtags[2] || 'Solutions'}`, `#ProductHighlight`],
        audience: ['#LifeHacks', '#MustHave', '#GameChanger'],
        trending: ['#ReelsViral', '#TrendingAudio']
      },
      visualPrompt: `Split-screen visual or quick-cut video comparison showing 'Before' vs 'After' using ${brand}.`,
      imageKeywords: 'transformation, success, aesthetic',
      engagementTip: 'Add trending upbeat audio to increase discoverability on the Explore page.'
    },
    {
      id: 'day-4',
      dayNumber: 4,
      dayName: daysOfWeek[3],
      date: formatDate(offsetDate(startDateObj, 3)),
      time: '09:00 AM',
      platform: p3,
      contentType: 'Customer Spotlight / Testimonial',
      topic: `Customer Success Story: How Sarah Achieved Major Results with ${brand}`,
      objective: 'Social Proof & Trust',
      shortDescription: 'A real client testimonial highlighting tangible benefits and human connection.',
      caption: `"I was skeptical at first, but ${brand} completely exceeded my expectations!" - Sarah M. ⭐⭐⭐⭐⭐\n\nWhen Sarah first came to us, she was struggling with finding a reliable solution that fit her lifestyle.\n\nAfter working with ${brand}:\n🌟 3x faster results\n🌟 Zero stress & full peace of mind\n🌟 Continuous support every step of the way\n\nThank you, Sarah, for being an inspiring part of our family! ❤️\n\nReady for your own success story? DM us "START" to learn more!`,
      cta: 'Send us a DM with "START" to get tailored recommendations!',
      hashtags: {
        brand: [`#${brand.replace(/\s+/g, '')}Reviews`, `#${brand.replace(/\s+/g, '')}Family`],
        niche: ['#CustomerReview', '#ClientSuccess', '#5StarReview'],
        audience: ['#RealResults', '#InspirationDaily'],
        trending: ['#TestimonialThursday', '#ProofIsPosting']
      },
      visualPrompt: `Elegant quote badge with 5 gold stars and a warm portrait photo of a happy customer.`,
      imageKeywords: 'happy customer, portrait, smile, review',
      engagementTip: 'Tag the customer (with permission) or re-share on Stories for double exposure.'
    },
    {
      id: 'day-5',
      dayNumber: 5,
      dayName: daysOfWeek[4],
      date: formatDate(offsetDate(startDateObj, 4)),
      time: '03:30 PM',
      platform: p1,
      contentType: 'Interactive Poll / Question Graphic',
      topic: `Community Question: Which ${themes[1] || 'Option'} Fits Your Style Best?`,
      objective: 'Audience Engagement',
      shortDescription: 'An interactive debate/question post encouraging high comment volume and sticker responses.',
      caption: `We need your input, ${brand} family! 🤔👇\n\nIf you had to pick ONLY ONE for the rest of the year, which one are you choosing?\n\nOption A 🅰️: ${themes[0] || 'Focus on Quality'}\nOption B 🅱️: ${themes[1] || 'Focus on Speed & Ease'}\n\nDrop A or B in the comments right now! We're pinning the most creative answer! 📌`,
      cta: 'Vote A or B in the comments below!',
      hashtags: {
        brand: [`#${brand.replace(/\s+/g, '')}Community`],
        niche: ['#CommunityPoll', '#FridayDebate', '#EngageWithUs'],
        audience: ['#WhatWouldYouChoose', '#YourOpinionCounts'],
        trending: ['#FridayVibes', '#WeeklyDebate']
      },
      visualPrompt: `High contrast split comparison image with bold 'A vs B' typography and vibrant brand accents.`,
      imageKeywords: 'choice, options, minimal aesthetic',
      engagementTip: 'Pin 3 top comments and ask follow-up questions to keep the conversation going.'
    },
    {
      id: 'day-6',
      dayNumber: 6,
      dayName: daysOfWeek[5],
      date: formatDate(offsetDate(startDateObj, 5)),
      time: '11:00 AM',
      platform: p2,
      contentType: 'Single Image Showcase',
      topic: `The Weekend Essential: Spotlight on ${brand}'s Core Value`,
      objective: 'Brand Awareness & Lifestyle',
      shortDescription: 'A relaxing lifestyle aesthetic post matching the weekend relaxed mindset.',
      caption: `Weekend mood activated 🌿✨\n\nTake a moment to slow down and enjoy the small moments. At ${brand}, we believe that quality living starts with conscious choices.\n\nWhether you're unwinding at home or exploring somewhere new, what is your go-to weekend ritual?\n\nShare your weekend plans with us below! 👇`,
      cta: 'Share your favorite weekend ritual in the comments!',
      hashtags: {
        brand: [`#${brand.replace(/\s+/g, '')}Lifestyle`],
        niche: ['#WeekendVibes', '#ConsciousLiving', '#SlowDown'],
        audience: ['#SelfCareWeekend', '#GoodVibesOnly'],
        trending: ['#SaturdayMood', '#AestheticFeeds']
      },
      visualPrompt: `Warm, sunlight-dappled lifestyle photo showcasing ${brand} in a natural, cozy setting.`,
      imageKeywords: 'weekend, relaxed, lifestyle, cozy',
      engagementTip: 'Great day to post on Stories with a "Weekend Mood" question box.'
    },
    {
      id: 'day-7',
      dayNumber: 7,
      dayName: daysOfWeek[6],
      date: formatDate(offsetDate(startDateObj, 6)),
      time: '06:00 PM',
      platform: p1,
      contentType: 'Storytelling / Founder Note',
      topic: `Weekly Reflection & Look Ahead: Why We Started ${brand}`,
      objective: 'Brand Storytelling & Loyalty',
      shortDescription: 'A heartfelt Sunday reflection connecting deeply with brand origins and upcoming week goals.',
      caption: `As this week comes to a close, we wanted to share a quick reminder of why ${brand} exists in the first place.\n\nWhen we launched, our goal was simple: to serve ${brief.targetAudience.slice(0, 40) || 'our audience'} with honesty, passion, and unyielding quality.\n\nThank you to everyone who supported us this week—whether you liked a post, shared a story, or placed an order!\n\nGet ready for an exciting announcement coming next week. Turn on post notifications so you don't miss it! 🔔`,
      cta: 'Turn on post notifications so you never miss an update!',
      hashtags: {
        brand: [`#${brand.replace(/\s+/g, '')}Story`],
        niche: ['#FounderStory', '#WeeklyReflection', '#GratitudePost'],
        audience: ['#SmallBusinessJourney', '#SundayThoughts'],
        trending: ['#SundayReset', '#InspireDaily']
      },
      visualPrompt: `Relatable, high quality image of founder or team with a warm smile, conveying sincerity and gratitude.`,
      imageKeywords: 'reflection, founder, warm, smile',
      engagementTip: 'Tease an upcoming launch or giveaway in the caption to drive notification turns-on!'
    }
  ];

  return {
    id: 'campaign-' + Date.now(),
    createdAt: Date.now(),
    brief,
    analysis: {
      brandIdentity: `${brand} is positioned as a distinct, customer-centric brand delivering high value in the ${brief.description.slice(0, 50) || 'market'}. Key attributes include quality, authenticity, and clear resonance with ${brief.targetAudience.slice(0, 40) || 'target customers'}.`,
      targetAudienceSummary: brief.targetAudience || 'Conscious consumers seeking quality and reliability.',
      brandVoiceGuidelines: [
        `Tone: ${voice}`,
        'Keep messaging clear, direct, and free from corporate jargon.',
        `Highlight value propositions focused on ${goal}.`,
        brief.avoidTopics ? `Strictly avoid: ${brief.avoidTopics}` : 'Maintain positive, supportive framing.'
      ],
      contentPillars: [
        { name: themes[0] || 'Education & Value', percentage: '35%', description: 'Actionable tips, tutorials, and insights that establish authority.' },
        { name: themes[1] || 'Behind The Scenes & Trust', percentage: '25%', description: 'Authentic process looks, team culture, and brand transparency.' },
        { name: themes[2] || 'Promotional & Product Spotlight', percentage: '20%', description: 'Direct offer highlights, benefits, and call-to-action posts.' },
        { name: themes[3] || 'Community & Social Proof', percentage: '20%', description: 'Customer testimonials, polls, questions, and storytelling.' }
      ],
      marketingGoalStrategy: `Primary Focus: ${goal}. Content is structured to build top-of-funnel awareness through educational carousels, middle-of-funnel trust through behind-the-scenes/testimonials, and bottom-of-funnel conversions via clear CTAs.`,
      recommendedContentStyle: `A balanced mix of high-contrast visual carousels, short-form video reels, humanized story clips, and single-image aesthetic posts styled with a ${voice} tone.`
    },
    strategy: {
      overallStrategy: `Drive sustainable audience growth and conversion for ${brand} by aligning content pillars with ${goal} across ${platforms.join(', ')}.`,
      toneAndStyleNotes: `Maintain a ${voice} tone. Captions start with strong 1-2 line hooks, followed by value bullets, and conclude with a single, high-frictionless Call To Action (CTA).`,
      platformGuidelines: platforms.map(p => ({
        platform: p,
        advice: getPlatformAdvice(p),
        recommendedFormat: getPlatformFormat(p)
      })),
      contentMixRatio: [
        { type: 'Educational / Tips', ratio: '35%' },
        { type: 'Behind-The-Scenes', ratio: '25%' },
        { type: 'Promotional / Offers', ratio: '20%' },
        { type: 'Testimonials & Polls', ratio: '20%' }
      ]
    },
    calendar: defaultPosts,
    schedule: platforms.map(p => ({
      platform: p,
      bestTimes: getBestTimesForPlatform(p),
      audienceRationale: `Based on active usage windows for ${brief.targetAudience.slice(0, 30) || 'target audience'} on ${p}.`
    })),
    improvementSuggestions: [
      '⚡ **Hook Optimization**: Ensure the first 3 words of every caption contain a curiosity gap or emotional hook before the line break.',
      '📱 **Video First**: Repurpose carousel posts into 15-second Reels/Shorts with text overlays for 3x organic reach.',
      '💬 **First 60-Minute Engagement**: Reply to every comment within the first hour of posting to signals algorithms for boost.',
      '🏷️ **Hashtag Strategy**: Keep hashtags in the first comment or spaced at the bottom of captions for clean visual aesthetics.',
      '📊 **Weekly Analytics Audit**: Track which content pillar generated the highest save/share ratio and double down next week.'
    ],
    growthHacks: [
      'Collaborate with 2 micro-creators in your niche for co-authored Instagram Collab posts.',
      'Run a weekly Q&A story sticker and turn top answers into full posts for the following week.',
      'Create a free downloadable checklist or guide as a lead magnet linked in your bio.'
    ]
  };
}

function offsetDate(baseDate: Date, days: number): Date {
  const result = new Date(baseDate);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate(d: Date): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function getPlatformAdvice(platform: string): string {
  switch (platform.toLowerCase()) {
    case 'instagram':
      return 'Focus on high visual quality, 1080x1350 vertical carousels, reels with trending audio, and story polls.';
    case 'linkedin':
      return 'Emphasize professional insights, structured line breaks, industry frameworks, and document slides (PDFs).';
    case 'facebook':
      return 'Leverage community discussions, longer video posts, link previews, and local audience engagement.';
    case 'x (twitter)':
    case 'twitter':
    case 'x':
      return 'Prioritize punchy hooks, thread breakdowns, concise value drops, and active conversation replies.';
    case 'tiktok':
      return 'Prioritize fast pacing, raw authentic mobile video, text on screen, and native viral audio trends.';
    case 'pinterest':
      return 'Focus on 2:3 vertical pins, rich SEO descriptions, aesthetic lifestyle imagery, and direct site destination links.';
    default:
      return 'Focus on clear messaging, value-first content, and strong call to actions.';
  }
}

function getPlatformFormat(platform: string): string {
  switch (platform.toLowerCase()) {
    case 'instagram': return 'Reels (9:16), Carousels (4:5), Stories (9:16)';
    case 'linkedin': return 'PDF Document Swipes, Image + Longform Text, Polls';
    case 'facebook': return 'Short Videos, Image + Caption, Link Posts';
    case 'x (twitter)':
    case 'twitter':
    case 'x': return 'Text Threads, Single Image + Hook, Video Clips';
    case 'tiktok': return 'Vertical Short Video (9:16) with captions';
    case 'pinterest': return 'Vertical Pins (2:3 aspect ratio)';
    default: return 'Image / Video + Caption';
  }
}

function getBestTimesForPlatform(platform: string): string[] {
  switch (platform.toLowerCase()) {
    case 'instagram': return ['08:30 AM', '12:15 PM', '07:00 PM'];
    case 'linkedin': return ['07:45 AM', '11:30 AM', '05:15 PM'];
    case 'facebook': return ['09:00 AM', '01:00 PM', '08:00 PM'];
    case 'x (twitter)':
    case 'twitter':
    case 'x': return ['08:00 AM', '12:00 PM', '06:30 PM'];
    case 'tiktok': return ['10:00 AM', '03:00 PM', '09:00 PM'];
    case 'pinterest': return ['02:00 PM', '08:00 PM', '10:00 PM'];
    default: return ['09:00 AM', '01:00 PM', '06:00 PM'];
  }
}

