'use client';

import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateRow } from '@/store/tableSlice';
import { TableRow } from '@/types';

interface EditRowDialogProps {
  row: TableRow;
  open: boolean;
  onClose: () => void;
}

const EditRowDialog: React.FC<EditRowDialogProps> = ({ row, open, onClose }) => {
  const dispatch = useAppDispatch();
  const columns = useAppSelector((state) => state.table.columns);

  const { control, handleSubmit, reset, formState: { errors } } = useForm<TableRow>({
    defaultValues: row,
  });

  useEffect(() => {
    reset(row);
  }, [row, reset]);

  const onSubmit = (data: TableRow) => {
    // Validate age is a number
    const updatedData = {
      ...data,
      age: typeof data.age === 'string' ? parseInt(data.age as string, 10) : data.age,
    };
    dispatch(updateRow(updatedData));
    onClose();
  };

  const handleCancel = () => {
    reset(row);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Row</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {columns
              .filter((col) => col.id !== 'id')
              .map((column) => (
                <Controller
                  key={column.id}
                  name={column.id as any}
                  control={control}
                  rules={{
                    required: ['name', 'email', 'age', 'role'].includes(column.id)
                      ? `${column.label} is required`
                      : false,
                    pattern:
                      column.id === 'email'
                        ? {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address',
                          }
                        : undefined,
                    validate:
                      column.id === 'age'
                        ? (value) => {
                            const num = typeof value === 'string' ? parseInt(value, 10) : value;
                            return (
                              (!isNaN(num as number) && (num as number) > 0) ||
                              'Age must be a positive number'
                            );
                          }
                        : undefined,
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={column.label}
                      type={column.id === 'age' ? 'number' : 'text'}
                      error={!!(errors as any)[column.id]}
                      helperText={(errors as any)[column.id]?.message}
                      fullWidth
                      variant="outlined"
                    />
                  )}
                />
              ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditRowDialog;
