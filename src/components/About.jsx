import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Box, Typography, Container, Stack } from '@mui/material';
import {
  NorthEast,
  DescriptionOutlined,
  SchoolOutlined,
  EmojiEventsOutlined,
  TranslateOutlined,
} from '@mui/icons-material';

const CV_PATH = '/images/Tharani_Jayathura_Software_Engineer_CV.pdf';

const focusAreas = [
  {
    id: 'fullstack',
    index: '01',
    label: 'Full-Stack & Mobile',
    headline: 'Web & Mobile Product Engineering',
    summary:
      'Built an independent multi-role pharmacy platform (Jayathura LifeCare), a live Colombo client meal-ordering e-commerce platform (Healy Bite), and an AI-enabled internship diary mobile app (WorkDiary AI).',
    tools: ['React', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'Tailwind CSS', 'Material UI'],
  },
  {
    id: 'backend',
    index: '02',
    label: 'Backend & APIs',
    headline: 'Scalable APIs & Reliable Data Systems',
    summary:
      'Designed 60+ REST API endpoints with JWT/RBAC access control, server-side price & date revalidation, automated email workflows, and relational/NoSQL data modeling.',
    tools: ['Node.js', 'Express.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'Prisma', 'Drizzle', 'Supabase'],
  },
  {
    id: 'security',
    index: '03',
    label: 'Cybersecurity',
    headline: 'Vulnerability Assessment & SOC Operations',
    summary:
      'Completed a 6-month internship at AION Cyber Security (Feb – Aug 2026): host & web app vulnerability scanning, Windows/Linux lab hardening, SIEM log analysis, and Carbon Black alert triage.',
    tools: ['Nmap', 'Nessus', 'Qualys', 'OpenVAS', 'Burp Suite Pro', 'OWASP ZAP', 'VMware Carbon Black'],
  },
];

const cvHighlights = [
  { label: 'REST APIs Engineered', value: '60+' },
  { label: 'Selected Projects', value: '05' },
  { label: 'Cyber Internship', value: '6 Mo' },
  { label: 'Certifications', value: '05' },
];

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const [activeTab, setActiveTab] = useState('fullstack');
  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const currentFocus = focusAreas.find((f) => f.id === activeTab) || focusAreas[0];

  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <Box
      id="about"
      component="section"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 6, sm: 8, md: 11, lg: 13 },
        backgroundColor: '#15171B',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural matte ambient glow in top-right */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: '-120px',
          right: '-120px',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(242, 100, 48, 0.09) 0%, transparent 68%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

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
        {/* 1. DRAMATIC EDITORIAL STATEMENT HEADER */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55 }}
          sx={{ mb: { xs: 5, md: 7 } }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            justifyContent="space-between"
            spacing={2}
            sx={{ mb: 3 }}
          >
            <Stack direction="row" alignItems="center" spacing={1.5}>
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
                01 &nbsp;//&nbsp; About Me
              </Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1.2}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: '#F26430',
                  boxShadow: '0 0 12px rgba(242, 100, 48, 0.8)',
                }}
              />
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#A1A7B3',
                }}
              >
                Sri Lanka &bull; Seeking Software Engineering Roles
              </Typography>
            </Stack>
          </Stack>

          <Typography
            variant="h2"
            sx={{
              fontFamily: heroFont,
              fontWeight: 700,
              fontSize: { xs: '1.35rem', sm: '1.75rem', md: '2.15rem', lg: '2.45rem' },
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              color: '#F5EFE6',
              maxWidth: '820px',
            }}
          >
            Full-stack engineer building scalable web &amp; mobile apps, resilient backend APIs, and{' '}
            <Box component="span" sx={{ color: '#8E95A2' }}>
              security-hardened systems
            </Box>
            <Box component="span" sx={{ color: '#F26430' }}>
              .
            </Box>
          </Typography>
        </Box>

        {/* 2. HIGH-CONTRAST BENTO EDITORIAL GRID */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.25fr 0.75fr' },
            gap: 3,
            mb: 3,
          }}
        >
          {/* LEFT: Narrative Bio + Interactive Focus Switcher */}
          <Box
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.1 }}
            sx={{
              backgroundColor: '#1D2025',
              border: '1px solid rgba(255, 255, 255, 0.07)',
              p: { xs: 3, sm: 4, md: 4.5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 4,
            }}
          >
            {/* CV Professional Profile Copy */}
            <Box>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#6E7582',
                  mb: 1.5,
                }}
              >
                Professional Profile
              </Typography>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: { xs: '0.96rem', md: '1.05rem' },
                  lineHeight: 1.78,
                  color: '#C7CCD6',
                }}
              >
                Final-year <Box component="span" sx={{ color: '#F5EFE6', fontWeight: 700 }}>BSc (Hons) Information Technology &amp; Management</Box> undergraduate at the{' '}
                <Box component="span" sx={{ color: '#F5EFE6', fontWeight: 700 }}>University of Moratuwa</Box> with hands-on experience shipping full-stack web and mobile applications. Developed an independent multi-role pharmacy platform, a client meal-ordering platform, and an AI-enabled internship diary mobile application — backed by a six-month cybersecurity internship at{' '}
                <Box component="span" sx={{ color: '#F5EFE6', fontWeight: 700 }}>AION Cyber Security</Box>.
              </Typography>
            </Box>

            {/* Interactive Domain Tabs */}
            <Box>
              <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
                useFlexGap
                sx={{
                  mb: 2.5,
                  pb: 2,
                  borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                }}
              >
                {focusAreas.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <Box
                      key={tab.id}
                      component="button"
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      sx={{
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: { xs: 0.7, sm: 1 },
                        px: { xs: 1.4, sm: 2 },
                        py: { xs: 0.8, sm: 1 },
                        fontFamily: heroFont,
                        fontSize: { xs: '0.68rem', sm: '0.76rem' },
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        backgroundColor: isActive ? '#262A31' : '#15171B',
                        color: isActive ? '#F5EFE6' : '#8E95A2',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderBottom: isActive
                          ? '2px solid #F26430'
                          : '1px solid rgba(255, 255, 255, 0.08)',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          borderColor: 'rgba(255, 255, 255, 0.16)',
                          borderBottomColor: '#F26430',
                          color: '#F5EFE6',
                        },
                      }}
                    >
                      <span style={{ color: isActive ? '#F26430' : '#6E7582' }}>{tab.index}</span>
                      <span>{tab.label}</span>
                    </Box>
                  );
                })}
              </Stack>

              {/* Active Focus Content */}
              <Box
                key={currentFocus.id}
                component={motion.div}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: { xs: '1.08rem', md: '1.2rem' },
                    fontWeight: 700,
                    color: '#F5EFE6',
                    mb: 1,
                    letterSpacing: '-0.015em',
                  }}
                >
                  {currentFocus.headline}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.88rem',
                    lineHeight: 1.68,
                    color: '#949AA6',
                    mb: 2.2,
                  }}
                >
                  {currentFocus.summary}
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.9 }}>
                  {currentFocus.tools.map((tool) => (
                    <Box
                      key={tool}
                      sx={{
                        px: 1.4,
                        py: 0.5,
                        backgroundColor: '#15171B',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: '#E5E7EB',
                        fontFamily: heroFont,
                        fontSize: '0.74rem',
                        fontWeight: 600,
                      }}
                    >
                      {tool}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>

          {/* RIGHT COLUMN: Matte Education Card + Snapshot Card (2-col on tablet, stacked on mobile & desktop) */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr' },
              gap: 3,
            }}
          >
            {/* Matte Education Card (subtle orange hairline accent, normal GPA text) */}
            <Box
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              transition={{ duration: 0.55, delay: 0.16 }}
              sx={{
                backgroundColor: '#1D2025',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                borderTop: '2px solid #F26430',
                p: { xs: 3, sm: 3.5, md: 4 },
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 2.2,
              }}
            >
              {/* Subtle dark watermark inside card */}
              <Typography
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  right: '-8px',
                  bottom: '-22px',
                  fontFamily: heroFont,
                  fontWeight: 900,
                  fontSize: '7rem',
                  lineHeight: 1,
                  color: 'rgba(255, 255, 255, 0.025)',
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              >
                UoM
              </Typography>

              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" alignItems="center" spacing={1}>
                  <SchoolOutlined sx={{ fontSize: '1.1rem', color: '#F26430' }} />
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#8E95A2',
                    }}
                  >
                    Education
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    px: 1.2,
                    py: 0.35,
                    backgroundColor: '#15171B',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: '#C7CCD6',
                  }}
                >
                  2023 – Present
                </Typography>
              </Stack>

              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: { xs: '1.15rem', md: '1.28rem' },
                    fontWeight: 700,
                    lineHeight: 1.25,
                    letterSpacing: '-0.02em',
                    color: '#F5EFE6',
                    mb: 0.8,
                  }}
                >
                  BSc (Hons) in Information Technology &amp; Management
                </Typography>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.88rem',
                    color: '#949AA6',
                    mb: 0.6,
                  }}
                >
                  University of Moratuwa, Sri Lanka
                </Typography>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.82rem',
                    color: '#6E7582',
                  }}
                >
                  Cumulative GPA: 3.10 / 4.00 &nbsp;&bull;&nbsp; Expected Graduation: 2027
                </Typography>
              </Box>
            </Box>

            {/* Dark Matte Quick Facts Card (Achievements + Languages + CV) */}
            <Box
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              transition={{ duration: 0.55, delay: 0.22 }}
              sx={{
                flex: 1,
                backgroundColor: '#1D2025',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                p: { xs: 3, sm: 3.5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 2.5,
              }}
            >
              <Stack spacing={2.2}>
                {/* Achievements Row */}
                <Stack direction="row" spacing={1.8} alignItems="flex-start">
                  <EmojiEventsOutlined sx={{ color: '#F26430', fontSize: '1.2rem', mt: 0.2 }} />
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: '#6E7582',
                        mb: 0.4,
                      }}
                    >
                      Achievements &amp; Leadership
                    </Typography>
                    <Typography sx={{ fontFamily: heroFont, fontSize: '0.86rem', color: '#E5E7EB', lineHeight: 1.55 }}>
                      2&times; SLUG Elle Colours Award (2023, 2025) &bull; FIT SIXES 2K25 Champions &amp; Player of the Series &bull; IEEE Student Member
                    </Typography>
                  </Box>
                </Stack>

                {/* Languages Row */}
                <Stack direction="row" spacing={1.8} alignItems="flex-start">
                  <TranslateOutlined sx={{ color: '#F26430', fontSize: '1.2rem', mt: 0.2 }} />
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: '#6E7582',
                        mb: 0.4,
                      }}
                    >
                      Languages
                    </Typography>
                    <Typography sx={{ fontFamily: heroFont, fontSize: '0.86rem', color: '#E5E7EB' }}>
                      English (Fluent) &nbsp;&bull;&nbsp; Sinhala (Fluent)
                    </Typography>
                  </Box>
                </Stack>
              </Stack>

              {/* Direct CV Download Row */}
              <Box
                component="a"
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  mt: 0.5,
                  pt: 2,
                  borderTop: '1px solid rgba(255, 255, 255, 0.07)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  color: '#F5EFE6',
                  transition: 'color 0.2s ease',
                  '&:hover': {
                    color: '#F26430',
                    '& .cv-arrow': { transform: 'translate(3px, -3px)' },
                  },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1.2}>
                  <DescriptionOutlined sx={{ fontSize: '1.05rem', color: '#F26430' }} />
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Read Full CV (PDF)
                  </Typography>
                </Stack>
                <NorthEast className="cv-arrow" sx={{ fontSize: '1rem', transition: 'transform 0.2s ease' }} />
              </Box>
            </Box>
          </Box>
        </Box>

        {/* 3. SLEEK FULL-WIDTH MATTE METRICS RIBBON */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55, delay: 0.26 }}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            backgroundColor: '#1D2025',
            border: '1px solid rgba(255, 255, 255, 0.07)',
          }}
        >
          {cvHighlights.map((stat, idx) => (
            <Box
              key={stat.label}
              sx={{
                p: { xs: 2.5, sm: 3.2 },
                borderRight: {
                  xs: idx % 2 === 0 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                  md: idx < cvHighlights.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                },
                borderBottom: {
                  xs: idx < 2 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                  md: 'none',
                },
                transition: 'background-color 0.25s ease',
                '&:hover': {
                  backgroundColor: 'rgba(242, 100, 48, 0.05)',
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontWeight: 900,
                  fontSize: { xs: '2rem', sm: '2.5rem' },
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                  color: '#F5EFE6',
                  mb: 0.8,
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#8E95A2',
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default About;
