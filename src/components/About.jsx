import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Box,
  Typography,
  Container,
  Stack,
  useTheme,
  Chip
} from '@mui/material';
import { School, Code, Security, EmojiEvents } from '@mui/icons-material';

const About = () => {
  const theme = useTheme();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const isDark = theme.palette.mode === 'dark';

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  const skills = [
    { name: "React.js", highlight: true },
    { name: "React Native", highlight: true },
    { name: "Node.js", highlight: true },
    { name: "Express.js", highlight: true },
    { name: "MongoDB", highlight: true },
    { name: "JavaScript", highlight: true },
    { name: "TypeScript", highlight: true },
    { name: "Firebase", highlight: true },
    { name: "Cybersecurity", highlight: true },
    { name: "MySQL", highlight: false },
    { name: "Java", highlight: false },
    { name: "C# (.NET 9.0)", highlight: false },
    { name: "Blazor", highlight: false },
    { name: "Tailwind CSS", highlight: false },
    { name: "Bootstrap", highlight: false },
    { name: "OpenAI API", highlight: false },
    { name: "Socket.IO", highlight: false },
    { name: "Vulnerability Assessment", highlight: false },
    { name: "Network Security", highlight: false },
    { name: "Git", highlight: false },
    { name: "Expo", highlight: false },
    { name: "Figma", highlight: false },
  ];

  const bulletItems = [
    {
      icon: <School sx={{ fontSize: '1.1rem' }} />,
      title: "BSc (Hons) in IT & Management",
      desc: "Undergraduate at the University of Moratuwa (2023 – Present), specializing in enterprise technology systems, IT architecture, and secure software engineering."
    },
    {
      icon: <Security sx={{ fontSize: '1.1rem' }} />,
      title: "Completed Cyber Security Internship",
      desc: "Completed hands-on industry experience conducting vulnerability assessments, penetration testing, security risk analysis, and secure code defense strategies across enterprise platforms."
    },
    {
      icon: <Code sx={{ fontSize: '1.1rem' }} />,
      title: "Full-Stack & Mobile Development",
      desc: "Author of 17+ public GitHub repositories building secure REST APIs, web apps, AI tools, and cross-platform mobile apps using MERN, React Native, Laravel & .NET."
    },
  ];

  // Shared glass card styles
  const glassCard = {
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
  };

  const accentColor = isDark ? '#64ffda' : '#1976d2';

  // Matches the Hero "Hello" text theme: gradient in dark, solid black in light
  const headingTheme = {
    background: isDark ? 'linear-gradient(90deg, #64ffda, #3b82f6)' : 'none',
    WebkitBackgroundClip: isDark ? 'text' : 'initial',
    WebkitTextFillColor: isDark ? 'transparent' : 'initial',
    color: isDark ? 'transparent' : '#000000',
  };

  return (
    <Box
      id="about"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 8, md: 14 },
        background: isDark
          ? 'linear-gradient(180deg, #0a192f 0%, #091829 100%)'
          : 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
        color: isDark ? '#e1eaff' : '#0f172a',
        overflow: 'hidden',
        transition: 'background 0.4s ease',
      }}
    >
      {/* Background Watermark Image */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/old_news_bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: isDark ? 0.25 : 0.15,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Decorative gradient orbs */}
      <Box sx={{
        position: 'absolute',
        top: '-15%', left: '-5%',
        width: '500px', height: '500px',
        borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(100,255,218,0.06), transparent 70%)'
          : 'radial-gradient(circle, rgba(25,118,210,0.04), transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />
      <Box sx={{
        position: 'absolute',
        bottom: '-10%', right: '-8%',
        width: '600px', height: '600px',
        borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(33,150,243,0.05), transparent 70%)'
          : 'radial-gradient(circle, rgba(100,255,218,0.03), transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>

        {/* Section Title */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.5 }}
          sx={{ mb: { xs: 5, md: 8 } }}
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
            About Me
          </Typography>
          <Box sx={{
            width: 60,
            height: 4,
            borderRadius: 2,
            background: isDark
              ? 'linear-gradient(90deg, #64ffda, #1976d2)'
              : 'linear-gradient(90deg, #1976d2, #64ffda)',
          }} />
        </Box>

        {/* Two-row layout */}
        <Stack spacing={{ xs: 4, md: 5 }}>

          {/* ===== TOP ROW: Bio glass card + Stats glass card ===== */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: { xs: 3, md: 4 },
            }}
          >
            {/* Bio Glass Card */}
            <Box
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              transition={{ delay: 0.1, duration: 0.6 }}
              sx={{
                flex: { md: 3 },
                ...glassCard,
                p: { xs: 3, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  color: isDark ? '#ccd6f6' : '#334155',
                  lineHeight: 1.85,
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  fontWeight: 400,
                  textAlign: 'justify',
                }}
              >
                I am an <strong style={{ color: accentColor }}>IT &amp; Management undergraduate</strong> at the University of Moratuwa, having completed a <strong style={{ color: accentColor }}>Cyber Security Internship</strong>. I am passionate about building robust, high-performance full-stack applications while incorporating cybersecurity principles into every layer of development. My technical toolkit spans 17+ public GitHub projects including MERN stack, Laravel, Spring Boot, React Native, and C#/.NET — and I bring a security-first mindset to everything I build. Outside tech, I am a 2× SLUG Colours Awardee in Elle and Fit Sixes 2K25 Player of the Series in Cricket.
              </Typography>
            </Box>

            {/* Stats Glass Card */}
            <Box
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              transition={{ delay: 0.2, duration: 0.6 }}
              sx={{
                flex: { md: 2 },
                ...glassCard,
                p: { xs: 3, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              {/* Stat 1 */}
              <Box>
                <Typography variant="h3" sx={{
                  fontWeight: 800, fontSize: '2.8rem',
                  mb: 0.5, lineHeight: 1,
                  ...headingTheme,
                }}>
                  17+
                </Typography>
                <Typography variant="body2" sx={{
                  color: isDark ? '#8892b0' : '#64748b', lineHeight: 1.6,
                }}>
                  GitHub Projects &amp; Repositories created across web, mobile, and security domain.
                </Typography>
              </Box>

              {/* Stat 2 */}
              <Box>
                <Typography variant="h3" sx={{
                  fontWeight: 800, fontSize: '2.8rem',
                  mb: 0.5, lineHeight: 1,
                  ...headingTheme,
                }}>
                  7+
                </Typography>
                <Typography variant="body2" sx={{
                  color: isDark ? '#8892b0' : '#64748b', lineHeight: 1.6,
                }}>
                  Industry certifications, honours &amp; SLUG Colours Awards for excellence.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* ===== BOTTOM ROW: 3 Bullet Glass Cards + Skills Chip Grid ===== */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: { xs: 3, md: 4 },
            }}
          >
            {/* 3 Bullet Cards */}
            {bulletItems.map((item, i) => (
              <Box
                key={i}
                component={motion.div}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'show' : 'hidden'}
                transition={{ delay: 0.25 + i * 0.1, duration: 0.6 }}
                sx={{
                  flex: 1,
                  ...glassCard,
                  p: { xs: 2.5, md: 3.5 },
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: isDark
                      ? '0 18px 50px rgba(0, 0, 0, 0.45)'
                      : '0 18px 50px rgba(0, 0, 0, 0.08)',
                  }
                }}
              >
                <Box sx={{
                  width: 40, height: 40, borderRadius: '12px',
                  background: isDark ? 'rgba(100, 255, 218, 0.08)' : 'rgba(25, 118, 210, 0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: accentColor, mb: 2.5,
                }}>
                  {item.icon}
                </Box>
                <Typography variant="subtitle1" sx={{
                  fontWeight: 700, fontSize: '1rem', mb: 1,
                  ...headingTheme,
                }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{
                  color: isDark ? '#8892b0' : '#64748b',
                  lineHeight: 1.6, fontSize: '0.88rem',
                  textAlign: 'justify',
                }}>
                  {item.desc}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* ===== SKILLS CHIP GRID (Glass strip) ===== */}
          <Box
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ delay: 0.55, duration: 0.6 }}
            sx={{
              ...glassCard,
              p: { xs: 3, md: 4 },
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { sm: 'center' },
              gap: { xs: 2, sm: 3 },
            }}
          >
            <Typography variant="subtitle2" sx={{
              fontWeight: 700, color: accentColor,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              fontSize: '0.78rem', whiteSpace: 'nowrap', flexShrink: 0,
            }}>
              Technical Toolkit
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {skills.map((s) => (
                <Chip
                  key={s.name}
                  label={s.highlight ? `★ ${s.name}` : s.name}
                  size="small"
                  sx={{
                    backgroundColor: s.highlight
                      ? (isDark ? 'rgba(100, 255, 218, 0.12)' : 'rgba(25, 118, 210, 0.1)')
                      : (isDark ? 'rgba(100, 255, 218, 0.04)' : 'rgba(25, 118, 210, 0.04)'),
                    color: isDark ? '#64ffda' : '#1976d2',
                    border: s.highlight
                      ? (isDark ? '1.5px solid #64ffda' : '1.5px solid #1976d2')
                      : (isDark ? '1px solid rgba(100, 255, 218, 0.12)' : '1px solid rgba(25, 118, 210, 0.12)'),
                    fontWeight: s.highlight ? 700 : 500,
                    fontSize: '0.75rem',
                    transition: 'all 0.2s ease',
                    boxShadow: s.highlight
                      ? (isDark ? '0 0 10px rgba(100, 255, 218, 0.25)' : '0 0 10px rgba(25, 118, 210, 0.15)')
                      : 'none',
                    '&:hover': {
                      backgroundColor: isDark ? 'rgba(100, 255, 218, 0.2)' : 'rgba(25, 118, 210, 0.2)',
                      transform: 'scale(1.05)',
                    }
                  }}
                />
              ))}
            </Box>
          </Box>

        </Stack>
      </Container>
    </Box>
  );
};

export default About;
