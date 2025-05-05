import axios from 'axios';
import { AirtableResponse } from '../types';

// Airtable configuration
const AIRTABLE_API_KEY = 'pat7h55sJVSLztfji.cde7927f0b960852d3482e51adcfbe45dda57b15b29cce1b86ff3b78c9821858';
const BASE_ID = 'appJjziaVjUzQQiMi';
const TABLE_NAME = 'Exit Interview Main';

const airtableApi = axios.create({
  baseURL: `https://api.airtable.com/v0/${BASE_ID}`,
  headers: {
    Authorization: `Bearer ${AIRTABLE_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

export const fetchRecords = async (
  offset?: string,
  maxRecords = 100,
  filterByFormula?: string
): Promise<AirtableResponse> => {
  try {
    const params: Record<string, string | number | string[]> = {
      maxRecords,
      fields: ['Positive Tags', 'Negative Tags', 'Date', 'Interview Summary'],
    };

    if (offset) {
      params.offset = offset;
    }

    if (filterByFormula) {
      params.filterByFormula = filterByFormula;
    }

    const response = await airtableApi.get(`/${TABLE_NAME}`, { params });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching Airtable records:', error);
    if (error.response?.status === 422) {
      return { records: [] };
    }
    throw new Error('Failed to fetch records from Airtable');
  }
};

export const fetchAllRecords = async (filterByFormula?: string): Promise<AirtableResponse['records']> => {
  let allRecords: AirtableResponse['records'] = [];
  let offset: string | undefined = undefined;

  do {
    const response = await fetchRecords(offset, 100, filterByFormula);
    allRecords = [...allRecords, ...response.records];
    offset = response.offset;
  } while (offset);

  return allRecords;
};

export const getFields = async (): Promise<string[]> => {
  try {
    const records = await fetchRecords(undefined, 1);
    if (records.records.length > 0) {
      return ['Positive Tags', 'Negative Tags', 'Date'];
    }
    return [];
  } catch (error) {
    console.error('Error fetching Airtable fields:', error);
    return [];
  }
};