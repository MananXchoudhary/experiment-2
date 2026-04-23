import React, { useState, useMemo } from 'react';
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Switch, 
  FormControlLabel,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Container,
  Avatar,
  IconButton
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import ShieldIcon from '@mui/icons-material/Shield';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SecurityIcon from '@mui/icons-material/Security';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

const AdminPanel = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Define heavily customized light/dark themes
  const theme = useMemo(() => createTheme({
    typography: {
      fontFamily: '"Inter", sans-serif',
      h4: { fontFamily: '"Poppins", sans-serif', fontWeight: 700 },
      h5: { fontFamily: '"Poppins", sans-serif', fontWeight: 600 },
      h6: { fontFamily: '"Poppins", sans-serif', fontWeight: 600 },
      button: { fontWeight: 600, textTransform: 'none' }
    },
    palette: {
      mode: darkMode ? 'dark' : 'light',
      background: {
        default: darkMode ? '#0f172a' : '#f8fafc',
        paper: darkMode ? '#1e293b' : '#ffffff',
      },
      primary: {
        main: '#3b82f6',
      },
      secondary: {
        main: '#10b981',
      },
      text: {
        primary: darkMode ? '#f1f5f9' : '#0f172a',
        secondary: darkMode ? '#94a3b8' : '#64748b',
      }
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: darkMode ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(12px)',
            color: darkMode ? '#f1f5f9' : '#0f172a',
            boxShadow: 'none',
            borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            padding: '10px 24px',
          },
          contained: {
            boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)',
            '&:hover': {
              boxShadow: '0 6px 20px rgba(59, 130, 246, 0.23)',
            }
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: darkMode 
              ? '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' 
              : '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025)',
            border: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
            backgroundImage: 'none',
          }
        }
      },
      MuiSwitch: {
        styleOverrides: {
          root: {
            width: 50,
            height: 26,
            padding: 0,
            margin: 8,
          },
          switchBase: {
            padding: 1,
            '&$checked': {
              transform: 'translateX(24px)',
              color: '#fff',
              '& + $track': {
                backgroundColor: '#10b981',
                opacity: 1,
                border: 'none',
              },
            },
          },
          track: {
            borderRadius: 26 / 2,
            border: `1px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
            backgroundColor: darkMode ? '#334155' : '#e2e8f0',
            opacity: 1,
            transition: 'background-color 0.3s',
          },
        }
      }
    }
  }), [darkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1, minHeight: '100vh', transition: 'background-color 0.3s ease' }}>
        <AppBar position="sticky">
          <Toolbar sx={{ px: { xs: 2, md: 5 } }}>
            <ShieldIcon sx={{ mr: 2, color: 'primary.main', fontSize: 32 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              Admin<span style={{ fontWeight: 300 }}>Console</span>
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: '30px', px: 1 }}>
                <LightModeIcon sx={{ color: darkMode ? '#64748b' : '#f59e0b', fontSize: 18, ml: 1 }} />
                <Switch 
                  checked={darkMode} 
                  onChange={() => setDarkMode(!darkMode)} 
                  color="default" 
                />
                <DarkModeIcon sx={{ color: darkMode ? '#3b82f6' : '#94a3b8', fontSize: 18, mr: 1 }} />
              </Box>
              <Avatar src="https://i.pravatar.cc/150?img=11" sx={{ width: 40, height: 40, border: '2px solid #3b82f6' }} />
            </Box>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 5, mb: 5 }}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" gutterBottom>System Overview</Typography>
            <Typography variant="body1" color="text.secondary">
              Configure security settings and monitor system health globally.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {/* Left Panel - Quick Actions */}
            <Grid item xs={12} md={3}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Operations
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
                    <Button variant="contained" color="primary" startIcon={<VerifiedUserIcon />} fullWidth sx={{ justifyContent: 'flex-start' }}>
                      Audit Logs
                    </Button>
                    <Button variant="outlined" color="primary" startIcon={<PeopleAltIcon />} fullWidth sx={{ justifyContent: 'flex-start' }}>
                      Manage Users
                    </Button>
                    <Button variant="text" color="inherit" startIcon={<SecurityIcon />} fullWidth sx={{ justifyContent: 'flex-start', color: 'text.secondary' }}>
                      Security Rules
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Middle Panel - Visualizations */}
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
                <Box sx={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(255,255,255,0) 70%)' }} />
                <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
                  <Typography variant="h6" gutterBottom>
                    Traffic Analysis
                  </Typography>
                  
                  <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mt: 4 }}>
                    <Box sx={{ flex: 1, minWidth: '180px', p: 3, borderRadius: '16px', background: darkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: `1px solid ${darkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}` }}>
                      <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>TOTAL REQUESTS</Typography>
                      <Typography variant="h4" color="primary.main">1,024,592</Typography>
                      <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 'bold' }}>+12.5% vs last week</Typography>
                    </Box>
                    <Box sx={{ flex: 1, minWidth: '180px', p: 3, borderRadius: '16px', background: darkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: `1px solid ${darkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}` }}>
                      <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>ACTIVE THREATS</Typography>
                      <Typography variant="h4" color="secondary.main">0</Typography>
                      <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 'bold' }}>System Secure</Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mt: 4, height: '140px', background: darkMode ? '#1e293b' : '#f8fafc', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px dashed ${darkMode ? '#334155' : '#cbd5e1'}` }}>
                     <Typography color="text.secondary" variant="body2">Interactive Chart Visualization Space</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Right Panel - System Status */}
            <Grid item xs={12} md={3}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    System Status
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
                    {[
                      { name: 'Database API', status: 'Operational', color: '#10b981' },
                      { name: 'Auth Server', status: 'Operational', color: '#10b981' },
                      { name: 'CDN Edge', status: 'Degraded', color: '#f59e0b' },
                    ].map((service) => (
                      <Box key={service.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', borderRadius: '12px' }}>
                        <Typography variant="body2" fontWeight={600}>{service.name}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: service.color, boxShadow: `0 0 10px ${service.color}` }} />
                          <Typography variant="caption" color="text.secondary">{service.status}</Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default AdminPanel;
