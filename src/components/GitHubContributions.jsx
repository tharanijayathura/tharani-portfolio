import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Box, Typography, Container, Stack } from '@mui/material';
import { GitHub, NorthEast, Refresh } from '@mui/icons-material';

const USERNAME = 'tharanijayathura';

const GitHubContributions = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const [svgContent, setSvgContent] = useState('');
  const [cacheBust, setCacheBust] = useState(Date.now());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  // Burnt-orange GitHub heatmap palette
  const chartColor = 'F26430';
  const graphUrl = `https://ghchart.rshah.org/${chartColor}/${USERNAME}?v=${cacheBust}`;

  useEffect(() => {
    let active = true;

    fetch(graphUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch SVG');
        return res.text();
      })
      .then((svg) => {
        if (!active) return;
        const adjusted = svg
          .replace(/fill="#ebedf0"/gi, 'fill="#232730"')
          .replace(/fill="#EEEEEE"/gi, 'fill="#232730"')
          .replace(/fill="#767676"/gi, 'fill="#6E7582"')
          .replace(/<rect /gi, '<rect rx="2" ry="2" ');
        setSvgContent(adjusted);
        setIsRefreshing(false);
      })
      .catch(() => {
        if (!active) return;
        setSvgContent('');
        setIsRefreshing(false);
      });

    return () => {
      active = false;
    };
  }, [graphUrl]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setCacheBust(Date.now());
  };

  const legendColors = ['#232730', '#5E2B19', '#9E3E1E', '#D44D1B', '#F26430'];

  return (
    <Box
      id="contributions"
      component="section"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 7, sm: 9, md: 11, lg: 12 },
        backgroundColor: '#181A1E',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        overflow: 'hidden',
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: '1400px',
          mx: 'auto',
          px: { xs: 2, sm: 3.5, md: 4.5, lg: 6 },
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Top Editorial Header */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.5 }}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
            justifyContent: 'space-between',
            gap: 2.5,
            mb: { xs: 4, md: 5 },
            pb: 3,
            borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
          }}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1.5 }}>
              <Box sx={{ width: 32, height: 2, backgroundColor: '#F26430' }} />
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: '#F26430',
                }}
              >
                05 &nbsp;//&nbsp; Open Source Activity
              </Typography>
            </Stack>

            <Typography
              variant="h2"
              sx={{
                fontFamily: heroFont,
                fontWeight: 800,
                fontSize: { xs: '1.85rem', sm: '2.4rem', md: '3rem' },
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
                color: '#F5EFE6',
              }}
            >
              GitHub Activity
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          <Box
            component="a"
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.1,
              px: 2.2,
              py: 1,
              backgroundColor: '#1D2025',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#F5EFE6',
              textDecoration: 'none',
              fontFamily: heroFont,
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              transition: 'all 0.22s ease',
              '&:hover': {
                borderColor: '#F26430',
                color: '#F26430',
                backgroundColor: 'rgba(242, 100, 48, 0.08)',
              },
            }}
          >
            <GitHub sx={{ fontSize: '1rem' }} />
            <span>@{USERNAME}</span>
            <NorthEast sx={{ fontSize: '0.9rem' }} />
          </Box>
        </Box>

        {/* Contribution Telemetry Console */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55, delay: 0.1 }}
          sx={{
            backgroundColor: '#1D2025',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderTop: '2px solid #F26430',
            p: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {/* Console Top Bar */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            flexWrap="wrap"
            gap={1.5}
            sx={{ mb: 2.5 }}
          >
            <Stack direction="row" alignItems="center" spacing={1.2}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: '#F26430',
                  boxShadow: '0 0 8px rgba(242, 100, 48, 0.7)',
                }}
              />
              <Typography
                sx={{
                  fontFamily: heroFont,
                  color: '#F5EFE6',
                  fontSize: { xs: '0.8rem', sm: '0.9rem' },
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                }}
              >
                Yearly Contribution Matrix
              </Typography>
            </Stack>

            <Box
              component="button"
              type="button"
              onClick={handleRefresh}
              sx={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.8,
                px: 1.6,
                py: 0.65,
                backgroundColor: '#15171B',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#C7CCD6',
                fontFamily: heroFont,
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: '#F26430',
                  color: '#F26430',
                },
              }}
            >
              <Refresh
                sx={{
                  fontSize: '0.88rem',
                  animation: isRefreshing ? 'spinRefresh 0.8s linear infinite' : 'none',
                  '@keyframes spinRefresh': {
                    from: { transform: 'rotate(0deg)' },
                    to: { transform: 'rotate(360deg)' },
                  },
                }}
              />
              <span>Refresh</span>
            </Box>
          </Stack>

          {/* Responsive Scrollable Heatmap Well */}
          <Box
            sx={{
              width: '100%',
              overflowX: 'auto',
              backgroundColor: '#15171B',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              p: { xs: 1.8, sm: 2.5, md: 3 },
              display: 'flex',
              justifyContent: { xs: 'flex-start', lg: 'center' },
              '& svg': {
                width: '100%',
                minWidth: '680px',
                maxWidth: '1040px',
                height: 'auto',
                display: 'block',
              },
            }}
          >
            {svgContent ? (
              <Box
                dangerouslySetInnerHTML={{ __html: svgContent }}
                sx={{ width: '100%', display: 'flex', justifyContent: { xs: 'flex-start', lg: 'center' } }}
              />
            ) : (
              <Box
                component="img"
                src={graphUrl}
                alt="GitHub Contribution Graph"
                sx={{
                  width: '100%',
                  minWidth: '680px',
                  maxWidth: '1040px',
                  height: 'auto',
                  display: 'block',
                }}
              />
            )}
          </Box>

          {/* Mobile Swipe Hint */}
          <Typography
            sx={{
              display: { xs: 'block', lg: 'none' },
              fontFamily: heroFont,
              fontSize: '0.68rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#6E7582',
              mt: 1.2,
              textAlign: 'right',
            }}
          >
            Swipe horizontally to view full year &rarr;
          </Typography>

          {/* Console Footer: Legend + Repositories Link */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={2}
            sx={{
              mt: 2.5,
              pt: 2,
              borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <Stack direction="row" spacing={0.8} alignItems="center">
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#6E7582',
                  mr: 0.4,
                }}
              >
                Less
              </Typography>
              {legendColors.map((color, i) => (
                <Box
                  key={i}
                  sx={{
                    width: 11,
                    height: 11,
                    borderRadius: '2px',
                    backgroundColor: color,
                    border: i === 0 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                  }}
                />
              ))}
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#6E7582',
                  ml: 0.4,
                }}
              >
                More
              </Typography>
            </Stack>

            <Box
              component="a"
              href={`https://github.com/${USERNAME}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.8,
                fontFamily: heroFont,
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#C7CCD6',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                '&:hover': { color: '#F26430' },
              }}
            >
              <span>Browse All Repositories</span>
              <NorthEast sx={{ fontSize: '0.88rem', color: '#F26430' }} />
            </Box>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default GitHubContributions;
