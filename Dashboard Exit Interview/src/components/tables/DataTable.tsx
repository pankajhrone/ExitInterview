import React, { useState, useMemo } from 'react';
import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import { AirtableRecord, TableColumn, SortConfig } from '../../types';
import Loader from '../ui/Loader';
import { format } from 'date-fns';

type DataTableProps = {
  records: AirtableRecord[];
  columns: TableColumn[];
  isLoading: boolean;
};

const DataTable: React.FC<DataTableProps> = ({ records, columns, isLoading }) => {
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    
    if (sortConfig && sortConfig.key === key) {
      direction = sortConfig.direction === 'asc' ? 'desc' : 'asc';
    }
    
    setSortConfig({ key, direction });
  };

  const sortedRecords = useMemo(() => {
    if (!sortConfig) return records;
    
    return [...records].sort((a, b) => {
      const aValue = sortConfig.key === 'Date' 
        ? new Date(a.fields[sortConfig.key] || a.createdTime).getTime()
        : a.fields[sortConfig.key];
      const bValue = sortConfig.key === 'Date'
        ? new Date(b.fields[sortConfig.key] || b.createdTime).getTime()
        : b.fields[sortConfig.key];
      
      if (aValue === undefined) return 1;
      if (bValue === undefined) return -1;
      
      if (sortConfig.key === 'Date') {
        return sortConfig.direction === 'asc' 
          ? Number(aValue) - Number(bValue)
          : Number(bValue) - Number(aValue);
      }
      
      const comparison = String(aValue).localeCompare(String(bValue));
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });
  }, [records, sortConfig]);

  const paginatedRecords = useMemo(() => {
    const startIndex = (page - 1) * rowsPerPage;
    return sortedRecords.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedRecords, page, rowsPerPage]);

  const totalPages = Math.ceil(sortedRecords.length / rowsPerPage);

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-neutral-100 dark:bg-neutral-700">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 font-medium text-neutral-600 dark:text-neutral-200"
                >
                  {column.sortable ? (
                    <button
                      className="flex items-center"
                      onClick={() => handleSort(column.key)}
                    >
                      {column.header}
                      <span className="ml-1">
                        {sortConfig?.key === column.key ? (
                          sortConfig.direction === 'asc' ? (
                            <ChevronUp size={14} />
                          ) : (
                            <ChevronDown size={14} />
                          )
                        ) : (
                          <ArrowUpDown size={14} className="text-neutral-400" />
                        )}
                      </span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center">
                  <Loader className="mx-auto" />
                </td>
              </tr>
            ) : paginatedRecords.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-neutral-500 dark:text-neutral-400">
                  No records found
                </td>
              </tr>
            ) : (
              paginatedRecords.map((record) => (
                <tr 
                  key={record.id} 
                  className="bg-white hover:bg-neutral-50 dark:bg-neutral-800 dark:hover:bg-neutral-750 transition-colors"
                >
                  {columns.map((column) => (
                    <td key={`${record.id}-${column.key}`} className="px-4 py-3 text-neutral-800 dark:text-neutral-200">
                      {column.key === 'Date' ? (
                        format(new Date(record.fields.Date || record.createdTime), 'MMM d, yyyy')
                      ) : (
                        column.accessor(record)
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-200 dark:border-neutral-700">
          <div className="text-sm text-neutral-600 dark:text-neutral-400">
            Showing {((page - 1) * rowsPerPage) + 1} to {Math.min(page * rowsPerPage, sortedRecords.length)} of {sortedRecords.length} entries
          </div>
          <div className="flex space-x-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className={`px-3 py-1 rounded ${
                page === 1
                  ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed dark:bg-neutral-700 dark:text-neutral-500'
                  : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-800 dark:bg-neutral-700 dark:hover:bg-neutral-600 dark:text-neutral-200'
              }`}
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (page <= 3) {
                pageNum = i + 1;
              } else if (page >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = page - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`px-3 py-1 rounded ${
                    page === pageNum
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-800 dark:bg-neutral-700 dark:hover:bg-neutral-600 dark:text-neutral-200'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className={`px-3 py-1 rounded ${
                page === totalPages
                  ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed dark:bg-neutral-700 dark:text-neutral-500'
                  : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-800 dark:bg-neutral-700 dark:hover:bg-neutral-600 dark:text-neutral-200'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;