import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  Box,
  Typography,
  Container,
  IconButton,
  Dialog,
  DialogContent,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  GitHub,
  NorthEast,
  Close,
  ArrowBack,
  ArrowForward,
  OpenInFull,
} from '@mui/icons-material';

const projects = [
  {
    id: 1,
    index: '01',
    title: 'Healy Bite',
    category: 'Full-Stack Web & E-commerce',
    meta: 'Meal-Prep Platform (Client Project)',
    shortTag: 'Client E-commerce',
    period: '2026 – Present',
    description:
      'Developed a customer-facing meal-ordering platform and admin control centre for a Colombo-based healthy meal-preparation business, including a rotating weekly menu, meal details, cart, checkout, and WhatsApp ordering. Implemented meal and order administration, server-side price and date revalidation, and secure administrator authentication.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    link: 'https://github.com/tharanijayathura/HealthyBites',
    demo: 'https://healthybites.pages.dev/',
    image: '/images/healthybpg.png',
  },
  {
    id: 2,
    index: '02',
    title: 'Jayathura LifeCare',
    category: 'Healthcare & Enterprise',
    meta: 'Smart Pharmacy Management System',
    shortTag: '60+ REST APIs',
    period: 'Oct 2025 – Jun 2026',
    description:
      'Independently developed a multi-role pharmacy platform for patients, pharmacists, administrators, delivery personnel, and super-admin users. Designed 60+ REST API endpoints and implemented JWT-based access control, prescription handling, medicine inventory, order processing, billing, refill alerts, and delivery workflows.',
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Material UI'],
    link: 'https://github.com/tharanijayathura/jayathura-lifecare',
    demo: 'https://jayathura-lifecare.vercel.app/',
    image: '/images/pharmacy.jpg',
  },
  {
    id: 3,
    index: '03',
    title: 'WorkDiary AI',
    category: 'Mobile App & Gemini AI',
    meta: 'Internship Diary Mobile App',
    shortTag: 'Gemini AI Mobile',
    period: 'Jan 2026 – Aug 2026',
    description:
      'Developed a mobile application for interns to record and manage daily internship activities, with Gemini AI integration to transform voice notes into professional work-log entries. Added PDF, Word, and Excel report exports, internship management, work-hour tracking, and progress analytics.',
    technologies: ['React Native', 'Expo', 'Expo Router', 'Next.js', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Supabase', 'Gemini API'],
    link: 'https://github.com/tharanijayathura/work-diary-ai',
    demo: 'https://lnkd.in/p/g-CuPPwj',
    image: '/images/workdaryai.png',
  },
  {
    id: 4,
    index: '04',
    title: 'Plateo',
    category: 'Full-Stack Web & Next.js',
    meta: 'Full-Stack Dining Platform',
    shortTag: 'Next.js & Postgres',
    period: '2026',
    description:
      'Designed and developed a dining platform with menu browsing, table reservations, and customer enquiries. Built backend APIs and PostgreSQL data models, plus an admin dashboard for reservation management, guest correspondence, and dining analytics.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT'],
    link: 'https://github.com/tharanijayathura/plateo',
    demo: 'https://plateo-xi.vercel.app/',
    image: '/images/plateobg.png',
  },
  {
    id: 5,
    index: '05',
    title: 'UoM Visitor Management',
    category: 'Enterprise Web System',
    meta: 'ZILLIONe Team Project (MatrixMinds)',
    shortTag: 'University System',
    period: 'Apr 2024 – May 2025',
    description:
      'Developed the admin dashboard, user registration, and management modules for a university visitor management system with the MatrixMinds team. Implemented user search, editing and deletion, user-blocking workflows, automated email notifications, and admin profile/logout functionality as an individual team contribution.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Nodemailer'],
    link: 'https://github.com/tharanijayathura',
    demo: 'https://github.com/tharanijayathura',
    image: '/images/vms_home.jpg',
  },
];

const Projects = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const sectionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState(null);

  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  // Track scroll progress through the sticky runway across all screen sizes (mobile, tablet, desktop)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const rawIdx = Math.floor(latest * projects.length);
    const clampedIdx = Math.min(projects.length - 1, Math.max(0, rawIdx));
    if (clampedIdx !== activeIndex) {
      setActiveIndex(clampedIdx);
    }
  });

  // Clicking a project tile or arrow smoothly scrolls to that step on all screen sizes
  const selectProjectIndex = (idx) => {
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetProgress = (idx + 0.15) / projects.length;
        window.scrollTo({
          top: sectionTop + scrollableDistance * Math.min(targetProgress, 0.99),
          behavior: 'smooth',
        });
        return;
      }
    }
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    const nextIdx = activeIndex === 0 ? projects.length - 1 : activeIndex - 1;
    selectProjectIndex(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = activeIndex === projects.length - 1 ? 0 : activeIndex + 1;
    selectProjectIndex(nextIdx);
  };

  const activeProject = projects[activeIndex];
  const visibleTechs = isMobile ? activeProject.technologies.slice(0, 5) : activeProject.technologies;
  const remainingTechCount = isMobile ? Math.max(0, activeProject.technologies.length - 5) : 0;

  return (
    <Box
      id="projects"
      component="section"
      ref={sectionRef}
      sx={{
        position: 'relative',
        backgroundColor: '#15171B',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        // Sticky scroll runway across mobile, tablet, and desktop
        height: {
          xs: `${projects.length * 72}vh`,
          sm: `${projects.length * 78}vh`,
          md: `${projects.length * 85}vh`,
        },
      }}
    >
      {/* Sticky Viewport Stage across all devices */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          minHeight: { xs: '100dvh', md: '100vh' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          pt: { xs: 8.5, sm: 9.5, md: 10 },
          pb: { xs: 2.5, sm: 4, md: 6 },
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
          {/* Top Editorial Header + Prev/Next Controls */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 1.5,
              mb: { xs: 2, sm: 3, md: 3.5 },
              pb: { xs: 1.5, md: 2.2 },
              borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
              position: 'relative',
            }}
          >
            {/* Scroll Progress Burnt-Orange Hairline along header divider */}
            <Box
              component={motion.div}
              style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: '-1px',
                height: '2px',
                backgroundColor: '#F26430',
              }}
            />

            <Box>
              <Stack direction="row" alignItems="center" spacing={1.2} sx={{ mb: { xs: 0.6, md: 1.2 } }}>
                <Box sx={{ width: { xs: 20, md: 32 }, height: 2, backgroundColor: '#F26430' }} />
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: { xs: '0.64rem', sm: '0.72rem' },
                    fontWeight: 800,
                    letterSpacing: { xs: '0.18em', sm: '0.24em' },
                    textTransform: 'uppercase',
                    color: '#F26430',
                  }}
                >
                  04 &nbsp;//&nbsp; Selected Works
                </Typography>
              </Stack>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: heroFont,
                  fontWeight: 800,
                  fontSize: { xs: '1.35rem', sm: '2.1rem', md: '2.6rem' },
                  letterSpacing: '-0.03em',
                  lineHeight: 1.08,
                  color: '#F5EFE6',
                }}
              >
                Featured Projects
                <Box component="span" sx={{ color: '#F26430' }}>
                  .
                </Box>
              </Typography>
            </Box>

            {/* Counter, Scroll Hint & Navigation Arrows */}
            <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 2 }}>
              <Typography
                sx={{
                  display: { xs: 'none', lg: 'block' },
                  fontFamily: heroFont,
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#6E7582',
                }}
              >
                Scroll to explore
              </Typography>

              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: { xs: '0.72rem', sm: '0.8rem' },
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  color: '#F5EFE6',
                  whiteSpace: 'nowrap',
                }}
              >
                <Box component="span" sx={{ color: '#F26430' }}>
                  {activeProject.index}
                </Box>{' '}
                <Box component="span" sx={{ color: '#5E6470' }}>
                  / 0{projects.length}
                </Box>
              </Typography>

              <Stack direction="row" spacing={0.8}>
                <IconButton
                  onClick={handlePrev}
                  aria-label="Previous project"
                  sx={{
                    width: { xs: 32, sm: 38 },
                    height: { xs: 32, sm: 38 },
                    borderRadius: '2px',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    backgroundColor: '#1D2025',
                    color: '#F5EFE6',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: '#F26430',
                      color: '#F26430',
                      backgroundColor: 'rgba(242, 100, 48, 0.08)',
                    },
                  }}
                >
                  <ArrowBack sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }} />
                </IconButton>
                <IconButton
                  onClick={handleNext}
                  aria-label="Next project"
                  sx={{
                    width: { xs: 32, sm: 38 },
                    height: { xs: 32, sm: 38 },
                    borderRadius: '2px',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    backgroundColor: '#1D2025',
                    color: '#F5EFE6',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: '#F26430',
                      color: '#F26430',
                      backgroundColor: 'rgba(242, 100, 48, 0.08)',
                    },
                  }}
                >
                  <ArrowForward sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }} />
                </IconButton>
              </Stack>
            </Stack>
          </Box>

          {/* MAIN SPOTLIGHT STAGE — Split Cinema Preview & Spec Sheet */}
          <Box
            sx={{
              backgroundColor: '#1D2025',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              mb: { xs: 1.5, sm: 2 },
              overflow: 'hidden',
            }}
          >
            <AnimatePresence mode="wait">
              <Box
                key={activeProject.id}
                component={motion.div}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', lg: '1.15fr 0.95fr' },
                  alignItems: 'stretch',
                }}
              >
                {/* LEFT: Cinematic Preview Frame */}
                <Box
                  onClick={() => setModalProject(activeProject)}
                  sx={{
                    position: 'relative',
                    minHeight: { xs: '155px', sm: '240px', md: '320px', lg: '420px' },
                    backgroundColor: '#121417',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    borderRight: { xs: 'none', lg: '1px solid rgba(255, 255, 255, 0.07)' },
                    borderBottom: { xs: '1px solid rgba(255, 255, 255, 0.07)', lg: 'none' },
                    '&:hover .stage-img': {
                      transform: 'scale(1.04)',
                      filter: 'brightness(0.95)',
                    },
                    '&:hover .expand-badge': {
                      borderColor: '#F26430',
                      color: '#F26430',
                    },
                  }}
                >
                  <Box
                    className="stage-img"
                    component="img"
                    src={activeProject.image}
                    alt={activeProject.title}
                    onError={(e) => {
                      e.target.src = '/images/image.jpg';
                    }}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'brightness(0.84) contrast(1.04)',
                      transition: 'transform 0.55s ease, filter 0.35s ease',
                    }}
                  />

                  {/* Subtle Matte Vignette */}
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(18, 20, 23, 0.45) 0%, rgba(18, 20, 23, 0.08) 45%, rgba(18, 20, 23, 0.72) 100%)',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Top Overlay Row */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{
                      position: 'absolute',
                      top: { xs: 10, sm: 18 },
                      left: { xs: 10, sm: 18 },
                      right: { xs: 10, sm: 18 },
                      zIndex: 2,
                    }}
                  >
                    <Box
                      sx={{
                        px: { xs: 1.1, sm: 1.5 },
                        py: { xs: 0.4, sm: 0.55 },
                        backgroundColor: 'rgba(21, 23, 27, 0.88)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderLeft: '2px solid #F26430',
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: { xs: '0.62rem', sm: '0.68rem' },
                          fontWeight: 700,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: '#F5EFE6',
                        }}
                      >
                        {activeProject.index} &nbsp;/&nbsp; {activeProject.shortTag}
                      </Typography>
                    </Box>

                    <Box
                      className="expand-badge"
                      sx={{
                        width: { xs: 30, sm: 36 },
                        height: { xs: 30, sm: 36 },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(21, 23, 27, 0.85)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        color: '#F5EFE6',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <OpenInFull sx={{ fontSize: { xs: '0.82rem', sm: '0.95rem' } }} />
                    </Box>
                  </Stack>

                  {/* Bottom-Left Period Tag */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: { xs: 10, sm: 18 },
                      left: { xs: 10, sm: 18 },
                      zIndex: 2,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: { xs: '0.64rem', sm: '0.72rem' },
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'rgba(245, 239, 230, 0.85)',
                      }}
                    >
                      {activeProject.period}
                    </Typography>
                  </Box>
                </Box>

                {/* RIGHT: Editorial Spec Sheet */}
                <Box
                  sx={{
                    p: { xs: 2, sm: 3, md: 3.8, lg: 4.2 },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: { xs: 1.8, sm: 2.4 },
                    position: 'relative',
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: { xs: '0.62rem', sm: '0.68rem' },
                        fontWeight: 700,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: '#F26430',
                        mb: 0.5,
                      }}
                    >
                      {activeProject.category}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontWeight: 800,
                        fontSize: { xs: '1.22rem', sm: '1.65rem', md: '1.95rem' },
                        lineHeight: 1.15,
                        letterSpacing: '-0.025em',
                        color: '#F5EFE6',
                        mb: 0.4,
                      }}
                    >
                      {activeProject.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: { xs: '0.76rem', sm: '0.82rem' },
                        fontWeight: 600,
                        color: '#8E95A2',
                        mb: { xs: 1.2, sm: 2 },
                      }}
                    >
                      {activeProject.meta}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: { xs: '0.8rem', sm: '0.9rem' },
                        lineHeight: { xs: 1.55, sm: 1.68 },
                        color: '#C7CCD6',
                        mb: { xs: 1.6, sm: 2.4 },
                        display: { xs: '-webkit-box', md: 'block' },
                        WebkitLineClamp: { xs: 3, sm: 4 },
                        WebkitBoxOrient: 'vertical',
                        overflow: { xs: 'hidden', md: 'visible' },
                      }}
                    >
                      {activeProject.description}
                    </Typography>

                    {/* Stack Tags */}
                    <Box>
                      <Typography
                        sx={{
                          display: { xs: 'none', sm: 'block' },
                          fontFamily: heroFont,
                          fontSize: '0.64rem',
                          fontWeight: 700,
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: '#6E7582',
                          mb: 1,
                        }}
                      >
                        Architecture &amp; Stack
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 0.6, sm: 0.75 } }}>
                        {visibleTechs.map((tech) => (
                          <Box
                            key={tech}
                            sx={{
                              px: { xs: 0.9, sm: 1.2 },
                              py: { xs: 0.3, sm: 0.4 },
                              backgroundColor: '#15171B',
                              border: '1px solid rgba(255, 255, 255, 0.08)',
                              color: '#D1D5DB',
                              fontFamily: heroFont,
                              fontSize: { xs: '0.66rem', sm: '0.72rem' },
                              fontWeight: 600,
                            }}
                          >
                            {tech}
                          </Box>
                        ))}
                        {remainingTechCount > 0 && (
                          <Box
                            component="button"
                            type="button"
                            onClick={() => setModalProject(activeProject)}
                            sx={{
                              cursor: 'pointer',
                              px: 0.9,
                              py: 0.3,
                              backgroundColor: 'rgba(242, 100, 48, 0.12)',
                              border: '1px solid rgba(242, 100, 48, 0.35)',
                              color: '#F26430',
                              fontFamily: heroFont,
                              fontSize: '0.66rem',
                              fontWeight: 700,
                            }}
                          >
                            +{remainingTechCount} more
                          </Box>
                        )}
                      </Box>
                    </Box>
                  </Box>

                  {/* Action Links Footer (Side-by-side even on Mobile!) */}
                  <Stack
                    direction="row"
                    spacing={{ xs: 1, sm: 1.4 }}
                    sx={{ pt: { xs: 1.5, sm: 2 }, borderTop: '1px solid rgba(255, 255, 255, 0.07)' }}
                  >
                    <Box
                      component="a"
                      href={activeProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        flex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 0.8,
                        px: { xs: 1.2, sm: 2.2 },
                        py: { xs: 0.95, sm: 1.15 },
                        backgroundColor: '#F26430',
                        color: '#FFFFFF',
                        textDecoration: 'none',
                        fontFamily: heroFont,
                        fontSize: { xs: '0.68rem', sm: '0.74rem' },
                        fontWeight: 700,
                        letterSpacing: { xs: '0.1em', sm: '0.14em' },
                        textTransform: 'uppercase',
                        transition: 'all 0.22s ease',
                        '&:hover': {
                          backgroundColor: '#D94E1F',
                        },
                      }}
                    >
                      <span>Live Demo</span>
                      <NorthEast sx={{ fontSize: '0.88rem' }} />
                    </Box>

                    <Box
                      component="a"
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        flex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 0.8,
                        px: { xs: 1.2, sm: 2.2 },
                        py: { xs: 0.95, sm: 1.15 },
                        backgroundColor: '#15171B',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        color: '#F5EFE6',
                        textDecoration: 'none',
                        fontFamily: heroFont,
                        fontSize: { xs: '0.68rem', sm: '0.74rem' },
                        fontWeight: 700,
                        letterSpacing: { xs: '0.1em', sm: '0.14em' },
                        textTransform: 'uppercase',
                        transition: 'all 0.22s ease',
                        '&:hover': {
                          borderColor: '#F26430',
                          color: '#F26430',
                        },
                      }}
                    >
                      <GitHub sx={{ fontSize: '0.92rem' }} />
                      <span>Repository</span>
                    </Box>
                  </Stack>
                </Box>
              </Box>
            </AnimatePresence>
          </Box>

          {/* INTERACTIVE PROJECT INDEX STRIP (Compact 5-Step Bar on Mobile, Full Titled Strip on Tablet/Desktop) */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: { xs: 0.8, sm: 1.2, md: 1.4 },
            }}
          >
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Box
                  key={project.id}
                  component="button"
                  type="button"
                  onClick={() => selectProjectIndex(idx)}
                  aria-label={`View project ${project.index}: ${project.title}`}
                  sx={{
                    cursor: 'pointer',
                    position: 'relative',
                    textAlign: { xs: 'center', sm: 'left' },
                    p: { xs: 1.1, sm: 1.6, md: 2 },
                    backgroundColor: isActive ? '#22262E' : '#1A1C21',
                    border: isActive
                      ? '1px solid rgba(242, 100, 48, 0.45)'
                      : '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: { xs: 'center', sm: 'flex-start' },
                    gap: { xs: 0.4, sm: 1 },
                    transition: 'all 0.22s ease',
                    '&:hover': {
                      backgroundColor: '#22262E',
                      borderColor: isActive ? '#F26430' : 'rgba(255, 255, 255, 0.16)',
                    },
                  }}
                >
                  {isActive && (
                    <Box
                      component={motion.div}
                      layoutId="activeProjectRail"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '2px',
                        backgroundColor: '#F26430',
                      }}
                    />
                  )}

                  <Stack
                    direction="row"
                    justifyContent={{ xs: 'center', sm: 'space-between' }}
                    alignItems="center"
                    sx={{ width: '100%' }}
                  >
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: { xs: '0.72rem', sm: '0.7rem' },
                        fontWeight: 800,
                        letterSpacing: '0.12em',
                        color: isActive ? '#F26430' : '#5E6470',
                      }}
                    >
                      {project.index}
                    </Typography>
                    <Typography
                      sx={{
                        display: { xs: 'none', lg: 'block' },
                        fontFamily: heroFont,
                        fontSize: '0.62rem',
                        fontWeight: 600,
                        color: '#6E7582',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {project.shortTag}
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      display: { xs: 'none', sm: 'block' },
                      fontFamily: heroFont,
                      fontSize: { sm: '0.76rem', md: '0.86rem' },
                      fontWeight: 700,
                      color: isActive ? '#F5EFE6' : '#949AA6',
                      lineHeight: 1.25,
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {project.title}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* Matte-Black Expanded Case Study Modal */}
      <Dialog
        open={Boolean(modalProject)}
        onClose={() => setModalProject(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: '#181A1E',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '2px',
            backgroundImage: 'none',
            m: { xs: 1.5, sm: 3 },
          },
        }}
      >
        {modalProject && (
          <DialogContent sx={{ p: 0 }}>
            <Box sx={{ position: 'relative' }}>
              <Box
                component="img"
                src={modalProject.image}
                alt={modalProject.title}
                onError={(e) => {
                  e.target.src = '/images/image.jpg';
                }}
                sx={{
                  width: '100%',
                  maxHeight: { xs: '240px', sm: '380px' },
                  objectFit: 'cover',
                  display: 'block',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              />
              <IconButton
                onClick={() => setModalProject(null)}
                aria-label="Close modal"
                sx={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  backgroundColor: 'rgba(21, 23, 27, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: '2px',
                  color: '#F5EFE6',
                  '&:hover': { borderColor: '#F26430', color: '#F26430' },
                }}
              >
                <Close sx={{ fontSize: '1.1rem' }} />
              </IconButton>
            </Box>

            <Box sx={{ p: { xs: 2.5, sm: 4 } }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#F26430',
                  }}
                >
                  {modalProject.category}
                </Typography>
                <Typography sx={{ fontFamily: heroFont, fontSize: '0.76rem', color: '#8E95A2' }}>
                  {modalProject.period}
                </Typography>
              </Stack>

              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontWeight: 800,
                  fontSize: { xs: '1.4rem', sm: '1.8rem' },
                  color: '#F5EFE6',
                  mb: 1.5,
                }}
              >
                {modalProject.title}
              </Typography>

              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.92rem',
                  lineHeight: 1.75,
                  color: '#C7CCD6',
                  mb: 3,
                }}
              >
                {modalProject.description}
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 3 }}>
                {modalProject.technologies.map((tech) => (
                  <Box
                    key={tech}
                    sx={{
                      px: 1.3,
                      py: 0.45,
                      backgroundColor: '#212429',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#E5E7EB',
                      fontFamily: heroFont,
                      fontSize: '0.74rem',
                      fontWeight: 600,
                    }}
                  >
                    {tech}
                  </Box>
                ))}
              </Box>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Box
                  component="a"
                  href={modalProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                    py: 1.25,
                    backgroundColor: '#F26430',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    fontFamily: heroFont,
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    '&:hover': { backgroundColor: '#D94E1F' },
                  }}
                >
                  <span>Open Live Demo</span>
                  <NorthEast sx={{ fontSize: '0.95rem' }} />
                </Box>

                <Box
                  component="a"
                  href={modalProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                    py: 1.25,
                    backgroundColor: '#212429',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    color: '#F5EFE6',
                    textDecoration: 'none',
                    fontFamily: heroFont,
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    '&:hover': { borderColor: '#F26430', color: '#F26430' },
                  }}
                >
                  <GitHub sx={{ fontSize: '0.98rem' }} />
                  <span>View Repository</span>
                </Box>
              </Stack>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
};

export default Projects;
