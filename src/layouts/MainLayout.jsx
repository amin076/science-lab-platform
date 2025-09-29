import React from 'react';
import { Outlet } from 'react-router-dom';
import TopBar from '../components/ui/TopBar';
import SideNav from '../components/ui/SideNav';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';

export default function MainLayout() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
      <SideNav />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <TopBar />
        <Toolbar />
        <Container maxWidth="lg" component="main" sx={{ flex: 1, py: 6 }}>
          <Outlet />
        </Container>
        <Box component="footer" sx={{ py: 3, textAlign: 'center', color: 'text.secondary', fontSize: 13 }}>
          © {new Date().getFullYear()} Science Lab
        </Box>
      </Box>
    </Box>
  );
}