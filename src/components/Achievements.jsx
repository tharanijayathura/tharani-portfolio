import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Chip,
  Avatar,
  Button,
  useTheme,
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from 'react-intersection-observer';

const awards = [
  {
    id: "a7",
    title: "Player of the Series - Women's Category",
    org: "Fit Sixes 2K25",
    year: "2025",
    category: "Sports — Cricket",
    place: "🏆",
    photo: "/images/fit-sixes.jpg",
  },
  {
    id: "a5",
    title: "Colours Award - 2025",
    org: "Sri Lankan University Games (SLUG)",
    year: "2025",
    category: "Elle",
    place: "🎖️",
    photo: "/images/colours25.jpg",
  },
  {
    id: "a6",
    title: "Full Stack Mobile and Web Development",
    org: "Udemy",
    year: "2025",
    category: "Academic",
    place: "🎓",
    photo: "/images/udemy cer.PNG",
  },
  {
    id: "a1",
    title: "Colours Award - 2023",
    org: "Sri Lankan University Games (SLUG)",
    year: "2023",
    category: "Elle",
    place: "🎖️",
    photo: "/images/colours_1.jpg",
  },
  {
    id: "a4",
    title: "English Language Proficiency",
    org: "NIBM",
    year: "2022",
    category: "Academic",
    place: "✍️",
    photo: "/images/nibm.jpeg",
  },
  {
    id: "a2",
    title: "School Athletics Meet",
    org: "Inter-School Athletics",
    year: "2012-2018",
    category: "Sports — Athletics & Volleyball",
    place: "🏃‍♀️",
    photo: "/images/school meet.jpeg",
  },
  {
    id: "a3",
    title: "Art Competition – 2nd Place",
    org: "Fashion Bug Art Contest",
    year: "2014",
    category: "Art",
    place: "🥈",
    photo: "/images/fb.jpeg",
  },
];

export default function Achievements() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [showAll, setShowAll] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const displayedAwards = showAll ? awards : awards.slice(0, 3);
  const accent = isDark ? '#64ffda' : '#1976d2';

  const headingStyle = {
    background: isDark ? 'linear-gradient(90deg, #64ffda, #3b82f6)' : 'none',
    WebkitBackgroundClip: isDark ? 'text' : 'initial',
    WebkitTextFillColor: isDark ? 'transparent' : 'initial',
    color: isDark ? 'transparent' : '#000000',
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  const cardSx = {
    p: 2,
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
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    height: "100%",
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
      id="awards"
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: isDark
          ? 'linear-gradient(180deg, #0a192f 0%, #091829 100%)'
          : 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
        transition: 'background 0.3s ease',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Topic + Intro */}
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
            Awards & Certifications
          </Typography>
          <Box sx={{
            width: 56, height: 4, borderRadius: 2,
            background: isDark
              ? 'linear-gradient(90deg, #64ffda, #1976d2)'
              : 'linear-gradient(90deg, #1976d2, #64ffda)',
          }} />
        </Box>

        {/* Awards grid */}
        <Grid container spacing={3.5} justifyContent="center">
          <AnimatePresence mode="popLayout">
            {displayedAwards.map((a, index) => (
              <Grid key={a.id} item xs={12} sm={6} md={4} sx={{ display: 'flex' }}>
                <Box
                  component={motion.div}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.95 },
                    visible: { opacity: 1, y: 0, scale: 1 }
                  }}
                  transition={{ 
                    delay: showAll ? (index - 3) * 0.05 : index * 0.08, 
                    duration: 0.45 
                  }}
                  style={{ height: '100%', width: '100%' }}
                >
                  <Paper elevation={0} sx={cardSx}>
                    <Stack spacing={2} sx={{ height: '100%', justifyContent: 'space-between' }}>
                      <Box>
                        {/* Photo Box */}
                        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', mb: 1.5 }}>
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
                                transform: 'scale(1.04)',
                              },
                            }}
                          />
                          {a.place && (
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 6,
                                right: 6,
                                fontSize: '1.25rem',
                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
                              }}
                            >
                               {a.place}
                            </Box>
                          )}
                        </Box>
                        
                        {/* Title block */}
                        <Stack direction="row" spacing={0.75} alignItems="flex-start" sx={{ mb: 0.75 }}>
                          <EmojiEventsIcon sx={{ color: accent, mt: 0.2, fontSize: '1.1rem' }} />
                          <Typography
                            variant="subtitle1"
                            sx={{ 
                              fontWeight: 600, 
                              color: isDark ? '#ffffff' : '#0f172a',
                              fontSize: '0.9rem',
                              lineHeight: 1.3,
                            }}
                          >
                            {a.title}
                          </Typography>
                        </Stack>

                        <Typography 
                          sx={{ 
                            color: isDark ? '#8892b0' : '#475569',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            mb: 0.5,
                            pl: 3,
                          }}
                        >
                          {a.org}
                        </Typography>
                      </Box>
                      
                      {/* Footer block (Year + Category) */}
                      <Box sx={{ pl: 3 }}>
                        <Typography 
                          sx={{ 
                            color: isDark ? '#4a5568' : '#94a3b8',
                            fontSize: '0.78rem',
                            mb: 1,
                          }}
                        >
                          {a.year}
                        </Typography>
                        <Chip
                          label={a.category}
                          size="small"
                          sx={{
                            backgroundColor: isDark ? 'rgba(100,255,218,.05)' : 'rgba(25,118,210,.05)',
                            color: accent,
                            border: `1px solid ${isDark ? 'rgba(100,255,218,.15)' : 'rgba(25,118,210,.15)'}`,
                            fontWeight: 600,
                            fontSize: '0.68rem',
                          }}
                        />
                      </Box>
                    </Stack>
                  </Paper>
                </Box>
              </Grid>
            ))}
          </AnimatePresence>
        </Grid>

        {/* See More Toggle Button */}
        <Box sx={{ textAlign: "center", mt: 6 }}>
          <Button
            variant="contained"
            onClick={() => setShowAll((prev) => !prev)}
            sx={{
              background: isDark ? 'rgba(10, 25, 47, 0.7)' : 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(10px)',
              border: `1px solid ${accent}`,
              color: accent,
              fontWeight: 700,
              px: 5,
              py: 1.6,
              fontSize: '0.95rem',
              borderRadius: 3,
              boxShadow: isDark ? '0 8px 32px rgba(0, 0, 0, 0.3)' : '0 8px 32px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.3s ease',
              textTransform: 'none',
              '&:hover': {
                background: isDark ? 'rgba(10, 25, 47, 0.85)' : 'rgba(255, 255, 255, 0.65)',
                boxShadow: isDark
                  ? `0 12px 40px ${accent}2A`
                  : `0 12px 40px ${accent}1A`,
                borderColor: accent,
                transform: 'translateY(-2px)',
              },
            }}
          >
            {showAll ? "Show Less" : `See All Awards & Certifications (${awards.length})`}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
