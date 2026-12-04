import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  useMediaQuery,
  useTheme,
  Stack,
} from '@mui/material';
import {
  Close as CloseIcon,
  NorthEast,
  InsertDriveFileOutlined,
  GitHub,
  LinkedIn,
} from '@mui/icons-material';

const CV_PATH = '/images/Tharani_Jayathura_Software_Engineer_CV.pdf';

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Credentials', href: '#awards' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backdropFilter: scrolled ? 'blur(18px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'none',
          backgroundColor: scrolled ? 'rgba(24, 26, 30, 0.88)' : 'transparent',
          borderBottom: scrolled
            ? '1px solid rgba(255, 255, 255, 0.06)'
            : '1px solid transparent',
          transition: 'background-color 0.3s ease, border-color 0.3s ease, padding 0.3s ease',
          py: { xs: 1, md: scrolled ? 1 : 1.8 },
          zIndex: 1100,
        }}
      >
        <Toolbar
          sx={{
            maxWidth: '1400px',
            mx: 'auto',
            width: '100%',
            px: { xs: 2, sm: 3.5, md: 4, lg: 6 },
            minHeight: { xs: '56px', md: '60px' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { md: 2, lg: 3 },
          }}
        >
          {/* Left Minimal Brand Mark (inspired by top-left reference logo) */}
          <Box
            component="a"
            href="#home"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              userSelect: 'none',
              flexShrink: 0,
              '&:hover .brand-dot': {
                transform: 'scale(1.25)',
              },
            }}
          >
            <Box
              className="brand-dot"
              sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#F26430',
                boxShadow: '0 0 10px rgba(242, 100, 48, 0.6)',
                transition: 'transform 0.25s ease',
              }}
            />
            <Typography
              sx={{
                fontFamily: heroFont,
                fontWeight: 800,
                fontSize: { xs: '0.84rem', sm: '0.88rem', md: '0.92rem' },
                letterSpacing: { xs: '0.18em', md: '0.22em' },
                textTransform: 'uppercase',
                color: '#F5EFE6',
              }}
            >
              THARANI
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          {/* Center Minimal Navigation Links (Tablet Landscape & Desktop — flex-centered, zero overlap) */}
          {!isMobile && (
            <Stack
              direction="row"
              spacing={{ md: 2, lg: 3.5 }}
              alignItems="center"
              justifyContent="center"
              sx={{ flex: 1 }}
            >
              {navItems.map((item) => (
                <Box
                  key={item.name}
                  component="a"
                  href={item.href}
                  sx={{
                    fontFamily: heroFont,
                    color: '#949AA6',
                    fontSize: { md: '0.72rem', lg: '0.78rem' },
                    fontWeight: 600,
                    letterSpacing: { md: '0.08em', lg: '0.1em' },
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    position: 'relative',
                    py: 0.5,
                    transition: 'color 0.25s ease',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      bottom: 0,
                      width: '0%',
                      height: '1.5px',
                      backgroundColor: '#F26430',
                      transition: 'width 0.25s ease',
                    },
                    '&:hover': {
                      color: '#F5EFE6',
                      '&::after': {
                        width: '100%',
                      },
                    },
                  }}
                >
                  {item.name}
                </Box>
              ))}
            </Stack>
          )}

          {/* Right Minimal Actions + CV Link */}
          <Stack direction="row" spacing={{ xs: 1, sm: 1.5 }} alignItems="center">
            {!isMobile && (
              <>
                <IconButton
                  component="a"
                  href="https://github.com/tharanijayathura"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  sx={{
                    color: '#949AA6',
                    p: 0.9,
                    transition: 'color 0.2s ease, transform 0.2s ease',
                    '&:hover': {
                      color: '#F5EFE6',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <GitHub sx={{ fontSize: '1.08rem' }} />
                </IconButton>

                <IconButton
                  component="a"
                  href="https://www.linkedin.com/in/tharani-jayathura-96235226b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  sx={{
                    color: '#949AA6',
                    p: 0.9,
                    transition: 'color 0.2s ease, transform 0.2s ease',
                    '&:hover': {
                      color: '#F5EFE6',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <LinkedIn sx={{ fontSize: '1.08rem' }} />
                </IconButton>

                <Button
                  component="a"
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<NorthEast sx={{ fontSize: '0.85rem !important', color: '#F26430' }} />}
                  sx={{
                    fontFamily: heroFont,
                    ml: 0.5,
                    px: 2.2,
                    py: 0.75,
                    borderRadius: '2px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#F5EFE6',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    '&:hover': {
                      backgroundColor: 'rgba(242, 100, 48, 0.12)',
                      borderColor: '#F26430',
                      color: '#FFFFFF',
                    },
                  }}
                >
                  CV
                </Button>
              </>
            )}

            {/* Minimal Architectural Hamburger Button (Mobile) */}
            {isMobile && (
              <>
                <Button
                  component="a"
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    fontFamily: heroFont,
                    px: 1.6,
                    py: 0.55,
                    minWidth: 'auto',
                    borderRadius: '2px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#F5EFE6',
                    border: '1px solid rgba(242, 100, 48, 0.55)',
                    backgroundColor: 'rgba(242, 100, 48, 0.08)',
                  }}
                >
                  CV
                </Button>

                <IconButton
                  onClick={handleDrawerToggle}
                  aria-label="Open navigation menu"
                  sx={{
                    color: '#F5EFE6',
                    p: 1,
                    borderRadius: '4px',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                      width: '20px',
                      alignItems: 'flex-end',
                    }}
                  >
                    <Box sx={{ width: '20px', height: '1.5px', bgcolor: '#F5EFE6' }} />
                    <Box sx={{ width: '14px', height: '1.5px', bgcolor: '#F26430' }} />
                    <Box sx={{ width: '20px', height: '1.5px', bgcolor: '#F5EFE6' }} />
                  </Box>
                </IconButton>
              </>
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Mobile Matte-Black Slide Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            sx={{
              position: 'fixed',
              inset: 0,
              zIndex: 1200,
              display: { md: 'none' },
              backgroundColor: 'rgba(12, 13, 16, 0.78)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
            onClick={handleDrawerToggle}
          >
            <Box
              component={motion.div}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
                width: { xs: '82%', sm: '340px' },
                backgroundColor: '#181A1E',
                borderLeft: '1px solid rgba(255, 255, 255, 0.07)',
                boxShadow: '-16px 0 50px rgba(0, 0, 0, 0.6)',
                display: 'flex',
                flexDirection: 'column',
                p: 3.5,
              }}
            >
              {/* Drawer Header */}
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 5 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      backgroundColor: '#F26430',
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontWeight: 800,
                      fontSize: '0.9rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#F5EFE6',
                    }}
                  >
                    THARANI.
                  </Typography>
                </Stack>

                <IconButton
                  onClick={handleDrawerToggle}
                  aria-label="Close navigation menu"
                  sx={{
                    color: '#949AA6',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '4px',
                    p: 0.8,
                    '&:hover': {
                      color: '#F5EFE6',
                      borderColor: '#F26430',
                    },
                  }}
                >
                  <CloseIcon sx={{ fontSize: '1.15rem' }} />
                </IconButton>
              </Stack>

              {/* Drawer Nav Links */}
              <Stack spacing={1} sx={{ mb: 'auto' }}>
                {navItems.map((item, idx) => (
                  <Box
                    key={item.name}
                    component="a"
                    href={item.href}
                    onClick={handleNavClick}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: heroFont,
                      color: '#D1D5DB',
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      py: 1.5,
                      px: 1.5,
                      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        color: '#F5EFE6',
                        pl: 2.2,
                        borderBottomColor: 'rgba(242, 100, 48, 0.45)',
                      },
                    }}
                  >
                    <span>{item.name}</span>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.7rem',
                        color: '#F26430',
                        fontWeight: 700,
                      }}
                    >
                      0{idx + 1}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              {/* Drawer Footer Actions */}
              <Stack spacing={1.5} sx={{ pt: 3 }}>
                <Stack direction="row" spacing={1.5} sx={{ mb: 0.5 }}>
                  <Button
                    component="a"
                    href="https://github.com/tharanijayathura"
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<GitHub sx={{ fontSize: '1rem !important' }} />}
                    fullWidth
                    sx={{
                      borderRadius: '2px',
                      py: 1,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#C7CCD6',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      backgroundColor: '#1D2025',
                      '&:hover': { borderColor: '#F26430', color: '#F5EFE6' },
                    }}
                  >
                    GitHub
                  </Button>
                  <Button
                    component="a"
                    href="https://www.linkedin.com/in/tharani-jayathura-96235226b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<LinkedIn sx={{ fontSize: '1rem !important' }} />}
                    fullWidth
                    sx={{
                      borderRadius: '2px',
                      py: 1,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#C7CCD6',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      backgroundColor: '#1D2025',
                      '&:hover': { borderColor: '#F26430', color: '#F5EFE6' },
                    }}
                  >
                    LinkedIn
                  </Button>
                </Stack>

                <Button
                  component="a"
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<InsertDriveFileOutlined sx={{ fontSize: '1rem !important' }} />}
                  fullWidth
                  sx={{
                    borderRadius: '2px',
                    py: 1.3,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#F5EFE6',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    backgroundColor: '#212429',
                    '&:hover': {
                      borderColor: '#F26430',
                      backgroundColor: 'rgba(242, 100, 48, 0.1)',
                    },
                  }}
                >
                  View CV (PDF)
                </Button>

                <Button
                  component="a"
                  href="#contact"
                  onClick={handleNavClick}
                  fullWidth
                  sx={{
                    borderRadius: '2px',
                    py: 1.3,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    backgroundColor: '#F26430',
                    color: '#FFFFFF',
                    '&:hover': {
                      backgroundColor: '#D94E1F',
                    },
                  }}
                >
                  Get In Touch
                </Button>
              </Stack>
            </Box>
          </Box>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
