'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import { CloudUpload as UploadIcon } from '@mui/icons-material';
import { useAppDispatch } from '@/store/hooks';
import { setRows } from '@/store/tableSlice';
import { importCSV } from '@/utils/csvUtils';
import { TableRow } from '@/types';

interface ImportCSVDialogProps {
  open: boolean;
  onClose: () => void;
}

const ImportCSVDialog: React.FC<ImportCSVDialogProps> = ({ open, onClose }) => {
  const dispatch = useAppDispatch();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setSuccess(false);

    importCSV(
      file,
      (data: TableRow[]) => {
        dispatch(setRows(data));
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
        }, 1500);
      },
      (errorMessage: string) => {
        setError(errorMessage);
      }
    );
  };

  const handleClose = () => {
    setError(null);
    setSuccess(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Import CSV</DialogTitle>
      <DialogContent>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            py: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary" textAlign="center">
            Upload a CSV file with columns: Name, Email, Age, Role
            <br />
            Additional columns will be imported automatically.
          </Typography>

          <Button
            component="label"
            variant="contained"
            startIcon={<UploadIcon />}
            sx={{ mt: 2 }}
          >
            Choose CSV File
            <input
              type="file"
              accept=".csv"
              hidden
              onChange={handleFileChange}
            />
          </Button>

          {error && (
            <Alert severity="error" sx={{ width: '100%', mt: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ width: '100%', mt: 2 }}>
              CSV imported successfully!
            </Alert>
          )}

          <Box sx={{ mt: 2, width: '100%' }}>
            <Typography variant="caption" color="text.secondary">
              <strong>Example CSV format:</strong>
            </Typography>
            <Box
              component="pre"
              sx={{
                bgcolor: 'grey.100',
                p: 1,
                borderRadius: 1,
                fontSize: '0.75rem',
                overflow: 'auto',
              }}
            >
              {`name,email,age,role,department
John Doe,john@example.com,28,Developer,Engineering
Jane Smith,jane@example.com,32,Designer,Design`}
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ImportCSVDialog;
