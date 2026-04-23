import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';

import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';

// Enhanced App shell navigation
const Navigation = () => {
  const location = useLocation();
  // Hide top app nav on Dashboard and Admin panel
  if (location.pathname === '/dashboard' || location.pathname === '/admin') {
    return (
      <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
        <Button 
          variant="contained" 
          component={Link} 
          to="/" 
          sx={{ 
            borderRadius: '50px', 
            px: 3, 
            py: 1.5, 
            boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
            background: 'linear-gradient(45deg, #FF512F 0%, #DD2476 100%)',
            color: 'white',
            fontWeight: 'bold',
            transition: 'transform 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 12px 20px rgba(0,0,0,0.3)',
            }
          }}
        >
          Back to Hub
        </Button>
      </Box>
    );
  }

  return (
    <AppBar position="fixed" elevation={0} sx={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', color: '#333', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" component="div" sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, background: '-webkit-linear-gradient(45deg, #4A00E0, #8E2DE2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Exp2 Hub
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" component={Link} to="/" sx={{ fontWeight: 600, '&:hover': { background: 'rgba(0,0,0,0.05)' } }}>Home</Button>
          <Button color="inherit" component={Link} to="/dashboard" sx={{ fontWeight: 600, '&:hover': { background: 'rgba(0,0,0,0.05)' } }}>Dashboard</Button>
          <Button variant="contained" component={Link} to="/admin" sx={{ borderRadius: '20px', background: '#222', color: '#fff', '&:hover': { background: '#000' } }}>Admin Panel</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

const defaultTheme = createTheme({
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: '"Poppins", sans-serif' },
    h2: { fontFamily: '"Poppins", sans-serif' },
    h3: { fontFamily: '"Poppins", sans-serif' },
    h4: { fontFamily: '"Poppins", sans-serif' },
    h5: { fontFamily: '"Poppins", sans-serif' },
    h6: { fontFamily: '"Poppins", sans-serif' },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    }
  },
  palette: {
    background: {
      default: '#f8fafc'
    },
    primary: {
      main: '#4A00E0',
    },
    secondary: {
      main: '#FF512F',
    }
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)',
          borderRadius: '24px',
        }
      }
    }
  }
});

function App() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <CssBaseline />
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
