import React, { useState } from 'react';
import { Box, Container, Typography, Stack, Dialog, DialogContent, IconButton } from '@mui/material';
import {
  VerifiedOutlined,
  EmojiEventsOutlined,
  Close,
  OpenInFull,
  ArrowForward,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const awards = [
  {
    id: 'c1',
    index: '01',
    title: 'Introduction to Linux (LFS101)',
    org: 'The Linux Foundation',
    year: 'Feb 2026',
    category: 'Linux & Systems',
    type: 'cert',
    monogram: 'LFS101',
    detail: 'Foundational Linux system administration, command-line workflows, file permissions, process control, and networking fundamentals.',
    photo: null,
  },
  {
    id: 'c2',
    index: '02',
    title: 'NSE 1 – Threat Landscape 3.0',
    org: 'Fortinet',
    year: 'Jun 2026',
    category: 'Cybersecurity',
    type: 'cert',
    monogram: 'NSE 1',
    detail: 'Modern cyber threat landscape, attack vectors, enterprise defense fundamentals, and security operations awareness.',
    photo: null,
  },
  {
    id: 'c3',
    index: '03',
    title: 'ISO/IEC 27001:2022 InfoSec Associate',
    org: 'SkillFront',
    year: 'Jun 2026',
    category: 'Security Governance',
    type: 'cert',
    monogram: 'ISO 27001',
    detail: 'Information Security Management System (ISMS) controls, risk assessment methodology, and compliance standards.',
    photo: null,
  },
  {
    id: 'c4',
    index: '04',
    title: 'Full Stack Web & Mobile App Development',
    org: 'Udemy (MERN Stack)',
    year: 'Aug 2025',
    category: 'Full-Stack Engineering',
    type: 'cert',
    monogram: 'MERN',
    detail: 'End-to-end production full-stack web and mobile application architecture with MongoDB, Express, React, and Node.js.',
    photo: '/images/udemy cer.PNG',
  },
  {
    id: 'c5',
    index: '05',
    title: 'Object-Oriented Programming in Java',
    org: 'UC San Diego (Coursera)',
    year: '2025',
    category: 'Software Engineering',
    type: 'cert',
    monogram: 'UCSD',
    detail: 'Object-oriented design patterns, encapsulation, inheritance, polymorphism, and graphical data visualization in Java.',
    photo: null,
  },
  {
    id: 'a7',
    index: '06',
    title: 'FIT SIXES 2K25 – Champions & Player of the Series',
    org: 'Faculty–Industry Cricket Tournament',
    year: '2025',
    category: 'Sports Honour',
    type: 'award',
    monogram: 'MVP',
    detail: 'Led the Women’s Team to championship victory and earned Player of the Series honours at the FIT SIXES 2K25 tournament.',
    photo: '/images/fit-sixes.jpg',
  },
  {
    id: 'a5',
    index: '07',
    title: 'SLUG Colours Award – 2023 & 2025',
    org: 'Sri Lankan University Games (SLUG)',
    year: '2023, 2025',
    category: 'University Colours',
    type: 'award',
    monogram: 'SLUG',
    detail: 'Two-time Colours Award recipient representing the University of Moratuwa Elle team across both 2023 and 2025 editions.',
    photo: '/images/colours25.jpg',
  },
  {
    id: 'a8',
    index: '08',
    title: 'IEEE Student Branch Member',
    org: 'University of Moratuwa',
    year: '2024 – Present',
    category: 'Leadership & Community',
    type: 'award',
    monogram: 'IEEE',
    detail: 'Active student member of the IEEE Student Branch at University of Moratuwa contributing to technical and community initiatives.',
    photo: null,
  },
  {
    id: 'a4',
    index: '09',
    title: 'English Language Proficiency',
    org: 'NIBM Sri Lanka',
    year: '2022',
    category: 'Academic',
    type: 'cert',
    monogram: 'NIBM',
    detail: 'Certified professional English communication, technical writing, and presentation proficiency.',
    photo: '/images/nibm.jpeg',
  },
];

const filters = [
  { id: 'all', label: 'All', count: awards.length },
  { id: 'cert', label: 'Certifications', count: awards.filter((a) => a.type === 'cert').length },
  { id: 'award', label: 'Honours', count: awards.filter((a) => a.type === 'award').length },
];

export default function Achievements() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true });
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(awards[0].id);
  const [lightboxItem, setLightboxItem] = useState(null);

  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const filtered = filter === 'all' ? awards : awards.filter((a) => a.type === filter);
  const activeItem = filtered.find((a) => a.id === selectedId) || filtered[0];

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    const nextList = nextFilter === 'all' ? awards : awards.filter((a) => a.type === nextFilter);
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <Box
      id="awards"
      component="section"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 7, sm: 9, md: 11, lg: 13 },
        backgroundColor: '#15171B',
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
        {/* Top Editorial Header + Filter Tabs */}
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
            gap: 2.5,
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
                06 &nbsp;//&nbsp; Credentials &amp; Honours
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
              Certifications &amp; Awards
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          {/* Minimal Architectural Filter Tabs */}
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {filters.map((f) => {
              const isActive = filter === f.id;
              return (
                <Box
                  key={f.id}
                  component="button"
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  sx={{
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    px: { xs: 1.5, sm: 2 },
                    py: 0.9,
                    fontFamily: heroFont,
                    fontSize: { xs: '0.7rem', sm: '0.74rem' },
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    backgroundColor: isActive ? '#22262E' : 'transparent',
                    color: isActive ? '#F5EFE6' : '#8E95A2',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderBottom: isActive ? '2px solid #F26430' : '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.2s ease',
                    '&:hover': { color: '#F5EFE6' },
                  }}
                >
                  <span>{f.label}</span>
                  <Box
                    component="span"
                    sx={{
                      fontSize: '0.68rem',
                      color: isActive ? '#F26430' : '#5E6470',
                    }}
                  >
                    {f.count < 10 ? `0${f.count}` : f.count}
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Box>

        {/* Interactive Split Ledger + Live Credential Dossier */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55, delay: 0.1 }}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.2fr 0.8fr' },
            gap: { xs: 3, lg: 4 },
            alignItems: 'start',
          }}
        >
          {/* RIGHT (Top on Mobile/Tablet): Live Credential Dossier Preview */}
          <Box
            sx={{
              order: { xs: 1, lg: 2 },
              position: { xs: 'relative', lg: 'sticky' },
              top: { lg: '96px' },
              backgroundColor: '#1D2025',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderTop: '2px solid #F26430',
              overflow: 'hidden',
            }}
          >
            <AnimatePresence mode="wait">
              <Box
                key={activeItem.id}
                component={motion.div}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {/* Visual Plaque OR Real Photo */}
                {activeItem.photo ? (
                  <Box
                    onClick={() => setLightboxItem(activeItem)}
                    sx={{
                      position: 'relative',
                      height: { xs: '210px', sm: '260px', lg: '280px' },
                      backgroundColor: '#121417',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                      '&:hover .cred-img': { transform: 'scale(1.04)' },
                      '&:hover .cred-zoom': { borderColor: '#F26430', color: '#F26430' },
                    }}
                  >
                    <Box
                      className="cred-img"
                      component="img"
                      src={activeItem.photo}
                      alt={activeItem.title}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.88) contrast(1.04)',
                        transition: 'transform 0.45s ease',
                      }}
                    />
                    <Box
                      className="cred-zoom"
                      sx={{
                        position: 'absolute',
                        top: 14,
                        right: 14,
                        width: 34,
                        height: 34,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(21, 23, 27, 0.85)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        color: '#F5EFE6',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <OpenInFull sx={{ fontSize: '0.9rem' }} />
                    </Box>
                  </Box>
                ) : (
                  /* Engraved Matte-Black Digital Credential Plaque */
                  <Box
                    sx={{
                      position: 'relative',
                      height: { xs: '190px', sm: '230px', lg: '260px' },
                      backgroundColor: '#131519',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                      p: 3.5,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      overflow: 'hidden',
                    }}
                  >
                    {/* Subtle Corner Precision Brackets */}
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        width: 24,
                        height: 24,
                        borderTop: '2px solid rgba(242, 100, 48, 0.65)',
                        borderRight: '2px solid rgba(242, 100, 48, 0.65)',
                      }}
                    />
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        bottom: 16,
                        left: 16,
                        width: 24,
                        height: 24,
                        borderBottom: '2px solid rgba(255, 255, 255, 0.14)',
                        borderLeft: '2px solid rgba(255, 255, 255, 0.14)',
                      }}
                    />

                    {/* Giant Engraved Monogram Watermark */}
                    <Typography
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        right: 14,
                        bottom: -10,
                        fontFamily: heroFont,
                        fontWeight: 900,
                        fontSize: { xs: '4rem', sm: '5.2rem' },
                        lineHeight: 0.9,
                        letterSpacing: '-0.04em',
                        color: 'rgba(255, 255, 255, 0.035)',
                        userSelect: 'none',
                        pointerEvents: 'none',
                      }}
                    >
                      {activeItem.monogram}
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      {activeItem.type === 'cert' ? (
                        <VerifiedOutlined sx={{ color: '#F26430', fontSize: '1.2rem' }} />
                      ) : (
                        <EmojiEventsOutlined sx={{ color: '#F26430', fontSize: '1.2rem' }} />
                      )}
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: '#949AA6',
                        }}
                      >
                        Verified {activeItem.type === 'cert' ? 'Credential' : 'Recognition'}
                      </Typography>
                    </Stack>

                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: '#F26430',
                          mb: 0.6,
                        }}
                      >
                        {activeItem.org}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: { xs: '1.25rem', sm: '1.45rem' },
                          fontWeight: 800,
                          color: '#F5EFE6',
                          lineHeight: 1.2,
                          maxWidth: '90%',
                        }}
                      >
                        {activeItem.title}
                      </Typography>
                    </Box>
                  </Box>
                )}

                {/* Dossier Details Body */}
                <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.2 }}>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: '#F26430',
                      }}
                    >
                      {activeItem.category}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: '#949AA6',
                        px: 1.1,
                        py: 0.3,
                        backgroundColor: '#15171B',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      {activeItem.year}
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontWeight: 800,
                      fontSize: { xs: '1.15rem', sm: '1.3rem' },
                      color: '#F5EFE6',
                      lineHeight: 1.25,
                      mb: 0.6,
                    }}
                  >
                    {activeItem.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      color: '#8E95A2',
                      mb: 2,
                    }}
                  >
                    {activeItem.org}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.88rem',
                      lineHeight: 1.7,
                      color: '#C7CCD6',
                    }}
                  >
                    {activeItem.detail}
                  </Typography>
                </Box>
              </Box>
            </AnimatePresence>
          </Box>

          {/* LEFT (Bottom on Mobile/Tablet): Sleek Architectural Ledger Rows */}
          <Box
            sx={{
              order: { xs: 2, lg: 1 },
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {filtered.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <Box
                  key={item.id}
                  component="button"
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1200) setSelectedId(item.id);
                  }}
                  sx={{
                    cursor: 'pointer',
                    position: 'relative',
                    width: '100%',
                    textAlign: 'left',
                    px: { xs: 1.8, sm: 2.5 },
                    py: { xs: 2, sm: 2.4 },
                    border: 'none',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                    backgroundColor: isActive ? '#1D2025' : 'transparent',
                    display: 'grid',
                    gridTemplateColumns: { xs: '30px 1fr auto', sm: '42px 1fr auto auto' },
                    alignItems: 'center',
                    gap: { xs: 1.5, sm: 2.5 },
                    transition: 'background-color 0.2s ease',
                    '&:hover': {
                      backgroundColor: isActive ? '#1D2025' : 'rgba(255, 255, 255, 0.025)',
                    },
                  }}
                >
                  {/* Animated Burnt-Orange Active Rail */}
                  {isActive && (
                    <Box
                      component={motion.div}
                      layoutId="activeAwardRail"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      sx={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '3px',
                        backgroundColor: '#F26430',
                      }}
                    />
                  )}

                  {/* Index */}
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      color: isActive ? '#F26430' : '#5E6470',
                    }}
                  >
                    {item.index}
                  </Typography>

                  {/* Title & Issuer */}
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: { xs: '0.88rem', sm: '0.98rem' },
                        fontWeight: isActive ? 700 : 600,
                        color: isActive ? '#F5EFE6' : '#C7CCD6',
                        lineHeight: 1.3,
                        mb: 0.3,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: { xs: '0.74rem', sm: '0.8rem' },
                        color: '#7E8592',
                      }}
                    >
                      {item.org}
                    </Typography>
                  </Box>

                  {/* Year */}
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: { xs: '0.7rem', sm: '0.76rem' },
                      fontWeight: 600,
                      color: isActive ? '#F5EFE6' : '#6E7582',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.year}
                  </Typography>

                  {/* Arrow */}
                  <ArrowForward
                    sx={{
                      display: { xs: 'none', sm: 'block' },
                      fontSize: '1rem',
                      color: isActive ? '#F26430' : '#4A4F5A',
                      transform: isActive ? 'translateX(3px)' : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  />
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>

      {/* Lightbox Modal for Credential Photos */}
      <Dialog
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: '#181A1E',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '2px',
            backgroundImage: 'none',
            m: { xs: 1.5, sm: 3 },
          },
        }}
      >
        {lightboxItem && (
          <DialogContent sx={{ p: 0, position: 'relative' }}>
            <IconButton
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 2,
                backgroundColor: 'rgba(21, 23, 27, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '2px',
                color: '#F5EFE6',
                '&:hover': { borderColor: '#F26430', color: '#F26430' },
              }}
            >
              <Close sx={{ fontSize: '1.1rem' }} />
            </IconButton>
            <Box
              component="img"
              src={lightboxItem.photo}
              alt={lightboxItem.title}
              sx={{
                width: '100%',
                maxHeight: '78vh',
                objectFit: 'contain',
                display: 'block',
                backgroundColor: '#111317',
              }}
            />
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}
