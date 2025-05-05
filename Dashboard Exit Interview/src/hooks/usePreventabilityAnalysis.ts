import { useQuery } from 'react-query';
import { analyzePreventability } from '../services/azure-openai';
import { AirtableRecord } from '../types';

export const usePreventabilityAnalysis = (records: AirtableRecord[] | undefined) => {
  return useQuery(
    ['preventability-analysis', records?.length],
    async () => {
      if (!records?.length) return null;
      return analyzePreventability(records);
    },
    {
      enabled: !!records?.length,
      staleTime: 30 * 60 * 1000, // Cache for 30 minutes
      cacheTime: 60 * 60 * 1000, // Keep in cache for 1 hour
    }
  );
};