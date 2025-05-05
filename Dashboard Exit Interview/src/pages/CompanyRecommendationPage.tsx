import React from 'react';
import { useAirtableRecords } from '../hooks/useAirtableData';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ThumbsUp } from 'lucide-react';
import Loader from '../components/ui/Loader';

const CompanyRecommendationPage: React.FC = () => {
  const { data: records, isLoading } = useAirtableRecords();

  const analyzeRecommendations = (summaries: string[]) => {
    const cleanedSummaries = summaries.map(summary => 
      (summary || '').replace(/'/g, '').toLowerCase()
    );

    const recommendCount = cleanedSummaries.filter(summary => 
      summary.includes('would recommend') || 
      summary.includes('recommend the company') ||
      summary.includes('positive experience')
    ).length;

    const notRecommendCount = cleanedSummaries.filter(summary => 
      summary.includes('would not recommend') || 
      summary.includes('wouldn\'t recommend') ||
      summary.includes('negative experience')
    ).length;

    const neutralCount = cleanedSummaries.length - (recommendCount + notRecommendCount);

    return [
      { name: 'Would Recommend', value: recommendCount, color: '#22C55E' },
      { name: 'Would Not Recommend', value: notRecommendCount, color: '#EF4444' },
      { name: 'Neutral/Unclear', value: neutralCount, color: '#94A3B8' }
    ];
  };

  const summaries = records?.map(record => record.fields['Interview Summary'] as string) || [];
  const recommendationData = analyzeRecommendations(summaries);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader size="large" />
      </div>
    );
  }

  const totalRecommendations = recommendationData.reduce((sum, item) => sum + item.value, 0);
  const recommendationRate = (recommendationData[0].value / totalRecommendations) * 100;

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">Company Recommendation Analysis</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Analysis of employee recommendations based on exit interviews
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
          <div className="flex items-center mb-4">
            <ThumbsUp className="text-primary-500 mr-2" size={24} />
            <h2 className="text-lg font-medium text-neutral-900 dark:text-white">
              Recommendation Distribution
            </h2>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={recommendationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value, percent }) => 
                    `${name} (${value}, ${(percent * 100).toFixed(1)}%)`
                  }
                  labelLine={{ stroke: '#6B7280', strokeWidth: 0.5 }}
                  animationDuration={1000}
                >
                  {recommendationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    border: 'none'
                  }}
                />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
          <h2 className="text-lg font-medium text-neutral-900 dark:text-white mb-4">Key Metrics</h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Interviews Analyzed</p>
              <p className="text-2xl font-semibold text-neutral-900 dark:text-white">{totalRecommendations}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Recommendation Rate</p>
              <p className="text-2xl font-semibold text-success-500">
                {recommendationRate.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Non-Recommendation Rate</p>
              <p className="text-2xl font-semibold text-error-500">
                {((recommendationData[1].value / totalRecommendations) * 100).toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Neutral Responses</p>
              <p className="text-2xl font-semibold text-neutral-500">
                {((recommendationData[2].value / totalRecommendations) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyRecommendationPage;