import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO, startOfMonth, endOfMonth, eachMonthOfInterval, isWithinInterval } from 'date-fns';
import { AirtableRecord } from '../../types';
import Loader from '../ui/Loader';

type MonthlyExitsChartProps = {
  records: AirtableRecord[];
  isLoading: boolean;
};

const MonthlyExitsChart: React.FC<MonthlyExitsChartProps> = ({ records, isLoading }) => {
  const data = React.useMemo(() => {
    if (!records.length) return [];

    // Get date range
    const dates = records.map(r => new Date(r.fields.Date || r.createdTime));
    const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));

    // Get all months in the range
    const months = eachMonthOfInterval({ start: startOfMonth(minDate), end: endOfMonth(maxDate) });

    // Count exits for each month
    return months.map(month => {
      const monthInterval = {
        start: startOfMonth(month),
        end: endOfMonth(month)
      };

      const count = records.filter(record => {
        const exitDate = new Date(record.fields.Date || record.createdTime);
        return isWithinInterval(exitDate, monthInterval);
      }).length;

      return {
        month: format(month, 'MMMM yyyy'),
        exits: count
      };
    }).reverse(); // Reverse to show most recent months at the top
  }, [records]);

  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-card h-96 flex items-center justify-center">
        <Loader size="medium" />
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-card animate-fade-in mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-neutral-900">Employee Monthly Exits</h3>
        <div className="text-sm text-neutral-500">
          Total Exits: {data.reduce((sum, item) => sum + item.exits, 0)}
        </div>
      </div>
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 120, bottom: 5 }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#E5E7EB" 
              horizontal={false}
            />
            <XAxis
              type="number"
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickLine={{ stroke: '#6B7280' }}
              allowDecimals={false}
              domain={[0, 'dataMax + 2']}
            />
            <YAxis
              type="category"
              dataKey="month"
              tick={{ fill: '#6B7280', fontSize: 13 }}
              tickLine={false}
              axisLine={false}
              width={110}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                border: 'none',
                padding: '8px 12px'
              }}
              formatter={(value: number) => [`${value} exits`, 'Exits']}
              cursor={{ fill: 'rgba(2, 86, 61, 0.1)' }}
            />
            <Bar 
              dataKey="exits" 
              fill="#02563D"
              radius={[0, 4, 4, 0]}
              animationDuration={1000}
              barSize={24}
            />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyExitsChart;