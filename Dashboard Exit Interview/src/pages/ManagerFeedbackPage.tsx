import React, { useEffect, useState } from 'react';
import { useAirtableRecords } from '../hooks/useAirtableData';
import { Users, ThumbsUp, ThumbsDown } from 'lucide-react';
import Loader from '../components/ui/Loader';
import { analyzeManagerFeedback } from '../services/azure-openai';

type FeedbackCategory = {
  category: string;
  sentiment: 'positive' | 'negative';
  count: number;
  key_points: string[];
};

const ManagerFeedbackPage: React.FC = () => {
  const { data: records, isLoading } = useAirtableRecords();
  const [feedback, setFeedback] = useState<FeedbackCategory[]>([]);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const analyzeFeedback = async () => {
      if (!records || analyzing) return;
      
      setAnalyzing(true);
      const summaries = records
        .map(record => record.fields['Interview Summary'] as string)
        .filter(Boolean);
      
      try {
        const results = await analyzeManagerFeedback(summaries);
        setFeedback(results);
      } catch (error) {
        console.error('Error analyzing manager feedback:', error);
      }
      
      setAnalyzing(false);
    };

    analyzeFeedback();
  }, [records]);

  if (isLoading || analyzing) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader size="large" />
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    'Leadership Style': '#3B82F6',
    'Communication': '#22C55E',
    'Support & Development': '#F59E0B',
    'Recognition': '#8B5CF6',
    'Fairness': '#EC4899'
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">Manager Feedback Analysis</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          AI-powered analysis of manager feedback from exit interviews
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {feedback.map((category) => (
          <div 
            key={category.category}
            className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Users 
                  className="mr-2"
                  size={24}
                  style={{ color: categoryColors[category.category] }}
                />
                <h2 className="text-lg font-medium text-neutral-900 dark:text-white">
                  {category.category}
                </h2>
              </div>
              <div className="flex items-center">
                {category.sentiment === 'positive' ? (
                  <ThumbsUp className="text-success-500" size={20} />
                ) : (
                  <ThumbsDown className="text-error-500" size={20} />
                )}
                <span 
                  className={`ml-2 text-sm font-medium ${
                    category.sentiment === 'positive' 
                      ? 'text-success-500' 
                      : 'text-error-500'
                  }`}
                >
                  {category.count} mentions
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {category.key_points.map((point, index) => (
                <div 
                  key={index}
                  className="flex items-start p-3 bg-neutral-50 dark:bg-neutral-700/50 rounded-lg"
                >
                  <span className="text-sm text-neutral-700 dark:text-neutral-300">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManagerFeedbackPage;