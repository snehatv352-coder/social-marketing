import { PresetProfile } from '../types';

export const PRESET_PROFILES: PresetProfile[] = [
  {
    id: 'eco-coffee',
    title: 'Roast & Roots Coffee',
    industry: 'Food & Beverage / Specialty Coffee',
    iconName: 'Coffee',
    brief: {
      brandName: 'Roast & Roots Coffee',
      description: 'An artisanal, eco-friendly coffee roaster providing ethically sourced, single-origin beans and compostable coffee pods for conscious coffee lovers.',
      targetAudience: 'Eco-conscious millennials, remote professionals, coffee connoisseurs aged 22-42 who value sustainability and craft flavor.',
      brandVoice: 'Friendly & Warm',
      contentThemes: [
        'Behind-the-scenes roasting',
        'Brewing tips & guides',
        'Sustainability & farmer stories',
        'Customer testimonials',
        'Promotional discounts'
      ],
      platforms: ['Instagram', 'Facebook', 'TikTok', 'Pinterest'],
      mainGoal: 'Sales & Conversions',
      postingFrequency: '1 post / day',
      keywordsHashtags: '#SpecialtyCoffee, #EcoCoffee, #SustainableLiving, #CoffeeCulture, #EthicalSourcing',
      avoidTopics: 'Aggressive sales pitches, corporate jargon, political debates, disposable plastic references',
      startDate: new Date().toISOString().split('T')[0]
    }
  },
  {
    id: 'saas-growth',
    title: 'FlowDesk AI',
    industry: 'B2B Software / Productivity',
    iconName: 'Zap',
    brief: {
      brandName: 'FlowDesk AI',
      description: 'An AI-powered workflow automation platform designed for remote teams to streamline project management, async communication, and client reporting.',
      targetAudience: 'Startup founders, project managers, agency owners, and tech team leads seeking efficient async workflows.',
      brandVoice: 'Professional & Authoritative',
      contentThemes: [
        'Productivity frameworks',
        'AI prompt tips',
        'Case studies & ROI stats',
        'Feature breakdowns',
        'Future of work insights'
      ],
      platforms: ['LinkedIn', 'X (Twitter)', 'YouTube Shorts'],
      mainGoal: 'Lead Generation',
      postingFrequency: '1 post / day',
      keywordsHashtags: '#ProductivityTools, #AIWorkflows, #RemoteWork, #B2BSaaS, #AgileManagement',
      avoidTopics: 'Fluff, overly technical code snippets, meme content that lacks value',
      startDate: new Date().toISOString().split('T')[0]
    }
  },
  {
    id: 'wellness-studio',
    title: 'Solstice Yoga & Mind',
    industry: 'Health & Wellness',
    iconName: 'Heart',
    brief: {
      brandName: 'Solstice Yoga & Mind',
      description: 'A boutique holistic wellness and yoga studio offering heated vinyasa classes, sound bath therapy, and mindful breathwork workshops.',
      targetAudience: 'Busy urban professionals, fitness enthusiasts, and individuals seeking stress relief, mindfulness, and community.',
      brandVoice: 'Motivational & Inspiring',
      contentThemes: [
        'Daily mindfulness quotes',
        'Pose breakdowns & tutorials',
        'Instructor spotlights',
        'Workshop announcements',
        'Member transformation stories'
      ],
      platforms: ['Instagram', 'TikTok', 'Facebook'],
      mainGoal: 'Audience Engagement',
      postingFrequency: '1 post / day',
      keywordsHashtags: '#MindfulLiving, #YogaPractice, #Breathwork, #SelfCareDaily, #HolisticHealth',
      avoidTopics: 'Extreme dieting, toxic positivity, intense weight loss claims',
      startDate: new Date().toISOString().split('T')[0]
    }
  },
  {
    id: 'sustainable-fashion',
    title: 'Lumina Organic Wear',
    industry: 'Fashion & E-Commerce',
    iconName: 'ShoppingBag',
    brief: {
      brandName: 'Lumina Organic Wear',
      description: 'A slow-fashion brand crafting timeless capsule wardrobe essentials from 100% GOTS certified organic cotton and linen.',
      targetAudience: 'Minimalist fashion lovers, eco-minded consumers aged 25-45 looking for durable, chic clothing.',
      brandVoice: 'Luxury & Sophisticated',
      contentThemes: [
        'Capsule wardrobe styling',
        'Fabric & transparency guides',
        'New collection previews',
        'Customer lookbooks',
        'Zero-waste fashion tips'
      ],
      platforms: ['Instagram', 'Pinterest', 'TikTok'],
      mainGoal: 'Brand Awareness',
      postingFrequency: '1 post / day',
      keywordsHashtags: '#SlowFashion, #CapsuleWardrobe, #OrganicCotton, #SustainableStyle, #MinimalistFashion',
      avoidTopics: 'Fast fashion trends, impulse buy countdowns, flashy bright colors',
      startDate: new Date().toISOString().split('T')[0]
    }
  },
  {
    id: 'solopreneur-course',
    title: 'Creator Launchpad',
    industry: 'Education & Digital Products',
    iconName: 'GraduationCap',
    brief: {
      brandName: 'Creator Launchpad',
      description: 'Online mentorship programs and templates helping freelance designers and writers scale to $10k/month without burnout.',
      targetAudience: 'Freelancers, digital nomads, and creative entrepreneurs wanting predictable client pipelines and systemized offers.',
      brandVoice: 'Bold & Direct',
      contentThemes: [
        'Pricing & proposal hacks',
        'Client onboarding templates',
        'Mindset shifts',
        'Free webinar invitations',
        'Student income wins'
      ],
      platforms: ['LinkedIn', 'X (Twitter)', 'Instagram'],
      mainGoal: 'Sales & Conversions',
      postingFrequency: '1 post / day',
      keywordsHashtags: '#FreelanceLife, #CreativeEntrepreneur, #DigitalProducts, #ScalingBusiness, #WorkFromAnywhere',
      avoidTopics: 'Get rich quick schemes, unverified revenue screenshots, negative complaining',
      startDate: new Date().toISOString().split('T')[0]
    }
  }
];
