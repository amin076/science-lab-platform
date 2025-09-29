import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

export default function TopBar() {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuToggle = (e) => {
    setAnchorEl((prev) => (prev ? null : e.currentTarget));
  };
  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar position="static" color="inherit" elevation={1}>
      <Toolbar sx={{ maxWidth: '96rem', mx: 'auto', width: '100%', px: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleMenuToggle}
            sx={{ display: { md: 'none' } }}
            size="large"
          >
            <MenuIcon />
          </IconButton>

          <Typography
            component={RouterLink}
            to="/labs"
            variant="h6"
            sx={{ textDecoration: 'none', color: 'primary.main', fontWeight: 600 }}
          >
            Science Lab
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', ml: 2, gap: 1 }}>
            <Button component={RouterLink} to="/labs" color="inherit">Labs</Button>
            <Button component={RouterLink} to="/labs/new" color="inherit">Create Lab</Button>
            <Button component={RouterLink} to="/dashboard" color="inherit">Dashboard</Button>
          </Box>
        </Box>

        <Box sx={{ flex: 1 }} />

        <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'background.paper',
              borderRadius: 1,
              px: 1,
              py: 0.25,
              border: 1,
              borderColor: 'divider',
            }}
          >
            <SearchIcon color="action" sx={{ mr: 1 }} />
            <InputBase
              placeholder="Search labs..."
              inputProps={{ 'aria-label': 'search' }}
              sx={{ width: 240 }}
            />
          </Box>

          <Button component={RouterLink} to="/auth/login" variant="outlined" size="small">Profile</Button>
        </Box>

        {/* Mobile menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          keepMounted
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        >
          <MenuItem component={RouterLink} to="/labs" onClick={handleClose}>Labs</MenuItem>
          <MenuItem component={RouterLink} to="/labs/new" onClick={handleClose}>Create Lab</MenuItem>
          <MenuItem component={RouterLink} to="/dashboard" onClick={handleClose}>Dashboard</MenuItem>
          <Divider />
          <MenuItem component={RouterLink} to="/auth/login" onClick={handleClose}>Login</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}