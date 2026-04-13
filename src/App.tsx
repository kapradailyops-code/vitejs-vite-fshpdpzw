import { useState } from 'react';

const DAYS = [
  {
    day: 'Monday',
    theme: 'Strategy & Planning',
    emoji: '🎯',
    color: '#6366f1',
    tasks: [
      {
        name: 'Weekly Strategy Review & Goal Setting',
        time: '9:00 – 10:30',
        category: 'Strategy',
        steps: [
          'Open Google Analytics → Acquisition → Overview. Screenshot top 5 traffic sources.',
          'Open Google Search Console → Performance. Note top 10 queries by clicks.',
          "Review last week's KPI sheet. Compare: leads generated vs target, content published vs plan, engagement rate vs benchmark.",
          'Identify 3 wins (what worked) and 3 gaps (what underperformed).',
          "Set 5 SMART goals for this week (e.g., 'Publish 3 blog posts by Wednesday 5 PM').",
          'Update the Weekly Goals section in Notion with assigned owners and deadlines.',
        ],
        output:
          'Completed Weekly Strategy Brief (1-page doc) with 5 goals, owner assignments, and KPI targets uploaded to Notion.',
      },
      {
        name: 'Competitor Analysis Sprint',
        time: '10:30 – 12:00',
        category: 'Strategy',
        steps: [
          'Pick 3 direct competitors from the competitor tracker database.',
          "Visit each competitor's blog. Note: last 5 post titles, topics, word count, publishing frequency.",
          'Check their LinkedIn company page. Note: post frequency, engagement (likes/comments), content types (carousel, video, text).',
          'Check their Instagram. Note: Reels frequency, hashtag strategy, follower growth (use Social Blade).',
          'Use Ubersuggest or Ahrefs free tool → enter competitor domain → note top 5 ranking keywords.',
          'Log all findings in the Competitor Analysis database in Notion.',
        ],
        output:
          "Updated Competitor Analysis sheet with 3 competitors' content, SEO, and social data for this week.",
      },
      {
        name: 'Lunch Break',
        time: '12:00 – 1:00',
        category: 'Break',
        steps: ['Rest and recharge.'],
        output: '—',
      },
      {
        name: 'Content Calendar Planning (Blog + Social)',
        time: '1:00 – 2:30',
        category: 'Content',
        steps: [
          'Open Google Keyword Planner. Enter 5 seed keywords related to Kaprawebai services.',
          'Select 3 keywords with 500+ monthly searches and low-medium competition.',
          'For each keyword, write a blog post title (use CoSchedule Headline Analyzer, aim for score 70+).',
          'Assign each blog post to a writer with a deadline (publish by Wednesday).',
          'Plan 5 LinkedIn posts: 2 carousels, 2 text posts, 1 poll. Write one-line briefs for each.',
          'Plan 5 Instagram posts: 3 Reels concepts, 1 carousel, 1 story sequence. Write one-line briefs.',
          "Add all items to the Content Planner database in Notion with status 'Planned'.",
        ],
        output:
          'Full content calendar for the week: 3 blogs planned, 5 LinkedIn posts briefed, 5 Instagram posts briefed — all in Notion.',
      },
      {
        name: 'Email Campaign Planning',
        time: '2:30 – 4:00',
        category: 'Email',
        steps: [
          'Review email list segments in your ESP (Mailchimp/ConvertKit). Note total subscribers per segment.',
          "Decide this week's email type: newsletter, promotional, nurture sequence, or re-engagement.",
          'Write the email subject line (use SubjectLine.com to test — aim for 50+ score).',
          'Outline the email body: Hook (1 sentence) → Value (3-4 bullet points) → CTA (1 clear action).',
          'Select or plan a lead magnet to link (checklist, template, free guide).',
          'Schedule the email for Thursday 10 AM (optimal B2B send time).',
          "Log campaign details in the Content Planner with status 'Drafting'.",
        ],
        output:
          'Email campaign outline with subject line, body structure, CTA, and scheduled send time — logged in Notion.',
      },
      {
        name: 'Team Sync & Task Assignments',
        time: '4:00 – 5:00',
        category: 'Strategy',
        steps: [
          'Hold 30-min standup (virtual or in-person). Each member shares: done last week, plan this week, blockers.',
          'Review the Weekly Marketing Tasks database. Ensure every task has an owner and deadline.',
          'Identify dependencies (e.g., blog needs to publish before social promotion).',
          'Flag any resource gaps (design assets, copy approvals, tool access).',
          "Send a summary message in Slack/WhatsApp with this week's top 3 priorities.",
        ],
        output:
          'All team members have clear assignments. Standup notes recorded in Notion. Summary sent to team channel.',
      },
      {
        name: 'SOPs & Process Documentation',
        time: '5:00 – 6:00',
        category: 'Strategy',
        steps: [
          'Pick one recurring workflow that needs documentation (e.g., blog publishing, lead follow-up).',
          'Write a step-by-step SOP: title, purpose, tools needed, exact steps (with screenshots if possible).',
          'Store the SOP in Notion under the SOPs database.',
          'Share with the relevant team member for feedback.',
        ],
        output:
          'One new or updated SOP document added to the Notion SOPs section.',
      },
    ],
  },
  {
    day: 'Tuesday',
    theme: 'Content Creation',
    emoji: '✍️',
    color: '#ec4899',
    tasks: [
      {
        name: 'Blog Post #1 — Research & Outline',
        time: '9:00 – 10:30',
        category: 'Content',
        steps: [
          "Open the first blog topic from Monday's content calendar.",
          'Google the target keyword. Open top 5 ranking articles. Note: headings, word count, subtopics covered, content gaps.',
          'Use AnswerThePublic.com → enter keyword → note 5 questions people ask.',
          'Create a blog outline: Title → Intro hook (2-3 sentences) → 5-7 H2 subheadings → Conclusion with CTA.',
          'Under each H2, write 2-3 bullet points of what to cover.',
          'Add internal link opportunities (link to 2-3 existing Kaprawebai blog posts).',
          "Save outline in the Content Planner with status 'Outlining'.",
        ],
        output:
          'Detailed blog outline with title, 5-7 subheadings, bullet points under each, and internal link plan.',
      },
      {
        name: 'Blog Post #1 — Full Draft (1000-1500 words)',
        time: '10:30 – 12:00',
        category: 'Content',
        steps: [
          "Write the intro: Start with a pain point or stat. Hook the reader in 2 sentences. State what they'll learn.",
          'Write each section (H2): 150-200 words per section. Use short paragraphs (2-3 sentences max). Include one data point or example per section.',
          'Add a bulleted list or numbered steps in at least 2 sections for readability.',
          "Write the conclusion: Summarize key takeaways in 2-3 sentences. End with a clear CTA (e.g., 'Contact Kaprawebai for a free audit').",
          'Add meta title (under 60 chars) and meta description (under 155 chars) with the target keyword.',
          'Run through Grammarly for grammar/spelling. Run through Hemingway Editor — aim for Grade 6-8 readability.',
          "Update status to 'Draft Complete' in Notion.",
        ],
        output:
          '1000-1500 word blog post draft with meta tags, proofread and ready for review.',
      },
      {
        name: 'Lunch Break',
        time: '12:00 – 1:00',
        category: 'Break',
        steps: ['Rest and recharge.'],
        output: '—',
      },
      {
        name: 'LinkedIn Content Creation (2 Posts)',
        time: '1:00 – 2:30',
        category: 'Content',
        steps: [
          'Post 1 — Text Post: Write a hook (first line must stop the scroll — use a bold claim or question). Write 8-12 lines of value. End with a question to drive comments. Add 3-5 relevant hashtags.',
          "Post 2 — Carousel: Choose a topic that can be broken into 5-8 slides. Slide 1: Bold title + hook. Slides 2-7: One point per slide, large text, minimal design. Final slide: CTA ('Follow for more' or 'DM us'). Design in Canva using Kaprawebai brand template.",
          'Schedule both posts using Buffer or LinkedIn native scheduler. Optimal times: 8-10 AM or 12-1 PM IST.',
          "Log in Content Planner with status 'Scheduled'.",
        ],
        output: '2 LinkedIn posts (1 text, 1 carousel) created and scheduled.',
      },
      {
        name: 'Instagram Content Creation (2 Posts + 1 Story)',
        time: '2:30 – 4:00',
        category: 'Content',
        steps: [
          'Post 1 — Carousel: Pick an educational topic. Create 5-7 slides in Canva (1080x1350px). Use bold headline on slide 1. One tip per slide. CTA on last slide.',
          'Post 2 — Single Image: Create a quote graphic or tip card. Use brand colors and logo.',
          'Story Sequence: Create 3-5 story frames: behind-the-scenes, poll, question sticker, or mini-tutorial.',
          'Write captions for each post: Hook → Value → CTA → 20-30 hashtags (mix of niche + broad).',
          'Schedule using Later or Meta Business Suite.',
          "Update Content Planner status to 'Scheduled'.",
        ],
        output:
          '2 Instagram posts + 1 story sequence created, captioned, hashtagged, and scheduled.',
      },
      {
        name: 'Blog Post #2 — Research & Outline',
        time: '4:00 – 5:00',
        category: 'Content',
        steps: [
          'Repeat the Blog #1 research process for the second blog topic.',
          'Google target keyword, analyze top 5 results, note gaps.',
          'Create outline: Title → Intro → 5-7 H2s → Conclusion + CTA.',
          "Save in Content Planner with status 'Outlining'.",
        ],
        output: 'Second blog post outline completed and saved.',
      },
      {
        name: 'Email Newsletter Draft',
        time: '5:00 – 6:00',
        category: 'Email',
        steps: [
          'Open the email outline from Monday.',
          'Write the full email: Subject line (tested) → Preview text (40 chars) → Body (300-500 words) → CTA button text.',
          "Add personalization tokens (e.g., 'Hi {{first_name}}').",
          'Design the email in your ESP using a clean, mobile-friendly template.',
          'Save as draft. Do NOT send yet (scheduled for Thursday).',
          "Update Content Planner status to 'Draft Complete'.",
        ],
        output:
          'Full email newsletter drafted in ESP, personalized, designed, and saved as draft.',
      },
    ],
  },
  {
    day: 'Wednesday',
    theme: 'Publishing & SEO',
    emoji: '🚀',
    color: '#10b981',
    tasks: [
      {
        name: 'Blog Post #1 — Final Edit & Publish',
        time: '9:00 – 10:30',
        category: 'SEO',
        steps: [
          'Re-read the full draft. Fix any awkward sentences. Tighten paragraphs.',
          'Check: meta title has keyword + under 60 chars. Meta description has keyword + under 155 chars.',
          'Add 2-3 internal links to other Kaprawebai pages/posts.',
          'Add 1-2 external links to authoritative sources (studies, stats).',
          'Compress all images using TinyPNG. Add alt text with keyword to hero image.',
          'Format in CMS: H2 tags, bullet lists, bold key phrases, short paragraphs.',
          'Preview on mobile. Check formatting looks clean.',
          'Hit Publish. Copy the live URL.',
          "Update Content Planner status to 'Published'.",
        ],
        output:
          'Blog Post #1 live on the website, fully SEO-optimized with internal links, meta tags, and compressed images.',
      },
      {
        name: 'On-Page SEO Audit (Blog Post #1)',
        time: '10:30 – 12:00',
        category: 'SEO',
        steps: [
          'Open the published URL in an incognito browser.',
          'Run the URL through PageSpeed Insights. Note mobile score. If below 80, compress images further or defer JS.',
          'Check: Title tag visible in browser tab. Meta description appears correctly in Google search preview (use Mangools SERP Simulator).',
          'Verify: keyword appears in title, first 100 words, at least 2 H2s, meta description, image alt text, and URL slug.',
          'Check: at least 2 internal links and 1 external link present.',
          'Run the URL through Yoast SEO or RankMath plugin. Fix any red/orange warnings.',
          'Submit the URL to Google Search Console → URL Inspection → Request Indexing.',
          'Log SEO checklist results in Notion.',
        ],
        output:
          'Blog post SEO-verified. URL submitted for indexing. Audit checklist completed in Notion.',
      },
      {
        name: 'Lunch Break',
        time: '12:00 – 1:00',
        category: 'Break',
        steps: ['Rest and recharge.'],
        output: '—',
      },
      {
        name: 'Blog Post #2 — Full Draft',
        time: '1:00 – 2:30',
        category: 'Content',
        steps: [
          "Using Tuesday's outline, write the full 1000-1500 word draft.",
          'Follow the same structure: Intro hook → H2 sections (150-200 words each) → Conclusion + CTA.',
          'Include data, examples, or case studies where possible.',
          'Add meta title and meta description.',
          'Proofread with Grammarly + Hemingway Editor.',
          "Update status to 'Draft Complete'.",
        ],
        output: 'Blog Post #2 draft (1000-1500 words) completed and proofread.',
      },
      {
        name: 'Technical SEO Check (Site-Wide)',
        time: '2:30 – 4:00',
        category: 'SEO',
        steps: [
          'Run kaprawebai.com through Screaming Frog (free up to 500 URLs) or Ubersuggest Site Audit.',
          'Check for: broken links (404s), missing meta descriptions, duplicate title tags, slow-loading pages, missing alt text.',
          'Fix the top 5 critical issues found (broken links, missing meta tags).',
          'Check XML sitemap (kaprawebai.com/sitemap.xml) — ensure all important pages are listed.',
          'Check robots.txt (kaprawebai.com/robots.txt) — ensure no important pages are blocked.',
          'Test 3 key pages on Google Mobile-Friendly Test.',
          'Log all findings and fixes in the SEO Tracker in Notion.',
        ],
        output:
          'Technical SEO audit completed. Top 5 issues fixed. Findings logged in Notion.',
      },
      {
        name: 'Keyword Research for Next Week',
        time: '4:00 – 5:00',
        category: 'SEO',
        steps: [
          'Open Google Keyword Planner or Ubersuggest.',
          'Enter 5 seed keywords related to Kaprawebai services.',
          'Filter: 200+ monthly searches, low-medium competition.',
          'Select 10 potential keywords. Note: search volume, competition, current ranking (if any).',
          'Group keywords into 3 blog topic clusters.',
          'Save keyword list in Notion SEO database.',
        ],
        output:
          "10 target keywords selected and grouped into 3 topic clusters for next week's content.",
      },
      {
        name: 'Social Media Cross-Promotion',
        time: '5:00 – 6:00',
        category: 'Content',
        steps: [
          'Share the published blog post on LinkedIn with a custom caption (not just the link — add a hook + key takeaway).',
          "Share on Instagram Stories with a 'Swipe Up' or 'Link in Bio' CTA.",
          "Share in 3-5 relevant Facebook/LinkedIn groups (add value, don't spam).",
          "Reply to any comments on today's scheduled social posts within 30 minutes.",
          "Update Content Planner: mark cross-promotion as 'Done'.",
        ],
        output:
          'Blog promoted across LinkedIn, Instagram, and relevant groups. Comments responded to.',
      },
    ],
  },
  {
    day: 'Thursday',
    theme: 'Outreach & Engagement',
    emoji: '🤝',
    color: '#f59e0b',
    tasks: [
      {
        name: 'LinkedIn Outreach — Connection Requests',
        time: '9:00 – 10:30',
        category: 'Outreach',
        steps: [
          'Open LinkedIn Sales Navigator (or regular search).',
          "Search: Target audience (e.g., 'Founders, startups, marketing managers') + Location + Industry.",
          "Send 20 personalized connection requests. Template: 'Hi [Name], I came across your work in [industry/topic]. I run Kaprawebai.com where we help businesses with [specific service]. Would love to connect and share insights. — [Your Name]'",
          'DO NOT pitch in the connection request. Keep it friendly and genuine.',
          "Log each connection in the Leads Tracker: Name, Title, Company, Date Sent, Status = 'Connection Sent'.",
        ],
        output:
          '20 personalized LinkedIn connection requests sent. All logged in Leads Tracker.',
      },
      {
        name: 'LinkedIn Outreach — Follow-Up Messages',
        time: '10:30 – 12:00',
        category: 'Outreach',
        steps: [
          "Open Leads Tracker. Filter: Status = 'Connected' and no follow-up sent.",
          "Send follow-up messages to all new connections (aim for 10-15). Template: 'Thanks for connecting, [Name]! I noticed you're working on [something specific from their profile]. At Kaprawebai, we recently helped a similar company with [specific result]. Would you be open to a quick 15-min chat to see if we can help? No pressure at all.'",
          "If they reply positively → Schedule a call → Update status to 'Call Booked'.",
          "If no reply after 5 days → Send a second follow-up: 'Hi [Name], just bumping this up. Happy to share a free [audit/template/guide] that might help with [their challenge]. Let me know!'",
          'Update Leads Tracker with message dates and status changes.',
        ],
        output:
          '10-15 follow-up messages sent. Leads Tracker updated with response status.',
      },
      {
        name: 'Lunch Break',
        time: '12:00 – 1:00',
        category: 'Break',
        steps: ['Rest and recharge.'],
        output: '—',
      },
      {
        name: 'Email Campaign — Send & Monitor',
        time: '1:00 – 2:00',
        category: 'Email',
        steps: [
          'Open your ESP. Review the Thursday email draft from Tuesday.',
          'Send a test email to yourself. Check: subject line, preview text, formatting, links, CTA button, mobile view.',
          'Fix any issues found in the test.',
          'Send to the target segment at 10 AM (if not already scheduled) or the next optimal window.',
          'After 2 hours: Check open rate and click-through rate.',
          'Log performance in the KPI Tracker.',
        ],
        output: 'Email campaign sent. Initial metrics (open rate, CTR) logged.',
      },
      {
        name: 'Community Engagement & Commenting',
        time: '2:00 – 3:30',
        category: 'Outreach',
        steps: [
          "Spend 20 min on LinkedIn: Comment meaningfully on 10 posts from target audience/industry leaders. Add value — don't just say 'Great post!'",
          'Spend 20 min on Instagram: Like and comment on 15-20 posts from target audience and industry accounts. Use genuine, relevant comments.',
          'Spend 15 min on Twitter/X: Reply to 5-10 relevant industry threads.',
          "Spend 15 min on Reddit or Quora: Find 2-3 questions related to Kaprawebai's services. Write detailed, helpful answers (no direct pitching).",
          'Log engagement activity in Notion with timestamp.',
        ],
        output:
          '40+ meaningful interactions across LinkedIn, Instagram, Twitter, and Reddit/Quora.',
      },
      {
        name: 'Blog Post #2 — Edit & Publish',
        time: '3:30 – 5:00',
        category: 'Content',
        steps: [
          "Final edit Blog Post #2. Follow the same checklist as Wednesday's Blog #1.",
          'SEO check: keyword in title, H2s, first 100 words, meta tags, alt text.',
          'Add internal + external links. Compress images.',
          'Publish. Submit URL to Google Search Console for indexing.',
          'Share on LinkedIn and Instagram Stories.',
          "Update Content Planner to 'Published'.",
        ],
        output:
          'Blog Post #2 live, SEO-optimized, promoted on social, and indexed.',
      },
      {
        name: 'CRM & Pipeline Review',
        time: '5:00 – 6:00',
        category: 'Outreach',
        steps: [
          'Open Leads Tracker. Review all leads by status.',
          "Follow up on any 'Call Booked' leads — send calendar invite with Zoom/Meet link.",
          "Move any cold leads (no response after 2 follow-ups) to 'Nurture' — add them to email drip sequence.",
          'Calculate: Total leads generated this week so far. Connection-to-reply rate. Calls booked.',
          'Update pipeline summary in the KPI Tracker.',
        ],
        output:
          'CRM fully updated. Pipeline metrics calculated. Nurture leads added to email sequence.',
      },
    ],
  },
  {
    day: 'Friday',
    theme: 'Lead Generation & Ads',
    emoji: '💰',
    color: '#ef4444',
    tasks: [
      {
        name: 'Lead Magnet Creation/Update',
        time: '9:00 – 10:30',
        category: 'Strategy',
        steps: [
          'Review current lead magnets (checklists, templates, guides, free audits). Check download/conversion rates.',
          'If no lead magnet exists or conversion is below 3%: Create a new one.',
          'Options: 1-page checklist (Canva), short PDF guide (Google Docs → export PDF), free tool/template (Google Sheets).',
          'Write the lead magnet content. Keep it actionable — 1-3 pages max.',
          'Design in Canva with Kaprawebai branding.',
          'Upload to your website and connect to email opt-in form.',
          'Test the full funnel: landing page → form submit → email delivery → lead magnet download.',
        ],
        output:
          'Lead magnet created/updated, connected to opt-in form, and full funnel tested.',
      },
      {
        name: 'Google Ads Campaign Management',
        time: '10:30 – 12:00',
        category: 'Ads',
        steps: [
          'Log into Google Ads dashboard.',
          'If running campaigns: Check last 7 days — CTR, CPC, conversions, cost per conversion.',
          'Pause any keywords with high spend and zero conversions (after 100+ clicks).',
          'Add negative keywords for irrelevant search terms (check Search Terms report).',
          'If no campaigns running: Create a new Search campaign. Select target keywords (5-10 from SEO research). Write 3 responsive search ad variations. Set daily budget. Target location and audience.',
          'Ensure conversion tracking is set up (Google Tag Manager → thank you page trigger).',
          'Log all changes and metrics in the KPI Tracker.',
        ],
        output:
          'Google Ads campaign reviewed/created. Metrics logged. Underperforming keywords paused.',
      },
      {
        name: 'Lunch Break',
        time: '12:00 – 1:00',
        category: 'Break',
        steps: ['Rest and recharge.'],
        output: '—',
      },
      {
        name: 'Meta Ads (Facebook/Instagram) Management',
        time: '1:00 – 2:30',
        category: 'Ads',
        steps: [
          'Log into Meta Ads Manager.',
          'If running campaigns: Review last 7 days — reach, CPM, CTR, cost per lead.',
          'Check audience performance. Narrow or expand targeting based on results.',
          'If no campaigns: Create a lead gen or traffic campaign. Audience: lookalike of website visitors or email list. Creative: use top-performing organic post as ad creative. Copy: Hook → Benefit → CTA.',
          'Set up A/B test: 2 different creatives or 2 different audiences.',
          'Ensure Meta Pixel is firing correctly (use Meta Pixel Helper Chrome extension).',
          'Log metrics in KPI Tracker.',
        ],
        output:
          'Meta Ads campaign reviewed/created. A/B test set up. Metrics logged.',
      },
      {
        name: 'Landing Page Optimization',
        time: '2:30 – 4:00',
        category: 'Ads',
        steps: [
          'Review the main landing page (for ads or lead magnets) using Hotjar or Microsoft Clarity (free heatmap tools).',
          'Check: Where do users drop off? Are they clicking the CTA? How far do they scroll?',
          'Make 3 improvements: Rewrite the headline (make the benefit clearer). Move the CTA above the fold. Add a testimonial or trust badge.',
          'A/B test one change if possible (using Google Optimize or simple URL split test).',
          'Check page speed on PageSpeed Insights. Fix any issues above 3-second load time.',
          'Update the landing page and log changes in Notion.',
        ],
        output:
          'Landing page optimized with 3 improvements. Heatmap reviewed. Changes logged.',
      },
      {
        name: 'Blog Post #3 — Research, Outline & Draft',
        time: '4:00 – 5:30',
        category: 'Content',
        steps: [
          'Follow the same research process: keyword research → top 5 competitor analysis → outline.',
          'Write the full draft (1000-1500 words) if time permits, or complete by Saturday.',
          "Proofread and save in Notion as 'Draft Complete'.",
        ],
        output: 'Blog Post #3 outlined and drafted (or partially drafted).',
      },
      {
        name: 'End-of-Week Lead Count & Follow-Up',
        time: '5:30 – 6:00',
        category: 'Outreach',
        steps: [
          'Open Leads Tracker. Count total new leads this week.',
          "Send a final follow-up to any hot leads who haven't responded.",
          "Prepare a 'Weekend Value Drop' — share a useful resource with 5 warm leads via DM.",
          'Update all lead statuses in the tracker.',
        ],
        output:
          'Final lead count for the week. All statuses updated. Weekend value drops sent.',
      },
    ],
  },
  {
    day: 'Saturday',
    theme: 'Video, Branding & Analytics',
    emoji: '🎬',
    color: '#8b5cf6',
    tasks: [
      {
        name: 'Video Content Planning (Reels/Shorts)',
        time: '9:00 – 9:45',
        category: 'Video',
        steps: [
          'Research trending audio on Instagram Reels and YouTube Shorts (check Explore/Trending tabs).',
          'Pick 3 video concepts: 1 educational tip, 1 behind-the-scenes, 1 trending format adapted to Kaprawebai.',
          'For each video: write a 1-line hook (first 3 seconds), key points (15-30 seconds), and CTA (last 5 seconds).',
          'Gather any props, screen recordings, or B-roll footage needed.',
          "Add video plans to Content Planner with status 'Planned'.",
        ],
        output:
          '3 video concepts planned with scripts and hooks. Logged in Content Planner.',
      },
      {
        name: 'Video #1 — Record & Edit',
        time: '9:45 – 11:15',
        category: 'Video',
        steps: [
          'Set up recording: good lighting (face a window or use a ring light), clean background, phone at eye level.',
          'Record Video #1 (educational tip). Keep it under 60 seconds. Film 2-3 takes.',
          'Edit in CapCut or InShot: Trim dead air. Add captions (auto-caption feature). Add background music (trending audio if applicable). Add Kaprawebai logo watermark. Export at 1080x1920 (9:16 ratio).',
          "Write the caption: Hook → Tip summary → CTA ('Follow @kaprawebai for more') → 20-30 hashtags.",
          'Schedule for posting (optimal: Tuesday or Thursday 11 AM - 1 PM).',
          "Update Content Planner to 'Ready to Post'.",
        ],
        output:
          'Video #1 recorded, edited with captions and branding, captioned, and scheduled.',
      },
      {
        name: 'Videos #2 and #3 — Record & Edit',
        time: '11:15 – 12:00',
        category: 'Video',
        steps: [
          'Record Video #2 (behind-the-scenes or day-in-the-life). Show the team working, your workspace, or a tool demo.',
          'Record Video #3 (trending format). Adapt a trending template to a marketing/business context.',
          'Edit both videos following the same process: trim, captions, music, logo, 1080x1920.',
          'Write captions and hashtags for both.',
          'Schedule both for next week.',
          'Update Content Planner.',
        ],
        output: 'Videos #2 and #3 recorded, edited, scheduled, and logged.',
      },
      {
        name: 'Lunch Break',
        time: '12:00 – 1:00',
        category: 'Break',
        steps: ['Rest and recharge.'],
        output: '—',
      },
      {
        name: 'Blog Post #3 — Finalize & Publish',
        time: '1:00 – 2:00',
        category: 'Content',
        steps: [
          "If Blog #3 wasn't finished Friday, complete the draft now.",
          'Run through the full SEO checklist: meta tags, internal links, external links, image optimization, keyword placement.',
          'Publish. Submit to Google Search Console.',
          'Promote on social media.',
          "Update Content Planner to 'Published'.",
        ],
        output: 'Blog Post #3 live, optimized, and promoted.',
      },
      {
        name: 'Brand Asset Review & Thumbnails',
        time: '2:00 – 3:00',
        category: 'Strategy',
        steps: [
          'Open the Kaprawebai brand kit in Canva (or brand guidelines doc).',
          'Check: Are all social profiles using the current logo, banner, and bio? (LinkedIn, Instagram, Facebook, Twitter, YouTube.)',
          'Update any outdated profile photos, banners, or bios.',
          'Create or update 3 Canva templates for recurring post types (tip card, carousel, quote graphic).',
          'Create custom thumbnails for all 3 videos in Canva (1280x720 for YouTube, 1080x1920 for Reels/Shorts).',
          'Save templates and thumbnails to shared Canva folder.',
        ],
        output:
          'All social profiles updated. 3 brand templates and video thumbnails created in Canva.',
      },
      {
        name: 'Google Analytics & SEO Review',
        time: '3:00 – 4:15',
        category: 'Strategy',
        steps: [
          'Open Google Analytics (GA4). Set date range: last 7 days.',
          'Note: Total users, sessions, bounce rate, avg session duration. Compare vs last week.',
          'Go to Acquisition → Traffic Acquisition. Note top 5 channels by users and conversions.',
          'Open Google Search Console → Performance (last 7 days). Note top 10 queries, avg CTR, avg position.',
          'Identify any new pages indexed. Check Coverage report for errors.',
          'Log all metrics in the KPI Tracker in Notion.',
        ],
        output:
          'Weekly GA4 + Search Console review done. Metrics logged in KPI Tracker.',
      },
      {
        name: 'Social, Email & Ads Performance Review',
        time: '4:15 – 5:15',
        category: 'Strategy',
        steps: [
          'LinkedIn: Note impressions, engagement rate, follower growth, top post.',
          'Instagram: Note reach, engagement, saves, shares, follower growth.',
          'Email: Open ESP → Campaign reports. Note open rate, CTR, unsubscribe rate.',
          'Google Ads: Note spend, CTR, conversions, CPA. Pause losers, scale winners.',
          'Meta Ads: Note reach, CTR, leads, CPL. Review A/B test results.',
          'For each channel, note 1 top performer and 1 insight for next week.',
          'Log all metrics in KPI Tracker.',
        ],
        output:
          'All social, email, and ad metrics logged. Winners and losers identified.',
      },
      {
        name: 'Weekly KPI Report & Next Week Planning',
        time: '5:15 – 6:00',
        category: 'Strategy',
        steps: [
          'Open KPI Tracker. Fill in all remaining metrics for the week.',
          "Write a 3-5 sentence executive summary: what worked, what didn't, what to change.",
          'Compare weekly totals vs monthly targets. Calculate % progress.',
          "Adjust next week's strategy: double down on winners, drop underperformers, add 3 new experiments.",
          "Pre-fill next week's tasks in the Weekly Marketing Tasks database.",
          'Share the KPI report with the team via Slack/email.',
        ],
        output:
          "Complete Weekly KPI Report compiled and shared. Next week's tasks pre-filled in Notion.",
      },
    ],
  },
];

const CATEGORIES_COLORS = {
  Strategy: '#6366f1',
  Content: '#ec4899',
  SEO: '#10b981',
  Outreach: '#f59e0b',
  Ads: '#ef4444',
  Email: '#8b5cf6',
  Video: '#06b6d4',
  Break: '#64748b',
};

const LEADS_TRACKER_FIELDS = [
  { name: 'Lead Name', type: 'Title' },
  { name: 'Company', type: 'Text' },
  { name: 'Title/Role', type: 'Text' },
  { name: 'LinkedIn URL', type: 'URL' },
  { name: 'Email', type: 'Email' },
  {
    name: 'Source',
    type: 'Select',
    options: [
      'LinkedIn Outreach',
      'Inbound (Website)',
      'Referral',
      'Ads',
      'Event',
      'Cold Email',
    ],
  },
  {
    name: 'Status',
    type: 'Select',
    options: [
      'Connection Sent',
      'Connected',
      'Follow-Up Sent',
      'Replied',
      'Call Booked',
      'Proposal Sent',
      'Won',
      'Lost',
      'Nurture',
    ],
  },
  { name: 'Last Contact Date', type: 'Date' },
  { name: 'Next Follow-Up', type: 'Date' },
  { name: 'Notes', type: 'Text' },
  { name: 'Deal Value', type: 'Number' },
];

const KPI_METRICS = [
  {
    category: 'Leads',
    metrics: [
      'New Leads Generated',
      'Connection Requests Sent',
      'Follow-Ups Sent',
      'Calls Booked',
      'Proposals Sent',
      'Deals Won',
    ],
  },
  {
    category: 'Content',
    metrics: [
      'Blog Posts Published',
      'LinkedIn Posts Published',
      'Instagram Posts Published',
      'Videos Published',
      'Emails Sent',
    ],
  },
  {
    category: 'Engagement',
    metrics: [
      'LinkedIn Engagement Rate',
      'Instagram Engagement Rate',
      'Email Open Rate',
      'Email CTR',
      'Website Sessions',
      'Avg Session Duration',
    ],
  },
  {
    category: 'SEO',
    metrics: [
      'Organic Traffic (Sessions)',
      'Keywords in Top 10',
      'New Pages Indexed',
      'Backlinks Acquired',
      'Avg Position (GSC)',
    ],
  },
  {
    category: 'Ads',
    metrics: [
      'Google Ads Spend',
      'Google Ads Conversions',
      'Google Ads CPA',
      'Meta Ads Spend',
      'Meta Ads Leads',
      'Meta Ads CPL',
      'Overall ROAS',
    ],
  },
];

function CategoryBadge({ category }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: '4px',
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.5px',
        textTransform: 'uppercase',
        background: CATEGORIES_COLORS[category] || '#94a3b8',
        color: '#fff',
      }}
    >
      {category}
    </span>
  );
}

function TaskCard({ task, index }) {
  const [open, setOpen] = useState(false);
  const isBreak = task.category === 'Break';

  return (
    <div
      style={{
        background: isBreak ? '#f1f5f9' : '#ffffff',
        border: isBreak ? '1px dashed #cbd5e1' : '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: isBreak ? '10px 16px' : '14px 18px',
        marginBottom: '8px',
        cursor: isBreak ? 'default' : 'pointer',
        transition: 'box-shadow 0.15s',
        boxShadow: open ? '0 2px 12px rgba(0,0,0,0.08)' : 'none',
      }}
      onClick={() => !isBreak && setOpen(!open)}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        {!isBreak && (
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: CATEGORIES_COLORS[task.category] + '18',
              color: CATEGORIES_COLORS[task.category],
              fontSize: '12px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {index + 1}
          </span>
        )}
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#64748b',
            whiteSpace: 'nowrap',
          }}
        >
          {task.time}
        </span>
        <CategoryBadge category={task.category} />
        <span
          style={{
            fontWeight: 600,
            fontSize: '14px',
            color: '#1e293b',
            flex: 1,
          }}
        >
          {task.name}
        </span>
        {!isBreak && (
          <span
            style={{
              fontSize: '18px',
              color: '#94a3b8',
              transform: open ? 'rotate(180deg)' : 'rotate(0)',
              transition: 'transform 0.2s',
            }}
          >
            ▾
          </span>
        )}
      </div>

      {open && !isBreak && (
        <div
          style={{
            marginTop: '14px',
            paddingTop: '14px',
            borderTop: '1px solid #f1f5f9',
          }}
        >
          <div style={{ marginBottom: '12px' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#64748b',
                marginBottom: '6px',
              }}
            >
              Step-by-Step Instructions
            </div>
            {task.steps.map((step, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginBottom: '6px',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: '#334155',
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: '18px',
                    height: '18px',
                    borderRadius: '4px',
                    border: '1.5px solid #cbd5e1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    color: '#94a3b8',
                    marginTop: '1px',
                  }}
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              background: '#f8fafc',
              borderRadius: '6px',
              padding: '10px 14px',
              border: '1px solid #e2e8f0',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#10b981',
                marginBottom: '4px',
              }}
            >
              ✓ Expected Output
            </div>
            <div
              style={{ fontSize: '13px', color: '#334155', lineHeight: 1.5 }}
            >
              {task.output}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DayView({ dayData }) {
  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px',
          paddingBottom: '14px',
          borderBottom: `3px solid ${dayData.color}`,
        }}
      >
        <span style={{ fontSize: '32px' }}>{dayData.emoji}</span>
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: 800,
              color: '#1e293b',
            }}
          >
            {dayData.day}
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: '14px',
              color: dayData.color,
              fontWeight: 600,
            }}
          >
            {dayData.theme}
          </p>
        </div>
        <span
          style={{
            marginLeft: 'auto',
            background: dayData.color + '14',
            color: dayData.color,
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          {dayData.tasks.filter((t) => t.category !== 'Break').length} tasks · 8
          hrs
        </span>
      </div>
      {dayData.tasks.map((task, i) => (
        <TaskCard key={i} task={task} index={i} />
      ))}
    </div>
  );
}

function DatabaseSchema({ title, emoji, fields }) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        padding: '20px',
        marginBottom: '16px',
      }}
    >
      <h3 style={{ margin: '0 0 14px', fontSize: '16px', fontWeight: 700 }}>
        {emoji} {title}
      </h3>
      <div style={{ display: 'grid', gap: '6px' }}>
        {fields.map((f, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '6px 10px',
              background: '#f8fafc',
              borderRadius: '6px',
              fontSize: '13px',
            }}
          >
            <span
              style={{ fontWeight: 600, color: '#1e293b', minWidth: '160px' }}
            >
              {f.name}
            </span>
            <span
              style={{
                color: '#64748b',
                fontSize: '12px',
                fontFamily: 'monospace',
              }}
            >
              {f.type}
            </span>
            {f.options && (
              <div
                style={{
                  display: 'flex',
                  gap: '4px',
                  flexWrap: 'wrap',
                  marginLeft: 'auto',
                }}
              >
                {f.options.map((o, j) => (
                  <span
                    key={j}
                    style={{
                      background: '#e2e8f0',
                      borderRadius: '4px',
                      padding: '1px 6px',
                      fontSize: '10px',
                      color: '#475569',
                    }}
                  >
                    {o}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function KPISection() {
  return (
    <div>
      <h2
        style={{
          fontSize: '20px',
          fontWeight: 800,
          marginBottom: '16px',
          color: '#1e293b',
        }}
      >
        📊 Weekly KPI Tracker
      </h2>
      <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
        Fill this out every Sunday during the Analytics & Optimization block.
        Compare week-over-week to track trends.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '12px',
        }}
      >
        {KPI_METRICS.map((group, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '16px',
            }}
          >
            <h4
              style={{
                margin: '0 0 10px',
                fontSize: '13px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: Object.values(CATEGORIES_COLORS)[i],
              }}
            >
              {group.category}
            </h4>
            {group.metrics.map((m, j) => (
              <div
                key={j}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 0',
                  borderBottom:
                    j < group.metrics.length - 1 ? '1px solid #f1f5f9' : 'none',
                  fontSize: '13px',
                }}
              >
                <span style={{ color: '#334155' }}>{m}</span>
                <span
                  style={{
                    fontFamily: 'monospace',
                    color: '#94a3b8',
                    fontSize: '12px',
                  }}
                >
                  ___
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const CONTENT_DB_FIELDS = [
  { name: 'Content Title', type: 'Title' },
  {
    name: 'Type',
    type: 'Select',
    options: [
      'Blog Post',
      'LinkedIn Post',
      'Instagram Post',
      'Reel/Short',
      'Email',
      'Carousel',
      'Story',
    ],
  },
  {
    name: 'Status',
    type: 'Select',
    options: [
      'Idea',
      'Planned',
      'Outlining',
      'Drafting',
      'Draft Complete',
      'Scheduled',
      'Published',
    ],
  },
  {
    name: 'Platform',
    type: 'Multi-Select',
    options: [
      'Website',
      'LinkedIn',
      'Instagram',
      'YouTube',
      'Email',
      'Facebook',
      'Twitter',
    ],
  },
  { name: 'Target Keyword', type: 'Text' },
  { name: 'Assigned To', type: 'Person' },
  { name: 'Due Date', type: 'Date' },
  { name: 'Publish Date', type: 'Date' },
  { name: 'URL (once live)', type: 'URL' },
  { name: 'Notes', type: 'Text' },
];

const TASK_DB_FIELDS = [
  { name: 'Task Name', type: 'Title' },
  {
    name: 'Day',
    type: 'Select',
    options: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
  },
  { name: 'Time Block', type: 'Text' },
  {
    name: 'Category',
    type: 'Select',
    options: [
      'Strategy',
      'Content',
      'SEO',
      'Outreach',
      'Ads',
      'Email',
      'Video',
    ],
  },
  { name: 'Assigned To', type: 'Person' },
  {
    name: 'Status',
    type: 'Select',
    options: ['Not Started', 'In Progress', 'Done', 'Blocked'],
  },
  { name: 'Priority', type: 'Select', options: ['High', 'Medium', 'Low'] },
  { name: 'Instructions Link', type: 'URL' },
  { name: 'Expected Output', type: 'Text' },
];

const TABS = [
  'Dashboard',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Databases',
  'KPIs',
];

export default function App() {
  const [tab, setTab] = useState('Dashboard');

  const dayMap = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5 };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
        background: '#f8fafc',
        minHeight: '100vh',
        color: '#1e293b',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          padding: '28px 24px 20px',
          color: '#fff',
        }}
      >
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#94a3b8',
              marginBottom: '4px',
            }}
          >
            NOTION WORKSPACE TEMPLATE
          </div>
          <h1 style={{ margin: '0 0 4px', fontSize: '28px', fontWeight: 800 }}>
            Kaprawebai.com
          </h1>
          <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>
            Digital Marketing Operations System · 9 AM – 6 PM · 7-Day Execution
            Plan
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          background: '#fff',
          borderBottom: '1px solid #e2e8f0',
          position: 'sticky',
          top: 0,
          zIndex: 10,
          overflowX: 'auto',
        }}
      >
        <div
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            display: 'flex',
            gap: '0',
            padding: '0 16px',
          }}
        >
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                background: 'none',
                border: 'none',
                padding: '12px 16px',
                fontSize: '13px',
                fontWeight: tab === t ? 700 : 500,
                color: tab === t ? '#6366f1' : '#64748b',
                borderBottom:
                  tab === t ? '2px solid #6366f1' : '2px solid transparent',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div
        style={{ maxWidth: '960px', margin: '0 auto', padding: '24px 16px' }}
      >
        {tab === 'Dashboard' && (
          <div>
            <h2
              style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px' }}
            >
              🏠 Dashboard Overview
            </h2>
            <p
              style={{
                fontSize: '14px',
                color: '#64748b',
                marginBottom: '24px',
                lineHeight: 1.6,
              }}
            >
              This is the complete digital marketing operations system for
              Kaprawebai.com. Each day has a dedicated theme with hourly task
              blocks, step-by-step instructions, and expected outputs. Click any
              day tab above to see the full execution plan.
            </p>

            {/* Weekly Overview Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '10px',
                marginBottom: '28px',
              }}
            >
              {DAYS.map((d) => (
                <div
                  key={d.day}
                  onClick={() => setTab(d.day.slice(0, 3))}
                  style={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '16px',
                    cursor: 'pointer',
                    borderLeft: `4px solid ${d.color}`,
                    transition: 'box-shadow 0.15s',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '6px',
                    }}
                  >
                    <span style={{ fontSize: '20px' }}>{d.emoji}</span>
                    <span style={{ fontWeight: 700, fontSize: '15px' }}>
                      {d.day}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: d.color,
                      fontWeight: 600,
                    }}
                  >
                    {d.theme}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: '#94a3b8',
                      marginTop: '4px',
                    }}
                  >
                    {d.tasks.filter((t) => t.category !== 'Break').length} tasks
                    · 8 hrs
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '10px',
                marginBottom: '28px',
              }}
            >
              {[
                {
                  label: 'Total Weekly Tasks',
                  value: DAYS.reduce(
                    (a, d) =>
                      a + d.tasks.filter((t) => t.category !== 'Break').length,
                    0
                  ),
                  color: '#6366f1',
                },
                { label: 'Blog Posts / Week', value: '3', color: '#ec4899' },
                {
                  label: 'Social Posts / Week',
                  value: '10+',
                  color: '#f59e0b',
                },
                { label: 'Videos / Week', value: '3', color: '#06b6d4' },
                { label: 'Outreach / Week', value: '20+', color: '#ef4444' },
                { label: 'Emails / Week', value: '1', color: '#8b5cf6' },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '14px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontSize: '28px',
                      fontWeight: 800,
                      color: s.color,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: '#64748b',
                      fontWeight: 600,
                      marginTop: '2px',
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* How to Use */}
            <div
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '20px',
              }}
            >
              <h3
                style={{
                  margin: '0 0 12px',
                  fontSize: '16px',
                  fontWeight: 700,
                }}
              >
                📋 How to Use This System
              </h3>
              <div
                style={{ fontSize: '13px', lineHeight: 1.8, color: '#334155' }}
              >
                <div style={{ marginBottom: '8px' }}>
                  <strong>1.</strong> Create a new Notion workspace. Copy each
                  database schema from the <strong>Databases</strong> tab.
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>2.</strong> Set up three databases: Weekly Marketing
                  Tasks, Content Planner, and Leads Tracker using the exact
                  fields listed.
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>3.</strong> Each day, follow the task blocks for that
                  day's theme. Click each task to see step-by-step instructions.
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>4.</strong> Check off each step as you complete it.
                  Update task status in the Weekly Marketing Tasks database.
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>5.</strong> Every Sunday, compile the Weekly KPI
                  Report using the <strong>KPIs</strong> tab template.
                </div>
                <div>
                  <strong>6.</strong> Adjust next week's plan based on data.
                  This system is designed to improve over time.
                </div>
              </div>
            </div>
          </div>
        )}

        {Object.keys(dayMap).includes(tab) && (
          <DayView dayData={DAYS[dayMap[tab]]} />
        )}

        {tab === 'Databases' && (
          <div>
            <h2
              style={{
                fontSize: '20px',
                fontWeight: 800,
                marginBottom: '16px',
              }}
            >
              🗄️ Notion Database Schemas
            </h2>
            <p
              style={{
                fontSize: '13px',
                color: '#64748b',
                marginBottom: '20px',
              }}
            >
              Create these three databases in your Notion workspace using the
              exact fields below. Each field includes its type and available
              options.
            </p>
            <DatabaseSchema
              title="Weekly Marketing Tasks"
              emoji="📋"
              fields={TASK_DB_FIELDS}
            />
            <DatabaseSchema
              title="Content Planner"
              emoji="📝"
              fields={CONTENT_DB_FIELDS}
            />
            <DatabaseSchema
              title="Leads Tracker"
              emoji="🎯"
              fields={LEADS_TRACKER_FIELDS}
            />
          </div>
        )}

        {tab === 'KPIs' && <KPISection />}
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: 'center',
          padding: '24px',
          fontSize: '12px',
          color: '#94a3b8',
          borderTop: '1px solid #e2e8f0',
          marginTop: '20px',
        }}
      >
        Kaprawebai.com · Digital Marketing Operations System · Built for
        Execution
      </div>
    </div>
  );
}
