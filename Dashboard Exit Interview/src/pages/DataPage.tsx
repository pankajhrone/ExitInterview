import React, { useMemo } from 'react';
import { useAirtableRecords } from '../hooks/useAirtableData';
import DataTable from '../components/tables/DataTable';
import { TableColumn } from '../types';
import ErrorBoundary from '../components/ui/ErrorBoundary';

const DataPage: React.FC = () => {
  const { data: records, isLoading, error } = useAirtableRecords();

  const columns: TableColumn[] = useMemo(() => {
    if (!records || records.length === 0) {
      return [];
    }

    // Get all unique field keys from the records
    const sampleRecord = records[0];
    const fieldKeys = Object.keys(sampleRecord.fields);

    return [
      {
        key: 'id',
        header: 'ID',
        accessor: (record) => record.id.slice(0, 8) + '...',
      },
      ...fieldKeys.map((key) => ({
        key,
        header: key,
        accessor: (record) => {
          const value = record.fields[key];
          
          // Handle different types of values
          if (value === undefined || value === null) {
            return <span className="text-neutral-400">—</span>;
          }
          
          if (typeof value === 'boolean') {
            return value ? 'Yes' : 'No';
          }
          
          if (Array.isArray(value)) {
            return value.join(', ');
          }
          
          // Check if it's a date string
          if (typeof value === 'string' && 
              /^\d{4}-\d{2}-\d{2}/.test(value)) {
            try {
              return new Date(value).toLocaleDateString();
            } catch (e) {
              return value;
            }
          }
          
          return String(value);
        },
        sortable: true,
      })),
    ];
  }, [records]);

  if (error) {
    return (
      <div className="p-6 bg-white dark:bg-neutral-800 rounded-xl shadow-card">
        <h3 className="text-lg font-medium text-error-500 mb-2">Error loading data</h3>
        <p className="text-neutral-700 dark:text-neutral-300">
          {error instanceof Error ? error.message : 'Failed to load Airtable data. Please check your API key and configuration.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">Exit Interview Data</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          {isLoading 
            ? 'Loading data...' 
            : `Viewing ${records?.length || 0} exit interview records`}
        </p>
      </div>

      <ErrorBoundary>
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card overflow-hidden">
          <DataTable 
            records={records || []} 
            columns={columns} 
            isLoading={isLoading} 
          />
        </div>
      </ErrorBoundary>
    </div>
  );
};

export default DataPage;