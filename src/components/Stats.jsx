import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Avatar,
  Chip,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from 'react-intersection-observer';

const activities = [
  {
    id: "h1",
    title: "Badminton",
    sub: "Cardio + reflex training disguised as fun.",
    photo: "/images/badminton.jpg",
    tags: ["Doubles menace", "Drop shots"],
  },
  {
    id: "h2",
    title: "Cricket",
    sub: "All-rounder in spirit, sports enthusiast at heart.",
    photo: "/images/cricket.jpg",
    tags: ["Street cricket", "Night matches"],
  },
  {
    id: "h3",
    title: "Elle",
    sub: "Sri Lankan bat-and-ball chaos. I love it.",
    photo: "/images/ell.jpeg",
    tags: ["Fast runs", "Team spirit"],
  },
  {
    id: "h4",
    title: "Volleyball",
    sub: "Set. Spike. Celebrate every team point.",
    photo: "/images/vol.jpeg",
    tags: ["Blocks", "Team player"],
  },
  {
    id: "h5",
    title: "Hiking",
    sub: "Climb first, enjoy the sunrise view later.",
    photo: "/images/hike.jpg",
    tags: ["Sunrise chaser", "Nature explorer"],
  },
  {
    id: "h6",
    title: "Drawing",
    sub: "Sketching abstract designs and creative ideas.",
    photo: "/images/art.jpeg",
    tags: ["Sketchbook", "Creative mind"],
  },
];

export default function ExtraActivities() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  const accent = isDark ? '#64ffda' : '#1976d2';

  const headingStyle = {
    background: isDark ? 'linear-gradient(90deg, #64ffda, #3b82f6)' : 'none',
    WebkitBackgroundClip: isDark ? 'text' : 'initial',
    WebkitTextFillColor: isDark ? 'transparent' : 'initial',
    color: isDark ? 'transparent' : '#000000',
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    show: { opacity: 1, y: 0 },
  };

  const cardSx = {
    p: 2,
    height: "100%",
    backgroundColor: isDark ? 'rgba(17, 34, 64, 0.4)' : 'rgba(255, 255, 255, 0.45)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    border: isDark
      ? '1px solid rgba(100, 255, 218, 0.12)'
      : '1px solid rgba(255, 255, 255, 0.5)',
    borderRadius: '16px',
    boxShadow: isDark
      ? '0 12px 40px rgba(0, 0, 0, 0.35)'
      : '0 12px 40px rgba(0, 0, 0, 0.06)',
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    display: 'flex',
    flexDirection: 'column',
    "&:hover": {
      transform: "translateY(-6px)",
      borderColor: isDark ? 'rgba(100, 255, 218, 0.3)' : 'rgba(25, 118, 210, 0.3)',
      boxShadow: isDark
        ? '0 16px 40px rgba(100, 255, 218, 0.1)'
        : '0 16px 40px rgba(25, 118, 210, 0.08)',
    },
  };

  return (
    <Box
      id="extra-activities"
      ref={ref}
      sx={{
        py: { xs: 8, md: 14 },
        background: isDark
          ? 'linear-gradient(180deg, #0a192f 0%, #091829 100%)'
          : 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
        transition: 'background 0.3s ease',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55 }}
          sx={{ mb: 6 }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 400,
              fontSize: { xs: '2.8rem', md: '4.5rem' },
              fontFamily: '"Calibre","Inter","San Francisco","SF Pro Text",-apple-system,sans-serif',
              letterSpacing: '-0.03em',
              lineHeight: 0.95,
              mb: 1.5,
              ...headingStyle,
            }}
          >
            Hobbies & Interests
          </Typography>
          <Box sx={{
            width: 56, height: 4, borderRadius: 2,
            background: isDark
              ? 'linear-gradient(90deg, #64ffda, #1976d2)'
              : 'linear-gradient(90deg, #1976d2, #64ffda)',
          }} />
        </Box>

        {/* Hobbies grid */}
        <Grid container spacing={3.5} justifyContent="center">
          {activities.map((a, index) => (
            <Grid key={a.id} item xs={12} sm={6} md={4} sx={{ display: 'flex' }}>
              <Box
                component={motion.div}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'show' : 'hidden'}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                style={{ height: '100%', width: '100%' }}
              >
                <Paper elevation={0} sx={cardSx}>
                  <Stack spacing={2} alignItems="center" textAlign="center" sx={{ height: '100%', justifyContent: 'space-between' }}>
                    <Box sx={{ width: '100%' }}>
                      {a.photo && (
                        <Avatar
                          variant="rounded"
                          src={a.photo}
                          alt={a.title}
                          sx={{
                            width: "100%",
                            height: 125,
                            borderRadius: '12px',
                            border: isDark ? "1px solid rgba(100,255,218,.1)" : "1px solid rgba(0,0,0,.05)",
                            transition: 'transform 0.5s ease',
                            '&:hover': {
                              transform: 'scale(1.03)',
                            },
                            mb: 1.5,
                          }}
                        />
                      )}
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          color: isDark ? '#ffffff' : '#0f172a', 
                          fontWeight: 600,
                          fontSize: '0.95rem',
                          mb: 0.5
                        }}
                      >
                        {a.title}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: isDark ? '#8892b0' : '#475569', 
                          lineHeight: 1.5,
                          fontSize: '0.8rem'
                        }}
                      >
                        {a.sub}
                      </Typography>
                    </Box>

                    <Stack
                      direction="row"
                      spacing={0.75}
                      flexWrap="wrap"
                      justifyContent="center"
                      sx={{ pt: 1 }}
                    >
                      {(a.tags || []).map((t) => (
                        <Chip
                          key={t}
                          label={t}
                          size="small"
                          sx={{
                            backgroundColor: isDark ? 'rgba(100,255,218,.05)' : 'rgba(25,118,210,.05)',
                            color: accent,
                            border: `1px solid ${isDark ? 'rgba(100,255,218,.15)' : 'rgba(25,118,210,.15)'}`,
                            fontWeight: 600,
                            fontSize: '0.68rem',
                          }}
                        />
                      ))}
                    </Stack>
                  </Stack>
                </Paper>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
