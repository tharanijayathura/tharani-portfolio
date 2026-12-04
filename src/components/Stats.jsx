import React, { useState } from 'react';
import { Box, Container, Typography, Stack } from '@mui/material';
import {
  SportsCricket,
  SportsTennis,
  SportsVolleyball,
  Hiking,
  Brush,
  EmojiEvents,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const activities = [
  {
    id: 'cricket',
    index: '01',
    title: 'Cricket',
    badge: 'Player of the Series',
    icon: <SportsCricket sx={{ fontSize: '1rem' }} />,
    tagline: 'FIT SIXES 2K25 Champions & MVP',
    desc: 'Passionate cricketer and all-rounder. Led the Women’s Team to the championship and earned Player of the Series at the FIT SIXES 2K25 Faculty–Industry Cricket Tournament.',
    photo: '/images/cricket.jpg',
    tags: ['FIT SIXES 2K25', 'Player of the Series', 'All-Rounder'],
  },
  {
    id: 'elle',
    index: '02',
    title: 'Elle',
    badge: '2× SLUG Colours',
    icon: <EmojiEvents sx={{ fontSize: '1rem' }} />,
    tagline: 'University of Moratuwa Colours',
    desc: 'Represented the University of Moratuwa in traditional Sri Lankan Elle across both editions, earning SLUG University Colours Awards in 2023 & 2025.',
    photo: '/images/ell.jpeg',
    tags: ['SLUG 2023 & 2025', 'Colours Award', 'Team Spirit'],
  },
  {
    id: 'badminton',
    index: '03',
    title: 'Badminton',
    badge: 'Speed & Reflexes',
    icon: <SportsTennis sx={{ fontSize: '1rem' }} />,
    tagline: 'High-Intensity Court Strategy',
    desc: 'Fast-paced rallies, sharp reflexes, and tactical doubles teamwork — competitive cardio that keeps focus and reaction speed razor sharp.',
    photo: '/images/badminton.jpg',
    tags: ['Doubles', 'Drop Shots', 'Agility'],
  },
  {
    id: 'volleyball',
    index: '04',
    title: 'Volleyball',
    badge: 'Team Athletics',
    icon: <SportsVolleyball sx={{ fontSize: '1rem' }} />,
    tagline: 'Court Defense & Rhythm',
    desc: 'Inter-school athletics and volleyball player — setting, spiking, and defending every rally through synchronized team communication.',
    photo: '/images/vol.jpeg',
    tags: ['Athletics', 'Court Defense', 'Team Play'],
  },
  {
    id: 'hiking',
    index: '05',
    title: 'Hiking & Trekking',
    badge: 'Mountain Trails',
    icon: <Hiking sx={{ fontSize: '1rem' }} />,
    tagline: 'High-Altitude Summits',
    desc: 'Exploring mountain trails across Sri Lanka and chasing sunrise vistas — recharging energy and perspective away from screens.',
    photo: '/images/hike.jpg',
    tags: ['Trail Trekking', 'Sunrise Chaser', 'Nature'],
  },
  {
    id: 'art',
    index: '06',
    title: 'Drawing & Sketching',
    badge: 'Visual Arts',
    icon: <Brush sx={{ fontSize: '1rem' }} />,
    tagline: 'Visual Thinking & Composition',
    desc: 'Exploring illustration, pencil sketching, and visual composition — bringing artistic balance and creative precision into UI/UX engineering.',
    photo: '/images/art.jpeg',
    tags: ['Sketchbook', 'Visual Design', 'Creative Arts'],
  },
];

export default function ExtraActivities() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const [activeId, setActiveId] = useState(activities[0].id);

  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <Box
      id="extra-activities"
      component="section"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 7, sm: 9, md: 11, lg: 13 },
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
        {/* Editorial Header */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.5 }}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            justifyContent: 'space-between',
            gap: 2,
            mb: { xs: 4, md: 5.5 },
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
                07 &nbsp;//&nbsp; Beyond The Terminal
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
              Sports, Art &amp; Pursuits
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          <Typography
            sx={{
              fontFamily: heroFont,
              color: '#8E95A2',
              fontSize: { xs: '0.84rem', sm: '0.9rem' },
              maxWidth: '420px',
              lineHeight: 1.6,
            }}
          >
            Competitive athletics, mountain trails, and visual art — hover or tap any panel to explore.
          </Typography>
        </Box>

        {/* DESKTOP & TABLET LANDSCAPE (md+): Horizontal Expanding Matte Photo Accordion */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55, delay: 0.1 }}
          sx={{
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'row',
            gap: 1.5,
            height: { md: '450px', lg: '510px' },
            width: '100%',
          }}
        >
          {activities.map((item) => {
            const isActive = item.id === activeId;
            return (
              <Box
                key={item.id}
                onClick={() => setActiveId(item.id)}
                onMouseEnter={() => setActiveId(item.id)}
                sx={{
                  position: 'relative',
                  flex: isActive ? 3.8 : 0.68,
                  height: '100%',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  backgroundColor: '#121417',
                  border: isActive
                    ? '1px solid rgba(242, 100, 48, 0.5)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  transition: 'flex 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease',
                }}
              >
                {/* Top Burnt-Orange Active Hairline */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: '#F26430',
                    opacity: isActive ? 1 : 0,
                    zIndex: 4,
                    transition: 'opacity 0.3s ease',
                  }}
                />

                {/* Background Photography */}
                <Box
                  component="img"
                  src={item.photo}
                  alt={item.title}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: isActive
                      ? 'brightness(0.76) contrast(1.06) saturate(0.95)'
                      : 'brightness(0.42) contrast(1.1) grayscale(65%)',
                    transform: isActive ? 'scale(1.02)' : 'scale(1.08)',
                    transition: 'filter 0.5s ease, transform 0.6s ease',
                  }}
                />

                {/* Matte Scrim Overlay */}
                <Box
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: isActive
                      ? 'linear-gradient(180deg, rgba(18, 20, 23, 0.35) 0%, rgba(18, 20, 23, 0.15) 40%, rgba(18, 20, 23, 0.94) 100%)'
                      : 'linear-gradient(180deg, rgba(18, 20, 23, 0.5) 0%, rgba(18, 20, 23, 0.78) 100%)',
                    transition: 'background 0.4s ease',
                    zIndex: 1,
                  }}
                />

                {/* COLLAPSED VERTICAL LABEL */}
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    py: 3,
                    opacity: isActive ? 0 : 1,
                    pointerEvents: 'none',
                    transition: 'opacity 0.25s ease',
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      color: '#F26430',
                    }}
                  >
                    {item.index}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#E5E7EB',
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>

                {/* EXPANDED CONTENT PANEL */}
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 3,
                    p: { md: 3.5, lg: 4.5 },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'translateY(0)' : 'translateY(12px)',
                    pointerEvents: isActive ? 'auto' : 'none',
                    transition: 'opacity 0.35s ease 0.12s, transform 0.4s ease 0.12s',
                  }}
                >
                  {/* Top Row: Index + Badge */}
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        letterSpacing: '0.16em',
                        color: '#F26430',
                      }}
                    >
                      {item.index} &nbsp;/&nbsp; 0{activities.length}
                    </Typography>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.8}
                      sx={{
                        px: 1.5,
                        py: 0.55,
                        backgroundColor: 'rgba(21, 23, 27, 0.84)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        borderLeft: '2px solid #F26430',
                      }}
                    >
                      <Box sx={{ color: '#F26430', display: 'flex' }}>{item.icon}</Box>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: '#F5EFE6',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.badge}
                      </Typography>
                    </Stack>
                  </Stack>

                  {/* Bottom Narrative */}
                  <Box sx={{ maxWidth: '520px' }}>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: '#F26430',
                        mb: 0.8,
                      }}
                    >
                      {item.tagline}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontWeight: 800,
                        fontSize: { md: '1.85rem', lg: '2.25rem' },
                        lineHeight: 1.1,
                        letterSpacing: '-0.025em',
                        color: '#F5EFE6',
                        mb: 1.2,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.9rem',
                        lineHeight: 1.65,
                        color: '#D1D5DB',
                        mb: 2.2,
                      }}
                    >
                      {item.desc}
                    </Typography>

                    <Stack direction="row" spacing={0.9} flexWrap="wrap" useFlexGap>
                      {item.tags.map((tag) => (
                        <Box
                          key={tag}
                          sx={{
                            px: 1.3,
                            py: 0.45,
                            backgroundColor: 'rgba(21, 23, 27, 0.82)',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                            color: '#F5EFE6',
                            fontFamily: heroFont,
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            letterSpacing: '0.06em',
                          }}
                        >
                          {tag}
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* MOBILE & PORTRAIT TABLET (< md): Vertical Expanding Photo Accordion */}
        <Stack spacing={1.2} sx={{ display: { xs: 'flex', md: 'none' } }}>
          {activities.map((item) => {
            const isActive = item.id === activeId;
            return (
              <Box
                key={item.id}
                onClick={() => setActiveId(item.id)}
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: isActive ? { xs: '310px', sm: '340px' } : '66px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  backgroundColor: '#121417',
                  border: isActive
                    ? '1px solid rgba(242, 100, 48, 0.5)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  borderLeft: isActive ? '3px solid #F26430' : '1px solid rgba(255, 255, 255, 0.08)',
                  transition: 'height 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
                }}
              >
                <Box
                  component="img"
                  src={item.photo}
                  alt={item.title}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: isActive
                      ? 'brightness(0.7) contrast(1.06)'
                      : 'brightness(0.35) grayscale(70%)',
                    transition: 'filter 0.4s ease',
                  }}
                />

                <Box
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: isActive
                      ? 'linear-gradient(180deg, rgba(18, 20, 23, 0.35) 0%, rgba(18, 20, 23, 0.94) 100%)'
                      : 'rgba(18, 20, 23, 0.65)',
                    zIndex: 1,
                  }}
                />

                {/* Collapsed Strip Header */}
                {!isActive ? (
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      position: 'relative',
                      zIndex: 2,
                      height: '100%',
                      px: 2.2,
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={1.8}>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          color: '#F26430',
                        }}
                      >
                        {item.index}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.92rem',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: '#F5EFE6',
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#949AA6',
                      }}
                    >
                      {item.badge}
                    </Typography>
                  </Stack>
                ) : (
                  /* Expanded Mobile Card */
                  <Box
                    sx={{
                      position: 'relative',
                      zIndex: 2,
                      height: '100%',
                      p: 2.5,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          letterSpacing: '0.14em',
                          color: '#F26430',
                        }}
                      >
                        {item.index} &nbsp;/&nbsp; 0{activities.length}
                      </Typography>

                      <Box
                        sx={{
                          px: 1.2,
                          py: 0.4,
                          backgroundColor: 'rgba(21, 23, 27, 0.85)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderLeft: '2px solid #F26430',
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: heroFont,
                            fontSize: '0.64rem',
                            fontWeight: 700,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: '#F5EFE6',
                          }}
                        >
                          {item.badge}
                        </Typography>
                      </Box>
                    </Stack>

                    <Box>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: '#F26430',
                          mb: 0.4,
                        }}
                      >
                        {item.tagline}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontWeight: 800,
                          fontSize: '1.45rem',
                          color: '#F5EFE6',
                          mb: 0.8,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.82rem',
                          lineHeight: 1.58,
                          color: '#D1D5DB',
                          mb: 1.6,
                        }}
                      >
                        {item.desc}
                      </Typography>
                      <Stack direction="row" spacing={0.7} flexWrap="wrap" useFlexGap>
                        {item.tags.map((tag) => (
                          <Box
                            key={tag}
                            sx={{
                              px: 1,
                              py: 0.35,
                              backgroundColor: 'rgba(21, 23, 27, 0.85)',
                              border: '1px solid rgba(255, 255, 255, 0.12)',
                              color: '#E5E7EB',
                              fontFamily: heroFont,
                              fontSize: '0.66rem',
                              fontWeight: 600,
                            }}
                          >
                            {tag}
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  </Box>
                )}
              </Box>
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
}
