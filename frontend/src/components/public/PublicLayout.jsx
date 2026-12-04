import React, { useEffect, useState } from 'react';
import { AppBar, Box, Button, Container, CssBaseline, Drawer, Fab, IconButton, Link, Toolbar, ThemeProvider } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom';
import { brand, publicTheme } from '../../theme/publicTheme';

const navigation = [
  ['/#destinations', 'Destinations'],
  ['/#experiences', 'Experiences'],
  ['/#tours', 'Trip ideas'],
  ['/#about', 'About'],
];

export function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const [atTop, setAtTop] = useState(() => window.scrollY < 24);
  const isHome = pathname === '/';
  const overHero = isHome && atTop;

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <ThemeProvider theme={publicTheme}>
      <CssBaseline />
        <Link href="#main-content" className="skip-link">Skip to content</Link>
        <AppBar position={isHome ? "fixed" : "sticky"} color="inherit" elevation={0} sx={{
          bgcolor: overHero ? 'transparent' : brand.ivory,
          color: overHero ? 'common.white' : 'text.primary',
          borderBottom: '1px solid',
          borderColor: overHero ? 'rgba(255,255,255,.22)' : 'divider',
          transition: 'background-color .2s, color .2s',
        }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 2, minHeight: { md: 78 } }}>
              <Link component={RouterLink} to="/" underline="none" sx={{ color: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 1, fontFamily: brand.serif, fontSize: '1.6rem', whiteSpace: 'nowrap' }}>
                <ExploreOutlinedIcon sx={{ color: overHero ? brand.sand : 'secondary.main' }} /> Lumina Travel
              </Link>
              <Box component="nav" aria-label="Main navigation" sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
                {navigation.map(([to, label]) => (
                  <Button key={to} component={RouterLink} to={to} color="inherit">{label}</Button>
                ))}
              </Box>
              <Button component={RouterLink} to="/planner" variant="outlined" color="inherit" sx={{ display: { xs: 'none', md: 'inline-flex' } }}>AI Trip Planner</Button>
              <IconButton color="inherit" aria-label="Open navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)} sx={{ display: { md: 'none' } }}>
                <MenuIcon />
              </IconButton>
            </Toolbar>
          </Container>
        </AppBar>
        <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
          <Box component="nav" aria-label="Mobile navigation" sx={{ width: 'min(300px, 85vw)', p: 2, display: 'grid', gap: 1 }}>
            <IconButton aria-label="Close navigation" onClick={() => setMenuOpen(false)} sx={{ justifySelf: 'end' }}>
              <CloseIcon />
            </IconButton>
            {[...navigation, ['/planner', 'AI Trip Planner']].map(([to, label]) => (
              <Button key={to} component={RouterLink} to={to} onClick={() => setMenuOpen(false)} sx={{ justifyContent: 'flex-start' }}>
                {label}
              </Button>
            ))}
          </Box>
        </Drawer>
        <Box component="main" id="main-content" tabIndex={-1}>
          <Outlet />
        </Box>
        {pathname !== '/planner' && (
          <Fab
            component={RouterLink}
            to="/planner"
            variant="extended"
            color="primary"
            sx={{ position: 'fixed', bottom: 20, right: 20, zIndex: 'speedDial', gap: 1 }}
          >
            <ChatBubbleOutlineIcon fontSize="small" />
            Ask the Trip Planner
          </Fab>
        )}
    </ThemeProvider>
  );
}
