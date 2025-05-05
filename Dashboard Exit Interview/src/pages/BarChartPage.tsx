import React, { useState } from 'react';
import { useAirtableFields, useAirtableRecords } from '../hooks/useAirtableData';
import BarChart from '../components/charts/BarChart';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import { getRandomColor } from '../utils/chartUtils';

const BarChartPage: React.FC = () => {
  const { data: records, isLoading: recordsLoading } = useAirtableRecords();
  const { data: fields, isLoading: fieldsLoading } = useAirtableFields();
  const [selectedFields, setSelectedFields] = useState<string[]>([]);

  const isLoading = recordsLoading || fieldsLoading;

  const handleFieldToggle = (field: string) => {
    setSelectedFields(prev => 
      prev.includes(field)
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const handleSelectAll = () => {
    if (fields && fields.length > 0) {
      if (selectedFields.length === fields.length) {
        setSelectedFields([]);
      } else {
        setSelectedFields([...fields]);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">Bar Charts</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Analyze your exit interview data with customizable bar charts
        </p>
      </div>

      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-4 mb-6">
        <h2 className="text-lg font-medium mb-3 text-neutral-800 dark:text-neutral-200">Select Fields to Visualize</h2>
        
        <div className="mb-3">
          <button
            onClick={handleSelectAll}
            className="px-3 py-1.5 text-sm bg-primary-500 hover:bg-primary-600 text-white rounded transition-colors"
          >
            {fields && selectedFields.length === fields.length ? 'Deselect All' : 'Select All'}
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {isLoading ? (
            <p className="text-neutral-500 dark:text-neutral-400">Loading fields...</p>
          ) : (
            fields?.map((field) => (
              <button
                key={field}
                onClick={() => handleFieldToggle(field)}
                className={`px-3 py-1.5 text-sm rounded transition-colors ${
                  selectedFields.includes(field)
                    ? 'bg-primary-100 text-primary-700 border border-primary-300 dark:bg-primary-900/30 dark:text-primary-300 dark:border-primary-700'
                    : 'bg-neutral-100 text-neutral-700 border border-neutral-200 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-300 dark:border-neutral-600 dark:hover:bg-neutral-600'
                }`}
              >
                {field}
              </button>
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {selectedFields.map((field, index) => (
          <ErrorBoundary key={field}>
            <BarChart
              records={records || []}
              fieldName={field}
              title={field}
              isLoading={recordsLoading}
              color={getRandomColor(index)}
            />
          </ErrorBoundary>
        ))}
      </div>

      {selectedFields.length === 0 && !isLoading && (
        <div className="text-center p-10 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
          <p className="text-neutral-500 dark:text-neutral-400">
            Select one or more fields above to generate bar charts
          </p>
        </div>
      )}
    </div>
  );
};

export default BarChartPage;