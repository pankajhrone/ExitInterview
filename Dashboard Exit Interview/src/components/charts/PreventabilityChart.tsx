import React from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AirtableRecord } from '../../types';
import Loader from '../ui/Loader';
import { usePreventabilityAnalysis } from '../../hooks/usePreventabilityAnalysis';

type PreventabilityChartProps = {
  records: AirtableRecord[];
  isLoading: boolean;
};

const PreventabilityChart: React.FC<PreventabilityChartProps> = ({ records, isLoading }) => {
  const { data, isLoading: analysisLoading } = usePreventabilityAnalysis(records);
  
  const chartData = [
    { name: 'Preventable', value: data?.preventable || 0, color: '#EF4444' },
    { name: 'Unpreventable', value: data?.unpreventable || 0, color: '#02563D' }
  ];

  if (isLoading || analysisLoading) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-card h-80 flex items-center justify-center">
        <Loader size="medium" />
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-card animate-fade-in">
      <h3 className="text-lg font-medium mb-4 text-neutral-900">Attrition Preventability Analysis</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              label={({ name, value, percent }) => `${name} (${value}, ${(percent * 100).toFixed(1)}%)`}
              labelLine={{ stroke: '#6B7280', strokeWidth: 0.5 }}
              animationDuration={1000}
            >
              {chartData.map((entry, index) => (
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
  );
};

export default PreventabilityChart;