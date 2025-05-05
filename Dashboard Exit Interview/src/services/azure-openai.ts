import axios from 'axios';

const AZURE_OPENAI_KEY = 'Fn0z7uMAIRz7rZhGhcrSvVNmjI058GWR2lHAlREO49gthkkA8zBHJQQJ99ALACHYHv6XJ3w3AAAAACOGPDWw';
const AZURE_OPENAI_ENDPOINT = 'https://kesha-m4b3r973-eastus2.cognitiveservices.azure.com';
const DEPLOYMENT_NAME = 'gpt-4o-mini-2';
const API_VERSION = '2025-01-01-preview';

const openaiApi = axios.create({
  baseURL: AZURE_OPENAI_ENDPOINT,
  headers: {
    'api-key': AZURE_OPENAI_KEY,
    'Content-Type': 'application/json',
  },
});

export const analyzeSentiment = async (text: string) => {
  try {
    const prompt = `Analyze the sentiment in this exit interview summary and categorize it into one of these emotions:

Happy: Positive experience, loved the team/manager, grew professionally, felt valued, leaving on good terms
Neutral: Moving for personal reasons, career shift not related to dissatisfaction, no strong emotional feedback, retirement
Sad: Disappointed by lack of growth, unmet expectations, felt underutilized or ignored, didn't want to leave but had to
Angry: Toxic work environment, unfair treatment, conflict with manager or team, poor leadership or policies
Frustrated: Lack of clarity in role, poor communication, no work-life balance, inadequate pay/benefits

Return only the emotion name (Happy, Neutral, Sad, Angry, or Frustrated).

Summary: ${text}`;

    const response = await openaiApi.post(
      `/openai/deployments/${DEPLOYMENT_NAME}/chat/completions?api-version=${API_VERSION}`,
      {
        messages: [
          {
            role: 'system',
            content: 'You are a sentiment analysis expert. Respond with exactly one word from the allowed emotions.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 50,
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error analyzing sentiment:', error);
    return 'Neutral';
  }
};

export const analyzeExitReasons = async (summaries: string[]) => {
  try {
    const prompt = `Analyze these exit interview summaries and identify the top 5 most common reasons for leaving:

${summaries.join('\n')}

Return the response in this exact format (including the square brackets):
[
  {"reason": "Reason 1", "count": X},
  {"reason": "Reason 2", "count": Y},
  {"reason": "Reason 3", "count": Z},
  {"reason": "Reason 4", "count": W},
  {"reason": "Reason 5", "count": V}
]

Where X, Y, Z, W, V are numbers representing how many times each reason appears.
Keep reasons concise (2-4 words) and focus on the primary reason in each case.`;

    const response = await openaiApi.post(
      `/openai/deployments/${DEPLOYMENT_NAME}/chat/completions?api-version=${API_VERSION}`,
      {
        messages: [
          {
            role: 'system',
            content: 'You are an HR analytics expert. Return the analysis in valid JSON format with exactly 5 reasons.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 200,
      }
    );

    const content = response.data.choices[0].message.content;
    
    try {
      const cleanedContent = content
        .replace(/^```json\n?/, '')
        .replace(/\n?```$/, '')
        .trim();
      
      return JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error('Failed to parse exit reasons analysis response:', parseError, content);
      return [];
    }
  } catch (error) {
    console.error('Error analyzing exit reasons:', error);
    throw new Error('Failed to analyze exit reasons');
  }
};

export const analyzeExitInterviews = async (records: { fields: { 'Positive Tags': string[], 'Negative Tags': string[] } }[]) => {
  try {
    const positiveTags = records.reduce((acc: string[], record) => {
      return acc.concat(record.fields['Positive Tags'] || []);
    }, []);

    const negativeTags = records.reduce((acc: string[], record) => {
      return acc.concat(record.fields['Negative Tags']?.map(tag => tag.replace(/'/g, '')) || []);
    }, []);

    const prompt = `Analyze these exit interview tags and provide three insights:

1. Positive Aspects:
${JSON.stringify(positiveTags)}

2. Areas for Improvement:
${JSON.stringify(negativeTags)}

Provide exactly three sections:
1. One line highlighting the most significant positive aspect
2. One line identifying the most critical area for improvement
3. One actionable recommendation for employee retention based on these insights

Format your response as exactly three lines, each starting with a bullet point (•).`;

    const response = await openaiApi.post(
      `/openai/deployments/${DEPLOYMENT_NAME}/chat/completions?api-version=${API_VERSION}`,
      {
        messages: [
          {
            role: 'system',
            content: 'You are a concise HR analytics expert. Provide exactly three bullet points of insights.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 200,
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Error analyzing exit interviews:', error);
    throw new Error('Failed to analyze exit interviews');
  }
};

export const analyzePreventability = async (records: { fields: { 'Negative Tags': string[] } }[]) => {
  try {
    const negativeTags = records.reduce((acc: string[], record) => {
      return acc.concat(record.fields['Negative Tags']?.map(tag => tag.replace(/'/g, '')) || []);
    }, []);

    const prompt = `Analyze these negative exit interview tags and classify them as preventable or unpreventable issues:

${JSON.stringify(negativeTags)}

Consider:
- Preventable: Issues that could be addressed through better management, policies, or workplace improvements
- Unpreventable: External factors, personal reasons, or industry-wide challenges

Return the response in this exact format (including the curly braces):
{"preventable": X, "unpreventable": Y}
where X and Y are numbers.`;

    const response = await openaiApi.post(
      `/openai/deployments/${DEPLOYMENT_NAME}/chat/completions?api-version=${API_VERSION}`,
      {
        messages: [
          {
            role: 'system',
            content: 'You are an HR analytics expert. Return the analysis in valid JSON format with "preventable" and "unpreventable" counts.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 100,
      }
    );

    const content = response.data.choices[0].message.content;
    
    try {
      const cleanedContent = content
        .replace(/^```json\n?/, '')
        .replace(/\n?```$/, '')
        .trim();
      
      return JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error('Failed to parse preventability analysis response:', parseError, content);
      return { preventable: 0, unpreventable: 0 };
    }
  } catch (error) {
    console.error('Error analyzing preventability:', error);
    throw new Error('Failed to analyze preventability');
  }
};

export const analyzeManagerFeedback = async (summaries: string[]) => {
  try {
    const prompt = `Analyze these exit interview summaries and identify patterns in manager feedback. Categorize the feedback into these categories:

1. Leadership Style
2. Communication
3. Support & Development
4. Recognition
5. Fairness

Return the response in this exact format (including the square brackets):
[
  {"category": "Leadership Style", "sentiment": "positive" or "negative", "count": X, "key_points": ["point1", "point2"]},
  {"category": "Communication", "sentiment": "positive" or "negative", "count": Y, "key_points": ["point1", "point2"]},
  {"category": "Support & Development", "sentiment": "positive" or "negative", "count": Z, "key_points": ["point1", "point2"]},
  {"category": "Recognition", "sentiment": "positive" or "negative", "count": W, "key_points": ["point1", "point2"]},
  {"category": "Fairness", "sentiment": "positive" or "negative", "count": V, "key_points": ["point1", "point2"]}
]

Summaries to analyze:
${summaries.join('\n')}`;

    const response = await openaiApi.post(
      `/openai/deployments/${DEPLOYMENT_NAME}/chat/completions?api-version=${API_VERSION}`,
      {
        messages: [
          {
            role: 'system',
            content: 'You are an HR analytics expert specializing in management feedback analysis. Return the analysis in valid JSON format.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 500,
      }
    );

    const content = response.data.choices[0].message.content;
    
    try {
      const cleanedContent = content
        .replace(/^```json\n?/, '')
        .replace(/\n?```$/, '')
        .trim();
      
      return JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error('Failed to parse manager feedback analysis response:', parseError, content);
      return [];
    }
  } catch (error) {
    console.error('Error analyzing manager feedback:', error);
    throw new Error('Failed to analyze manager feedback');
  }
};