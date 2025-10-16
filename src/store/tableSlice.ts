import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableRow, ColumnConfig, TableState, SortDirection } from '@/types';

const defaultColumns: ColumnConfig[] = [
  { id: 'name', label: 'Name', visible: true, order: 0 },
  { id: 'email', label: 'Email', visible: true, order: 1 },
  { id: 'age', label: 'Age', visible: true, order: 2 },
  { id: 'role', label: 'Role', visible: true, order: 3 },
];

const initialRows: TableRow[] = [
  { id: '1', name: 'Rahul Sharma', email: 'rahul@example.com', age: 28, role: 'Developer' },
  { id: '2', name: 'Priya Patel', email: 'priya@example.com', age: 32, role: 'Designer' },
  { id: '3', name: 'Amit Kumar', email: 'amit@example.com', age: 45, role: 'Manager' },
  { id: '4', name: 'Anjali Verma', email: 'anjali@example.com', age: 26, role: 'Developer' },
  { id: '5', name: 'Vikram Singh', email: 'vikram@example.com', age: 35, role: 'Designer' },
  { id: '6', name: 'Neha Reddy', email: 'neha@example.com', age: 29, role: 'Developer' },
  { id: '7', name: 'Rajesh Gupta', email: 'rajesh@example.com', age: 41, role: 'Manager' },
  { id: '8', name: 'Kavita Joshi', email: 'kavita@example.com', age: 33, role: 'Developer' },
  { id: '9', name: 'Arjun Mehta', email: 'arjun@example.com', age: 27, role: 'Designer' },
  { id: '10', name: 'Pooja Nair', email: 'pooja@example.com', age: 38, role: 'Manager' },
  { id: '11', name: 'Rohan Desai', email: 'rohan@example.com', age: 24, role: 'Developer' },
  { id: '12', name: 'Sneha Iyer', email: 'sneha@example.com', age: 31, role: 'Designer' },
];

const initialState: TableState = {
  rows: initialRows,
  columns: defaultColumns,
  searchQuery: '',
  sortColumn: null,
  sortDirection: 'asc',
  page: 0,
  rowsPerPage: 10,
  theme: 'light',
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows: (state, action: PayloadAction<TableRow[]>) => {
      state.rows = action.payload;
    },
    addRow: (state, action: PayloadAction<TableRow>) => {
      state.rows.push(action.payload);
    },
    updateRow: (state, action: PayloadAction<TableRow>) => {
      const index = state.rows.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.rows[index] = action.payload;
      }
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      state.rows = state.rows.filter(row => row.id !== action.payload);
    },
    setColumns: (state, action: PayloadAction<ColumnConfig[]>) => {
      state.columns = action.payload;
    },
    addColumn: (state, action: PayloadAction<{ id: string; label: string }>) => {
      const newColumn: ColumnConfig = {
        id: action.payload.id,
        label: action.payload.label,
        visible: true,
        order: state.columns.length,
      };
      state.columns.push(newColumn);
    },
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find(col => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },
    reorderColumns: (state, action: PayloadAction<ColumnConfig[]>) => {
      state.columns = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 0; // Reset to first page on search
    },
    setSorting: (state, action: PayloadAction<{ column: string; direction: SortDirection }>) => {
      state.sortColumn = action.payload.column;
      state.sortDirection = action.payload.direction;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setRowsPerPage: (state, action: PayloadAction<number>) => {
      state.rowsPerPage = action.payload;
      state.page = 0; // Reset to first page
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
  },
});

export const {
  setRows,
  addRow,
  updateRow,
  deleteRow,
  setColumns,
  addColumn,
  toggleColumnVisibility,
  reorderColumns,
  setSearchQuery,
  setSorting,
  setPage,
  setRowsPerPage,
  toggleTheme,
} = tableSlice.actions;

export default tableSlice.reducer;
