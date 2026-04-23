import React, { useState } from 'react';
import styled from 'styled-components';
import { 
  AppBar, 
  Toolbar, 
  IconButton, 
  Typography, 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  Box,
  Card,
  CardContent,
  CssBaseline,
  Avatar
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const drawerWidth = 280;

// Styled components using styled-components for premium look
const Root = styled.div`
  display: flex;
  background-color: #f4f7fe;
  min-height: 100vh;
`;

const Content = styled.main`
  flex-grow: 1;
  padding: 32px;
  transition: margin 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-left: ${({ open }) => (open ? `${drawerWidth}px` : '0')};
  
  @media (max-width: 900px) {
    margin-left: 0;
    padding: 16px;
  }
`;

const TopAppBar = styled(AppBar)`
  z-index: 1201 !important;
  background: rgba(255, 255, 255, 0.9) !important;
  backdrop-filter: blur(10px) !important;
  color: #2b3674 !important;
  box-shadow: none !important;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05) !important;
`;

const StyledDrawer = styled(Drawer)`
  & .MuiDrawer-paper {
    width: ${drawerWidth}px;
    box-sizing: border-box;
    background: #ffffff;
    border-right: none;
    box-shadow: 14px 0 20px -20px rgba(0,0,0,0.1);
  }
`;

const AutoGrid = styled.div`
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  margin-top: 32px;
`;

const HoverCard = styled(Card)`
  border-radius: 20px !important;
  border: none;
  box-shadow: 0 18px 40px -12px rgba(0,0,0,0.05) !important;
  transition: transform 0.3s ease, box-shadow 0.3s ease !important;
  background: #ffffff;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 25px 50px -12px rgba(0,0,0,0.1) !important;
  }
`;

const StatIconBox = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${({ bg }) => bg || 'linear-gradient(135deg, #868CFF 0%, #4318FF 100%)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 16px;
`;

const Dashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);

  const handleDrawerToggle = () => {
    const isMobile = window.innerWidth <= 900;
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setDesktopOpen(!desktopOpen);
    }
  };

  const navItems = [
    { text: 'Main Dashboard', icon: <DashboardRoundedIcon /> },
    { text: 'Data Analytics', icon: <BarChartRoundedIcon /> },
    { text: 'Profile', icon: <AccountCircleRoundedIcon /> },
    { text: 'Settings', icon: <SettingsRoundedIcon /> },
  ];

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{ mb: 2 }} />
      <List sx={{ px: 2, flex: 1 }}>
        {navItems.map((item, index) => (
          <ListItem 
            button 
            key={item.text}
            sx={{ 
              borderRadius: '12px', 
              mb: 1, 
              background: index === 0 ? 'linear-gradient(135deg, #868CFF 0%, #4318FF 100%)' : 'transparent',
              color: index === 0 ? 'white' : '#A3AED0',
              '&:hover': {
                background: index === 0 ? 'linear-gradient(135deg, #868CFF 0%, #4318FF 100%)' : 'rgba(67, 24, 255, 0.05)',
                color: index === 0 ? 'white' : '#4318FF',
              }
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: '40px' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{ fontWeight: index === 0 ? 700 : 500, fontFamily: '"Poppins", sans-serif' }}
            />
          </ListItem>
        ))}
      </List>
      
      {/* Decorative upgrade box */}
      <Box sx={{ p: 3, mx: 2, mb: 4, borderRadius: '20px', background: 'linear-gradient(135deg, #FF9B9B 0%, #FF512F 100%)', color: 'white', textAlign: 'center', boxShadow: '0 10px 20px rgba(255, 81, 47, 0.3)' }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Pro Version</Typography>
        <Typography variant="body2" sx={{ opacity: 0.9, mb: 2 }}>Unlock more features and premium support.</Typography>
        <Typography variant="button" sx={{ background: 'rgba(255,255,255,0.2)', py: 1, px: 2, borderRadius: '10px', display: 'inline-block', fontWeight: 'bold' }}>Upgrade Now</Typography>
      </Box>
    </Box>
  );

  const cardData = [
    { title: 'Earnings', amount: '$350.4', percent: '+15.2%', bg: 'linear-gradient(135deg, #868CFF 0%, #4318FF 100%)' },
    { title: 'Spend this month', amount: '$642.39', percent: '-3.1%', bg: 'linear-gradient(135deg, #FF9B9B 0%, #FF512F 100%)' },
    { title: 'Sales', amount: '$574.34', percent: '+23%', bg: 'linear-gradient(135deg, #00b09b 0%, #96c93d 100%)' },
    { title: 'Your Balance', amount: '$1,000', percent: '+5%', bg: 'linear-gradient(135deg, #FFB88C 0%, #DE6262 100%)' },
    { title: 'New Tasks', amount: '154', percent: 'Today', bg: 'linear-gradient(135deg, #51dfc3 0%, #0db8de 100%)' },
    { title: 'Total Projects', amount: '2935', percent: 'All time', bg: 'linear-gradient(135deg, #E2B0FF 0%, #9F44D3 100%)' },
  ];

  return (
    <Root>
      <CssBaseline />
      <TopAppBar position="fixed">
        <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, background: 'rgba(67, 24, 255, 0.05)' }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }} />
          {/* User Avatar mimicking a profile section */}
          <Avatar sx={{ bgcolor: '#4318FF', ml: 2, cursor: 'pointer' }}>AB</Avatar>
        </Toolbar>
      </TopAppBar>
      
      {/* Mobile drawer */}
      <StyledDrawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        {drawerContent}
      </StyledDrawer>

      {/* Desktop drawer */}
      <StyledDrawer
        variant="persistent"
        open={desktopOpen}
        sx={{ display: { xs: 'none', md: 'block' } }}
      >
        {drawerContent}
      </StyledDrawer>

      <Content open={desktopOpen}>
        <Toolbar /> {/* Spacer */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="caption" sx={{ color: '#A3AED0', fontWeight: 'bold' }}>Pages / Dashboard</Typography>
          <Typography variant="h3" sx={{ color: '#2B3674', fontWeight: 800, mt: 1, fontFamily: '"Poppins", sans-serif' }}>
            Main Dashboard
          </Typography>
        </Box>

        <AutoGrid>
          {cardData.map((item, index) => (
            <HoverCard key={index}>
              <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#A3AED0', fontWeight: 600, mb: 1 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="h4" sx={{ color: '#2B3674', fontWeight: 700, fontFamily: '"Poppins", sans-serif' }}>
                      {item.amount}
                    </Typography>
                  </Box>
                  <StatIconBox bg={item.bg}>
                    <TrendingUpIcon />
                  </StatIconBox>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                  <Typography variant="body2" sx={{ color: '#05CD99', fontWeight: 700, mr: 1 }}>
                    {item.percent}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#A3AED0' }}>
                    since last month
                  </Typography>
                </Box>
              </CardContent>
            </HoverCard>
          ))}
        </AutoGrid>
      </Content>
    </Root>
  );
};

export default Dashboard;
