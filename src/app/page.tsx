'use client';

import React from 'react';
import { Container } from '@mui/material';
import DataTable from '@/components/DataTable';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <ThemeToggle />
      <DataTable />
    </Container>
  );
}
