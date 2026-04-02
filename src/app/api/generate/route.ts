import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orgName, mission, upcomingEvents, impactStories, platforms, postingFrequency, campaignThemes, contentTypes } = body;

    if (!orgName || !mission) {
      return NextResponse.json({ error: "Organization name and mission are required." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured." }, { status: 500 });

    const prompt = `You are an expert nonprofit social media strategist and content creator. Generate a comprehensive social media content calendar and impact storytelling framework based on:

**Organization:** ${orgName}
**Mission:** ${mission}
**Upcoming Events:** ${upcomingEvents || "Not specified"}
**Impact Stories Available:** ${impactStories || "Not specified"}
**Platforms:** ${platforms || "Facebook, Instagram, Twitter/X, LinkedIn"}
**Posting Frequency:** ${postingFrequency || "Not specified"}
**Campaign Themes:** ${campaignThemes || "Not specified"}
**Content Types:** ${contentTypes || "Not specified"}

Generate a complete social media package with:

## 1. Monthly Content Calendar (Current Month)
A week-by-week content calendar for the upcoming month including:
- Week 1: Post ideas with topic, content type, platform, caption/hook, call-to-action, and suggested hashtags
- Week 2: Same format
- Week 3: Same format
- Week 4: Same format
Include a mix of: impact stories, event promotions, donor appreciation, program updates, educational content, community engagement posts.

## 2. Platform-Specific Strategies
Detailed strategies for each platform: ${platforms || "Facebook, Instagram, Twitter/X, LinkedIn"}:
- Best content types for each
- Optimal posting times
- Audience engagement tips
- Platform-specific hashtag strategies

## 3. Impact Storytelling Templates
Create 4 reusable impact storytelling templates:
- **Template A: The Challenge-Solution-Impact Story** (for program announcements)
- **Template B: Beneficiary Voice Story** (testimonial-based, anonymized)
- **Template C: Progress/Results Story** (with data and outcomes)
- **Template D: Behind-the-Scenes / Volunteer Spotlight Story**

For each template include: structure, example opening hook, example body, example CTA, and tips.

## 4. Hashtag Strategy
- Primary branded hashtag (suggest one for ${orgName})
- Secondary campaign hashtags
- Platform-specific trending hashtags relevant to nonprofits
- Hashtag bank (25-30 hashtags organized by category)

## 5. Campaign Theme Ideas
Suggest 4 quarterly campaign themes with:
- Theme name and concept
- Month(s) to run
- Key messages
- Content pillars for each theme

## 6. Content Pillars Framework
5 core content pillars for ${orgName}:
1. Impact & Results
2. Community & Beneficiaries
3. Education & Awareness
4. Fundraising & Giving
5. Organization & Culture

For each pillar: percentage of content, post frequency, content ideas.

Format professionally. Make this immediately usable by a social media manager or communications staff.`;

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 4000 }),
    });

    if (!response.ok) return NextResponse.json({ error: `DeepSeek API error: ${await response.text()}` }, { status: 502 });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No content generated." });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Internal server error" }, { status: 500 });
  }
}
