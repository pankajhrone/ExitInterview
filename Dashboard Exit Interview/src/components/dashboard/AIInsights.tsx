import React from 'react';
import { Brain, Loader, ThumbsUp, ThumbsDown, Lightbulb } from 'lucide-react';
import { useAIAnalysis } from '../../hooks/useAIAnalysis';
import { AirtableRecord } from '../../types';

type AIInsightsProps = {
  records: AirtableRecord[];
};

const AIInsights: React.FC<AIInsightsProps> = ({ records }) => {
  const { data: insights, isLoading, error } = useAIAnalysis(records);

  if (error) {
    return (
      <div className="bg-primary-800 rounded-xl p-6 shadow-lg">
        <div className="flex items-center mb-2">
          <Brain size={24} className="text-error-500 mr-2" />
          <h2 className="text-lg font-semibold text-white">AI Analysis Error</h2>
        </div>
        <p className="text-primary-300">Failed to analyze exit interview data. Please try again later.</p>
      </div>
    );
  }

  const insightLines = insights?.split('\n') || [];

  return (
    <div className="bg-primary-800 rounded-xl p-6 shadow-lg">
      <div className="flex items-center mb-4">
        <Brain size={24} className="text-secondary-500 mr-2" />
        <h2 className="text-lg font-semibold text-white">AI Insights</h2>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-16">
          <Loader size={24} className="text-secondary-500 animate-spin" />
          <span className="ml-2 text-primary-300">Analyzing data...</span>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <ThumbsUp size={20} className="text-secondary-500 mt-1" />
            <p className="text-primary-100">{insightLines[0]?.replace('•', '')}</p>
          </div>
          
          <div className="flex items-start space-x-3">
            <ThumbsDown size={20} className="text-error-500 mt-1" />
            <p className="text-primary-100">{insightLines[1]?.replace('•', '')}</p>
          </div>
          
          <div className="flex items-start space-x-3 pt-2 border-t border-primary-700">
            <Lightbulb size={20} className="text-accent-500 mt-1" />
            <p className="text-primary-100">{insightLines[2]?.replace('•', '')}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsights;