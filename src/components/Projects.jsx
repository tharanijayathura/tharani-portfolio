import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Box, Typography, Container, Chip,
  IconButton, useTheme, Dialog,
  DialogContent, Stack, Button
} from '@mui/material';
import { GitHub, OpenInNew, ArrowOutward, Close } from '@mui/icons-material';

const projects = [
  {
    title: "Lost and Found Hub",
    meta: "Mobile Application",
    description: "A community-driven React Native mobile application designed to help people recover lost items and return found items to their owners. Features include real-time push notifications, geolocation-based item matching, category filters, and an integrated secure messaging module for users to connect directly.",
    technologies: ["React Native", "Expo", "Firebase", "AsyncStorage", "React Navigation", "Geolocation API"],
    link: "https://github.com/tharanijayathura/lost-and-found-hub",
    demo: "https://github.com/tharanijayathura/lost-and-found-hub",
    image: "/images/mobile app.webp",
  },
  {
    title: "Visitor Management System",
    meta: "Web Application",
    description: "A secure, role-based Visitor Management System designed to streamline campus guest visits at the University of Moratuwa. Built with a full MERN stack, the application includes host pre-registration, automated approval notifications, secure QR check-in/out for security guards, and live dashboard analytics for university admin.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT Authentication", "QR Code Generator"],
    link: "https://github.com/ThisaraJayasooriya/UoM-VMS-frontend.git",
    demo: "https://lnkd.in/gVxRae8T",
    image: "/images/vms_home.jpg",
  },
  {
    title: "Jayathura LifeCare",
    meta: "Web Application",
    description: "A digital pharmacy service platform for prescription uploads, medicine ordering, and delivery tracking. Features a pharmacist verification portal, automated inventory logging, prescription billing systems, and client notification reminders.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary", "REST APIs", "SMS APIs"],
    link: "https://github.com/tharanijayathura/jayathura-lifecare",
    demo: "https://github.com/tharanijayathura/jayathura-lifecare",
    image: "/images/pharmacy.jpg",
  },
  {
    title: "Work Diary AI (Web)",
    meta: "Web Application",
    description: "An AI-powered work diary log and productivity web dashboard. It automatically tracks daily task logs, summarizes developer accomplishments using OpenAI GPT models, logs feature coding hours, and exports weekly reports for review.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI API", "Chart.js", "Tailwind CSS"],
    link: "https://github.com/tharanijayathura/work-diary-ai",
    demo: "https://github.com/tharanijayathura/work-diary-ai",
    image: "/images/kitchen.jpg",
  },
  {
    title: "Work Diary AI (Mobile)",
    meta: "Mobile Application",
    description: "The mobile companion application for the Work Diary AI platform. Allows users to voice-log daily tasks, register task progress while offline, capture work snapshots on the go, and view real-time productivity statistics.",
    technologies: ["React Native", "Expo", "Firebase", "Web Speech API", "AsyncStorage", "Vector Icons"],
    link: "https://github.com/tharanijayathura/work-diary-ai",
    demo: "https://github.com/tharanijayathura/work-diary-ai",
    image: "/images/mobile app.webp",
  },
  {
    title: "Skills & Resource Management",
    meta: "Web Application",
    description: "An enterprise resource planning and skills tracking system designed to optimize project staff allocation. Features staff competence grids, utilization analysis dashboard trackers, and smart matching algorithms pairing developer skills with project needs.",
    technologies: ["React.js", "Vite", "Node.js", "Express.js", "MySQL", "JWT", "REST APIs"],
    link: "https://github.com/tharanijayathura/Skills-and-Resource-Management-System",
    demo: "https://github.com/tharanijayathura/Skills-and-Resource-Management-System",
    image: "/images/image.jpg",
  },
  {
    title: "GameStore Web App",
    meta: "Web Application",
    description: "A Blazor-based games collection manager with full CRUD functionalities. Includes game search queries, category sorting, wishlists, ratings management, and a highly responsive Bootstrap user interface.",
    technologies: ["Blazor", ".NET 9.0", "C#", "Bootstrap", "Entity Framework Core"],
    link: "https://github.com/tharanijayathura/GameStore-Blazor",
    demo: "https://github.com/tharanijayathura/GameStore-Blazor",
    image: "/images/gamestore.png",
  },
  {
    title: "Country Picker",
    meta: "Mobile Component",
    description: "A lightweight, searchable country selector component built for React Native applications. Offers flag assets, fast filtering, custom responsive UI styling, support for international dial codes, and smooth keyboard list sorting.",
    technologies: ["React Native", "TypeScript", "Expo", "Tailwind CSS"],
    link: "https://github.com/tharanijayathura/Country_Picker",
    demo: "https://github.com/tharanijayathura/Country_Picker",
    image: "/images/mobile app.webp",
  },
  {
    title: "Pacman",
    meta: "Java Game",
    description: "A retro Pac-Man game replica built from scratch using Java. Leverages object-oriented design patterns, custom canvas map drawings, sound clips, game loop timers, and distinct pathfinding behaviors for ghost characters (Chase, Scatter, Frightened).",
    technologies: ["Java", "Swing", "AWT", "OOP Design Patterns", "Game Loops"],
    link: "https://github.com/tharanijayathura/packman",
    demo: "https://github.com/tharanijayathura/packman",
    image: "/images/gamestore.png",
  }
];

const CARD_HEIGHT = 260;

const Projects = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [selectedProject, setSelectedProject] = useState(null);

  const accent = isDark ? '#64ffda' : '#1976d2';

  const headingStyle = {
    background: isDark ? 'linear-gradient(90deg, #64ffda, #3b82f6)' : 'none',
    WebkitBackgroundClip: isDark ? 'text' : 'initial',
    WebkitTextFillColor: isDark ? 'transparent' : 'initial',
    color: isDark ? 'transparent' : '#000000',
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <Box
      id="projects"
      ref={ref}
      sx={{
        py: { xs: 8, md: 14 },
        background: isDark ? '#0a192f' : '#f8fafc',
        transition: 'background 0.3s ease',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">

        {/* ── Section Heading ── */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55 }}
          sx={{ mb: { xs: 6, md: 9 } }}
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
            Featured Projects
          </Typography>
          <Box sx={{
            width: 56, height: 4, borderRadius: 2,
            background: isDark
              ? 'linear-gradient(90deg,#64ffda,#1976d2)'
              : 'linear-gradient(90deg,#1976d2,#64ffda)',
          }} />
        </Box>

        {/* ── Card Grid ── */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: { xs: 3, md: 4 },
          }}
        >
          {projects.map((project, index) => (
            <Box
              key={index}
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              transition={{ delay: index * 0.07, duration: 0.55 }}
              onClick={() => setSelectedProject(project)}
              sx={{
                height: `${CARD_HEIGHT}px`,
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
                flexShrink: 0,

                /* card border */
                border: isDark
                  ? '1px solid rgba(100,255,218,0.08)'
                  : '1px solid rgba(0,0,0,0.06)',

                boxShadow: isDark
                  ? '0 4px 24px rgba(0,0,0,0.3)'
                  : '0 4px 24px rgba(0,0,0,0.06)',

                /* hover state managed via CSS class trick */
                '&:hover .card-img': {
                  transform: 'scale(1.06)',
                },
                '&:hover .card-overlay': {
                  opacity: 1,
                },
                '&:hover .card-arrow': {
                  opacity: 1,
                  transform: 'scale(1) rotate(0deg)',
                },
                '&:hover .card-footer': {
                  transform: 'translateY(0)',
                  opacity: 1,
                },
                transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                '&:hover': {
                  boxShadow: isDark
                    ? '0 16px 48px rgba(0,0,0,0.5)'
                    : '0 16px 48px rgba(0,0,0,0.12)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              {/* ── Full-bleed background image ── */}
              <Box
                className="card-img"
                component="img"
                src={project.image}
                alt={project.title}
                onError={(e) => { e.target.src = '/images/image.png'; }}
                sx={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.55s cubic-bezier(0.25,1,0.5,1)',
                }}
              />

              {/* ── Permanent gradient overlay (bottom fade for text legibility) ── */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 50%, transparent 100%)',
                  zIndex: 1,
                }}
              />

              {/* ── Hover overlay ── */}
              <Box
                className="card-overlay"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: isDark
                    ? 'rgba(10,25,47,0.55)'
                    : 'rgba(0,0,0,0.35)',
                  backdropFilter: 'blur(2px)',
                  opacity: 0,
                  transition: 'opacity 0.35s ease',
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Arrow button */}
                <Box
                  className="card-arrow"
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.12)',
                    border: '1.5px solid rgba(255,255,255,0.35)',
                    backdropFilter: 'blur(8px)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transform: 'scale(0.7) rotate(-15deg)',
                    transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                  }}
                >
                  <ArrowOutward sx={{ fontSize: '1.3rem' }} />
                </Box>
              </Box>

              {/* ── Static bottom info bar ── */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  zIndex: 3,
                  p: 2,
                }}
              >
                {/* Meta badge */}
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    px: 1.2,
                    py: 0.3,
                    mb: 0.75,
                    borderRadius: '5px',
                    background: isDark
                      ? 'rgba(100,255,218,0.12)'
                      : 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(6px)',
                    border: isDark
                      ? '1px solid rgba(100,255,218,0.2)'
                      : '1px solid rgba(255,255,255,0.3)',
                  }}
                >
                  <Typography sx={{
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: isDark ? '#64ffda' : '#ffffff',
                  }}>
                    {project.meta}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: '0.9rem', md: '0.95rem' },
                    color: '#ffffff',
                    lineHeight: 1.3,
                    textShadow: '0 1px 8px rgba(0,0,0,0.4)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {project.title}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>

      {/* ── Project Details Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <Dialog
            open={Boolean(selectedProject)}
            onClose={() => setSelectedProject(null)}
            scroll="body"
            maxWidth="md"
            fullWidth
            PaperProps={{
              sx: {
                background: isDark
                  ? 'rgba(8, 20, 40, 0.95)'
                  : 'rgba(255,255,255,0.97)',
                backdropFilter: 'blur(30px)',
                WebkitBackdropFilter: 'blur(30px)',
                border: isDark
                  ? '1px solid rgba(100,255,218,0.12)'
                  : '1px solid rgba(0,0,0,0.07)',
                borderRadius: '28px',
                boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
                overflow: 'hidden',
                m: { xs: 1.5, sm: 3 },
              }
            }}
            slotProps={{
              backdrop: {
                sx: {
                  backdropFilter: 'blur(8px)',
                  background: 'rgba(0,0,0,0.6)',
                }
              }
            }}
          >
            {/* Close button */}
            <IconButton
              onClick={() => setSelectedProject(null)}
              sx={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 20,
                backgroundColor: isDark
                  ? 'rgba(17,34,64,0.9)'
                  : 'rgba(240,240,240,0.9)',
                backdropFilter: 'blur(8px)',
                color: isDark ? '#64ffda' : '#374151',
                width: 38,
                height: 38,
                '&:hover': {
                  backgroundColor: isDark
                    ? 'rgba(100,255,218,0.15)'
                    : 'rgba(0,0,0,0.1)',
                  transform: 'rotate(90deg)',
                },
                transition: 'all 0.25s ease',
              }}
            >
              <Close fontSize="small" />
            </IconButton>

            <DialogContent sx={{ p: 0 }}>
              {/* Hero image */}
              <Box
                sx={{
                  width: '100%',
                  height: { xs: 200, sm: 300, md: 340 },
                  position: 'relative',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                <Box
                  component="img"
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  onError={(e) => { e.target.src = '/images/image.png'; }}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                {/* Gradient at bottom of image */}
                <Box sx={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  height: '50%',
                  background: isDark
                    ? 'linear-gradient(to top, rgba(8,20,40,1), transparent)'
                    : 'linear-gradient(to top, rgba(255,255,255,1), transparent)',
                }} />
              </Box>

              {/* Content */}
              <Box sx={{ px: { xs: 3, md: 5 }, pt: 1, pb: { xs: 3, md: 5 } }}>
                {/* Meta label */}
                <Typography sx={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: accent,
                  mb: 1,
                }}>
                  {selectedProject.meta}
                </Typography>

                {/* Title */}
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: '1.6rem', md: '2rem' },
                    color: isDark ? '#e2e8f0' : '#0f172a',
                    mb: 2.5,
                    lineHeight: 1.2,
                  }}
                >
                  {selectedProject.title}
                </Typography>

                {/* Divider */}
                <Box sx={{
                  height: 1,
                  background: isDark
                    ? 'rgba(100,255,218,0.08)'
                    : 'rgba(0,0,0,0.06)',
                  mb: 2.5,
                }} />

                {/* Description */}
                <Typography
                  sx={{
                    color: isDark ? '#94a3b8' : '#475569',
                    lineHeight: 1.8,
                    fontSize: { xs: '0.92rem', md: '0.98rem' },
                    mb: 3.5,
                    textAlign: 'justify',
                  }}
                >
                  {selectedProject.description}
                </Typography>

                {/* Tech stack */}
                <Typography sx={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: isDark ? '#cbd5e1' : '#374151',
                  mb: 1.5,
                }}>
                  Tech Stack
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                  {selectedProject.technologies.map((tech, i) => (
                    <Chip
                      key={i}
                      label={tech}
                      size="small"
                      sx={{
                        background: isDark
                          ? 'rgba(100,255,218,0.05)'
                          : 'rgba(25,118,210,0.05)',
                        color: accent,
                        border: `1px solid ${isDark ? 'rgba(100,255,218,0.15)' : 'rgba(25,118,210,0.15)'}`,
                        fontWeight: 600,
                        fontSize: '0.77rem',
                        height: 28,
                        borderRadius: '8px',
                      }}
                    />
                  ))}
                </Box>

                {/* Action buttons */}
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    variant="outlined"
                    startIcon={<GitHub />}
                    href={selectedProject.link}
                    target="_blank"
                    fullWidth
                    sx={{
                      color: accent,
                      borderColor: isDark
                        ? 'rgba(100,255,218,0.3)'
                        : 'rgba(25,118,210,0.3)',
                      borderRadius: '12px',
                      py: 1.3,
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '0.95rem',
                      '&:hover': {
                        borderColor: accent,
                        background: isDark
                          ? 'rgba(100,255,218,0.06)'
                          : 'rgba(25,118,210,0.06)',
                      },
                    }}
                  >
                    View on GitHub
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<OpenInNew />}
                    href={selectedProject.demo}
                    target="_blank"
                    fullWidth
                    sx={{
                      background: isDark
                        ? 'linear-gradient(135deg,#64ffda,#3b82f6)'
                        : 'linear-gradient(135deg,#1976d2,#0d47a1)',
                      color: isDark ? '#0a192f' : '#ffffff',
                      borderRadius: '12px',
                      py: 1.3,
                      fontWeight: 700,
                      textTransform: 'none',
                      fontSize: '0.95rem',
                      boxShadow: 'none',
                      '&:hover': {
                        opacity: 0.9,
                        boxShadow: isDark
                          ? '0 4px 20px rgba(100,255,218,0.25)'
                          : '0 4px 20px rgba(25,118,210,0.25)',
                      },
                    }}
                  >
                    Live Demo
                  </Button>
                </Stack>
              </Box>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default Projects;
