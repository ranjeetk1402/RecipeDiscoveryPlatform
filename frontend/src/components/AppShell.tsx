import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import RestaurantMenuRoundedIcon from '@mui/icons-material/RestaurantMenuRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import { NavLink, Outlet } from 'react-router-dom';

export default function AppShell() {
  return (
    <Box minHeight="100vh">
      <AppBar position="sticky" color="inherit" elevation={0}
        sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'rgba(255,255,255,.9)', backdropFilter: 'blur(12px)' }}>
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, sm: 3 }, gap: 1 }}>
          <RestaurantMenuRoundedIcon color="primary" sx={{ fontSize: 30 }} />
          <Typography variant="h6" fontWeight={850} sx={{ flexGrow: 1, letterSpacing: '-.04em' }}>
            Recipe<span style={{ color: '#5265d8' }}>Discovery</span>
          </Typography>
          <Button component={NavLink} to="/" color="inherit">Explore</Button>
          <Button component={NavLink} to="/favorites" startIcon={<FavoriteRoundedIcon />} color="inherit">Favorites</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Outlet />
      </Container>
    </Box>
  );
}
