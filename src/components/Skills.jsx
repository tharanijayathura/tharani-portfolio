import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Box,
  Typography,
  Container,
  useTheme,
} from '@mui/material';

const Skills = () => {
  const theme = useTheme();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const isDark = theme.palette.mode === 'dark';

  const accentColor = isDark ? '#64ffda' : '#1976d2';

  const headingTheme = {
    background: isDark ? 'linear-gradient(90deg, #64ffda, #3b82f6)' : 'none',
    WebkitBackgroundClip: isDark ? 'text' : 'initial',
    WebkitTextFillColor: isDark ? 'transparent' : 'initial',
    color: isDark ? 'transparent' : '#000000',
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const categories = [
    { key: 'Frontend', skills: ["JavaScript", "React", "HTML5", "CSS3", "TypeScript", "Material UI", "Framer Motion", "Responsive UI"] },
    { key: 'Backend', skills: ["Node.js", "Express.js", "Python", "Java", "C", "Spring Boot", "Laravel", "PHP", "REST APIs", "JWT"] },
    { key: 'Mobile', skills: ["React Native"] },
    { key: 'Database', skills: ["MongoDB", "PostgreSQL", "MySQL"] },
    { key: 'Design', skills: ["Figma", "Canva"] },
    { key: 'Cloud & DevOps', skills: ["AWS", "Docker"] },
    { key: 'Full-Stack', skills: ["MERN Stack", "CRUD Operations", "Role-based Access"] },
    { key: 'Testing & QA', skills: ["Manual Testing", "Test Case Writing", "API Testing", "Postman"] },
    { key: 'Tools', skills: ["Git", "GitHub", "Vercel", "VS Code"] },
  ];

  return (
    <Box
      id="skills"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 8, md: 12 },
        background: isDark
          ? 'linear-gradient(180deg, #091829 0%, #0a192f 100%)'
          : 'linear-gradient(180deg, #f1f5f9 0%, #f8fafc 100%)',
        overflow: 'hidden',
        scrollMarginTop: '84px',
        transition: 'background 0.4s ease',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>

        {/* Title */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.5 }}
          sx={{ mb: { xs: 4, md: 6 } }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 400,
              fontSize: { xs: '3rem', md: '4.5rem' },
              fontFamily: '"Calibre", "Inter", "San Francisco", "SF Pro Text", -apple-system, sans-serif',
              letterSpacing: '-0.03em',
              lineHeight: 0.95,
              mb: 1.5,
              ...headingTheme,
            }}
          >
            What I Work With
          </Typography>
          <Box sx={{
            width: 60, height: 4, borderRadius: 2,
            background: isDark
              ? 'linear-gradient(90deg, #64ffda, #1976d2)'
              : 'linear-gradient(90deg, #1976d2, #64ffda)',
          }} />
        </Box>

        {/* Single glass panel with all categories as compact rows */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ delay: 0.15, duration: 0.6 }}
          sx={{
            background: isDark
              ? 'rgba(17, 34, 64, 0.4)'
              : 'rgba(255, 255, 255, 0.45)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: isDark
              ? '1px solid rgba(100, 255, 218, 0.12)'
              : '1px solid rgba(255, 255, 255, 0.5)',
            borderRadius: '20px',
            boxShadow: isDark
              ? '0 12px 40px rgba(0, 0, 0, 0.35)'
              : '0 12px 40px rgba(0, 0, 0, 0.06)',
            overflow: 'hidden',
          }}
        >
          {categories.map((cat, catIndex) => (
            <Box
              key={cat.key}
              component={motion.div}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + catIndex * 0.04, duration: 0.4 }}
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                gap: { xs: 1, sm: 0 },
                px: { xs: 2.5, md: 4 },
                py: { xs: 2, md: 2.2 },
                borderBottom: catIndex < categories.length - 1
                  ? isDark
                    ? '1px solid rgba(100, 255, 218, 0.06)'
                    : '1px solid rgba(0, 0, 0, 0.04)'
                  : 'none',
                transition: 'background 0.2s ease',
                '&:hover': {
                  background: isDark
                    ? 'rgba(100, 255, 218, 0.03)'
                    : 'rgba(25, 118, 210, 0.02)',
                },
              }}
            >
              {/* Category label - fixed width on desktop */}
              <Typography
                sx={{
                  fontWeight: 700,
                  color: accentColor,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  fontSize: '0.72rem',
                  minWidth: { sm: '130px', md: '150px' },
                  flexShrink: 0,
                }}
              >
                {cat.key}
              </Typography>

              {/* Skill tags flowing inline */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
                {cat.skills.map((skill) => (
                  <Box
                    key={skill}
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      color: isDark ? '#ccd6f6' : '#334155',
                      background: isDark
                        ? 'rgba(100, 255, 218, 0.04)'
                        : 'rgba(0, 0, 0, 0.03)',
                      border: isDark
                        ? '1px solid rgba(100, 255, 218, 0.08)'
                        : '1px solid rgba(0, 0, 0, 0.05)',
                      transition: 'all 0.2s ease',
                      cursor: 'default',
                      '&:hover': {
                        color: accentColor,
                        borderColor: accentColor,
                        background: isDark
                          ? 'rgba(100, 255, 218, 0.08)'
                          : 'rgba(25, 118, 210, 0.05)',
                      },
                    }}
                  >
                    {skill}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Skills;
