import React from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AirtableRecord } from '../../types';
import { groupDataByField, getRandomColor } from '../../utils/chartUtils';
import Loader from '../ui/Loader';

type PieChartProps = {
  records: AirtableRecord[];
  fieldName: string;
  title: string;
  isLoading: boolean;
};

const PieChart: React.FC<PieChartProps> = ({ records, fieldName, title, isLoading }) => {
  const data = React.useMemo(() => {
    if (!records.length) return [];
    const allData = groupDataByField(records, fieldName).sort((a, b) => b.value - a.value);
    
    if (allData.length <= 6) return allData;
    
    const topData = allData.slice(0, 5);
    const otherData = allData.slice(5).reduce(
      (acc, curr) => ({ ...acc, value: acc.value + curr.value }),
      { name: 'Other', value: 0 }
    );
    
    return [...topData, otherData];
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
          <RechartsPieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              label={(entry) => `${entry.name} (${entry.value})`}
              labelLine={{ stroke: '#6B7280', strokeWidth: 0.5 }}
              animationDuration={1000}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getRandomColor(index)} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                border: 'none'
              }}
              formatter={(value: number, name: string) => [`${value} (${Math.round(value / records.length * 100)}%)`, name]}
            />
            <Legend layout="horizontal" verticalAlign="bottom" align="center" />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PieChart;