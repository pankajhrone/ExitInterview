import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AirtableRecord } from '../../types';
import { groupDataByField } from '../../utils/chartUtils';
import Loader from '../ui/Loader';

type BarChartProps = {
  records: AirtableRecord[];
  fieldName: string;
  title: string;
  isLoading: boolean;
  color?: string;
};

const BarChart: React.FC<BarChartProps> = ({ 
  records, 
  fieldName, 
  title, 
  isLoading,
  color = '#0A84FF' 
}) => {
  const data = React.useMemo(() => {
    if (!records.length) return [];
    return groupDataByField(records, fieldName)
      .sort((a, b) => b.value - a.value);
  }, [records, fieldName]);

  if (isLoading) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-card h-80 flex items-center justify-center">
        <Loader size="medium" />
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-card animate-fade-in">
      <h3 className="text-lg font-medium mb-4 text-neutral-900">{title}</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 45 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="name" 
              angle={-45} 
              textAnchor="end" 
              height={70} 
              tick={{ fontSize: 12 }}
              stroke="#9CA3AF"
            />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                border: 'none'
              }}
            />
            <Legend />
            <Bar 
              dataKey="value" 
              name="Count" 
              fill={color} 
              radius={[4, 4, 0, 0]}
              animationDuration={1000}
            />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarChart;