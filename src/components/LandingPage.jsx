import React from 'react';
import { Container, Grid, Typography, Button, Box, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import LayersIcon from '@mui/icons-material/Layers';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SpeedIcon from '@mui/icons-material/Speed';

// Styled glassmorphism paper
const GlassPaper = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  padding: theme.spacing(4),
  textAlign: 'center',
  borderRadius: '24px',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.05)',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor: 'default',
  '&:hover': {
    transform: 'translateY(-10px)',
    boxShadow: '0 12px 48px 0 rgba(31, 38, 135, 0.15)',
  },
}));

const IconBox = styled(Box)(({ theme }) => ({
  width: '64px',
  height: '64px',
  borderRadius: '20px',
  background: 'linear-gradient(135deg, #4A00E0 0%, #8E2DE2 100%)',
  color: 'white',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: theme.spacing(3),
  boxShadow: '0 8px 16px rgba(142, 45, 226, 0.3)',
}));

const LandingPage = () => {
  return (
    <Box sx={{ 
      minHeight: '100vh', 
      pt: 10,
      pb: 10,
      background: 'radial-gradient(circle at top left, #f3e7e9 0%, #e3eeff 99%, #e3eeff 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative blurred background blobs */}
      <Box sx={{ position: 'absolute', top: '-10%', left: '-5%', width: '400px', height: '400px', background: 'rgba(142, 45, 226, 0.2)', borderRadius: '50%', filter: 'blur(100px)', zIndex: 0 }} />
      <Box sx={{ position: 'absolute', bottom: '10%', right: '-5%', width: '500px', height: '500px', background: 'rgba(74, 0, 224, 0.15)', borderRadius: '50%', filter: 'blur(120px)', zIndex: 0 }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mt: 8, mb: 12 }}>
          <Typography 
            variant="caption" 
            sx={{ fontWeight: 'bold', letterSpacing: 2, color: 'primary.main', textTransform: 'uppercase', mb: 2, display: 'block' }}
          >
            Experiment No 2
          </Typography>
          <Typography 
            variant="h1" 
            sx={{ 
              fontWeight: 800, 
              mb: 3, 
              fontSize: { xs: '3rem', md: '5rem' },
              lineHeight: 1.1,
              color: '#111827'
            }}
          >
            Responsive Design <br />
            <Box component="span" sx={{ color: 'primary.main' }}>
              Experiment.
            </Box>
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ maxWidth: '600px', mx: 'auto', mb: 5, lineHeight: 1.6, fontWeight: 400 }}
          >
            A demonstration of responsive web interfaces using Material UI. Implements mobile-first stacking, CSS grids, and theme switching.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              size="large" 
              endIcon={<ArrowForwardIosIcon sx={{ fontSize: '14px !important' }} />}
              sx={{ px: 4, py: 1.5, borderRadius: '50px', background: '#111827', color: 'white', '&:hover': { background: '#000' } }}
            >
              Get Started
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              sx={{ px: 4, py: 1.5, borderRadius: '50px', borderWidth: '2px', borderColor: 'rgba(17, 24, 39, 0.1)', color: '#111827', '&:hover': { background: 'rgba(17, 24, 39, 0.05)', borderColor: 'rgba(17, 24, 39, 0.2)', borderWidth: '2px' } }}
            >
              Documentation
            </Button>
          </Box>
        </Box>

        {/* Responsive Grid Details */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <GlassPaper>
              <IconBox><LayersIcon fontSize="large" /></IconBox>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontFamily: '"Poppins", sans-serif' }}>
                Fluid Layouts
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Sections adapt to viewport size, stacking vertically on mobile devices and aligning horizontally on larger screens to utilize available space efficiently.
              </Typography>
            </GlassPaper>
          </Grid>
          <Grid item xs={12} md={4}>
            <GlassPaper>
              <IconBox sx={{ background: 'linear-gradient(135deg, #FF512F 0%, #DD2476 100%)', boxShadow: '0 8px 16px rgba(221, 36, 118, 0.3)' }}>
                <AutoAwesomeIcon fontSize="large" />
              </IconBox>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontFamily: '"Poppins", sans-serif' }}>
                Modern Components
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Built with Material UI and styled-components, providing a consistent, accessible, and highly customizable component architecture.
              </Typography>
            </GlassPaper>
          </Grid>
          <Grid item xs={12} md={4}>
            <GlassPaper>
              <IconBox sx={{ background: 'linear-gradient(135deg, #00b09b 0%, #96c93d 100%)', boxShadow: '0 8px 16px rgba(0, 176, 155, 0.3)' }}>
                <SpeedIcon fontSize="large" />
              </IconBox>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontFamily: '"Poppins", sans-serif' }}>
                Optimized Grid
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Leverages CSS Flexbox and Grid capabilities through the MUI framework to ensure performant and predictable rendering.
              </Typography>
            </GlassPaper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LandingPage;
