
import React from 'react';
import { PromptTemplate, Category } from './types';

export const MOCK_TEMPLATES: PromptTemplate[] = [
  {
    id: '1',
    title: 'Clean Code Architect',
    description: 'Refactor any code snippet into high-quality, maintainable Clean Code.',
    content: 'Act as a Senior Software Architect. Analyze the following code: [CODE]. Refactor it applying SOLID principles, appropriate design patterns, and clear naming conventions. Provide the refactored code and a summary of changes.',
    category: Category.CODING,
    tags: ['refactoring', 'clean-code', 'solid'],
    likes: 1240
  },
  {
    id: '2',
    title: 'Viral Thread Generator',
    description: 'Transform complex topics into engaging, high-retention Twitter/X threads.',
    content: 'Transform the following topic into a 10-post viral Twitter thread: [TOPIC]. Use hook strategies in the first post, provide value in posts 2-8, and include a call to action in post 10. Tone: Informative yet punchy.',
    category: Category.MARKETING,
    tags: ['social-media', 'content-creation'],
    likes: 850
  },
  {
    id: '3',
    title: 'Product Strategy Framework',
    description: 'Develop a comprehensive GTM strategy for new product features.',
    content: 'Develop a Go-To-Market strategy for [FEATURE]. Include target personas, value propositions, pricing strategy, and launch timeline. Focus on a customer-centric approach.',
    category: Category.BUSINESS,
    tags: ['strategy', 'product-management'],
    likes: 2100
  },
  {
    id: '4',
    title: 'Personal Finance Advisor',
    description: 'Create a tailored investment and savings plan based on goals.',
    content: 'Create a monthly budget and investment plan based on a [INCOME] salary and [GOAL]. Include risk assessment and asset allocation suggestions.',
    category: Category.PRODUCTIVITY,
    tags: ['finance', 'planning'],
    likes: 930
  },
  {
    id: '5',
    title: 'SEO Content Master',
    description: 'Generate SEO-optimized blog outlines and keyword strategies.',
    content: 'Act as an SEO expert. Create a detailed blog post outline for the keyword: [KEYWORD]. Include LSI keywords, recommended word count, heading structures (H1-H4), and meta description with high CTR potential.',
    category: Category.MARKETING,
    tags: ['seo', 'blogging', 'content'],
    likes: 3120
  },
  {
    id: '6',
    title: 'Advanced Debugging Partner',
    description: 'Find elusive bugs by providing stack traces or logic descriptions.',
    content: 'I have a bug in my application. Here is the stack trace/code: [STUFF]. Analyze the possible root causes, check for common pitfalls in this environment, and suggest 3 potential fixes ranked by probability.',
    category: Category.CODING,
    tags: ['debugging', 'troubleshooting'],
    likes: 1845
  },
  {
    id: '7',
    title: 'Creative Fiction Worldbuilder',
    description: 'Build deep lore, characters, and settings for your stories.',
    content: 'Help me build a fantasy world centered around [CONCEPT]. Detail the magic system, three major factions, and a legendary historical event that shaped the current political landscape.',
    category: Category.CREATIVE,
    tags: ['writing', 'fantasy', 'worldbuilding'],
    likes: 2750
  },
  {
    id: '8',
    title: 'Meeting Minute Summarizer',
    description: 'Turn messy meeting notes into professional action items.',
    content: 'Clean up these meeting notes: [NOTES]. Organize them into: 1. Key Decisions Made, 2. Action Items (with owners if specified), 3. Open Questions, 4. Summary for Stakeholders.',
    category: Category.PRODUCTIVITY,
    tags: ['productivity', 'management'],
    likes: 4200
  },
  {
    id: '9',
    title: 'UI/UX Heuristic Evaluator',
    description: 'Get expert feedback on your design screenshots or descriptions.',
    content: 'Act as a Senior Product Designer. Evaluate the following UI description: [UI_DESCRIPTION]. Use Nielsen\'s 10 Usability Heuristics. Identify pain points and suggest specific improvements for better accessibility and conversion.',
    category: Category.CREATIVE,
    tags: ['ui-ux', 'design', 'feedback'],
    likes: 1560
  }
];
