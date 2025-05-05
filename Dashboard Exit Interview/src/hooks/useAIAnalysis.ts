import { useQuery } from 'react-query';
import { analyzeExitInterviews } from '../services/azure-openai';
import { AirtableRecord } from '../types';

export const useAIAnalysis = (records: AirtableRecord[] | undefined) => {
  return useQuery(
    ['ai-analysis', records?.length],
    async () => {
      if (!records?.length) return null;
      return analyzeExitInterviews(records);
    },
    {
      enabled: !!records?.length,
      staleTime: 30 * 60 * 1000, // Cache for 30 minutes
      cacheTime: 60 * 60 * 1000, // Keep in cache for 1 hour
    }
  );
};