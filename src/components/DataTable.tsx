'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  TextField,
  IconButton,
  Tooltip,
  Box,
  Typography,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  ViewColumn as ViewColumnIcon,
  FileUpload as FileUploadIcon,
  FileDownload as FileDownloadIcon,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setSearchQuery,
  setSorting,
  setPage,
  setRowsPerPage,
  deleteRow,
} from '@/store/tableSlice';
import { filterRows, sortRows, paginateRows } from '@/utils/tableUtils';
import { TableRow as TableRowType } from '@/types';
import EditRowDialog from './EditRowDialog';
import ColumnManagerDialog from './ColumnManagerDialog';
import ImportCSVDialog from './ImportCSVDialog';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import { exportCSV } from '@/utils/csvUtils';

const DataTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    rows,
    columns,
    searchQuery,
    sortColumn,
    sortDirection,
    page,
    rowsPerPage,
  } = useAppSelector((state) => state.table);

  const [editingRow, setEditingRow] = useState<TableRowType | null>(null);
  const [columnManagerOpen, setColumnManagerOpen] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<string | null>(null);

  // Get visible columns
  const visibleColumns = useMemo(
    () => columns.filter((col) => col.visible).sort((a, b) => a.order - b.order),
    [columns]
  );

  // Process rows: filter, sort, paginate
  const processedRows = useMemo(() => {
    let filtered = filterRows(rows, searchQuery);
    let sorted = sortRows(filtered, sortColumn, sortDirection);
    return sorted;
  }, [rows, searchQuery, sortColumn, sortDirection]);

  const paginatedRows = useMemo(
    () => paginateRows(processedRows, page, rowsPerPage),
    [processedRows, page, rowsPerPage]
  );

  const handleSort = (columnId: string) => {
    const isAsc = sortColumn === columnId && sortDirection === 'asc';
    dispatch(setSorting({ column: columnId, direction: isAsc ? 'desc' : 'asc' }));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(event.target.value));
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    dispatch(setPage(newPage));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  const handleEdit = (row: TableRowType) => {
    setEditingRow(row);
  };

  const handleDeleteClick = (id: string) => {
    setRowToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (rowToDelete) {
      dispatch(deleteRow(rowToDelete));
      setRowToDelete(null);
    }
    setDeleteConfirmOpen(false);
  };

  const handleExport = () => {
    exportCSV(rows, columns);
  };

  return (
    <Box sx={{ width: '100%', p: 3 }}>
      <Paper elevation={3} sx={{ p: 2, mb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="h5" component="h1" fontWeight="bold">
            Dynamic Data Table Manager
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Manage Columns">
              <IconButton onClick={() => setColumnManagerOpen(true)} color="primary">
                <ViewColumnIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Import CSV">
              <IconButton onClick={() => setImportDialogOpen(true)} color="primary">
                <FileUploadIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Export CSV">
              <IconButton onClick={handleExport} color="primary">
                <FileDownloadIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search all fields..."
          value={searchQuery}
          onChange={handleSearchChange}
          size="small"
        />
      </Paper>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell key={column.id}>
                  <TableSortLabel
                    active={sortColumn === column.id}
                    direction={sortColumn === column.id ? sortDirection : 'asc'}
                    onClick={() => handleSort(column.id)}
                  >
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={visibleColumns.length + 1} align="center">
                  <Typography variant="body1" color="text.secondary" py={4}>
                    No data found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedRows.map((row) => (
                <TableRow key={row.id} hover>
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      {row[column.id] !== undefined ? String(row[column.id]) : ''}
                    </TableCell>
                  ))}
                  <TableCell align="right">
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        onClick={() => handleEdit(row)}
                        color="primary"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteClick(row.id)}
                        color="error"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={processedRows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {editingRow && (
        <EditRowDialog
          row={editingRow}
          open={!!editingRow}
          onClose={() => setEditingRow(null)}
        />
      )}

      <ColumnManagerDialog
        open={columnManagerOpen}
        onClose={() => setColumnManagerOpen(false)}
      />

      <ImportCSVDialog
        open={importDialogOpen}
        onClose={() => setImportDialogOpen(false)}
      />

      <DeleteConfirmDialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  );
};

export default DataTable;
