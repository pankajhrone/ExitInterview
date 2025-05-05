import React from 'react';
import { Users, Briefcase, Building, ArrowLeft } from 'lucide-react';
import { useAirtableRecords } from '../hooks/useAirtableData';
import StatsGrid from '../components/dashboard/StatsGrid';
import BarChart from '../components/charts/BarChart';
import PieChart from '../components/charts/PieChart';
import PreventabilityChart from '../components/charts/PreventabilityChart';
import MonthlyExitsChart from '../components/charts/MonthlyExitsChart';
import AIInsights from '../components/dashboard/AIInsights';
import Loader from '../components/ui/Loader';
import ErrorBoundary from '../components/ui/ErrorBoundary';

const Dashboard: React.FC = () => {
  const { data: records, isLoading, error } = useAirtableRecords();

  if (error) {
    return (
      <div className="p-6 bg-primary-800 rounded-xl shadow-lg">
        <div className="flex items-center text-error-500 mb-2">
          <ArrowLeft className="mr-2" size={20} />
          <h3 className="font-medium">Error loading data</h3>
        </div>
        <p className="text-primary-300">
          {error instanceof Error ? error.message : 'Failed to load Airtable data. Please check your API key and configuration.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-1" style={{ color: '#02563D' }}>Exit Interview Dashboard</h1>
        <p className="text-primary-300">
          {isLoading 
            ? 'Loading exit interview data...' 
            : `Overview of ${records?.length || 0} exit interviews`}
        </p>
      </div>

      <ErrorBoundary>
        <StatsGrid 
          records={records || []} 
          isLoading={isLoading} 
        />
      </ErrorBoundary>

      <ErrorBoundary>
        <AIInsights records={records || []} />
      </ErrorBoundary>

      <ErrorBoundary>
        <MonthlyExitsChart 
          records={records || []} 
          isLoading={isLoading}
        />
      </ErrorBoundary>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ErrorBoundary>
          <BarChart 
            records={records || []} 
            fieldName="Positive Tags" 
            title="Positive Aspects" 
            isLoading={isLoading}
            color="#00E1FF"
          />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <BarChart 
            records={records || []} 
            fieldName="Negative Tags" 
            title="Areas for Improvement" 
            isLoading={isLoading}
            color="#EF4444"
          />
        </ErrorBoundary>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ErrorBoundary>
          <PreventabilityChart 
            records={records || []} 
            isLoading={isLoading} 
          />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <PieChart 
            records={records || []} 
            fieldName="Negative Tags" 
            title="Improvement Areas Distribution" 
            isLoading={isLoading} 
          />
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default Dashboard;