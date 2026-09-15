import React from 'react';
import { Box, Typography, Container, useTheme, useMediaQuery, Grid, Chip } from '@mui/material';
import { Security, School } from '@mui/icons-material';

const Hero = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 14, md: 10 },
        pb: { xs: 0, md: 0 }, // Bleed off bottom
        background: '#f5f5f7', // Fixed light mode background
        transition: 'background 0.3s ease',
      }}
    >
      {/* 🎥 Background Video */}
      <Box
        component="video"
        autoPlay
        loop
        muted
        playsInline
        src="/images/vd.mp4"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.6s ease-in-out',
        }}
      />

      {/* Dark overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(11, 15, 25, 0.5) 0%, #0b0f19 100%)',
          zIndex: 1,
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.6s ease-in-out',
        }}
      />

      {/* Side vertical text labels - mockup style */}
      {!isMobile && (
        <>
          <Typography
            sx={{
              position: 'absolute',
              left: '40px',
              top: '200px',
              transform: 'rotate(-90deg) translateX(-50%)',
              transformOrigin: 'left center',
              color: '#64748b',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              opacity: 0.5,
              fontFamily: '"SF Mono", "Fira Code", monospace',
              zIndex: 2,
            }}
          >
            Software Developer
          </Typography>
          <Typography
            sx={{
              position: 'absolute',
              left: '40px',
              bottom: '120px',
              transform: 'rotate(-90deg)',
              transformOrigin: 'left center',
              color: '#64748b',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              opacity: 0.5,
              fontFamily: '"SF Mono", "Fira Code", monospace',
              zIndex: 2,
            }}
          >
            {new Date().getFullYear()}
          </Typography>
        </>
      )}

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, height: '100%' }}>
        <Grid container alignItems="center" sx={{ minHeight: '100vh' }}>
          {/* Left Column - Stats, Greeting and Title */}
          <Grid item xs={12} md={7} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', py: { xs: 4, md: 8 } }}>
            <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              
              {/* Internship & University Badges */}
              <Box sx={{ mb: 2.5, display: 'inline-flex', flexWrap: 'wrap', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Chip
                  icon={<Security sx={{ fontSize: '0.9rem !important', color: '#0284c7' }} />}
                  label="Completed Cyber Security Internship"
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(2, 132, 199, 0.08)',
                    color: '#0369a1',
                    border: '1px solid rgba(2, 132, 199, 0.2)',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    letterSpacing: '0.02em',
                    px: 0.5,
                  }}
                />
                <Chip
                  icon={<School sx={{ fontSize: '0.9rem !important', color: '#059669' }} />}
                  label="University of Moratuwa"
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(5, 150, 105, 0.08)',
                    color: '#047857',
                    border: '1px solid rgba(5, 150, 105, 0.2)',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    letterSpacing: '0.02em',
                    px: 0.5,
                  }}
                />
              </Box>

              {/* Stats - Mockup Style */}
              <Box 
                sx={{ 
                  display: 'flex', 
                  gap: { xs: 4, sm: 6 }, 
                  mb: { xs: 5, md: 6 }, 
                  justifyContent: { xs: 'center', md: 'flex-start' } 
                }}
              >
                <Box>
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      fontWeight: 300, 
                      color: '#0a192f',
                      fontSize: { xs: '2.25rem', md: '3rem' } 
                    }}
                  >
                    +7
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: '#64748b', 
                      textTransform: 'uppercase', 
                      letterSpacing: '0.08em',
                      display: 'block',
                      mt: 0.5,
                      fontWeight: 600
                    }}
                  >
                    Projects completed
                  </Typography>
                </Box>
                <Box>
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      fontWeight: 300, 
                      color: '#0a192f',
                      fontSize: { xs: '2.25rem', md: '3rem' } 
                    }}
                  >
                    +3
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: '#64748b', 
                      textTransform: 'uppercase', 
                      letterSpacing: '0.08em',
                      display: 'block',
                      mt: 0.5,
                      fontWeight: 600
                    }}
                  >
                    Certifications earned
                  </Typography>
                </Box>
              </Box>

              {/* Main Hello Headline */}
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 400,
                  fontSize: { xs: '4.5rem', sm: '6rem', md: '7.5rem', lg: '8.5rem' },
                  lineHeight: 0.95,
                  color: '#000000',
                  letterSpacing: '-0.03em',
                  mb: 2.5,
                }}
              >
                Hello
              </Typography>

              {/* Subheading/Tagline */}
              <Typography
                variant="subtitle1"
                sx={{
                  color: '#475569',
                  fontWeight: 500,
                  fontSize: { xs: '1.05rem', sm: '1.15rem', md: '1.2rem' },
                  mb: { xs: 6, md: 8 },
                  maxWidth: { xs: '100%', md: '440px', lg: '520px' },
                  lineHeight: 1.55,
                  textAlign: 'justify',
                }}
              >
                — I'm Tharani Jayathura, an IT & Management undergraduate at the University of Moratuwa who has completed a Cyber Security Internship. I am passionate about vulnerability assessment, cloud computing, and building secure full-stack web & mobile applications.
              </Typography>

              {/* Scroll down trigger */}
              <Box 
                component="a" 
                href="#about"
                sx={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: 1, 
                  color: '#64748b', 
                  textDecoration: 'none',
                  fontWeight: 600, 
                  fontSize: '0.875rem',
                  letterSpacing: '0.05em',
                  '&:hover': { color: theme.palette.primary.main },
                  transition: 'color 0.2s ease',
                  cursor: 'pointer'
                }}
              >
                Scroll down <span style={{ fontSize: '1.1rem' }}>↓</span>
              </Box>

            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Right Column - Large Cutout portrait bleeding off the bottom */}
      <Box
        component="img"
        src="/images/tharani_cutout.png"
        alt="Tharani Jayathura portrait"
        sx={{
          position: { xs: 'relative', md: 'absolute' },
          bottom: { xs: 0, md: '-55px' },
          right: { md: '6%', lg: '10%' },
          height: { xs: '380px', sm: '490px', md: '90vh', lg: '100vh' },
          width: { xs: '100%', md: 'auto' },
          maxHeight: { xs: '55vh', md: '100%' },
          objectFit: 'contain',
          objectPosition: { xs: 'bottom center', md: 'bottom right' },
          filter: 'grayscale(100%) contrast(1.12) brightness(1.02)',
          zIndex: 2,
          mt: { xs: 4, md: 0 },
          pointerEvents: 'none',
          display: 'block',
        }}
      />

      {/* Dark overlay covering the ENTIRE hero section (including image) in dark mode */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.35)', // Just a dark layer, not fully dark
          zIndex: 10,
          opacity: isDark ? 1 : 0,
          pointerEvents: 'none',
          transition: 'opacity 0.4s ease-in-out',
        }}
      />
    </Box>
  );
};

export default Hero;
