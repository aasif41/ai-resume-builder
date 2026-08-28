export async function analyzeResume(resumeData) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      error: 'AI suggestions unavailable — check your Gemini API key',
      suggestions: getDemoSuggestions(),
    };
  }

  const prompt = `You are a professional resume coach. Analyze the following resume data and provide specific, actionable improvement suggestions. For each suggestion, identify the section, describe the issue, and provide an improved version of the text.

Resume Data:
${JSON.stringify(resumeData, null, 2)}

Provide 5-8 specific suggestions. Focus on: quantifying achievements, using strong action verbs, removing passive voice, adding specific technologies, and improving clarity.`;

  const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              suggestions: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    section: { type: 'STRING' },
                    issue: { type: 'STRING' },
                    original: { type: 'STRING' },
                    improved: { type: 'STRING' },
                  },
                  required: ['section', 'issue', 'original', 'improved'],
                },
              },
            },
            required: ['suggestions'],
          },
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API error:', errText);
      return {
        error: 'AI suggestions unavailable — API request failed',
        suggestions: getDemoSuggestions(),
      };
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    try {
      const parsed = JSON.parse(content);
      return { suggestions: parsed.suggestions || [] };
    } catch (parseErr) {
      console.error('Failed to parse Gemini response as JSON:', content, parseErr);
      return { error: 'Could not parse AI response', suggestions: getDemoSuggestions() };
    }
  } catch (err) {
    console.error('Gemini API call failed:', err);
    return {
      error: 'AI suggestions unavailable — check network or API key',
      suggestions: getDemoSuggestions(),
    };
  }
}

function getDemoSuggestions() {
  return [
    {
      section: 'Summary',
      issue: 'Too generic — missing specific impact metrics and technologies',
      original: 'Passionate full-stack developer with 3+ years of experience building scalable web applications.',
      improved: 'Results-driven full-stack developer with 3+ years of experience architecting scalable web applications using React, Node.js, and AWS. Proven track record of reducing API latency by 40% and leading teams to deliver products serving 50,000+ users.',
    },
    {
      section: 'Experience',
      issue: 'Bullet point lacks quantifiable impact — "Mentored 3 junior developers" could be stronger',
      original: 'Mentored 3 junior developers and conducted 20+ code reviews per sprint',
      improved: 'Mentored 3 junior developers, accelerating their ramp-up time by 50% and establishing code review standards adopted across 4 engineering teams',
    },
    {
      section: 'Experience',
      issue: 'Missing context about scale and business impact',
      original: 'Developed React components for seller analytics dashboard used by 10K+ sellers',
      improved: 'Engineered 15+ reusable React components powering a seller analytics dashboard, increasing merchant engagement by 35% across 10,000+ active sellers',
    },
    {
      section: 'Skills',
      issue: 'Consider adding trending technologies relevant to your target roles',
      original: 'React, Next.js, TypeScript, Node.js, Python, PostgreSQL',
      improved: 'React, Next.js, TypeScript, Node.js, Python, PostgreSQL, Redis, GraphQL, Kubernetes — Consider highlighting cloud-native and DevOps skills if targeting senior roles',
    },
    {
      section: 'Projects',
      issue: 'Project description could emphasize business value more',
      original: 'A full-stack expense tracking application with AI-powered categorization',
      improved: 'Built a full-stack SaaS expense management platform with AI-powered auto-categorization (94% accuracy), serving 2,000+ MAUs and processing $1.2M+ in tracked expenses monthly',
    },
    {
      section: 'Summary',
      issue: 'Add a clear career objective or value proposition statement',
      original: 'Strong advocate for clean code, test-driven development, and continuous learning.',
      improved: 'Seeking senior engineering roles where I can leverage my expertise in distributed systems and team leadership to build high-impact products at scale.',
    },
  ];
}
