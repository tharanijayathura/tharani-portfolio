import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Box,
  Typography,
  Container,
  Stack,
  useTheme,
  Chip,
} from '@mui/material';
import { GitHub, CallMade, Refresh } from '@mui/icons-material';

const USERNAME = 'tharanijayathura';

const GitHubContributions = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [cacheBust, setCacheBust] = useState(Date.now());

  const accentColor = isDark ? '#64ffda' : '#1976d2';

  const headingTheme = {
    background: isDark ? 'linear-gradient(90deg, #64ffda, #3b82f6)' : 'none',
    WebkitBackgroundClip: isDark ? 'text' : 'initial',
    WebkitTextFillColor: isDark ? 'transparent' : 'initial',
    color: isDark ? 'transparent' : '#000000',
  };

  const glassCard = {
    background: isDark ? 'rgba(17, 34, 64, 0.4)' : 'rgba(255, 255, 255, 0.45)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    border: isDark ? '1px solid rgba(100, 255, 218, 0.12)' : '1px solid rgba(255, 255, 255, 0.5)',
    borderRadius: '24px',
    boxShadow: isDark ? '0 12px 40px rgba(0,0,0,0.35)' : '0 12px 40px rgba(0,0,0,0.06)',
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  // ghchart.rshah.org supports /{color}/{username} — no CORS issues with img tags
  // Dark mode: vivid purple so it's clearly distinct from the site's cyan accent
  // Light mode: solid blue
  const chartColor = isDark ? 'a855f7' : '1976d2';
  const graphUrl = `https://ghchart.rshah.org/${chartColor}/${USERNAME}?v=${cacheBust}`;

  const handleRefresh = () => {
    setImgLoaded(false);
    setImgError(false);
    setCacheBust(Date.now());
  };

  // Reset on theme change
  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [isDark]);

  return (
    <Box
      id="contributions"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 8, md: 12 },
        background: isDark
          ? 'linear-gradient(180deg, #0a192f 0%, #091829 100%)'
          : 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
        overflow: 'hidden',
        transition: 'background 0.4s ease',
      }}
    >
      {/* Decorative orbs */}
      <Box sx={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: '450px', height: '450px', borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(100,255,218,0.04), transparent 70%)'
          : 'radial-gradient(circle, rgba(25,118,210,0.03), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>

        {/* Section Title */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.5 }}
          sx={{ mb: { xs: 5, md: 7 } }}
        >
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1.5 }}>
            <GitHub sx={{ color: accentColor, fontSize: { xs: '1.6rem', md: '2rem' } }} />
            <Typography
              variant="h2"
              sx={{
                fontWeight: 400,
                fontSize: { xs: '3rem', md: '4.5rem' },
                fontFamily: '"Calibre", "Inter", "San Francisco", "SF Pro Text", -apple-system, sans-serif',
                letterSpacing: '-0.03em',
                lineHeight: 0.95,
                ...headingTheme,
              }}
            >
              GitHub Activity
            </Typography>
          </Stack>
          <Box sx={{
            width: 60, height: 4, borderRadius: 2,
            background: isDark
              ? 'linear-gradient(90deg, #64ffda, #1976d2)'
              : 'linear-gradient(90deg, #1976d2, #64ffda)',
            mb: 2,
          }} />
          <Typography sx={{
            color: isDark ? '#8892b0' : '#475569',
            fontSize: { xs: '0.95rem', md: '1.05rem' },
            lineHeight: 1.7,
          }}>
            My year-round coding journey — every commit, every push, every project. Updates live from GitHub.
          </Typography>
        </Box>

        {/* Contribution Graph Card */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ delay: 0.15, duration: 0.6 }}
          sx={{ ...glassCard, p: { xs: 2.5, sm: 3.5, md: 4 }, overflow: 'hidden' }}
        >
          {/* Card Header */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            flexWrap="wrap"
            gap={1}
            sx={{ mb: 3 }}
          >
            <Stack direction="row" alignItems="center" spacing={1.5}>
              {/* macOS dots */}
              {['#ef4444', '#f59e0b', '#22c55e'].map((c) => (
                <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
              ))}
              <Typography sx={{ color: isDark ? '#8892b0' : '#64748b', fontSize: '0.82rem', fontWeight: 500, ml: 1 }}>
                {USERNAME} — Yearly Contributions
              </Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Chip
                icon={<Refresh sx={{ fontSize: '0.85rem !important' }} />}
                label="Refresh"
                size="small"
                onClick={handleRefresh}
                sx={{
                  cursor: 'pointer',
                  backgroundColor: isDark ? 'rgba(100, 255, 218, 0.06)' : 'rgba(25, 118, 210, 0.06)',
                  color: accentColor,
                  border: isDark ? '1px solid rgba(100, 255, 218, 0.15)' : '1px solid rgba(25, 118, 210, 0.15)',
                  fontWeight: 600, fontSize: '0.72rem',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(100, 255, 218, 0.12)' : 'rgba(25, 118, 210, 0.12)',
                  }
                }}
              />
            </Stack>
          </Stack>

          {/* Graph area */}
          <Box
            sx={{
              width: '100%',
              borderRadius: '12px',
              overflow: 'hidden',
              background: isDark ? 'rgba(10, 25, 47, 0.5)' : 'rgba(248, 250, 252, 0.6)',
              p: { xs: 1.5, md: 2.5 },
              minHeight: '130px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Loading spinner shown until image loads */}
            {!imgLoaded && !imgError && (
              <Stack alignItems="center" spacing={1.5} sx={{ position: 'absolute' }}>
                <Box sx={{
                  width: 36, height: 36, borderRadius: '50%',
                  border: `3px solid ${accentColor}22`,
                  borderTopColor: accentColor,
                  animation: 'spin 0.9s linear infinite',
                  '@keyframes spin': { to: { transform: 'rotate(360deg)' } },
                }} />
                <Typography sx={{ color: isDark ? '#8892b0' : '#94a3b8', fontSize: '0.82rem' }}>
                  Loading your contributions…
                </Typography>
              </Stack>
            )}

            {/* Error state */}
            {imgError && (
              <Stack alignItems="center" spacing={1.5}>
                <GitHub sx={{ color: isDark ? '#4a5568' : '#94a3b8', fontSize: '2.5rem' }} />
                <Typography sx={{ color: isDark ? '#8892b0' : '#64748b', fontSize: '0.85rem', textAlign: 'center' }}>
                  Could not load contribution graph.<br />
                  Check your internet connection or try again.
                </Typography>
                <Chip label="Try Again" size="small" onClick={handleRefresh}
                  sx={{ cursor: 'pointer', color: accentColor, border: `1px solid ${accentColor}`, backgroundColor: 'transparent' }} />
              </Stack>
            )}

            {/* The actual graph — img tag avoids CORS issues entirely */}
            <Box
              component="img"
              key={graphUrl}
              src={graphUrl}
              alt="GitHub contribution graph for tharanijayathura"
              onLoad={() => setImgLoaded(true)}
              onError={() => { setImgLoaded(false); setImgError(true); }}
              sx={{
                width: '100%',
                height: 'auto',
                display: 'block',
                opacity: imgLoaded ? 1 : 0,
                transition: 'opacity 0.5s ease',
              }}
            />
          </Box>

          {/* Legend + footer */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1}
            sx={{ mt: 2.5, pt: 2.5, borderTop: isDark ? '1px solid rgba(100,255,218,0.06)' : '1px solid rgba(0,0,0,0.04)' }}
          >
            {/* Contribution legend */}
            <Stack direction="row" alignItems="center" spacing={0.75}>
              <Typography sx={{ color: isDark ? '#8892b0' : '#64748b', fontSize: '0.75rem' }}>Less</Typography>
              {(isDark
                ? ['#1e1b4b', '#5b21b6', '#7c3aed', '#a855f7', '#d8b4fe']
                : ['#e2e8f0', '#bfdbfe', '#60a5fa', '#2563eb', '#1d4ed8']
              ).map((c, i) => (
                <Box key={i} sx={{ width: 14, height: 14, borderRadius: '3px', backgroundColor: c }} />
              ))}
              <Typography sx={{ color: isDark ? '#8892b0' : '#64748b', fontSize: '0.75rem' }}>More</Typography>
            </Stack>

            <Box
              component="a"
              href={`https://github.com/${USERNAME}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                fontSize: '0.82rem', fontWeight: 600, color: accentColor,
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 0.5,
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              View all repositories <CallMade sx={{ fontSize: '0.9rem' }} />
            </Box>
          </Stack>
        </Box>

      </Container>
    </Box>
  );
};

export default GitHubContributions;
