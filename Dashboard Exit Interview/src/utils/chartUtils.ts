import { AirtableRecord } from '../types';

export const groupDataByField = (
  records: AirtableRecord[],
  field: string
): { name: string; value: number }[] => {
  const groupedData: Record<string, number> = {};

  // Merge all tags into a single array
  const allTags = records.reduce((acc: string[], record) => {
    const tags = record.fields[field] || [];
    return acc.concat(tags);
  }, []);

  // Count occurrences of each tag
  allTags.forEach((tag) => {
    const key = String(tag);
    groupedData[key] = (groupedData[key] || 0) + 1;
  });

  return Object.entries(groupedData)
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value); // Sort by value in descending order
};

export const getTimeSeriesData = (
  records: AirtableRecord[],
  dateField: string,
  intervalType: 'day' | 'week' | 'month' = 'month'
) => {
  const groupedData: Record<string, number> = {};

  records.forEach((record) => {
    const dateValue = record.fields[dateField];
    if (dateValue) {
      const date = new Date(dateValue);
      let key: string;

      switch (intervalType) {
        case 'day':
          key = date.toISOString().slice(0, 10); // YYYY-MM-DD
          break;
        case 'week':
          // Get the week number
          const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
          const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
          const weekNum = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
          key = `${date.getFullYear()}-W${weekNum}`;
          break;
        case 'month':
        default:
          key = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
          break;
      }

      groupedData[key] = (groupedData[key] || 0) + 1;
    }
  });

  return Object.entries(groupedData)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

export const getTrendPercentage = (current: number, previous: number): number => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Number((((current - previous) / previous) * 100).toFixed(1));
};

export const getRandomColor = (index: number): string => {
  const colors = [
    '#0073FF', // Primary blue
    '#00E1FF', // Secondary cyan
    '#00FFC3', // Accent teal
    '#F59E0B', // Warning orange
    '#EF4444', // Error red
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#10B981', // Emerald
    '#6366F1', // Indigo
    '#14B8A6'  // Teal
  ];
  return colors[index % colors.length];
};