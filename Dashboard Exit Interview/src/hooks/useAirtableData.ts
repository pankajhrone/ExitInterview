import { useQuery } from 'react-query';
import { fetchAllRecords, getFields } from '../services/airtable';
import { AirtableRecord } from '../types';

export const useAirtableRecords = (filterByFormula?: string) => {
  return useQuery(['airtable-records', filterByFormula], 
    () => fetchAllRecords(filterByFormula), 
    {
      refetchInterval: 5 * 60 * 1000, // Auto refresh every 5 minutes
      staleTime: 2 * 60 * 1000, // Consider data stale after 2 minutes
    }
  );
};

export const useAirtableFields = () => {
  return useQuery('airtable-fields', getFields, {
    staleTime: Infinity, // Fields don't change often
  });
};

export const useMetrics = (records: AirtableRecord[] | undefined) => {
  if (!records) return null;

  // Calculate some basic metrics
  const totalRecords = records.length;
  
  // You would customize these metrics based on your actual data structure
  const getFieldCount = (fieldName: string, value: any) => {
    return records.filter(record => record.fields[fieldName] === value).length;
  };
  
  // Example metrics - customize based on your actual data structure
  return {
    totalRecords,
    recentRecords: records.filter(r => {
      const createdDate = new Date(r.createdTime);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return createdDate >= thirtyDaysAgo;
    }).length,
    // Add more metrics specific to your data
    // Example: countByStatus: { active: getFieldCount('Status', 'Active'), ... }
  };
};