import React, { useEffect, useState } from 'react';
import { useAirtableRecords } from '../hooks/useAirtableData';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DoorOpen } from 'lucide-react';
import Loader from '../components/ui/Loader';
import { analyzeExitReasons } from '../services/azure-openai';

type ExitReason = {
  name: string;
  value: number;
  color: string;
};

const ExitReasonsPage: React.FC = () => {
  const { data: records, isLoading } = useAirtableRecords();
  const [exitReasons, setExitReasons] = useState<ExitReason[]>([]);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const analyzeReasons = async () => {
      if (!records || analyzing) return;
      
      setAnalyzing(true);
      const summaries = records.map(record => record.fields['Interview Summary'] as string).filter(Boolean);
      
      try {
        const reasons = await analyzeExitReasons(summaries);
        const colors = ['#22C55E', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];
        
        const formattedReasons = reasons.map((reason, index) => ({
          name: reason.reason,
          value: reason.count,
          color: colors[index]
        }));

        setExitReasons(formattedReasons);
      } catch (error) {
        console.error('Error analyzing exit reasons:', error);
      }
      
      setAnalyzing(false);
    };

    analyzeReasons();
  }, [records]);

  if (isLoading || analyzing) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader size="large" />
      </div>
    );
  }

  const totalReasons = exitReasons.reduce((sum, reason) => sum + reason.value, 0);

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">Exit Reasons Analysis</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Top 5 reasons why employees leave the organization
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
          <div className="flex items-center mb-4">
            <DoorOpen className="text-primary-500 mr-2" size={24} />
            <h2 className="text-lg font-medium text-neutral-900 dark:text-white">
              Primary Exit Reasons
            </h2>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={exitReasons}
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
                  {exitReasons.map((entry, index) => (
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
          <h2 className="text-lg font-medium text-neutral-900 dark:text-white mb-4">Detailed Breakdown</h2>
          <div className="space-y-4">
            {exitReasons.map((reason) => (
              <div key={reason.name}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    {reason.name}
                  </span>
                  <span className="text-sm font-medium" style={{ color: reason.color }}>
                    {((reason.value / totalReasons) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 bg-neutral-100 dark:bg-neutral-700 rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-500 ease-out rounded-full"
                    style={{
                      width: `${(reason.value / totalReasons) * 100}%`,
                      backgroundColor: reason.color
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

export default ExitReasonsPage;