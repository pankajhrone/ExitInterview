export type AirtableRecord = {
  id: string;
  createdTime: string;
  fields: Record<string, any>;
};

export type AirtableResponse = {
  records: AirtableRecord[];
  offset?: string;
};

export type ChartData = {
  name: string;
  value: number;
};

export type MetricCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
};

export type TableColumn = {
  key: string;
  header: string;
  accessor: (record: AirtableRecord) => React.ReactNode;
  sortable?: boolean;
};

export type SortConfig = {
  key: string;
  direction: 'asc' | 'desc';
} | null;

export type FilterConfig = {
  [key: string]: string | number | boolean | null;
};