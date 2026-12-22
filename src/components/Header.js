import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Container,
  Divider,
  Tooltip,
  alpha,
  Typography,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import { Link, useLocation } from 'react-router-dom';
import BrandMark from './BrandMark';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Articles', path: '/articles' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const legalItems = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Disclaimer', path: '/disclaimer' },
];

export default function Header({ mode, onToggleMode, onOpenSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    if (path === '/articles') return pathname === '/articles' || pathname.startsWith('/article/');
    return pathname === path;
  };

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  return (
    <>
      <AppBar position="sticky" component="header" sx={{ top: 0, zIndex: (theme) => theme.zIndex.appBar }}>
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: 72 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <BrandMark />

            <Box
              component="nav"
              aria-label="Main navigation"
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 0.75,
              }}
            >
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Button
                    key={item.path}
                    component={Link}
                    to={item.path}
                    size="small"
                    sx={{
                      px: 1.75,
                      py: 0.9,
                      borderRadius: 2,
                      color: active ? 'text.primary' : 'text.secondary',
                      fontWeight: active ? 600 : 500,
                      fontSize: '0.9rem',
                      bgcolor: active ? (theme) => alpha(theme.palette.text.primary, 0.065) : 'transparent',
                      position: 'relative',
                      '&:hover': {
                        color: 'text.primary',
                        bgcolor: (theme) => alpha(theme.palette.text.primary, 0.055),
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                id="header-search-btn"
                onClick={onOpenSearch}
                startIcon={<SearchRoundedIcon sx={{ fontSize: 18 }} />}
                variant="outlined"
                size="small"
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  color: 'text.secondary',
                  borderColor: 'divider',
                  borderRadius: 2.5,
                  px: 1.5,
                  py: 0.65,
                  gap: 0.5,
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  bgcolor: (theme) => alpha(theme.palette.text.primary, 0.025),
                  '&:hover': {
                    color: 'text.primary',
                    borderColor: (theme) => alpha(theme.palette.text.primary, 0.25),
                  },
                }}
              >
                Search
                <Box
                  component="span"
                  sx={{
                    ml: 1,
                    px: 0.75,
                    py: 0.15,
                    fontSize: '0.68rem',
                    fontFamily: '"JetBrains Mono", monospace',
                    borderRadius: 1,
                    bgcolor: (theme) => alpha(theme.palette.text.primary, 0.07),
                    color: 'text.secondary',
                    display: { xs: 'none', lg: 'inline-block' },
                  }}
                >
                  ⌘K
                </Box>
              </Button>

              <IconButton
                onClick={onOpenSearch}
                aria-label="Search articles"
                sx={{ display: { xs: 'inline-flex', sm: 'none' }, color: 'text.primary' }}
              >
                <SearchRoundedIcon fontSize="small" />
              </IconButton>

              <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
                <IconButton
                  id="theme-toggle-btn"
                  onClick={onToggleMode}
                  aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  sx={{
                    color: 'text.secondary',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    width: 36,
                    height: 36,
                    '&:hover': {
                      color: 'text.primary',
                      bgcolor: (theme) => alpha(theme.palette.text.primary, 0.05),
                    },
                  }}
                >
                  {mode === 'dark' ? (
                    <LightModeRoundedIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <DarkModeRoundedIcon sx={{ fontSize: 18 }} />
                  )}
                </IconButton>
              </Tooltip>

              <IconButton
                id="mobile-menu-btn"
                color="inherit"
                onClick={handleDrawerToggle}
                aria-label="Open navigation menu"
                sx={{
                  display: { md: 'none' },
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  width: 36,
                  height: 36,
                }}
              >
                <MenuRoundedIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ display: { md: 'none' } }}
        PaperProps={{ sx: { width: 290, p: 2.5 } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <BrandMark size="sm" />
          <IconButton onClick={handleDrawerToggle} aria-label="Close menu" size="small">
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <ListItemButton
                key={item.path}
                component={Link}
                to={item.path}
                onClick={handleDrawerToggle}
                selected={active}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                    color: 'primary.main',
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: active ? 600 : 500, fontSize: '0.96rem' }}
                />
              </ListItemButton>
            );
          })}
        </List>

        <Divider sx={{ my: 2.5 }} />
        <Typography variant="overline" color="text.secondary" sx={{ px: 1.5, mb: 1, display: 'block' }}>
          Legal
        </Typography>
        <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {legalItems.map((item) => (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
              sx={{ borderRadius: 2 }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: '0.88rem', color: 'text.secondary' }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
