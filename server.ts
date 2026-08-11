import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { BrandBriefInput, MarketingCampaignResult } from './src/types';
import { generateSmartCampaign } from './src/utils/fallbackGenerator';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to get GoogleGenAI instance safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY' });
});

// Main Route: Generate Marketing Strategy & 7-Day Calendar
app.post('/api/generate-strategy', async (req, res) => {
  const brief: BrandBriefInput = req.body;

  if (!brief || !brief.brandName) {
    res.status(400).json({ error: 'Brand name is required.' });
    return;
  }

  const ai = getGeminiClient();

  if (!ai) {
    console.log('GEMINI_API_KEY not found or default. Using smart local generator.');
    const fallback = generateSmartCampaign(brief);
    res.json({ campaign: fallback, isAiGenerated: false });
    return;
  }

  try {
    const prompt = `
Analyze the following Brand Brief and construct a complete, non-repetitive, high-converting 7-Day Social Media Marketing Strategy & Content Calendar.

BRAND BRIEF:
- Brand Name: ${brief.brandName}
- Product/Service: ${brief.description}
- Target Audience: ${brief.targetAudience}
- Brand Voice: ${brief.brandVoice}
- Content Themes: ${brief.contentThemes.join(', ')}
- Social Media Platforms: ${brief.platforms.join(', ')}
- Main Goal: ${brief.mainGoal}
- Preferred Posting Frequency: ${brief.postingFrequency}
- Keywords/Hashtags: ${brief.keywordsHashtags}
- Topics/Words to Avoid: ${brief.avoidTopics || 'None'}
- Start Date: ${brief.startDate || new Date().toISOString().split('T')[0]}

Task Requirements:
1. Create Brand Brief Analysis (identity, target audience summary, brand voice guidelines, 4 content pillars with %, goal strategy, recommended style).
2. Content Strategy (overall strategy, tone/style notes, platform-specific guidelines for each platform, content mix ratio).
3. 7 Unique Posts (1 for each day, Monday to Sunday). Ensure variety across post types (Educational, Behind-the-scenes, Promotional, Testimonials, Polls/Questions, Storytelling, Reels/Shorts).
4. Captions: Write engaging captions with strong opening hooks, useful value, clear CTAs, and formatted with line breaks & emojis matching the brand voice.
5. Hashtags: For each post, generate 5-10 hashtags categorized into brand, niche, audience, and trending.
6. Recommended Posting Schedule: Best posting times per platform with audience behavioral rationale.
7. 5 Content Improvement Suggestions & 3 Growth Hacks.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are an expert Social Media Marketing Agent for brands and small businesses. Your response must be strictly formatted JSON matching the campaign schema. Ensure captions are natural, engaging, non-generic, and free of cliché SaaS AI jargon.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: {
              type: Type.OBJECT,
              properties: {
                brandIdentity: { type: Type.STRING },
                targetAudienceSummary: { type: Type.STRING },
                brandVoiceGuidelines: { type: Type.ARRAY, items: { type: Type.STRING } },
                contentPillars: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      percentage: { type: Type.STRING },
                      description: { type: Type.STRING },
                    },
                    required: ['name', 'percentage', 'description'],
                  },
                },
                marketingGoalStrategy: { type: Type.STRING },
                recommendedContentStyle: { type: Type.STRING },
              },
              required: ['brandIdentity', 'targetAudienceSummary', 'brandVoiceGuidelines', 'contentPillars', 'marketingGoalStrategy', 'recommendedContentStyle'],
            },
            strategy: {
              type: Type.OBJECT,
              properties: {
                overallStrategy: { type: Type.STRING },
                toneAndStyleNotes: { type: Type.STRING },
                platformGuidelines: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      platform: { type: Type.STRING },
                      advice: { type: Type.STRING },
                      recommendedFormat: { type: Type.STRING },
                    },
                    required: ['platform', 'advice', 'recommendedFormat'],
                  },
                },
                contentMixRatio: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING },
                      ratio: { type: Type.STRING },
                    },
                    required: ['type', 'ratio'],
                  },
                },
              },
              required: ['overallStrategy', 'toneAndStyleNotes', 'platformGuidelines', 'contentMixRatio'],
            },
            calendar: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  dayNumber: { type: Type.INTEGER },
                  dayName: { type: Type.STRING },
                  date: { type: Type.STRING },
                  time: { type: Type.STRING },
                  platform: { type: Type.STRING },
                  contentType: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  objective: { type: Type.STRING },
                  shortDescription: { type: Type.STRING },
                  caption: { type: Type.STRING },
                  cta: { type: Type.STRING },
                  hashtags: {
                    type: Type.OBJECT,
                    properties: {
                      brand: { type: Type.ARRAY, items: { type: Type.STRING } },
                      niche: { type: Type.ARRAY, items: { type: Type.STRING } },
                      audience: { type: Type.ARRAY, items: { type: Type.STRING } },
                      trending: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                    required: ['brand', 'niche', 'audience', 'trending'],
                  },
                  visualPrompt: { type: Type.STRING },
                  imageKeywords: { type: Type.STRING },
                  engagementTip: { type: Type.STRING },
                },
                required: ['id', 'dayNumber', 'dayName', 'date', 'time', 'platform', 'contentType', 'topic', 'objective', 'shortDescription', 'caption', 'cta', 'hashtags', 'visualPrompt', 'imageKeywords'],
              },
            },
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  platform: { type: Type.STRING },
                  bestTimes: { type: Type.ARRAY, items: { type: Type.STRING } },
                  audienceRationale: { type: Type.STRING },
                },
                required: ['platform', 'bestTimes', 'audienceRationale'],
              },
            },
            improvementSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            growthHacks: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['analysis', 'strategy', 'calendar', 'schedule', 'improvementSuggestions', 'growthHacks'],
        },
      },
    });

    const parsedData = JSON.parse(response.text || '{}');

    const result: MarketingCampaignResult = {
      id: 'campaign-' + Date.now(),
      createdAt: Date.now(),
      brief,
      analysis: parsedData.analysis,
      strategy: parsedData.strategy,
      calendar: parsedData.calendar,
      schedule: parsedData.schedule,
      improvementSuggestions: parsedData.improvementSuggestions || [],
      growthHacks: parsedData.growthHacks || [],
    };

    res.json({ campaign: result, isAiGenerated: true });
  } catch (error: any) {
    console.error('Error generating strategy via Gemini:', error);
    // Fall back gracefully
    const fallback = generateSmartCampaign(brief);
    res.json({ campaign: fallback, isAiGenerated: false, note: 'Generated using smart rule engine due to AI service timeout or error.' });
  }
});

// Post Refinement / Rewrite Route
app.post('/api/refine-caption', async (req, res) => {
  const { post, instruction, brandVoice, brandName } = req.body;

  const ai = getGeminiClient();
  if (!ai) {
    res.json({
      caption: `${post.caption}\n\n[Updated with: ${instruction}]`,
      cta: post.cta,
      alternativeHooks: [
        `🔥 Imagine if you could ${post.topic.toLowerCase()} in half the time...`,
        `💡 Quick question for you: ${post.topic}? Here's what works:`,
        `🚀 Stop doing ${post.topic.toLowerCase()} the hard way!`
      ]
    });
    return;
  }

  try {
    const prompt = `
Refine and rewrite this social media post caption based on the user's specific instruction.
Brand Name: ${brandName || 'Brand'}
Brand Voice: ${brandVoice || 'Friendly'}
Platform: ${post.platform}
Content Type: ${post.contentType}
Original Topic: ${post.topic}
Original Caption: ${post.caption}
Original CTA: ${post.cta}

User Instruction: "${instruction}" (e.g. Make hook catchier, shorten for Twitter, make it sales focused, add more emojis, add curiosity gap)

Provide a JSON object with:
- "caption": revised full caption
- "cta": revised clear call to action
- "alternativeHooks": array of 3 catchy alternative opening lines/hooks
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            caption: { type: Type.STRING },
            cta: { type: Type.STRING },
            alternativeHooks: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['caption', 'cta', 'alternativeHooks']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (err) {
    res.json({
      caption: post.caption,
      cta: post.cta,
      alternativeHooks: [
        `🔥 Here is how to master ${post.topic}...`,
        `✨ Why everyone is talking about ${post.topic}:`,
        `💡 The secret behind ${post.topic}:`
      ]
    });
  }
});

// ----------------------------------------------------
// VITE / STATIC SERVING
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Social Media Marketing Agent Server running on http://localhost:${PORT}`);
  });
}

startServer();
