import React from 'react';
import { Users, Calendar, TrendingUp, ClipboardCheck } from 'lucide-react';
import MetricCard from './MetricCard';
import { AirtableRecord } from '../../types';
import { format } from 'date-fns';

type StatsGridProps = {
  records: AirtableRecord[];
  isLoading: boolean;
};

const StatsGrid: React.FC<StatsGridProps> = ({ records, isLoading }) => {
  // Calculate metrics
  const totalRecords = records.length;
  
  // Calculate records in last 30 days using the Date field
  const lastThirtyDaysRecords = records.filter(record => {
    const exitDate = record.fields.Date ? new Date(record.fields.Date) : new Date(record.createdTime);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return exitDate >= thirtyDaysAgo;
  }).length;
  
  // Calculate growth rate compared to previous 30 days
  const previousThirtyDaysRecords = records.filter(record => {
    const exitDate = record.fields.Date ? new Date(record.fields.Date) : new Date(record.createdTime);
    const thirtyDaysAgo = new Date();
    const sixtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);
    return exitDate >= sixtyDaysAgo && exitDate < thirtyDaysAgo;
  }).length;
  
  // Calculate growth percentage
  const growthRate = previousThirtyDaysRecords === 0 
    ? 100 
    : Math.round(((lastThirtyDaysRecords - previousThirtyDaysRecords) / previousThirtyDaysRecords) * 100);
  
  // Get latest record date using the Date field
  const latestRecord = records.length > 0 
    ? new Date(Math.max(...records.map(r => 
        r.fields.Date ? new Date(r.fields.Date).getTime() : new Date(r.createdTime).getTime()
      )))
    : new Date();
  
  const latestRecordFormatted = format(latestRecord, 'MMM d, yyyy');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
      <MetricCard
        title="Total Interviews"
        value={isLoading ? '...' : totalRecords}
        icon={<Users size={20} />}
        description="All exit interviews"
      />
      
      <MetricCard
        title="Recent Interviews"
        value={isLoading ? '...' : lastThirtyDaysRecords}
        icon={<Calendar size={20} />}
        trend={{
          value: growthRate,
          isPositive: growthRate >= 0
        }}
        description="Last 30 days"
      />
      
      <MetricCard
        title="Monthly Attrition"
        value={isLoading ? '...' : `${growthRate}%`}
        icon={<TrendingUp size={20} />}
        description="vs. previous period"
      />
      
      <MetricCard
        title="Last Updated"
        value={isLoading ? '...' : latestRecordFormatted}
        icon={<ClipboardCheck size={20} />}
        description="Latest interview added"
      />
    </div>
  );
};

export default StatsGrid;