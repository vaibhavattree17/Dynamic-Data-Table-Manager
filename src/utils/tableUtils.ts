import { TableRow, SortDirection } from '@/types';

export const filterRows = (rows: TableRow[], searchQuery: string): TableRow[] => {
  if (!searchQuery.trim()) return rows;

  const query = searchQuery.toLowerCase();
  return rows.filter((row) =>
    Object.values(row).some((value) =>
      String(value).toLowerCase().includes(query)
    )
  );
};

export const sortRows = (
  rows: TableRow[],
  sortColumn: string | null,
  sortDirection: SortDirection
): TableRow[] => {
  if (!sortColumn) return rows;

  return [...rows].sort((a, b) => {
    const aValue = a[sortColumn];
    const bValue = b[sortColumn];

    if (aValue === undefined || bValue === undefined) return 0;

    let comparison = 0;
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      comparison = aValue - bValue;
    } else {
      comparison = String(aValue).localeCompare(String(bValue));
    }

    return sortDirection === 'asc' ? comparison : -comparison;
  });
};

export const paginateRows = (
  rows: TableRow[],
  page: number,
  rowsPerPage: number
): TableRow[] => {
  const startIndex = page * rowsPerPage;
  return rows.slice(startIndex, startIndex + rowsPerPage);
};
