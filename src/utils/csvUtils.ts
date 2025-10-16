import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { TableRow, ColumnConfig } from '@/types';

export const importCSV = (
  file: File,
  onSuccess: (data: TableRow[]) => void,
  onError: (error: string) => void
) => {
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      try {
        const rows: TableRow[] = results.data.map((row: any, index: number) => ({
          id: row.id || `imported-${Date.now()}-${index}`,
          name: row.name || '',
          email: row.email || '',
          age: parseInt(row.age) || 0,
          role: row.role || '',
          ...Object.keys(row).reduce((acc, key) => {
            if (!['id', 'name', 'email', 'age', 'role'].includes(key)) {
              acc[key] = row[key];
            }
            return acc;
          }, {} as Record<string, any>),
        }));

        // Validate required fields
        const hasErrors = rows.some(
          (row) => !row.name || !row.email || !row.age || !row.role
        );

        if (hasErrors) {
          onError('CSV contains invalid data. Please ensure all rows have Name, Email, Age, and Role fields.');
          return;
        }

        onSuccess(rows);
      } catch (error) {
        onError('Failed to parse CSV file. Please check the format.');
      }
    },
    error: (error) => {
      onError(`CSV parsing error: ${error.message}`);
    },
  });
};

export const exportCSV = (rows: TableRow[], columns: ColumnConfig[]) => {
  // Filter visible columns
  const visibleColumns = columns
    .filter((col) => col.visible)
    .sort((a, b) => a.order - b.order);

  // Create CSV data with only visible columns
  const csvData = rows.map((row) => {
    const filteredRow: Record<string, any> = {};
    visibleColumns.forEach((col) => {
      filteredRow[col.id] = row[col.id] !== undefined ? row[col.id] : '';
    });
    return filteredRow;
  });

  // Convert to CSV
  const csv = Papa.unparse(csvData);

  // Create blob and download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, `table-export-${new Date().toISOString().split('T')[0]}.csv`);
};
