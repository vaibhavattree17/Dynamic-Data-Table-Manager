'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
  List,
  ListItem,
  IconButton,
  Typography,
} from '@mui/material';
import { DragIndicator as DragIcon, Add as AddIcon } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  toggleColumnVisibility,
  reorderColumns,
  addColumn,
} from '@/store/tableSlice';
import { ColumnConfig } from '@/types';

interface ColumnManagerDialogProps {
  open: boolean;
  onClose: () => void;
}

const ColumnManagerDialog: React.FC<ColumnManagerDialogProps> = ({
  open,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const columns = useAppSelector((state) => state.table.columns);
  const [newColumnId, setNewColumnId] = useState('');
  const [newColumnLabel, setNewColumnLabel] = useState('');
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleToggle = (columnId: string) => {
    dispatch(toggleColumnVisibility(columnId));
  };

  const handleAddColumn = () => {
    if (newColumnId.trim() && newColumnLabel.trim()) {
      // Check if column already exists
      const exists = columns.some((col) => col.id === newColumnId.trim());
      if (!exists) {
        dispatch(addColumn({ id: newColumnId.trim(), label: newColumnLabel.trim() }));
        setNewColumnId('');
        setNewColumnLabel('');
      }
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newColumns = [...columns];
    const draggedColumn = newColumns[draggedIndex];
    newColumns.splice(draggedIndex, 1);
    newColumns.splice(index, 0, draggedColumn);

    // Update order
    const reorderedColumns = newColumns.map((col, idx) => ({
      ...col,
      order: idx,
    }));

    dispatch(reorderColumns(reorderedColumns));
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Add New Column
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <TextField
              size="small"
              label="Column ID"
              value={newColumnId}
              onChange={(e) => setNewColumnId(e.target.value)}
              placeholder="e.g., department"
            />
            <TextField
              size="small"
              label="Column Label"
              value={newColumnLabel}
              onChange={(e) => setNewColumnLabel(e.target.value)}
              placeholder="e.g., Department"
            />
            <IconButton
              color="primary"
              onClick={handleAddColumn}
              disabled={!newColumnId.trim() || !newColumnLabel.trim()}
            >
              <AddIcon />
            </IconButton>
          </Box>
        </Box>

        <Typography variant="subtitle2" gutterBottom>
          Show/Hide Columns (Drag to reorder)
        </Typography>
        <List>
          {columns.map((column, index) => (
            <ListItem
              key={column.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              sx={{
                cursor: 'move',
                bgcolor: draggedIndex === index ? 'action.hover' : 'transparent',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                mb: 1,
              }}
            >
              <DragIcon sx={{ mr: 1, color: 'text.secondary' }} />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={column.visible}
                    onChange={() => handleToggle(column.id)}
                  />
                }
                label={column.label}
                sx={{ flex: 1 }}
              />
            </ListItem>
          ))}
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ColumnManagerDialog;
