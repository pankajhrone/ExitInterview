import React, { useEffect, useState } from 'react';
import { useAirtableRecords } from '../hooks/useAirtableData';
import { analyzeSentiment } from '../services/azure-openai';
import { Activity } from 'lucide-react';
import Loader from '../components/ui/Loader';

type Sentiment = 'Happy' | 'Neutral' | 'Sad' | 'Angry' | 'Frustrated';

const SentimentAnalysisPage: React.FC = () => {
  const { data: records, isLoading } = useAirtableRecords();
  const [sentiments, setSentiments] = useState<Record<Sentiment, number>>({
    Happy: 0,
    Neutral: 0,
    Sad: 0,
    Angry: 0,
    Frustrated: 0
  });
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const analyzeSentiments = async () => {
      if (!records || analyzing) return;
      
      setAnalyzing(true);
      const results: Record<Sentiment, number> = {
        Happy: 0,
        Neutral: 0,
        Sad: 0,
        Angry: 0,
        Frustrated: 0
      };

      for (const record of records) {
        const summary = record.fields['Interview Summary'];
        if (summary) {
          const sentiment = await analyzeSentiment(summary) as Sentiment;
          results[sentiment] = (results[sentiment] || 0) + 1;
        }
      }

      setSentiments(results);
      setAnalyzing(false);
    };

    analyzeSentiments();
  }, [records]);

  const totalSentiments = Object.values(sentiments).reduce((a, b) => a + b, 0);
  const maxValue = Math.max(...Object.values(sentiments));

  const sentimentColors: Record<Sentiment, string> = {
    Happy: '#22C55E',    // Green
    Neutral: '#94A3B8',  // Gray
    Sad: '#3B82F6',     // Blue
    Angry: '#EF4444',   // Red
    Frustrated: '#F59E0B' // Orange
  };

  const sentimentDescriptions: Record<Sentiment, string> = {
    Happy: 'Positive experience, loved the team/manager, grew professionally',
    Neutral: 'Moving for personal reasons, career shift, retirement',
    Sad: 'Disappointed by lack of growth, unmet expectations',
    Angry: 'Toxic environment, unfair treatment, poor leadership',
    Frustrated: 'Lack of clarity, poor communication, inadequate benefits'
  };

  if (isLoading || analyzing) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">Sentiment Analysis</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          AI-powered analysis of exit interview sentiments
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
          <div className="flex items-center mb-6">
            <Activity className="text-primary-500 mr-2" size={24} />
            <h2 className="text-lg font-medium text-neutral-900 dark:text-white">
              Sentiment Distribution
            </h2>
          </div>

          <div className="space-y-6">
            {Object.entries(sentiments).map(([sentiment, count]) => (
              <div key={sentiment} className="relative">
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {sentiment}
                    </span>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {sentimentDescriptions[sentiment as Sentiment]}
                    </p>
                  </div>
                  <span className="text-sm font-medium" style={{ color: sentimentColors[sentiment as Sentiment] }}>
                    {count} ({((count / totalSentiments) * 100).toFixed(1)}%)
                  </span>
                </div>
                <div className="h-4 bg-neutral-100 dark:bg-neutral-700 rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-500 ease-out rounded-full"
                    style={{
                      width: `${(count / maxValue) * 100}%`,
                      backgroundColor: sentimentColors[sentiment as Sentiment]
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentAnalysisPage;