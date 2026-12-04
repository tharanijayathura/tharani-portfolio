import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Box, Typography, Container, Stack } from '@mui/material';
import {
  CodeOutlined,
  DevicesOutlined,
  DnsOutlined,
  StorageOutlined,
  ShieldOutlined,
  CloudQueueOutlined,
  GridViewOutlined,
  ViewSidebarOutlined,
} from '@mui/icons-material';

const skillCategories = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages & Core',
    subtitle: 'Foundational languages and software engineering principles used across production systems.',
    icon: <CodeOutlined sx={{ fontSize: '1.05rem' }} />,
    items: [
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'TypeScript', tag: 'Typed' },
      { name: 'Python', tag: 'Scripting' },
      { name: 'Java', tag: 'OOP' },
      { name: 'PHP', tag: 'Web' },
      { name: 'REST APIs', tag: 'Architecture' },
      { name: 'JWT / RBAC', tag: 'Auth' },
      { name: 'API Integration', tag: 'Systems' },
      { name: 'MVC', tag: 'Pattern' },
      { name: 'Agile / SDLC', tag: 'Process' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend & Mobile',
    subtitle: 'Responsive web interfaces and cross-platform mobile apps engineered for speed and clarity.',
    icon: <DevicesOutlined sx={{ fontSize: '1.05rem' }} />,
    items: [
      { name: 'React', tag: 'Web UI' },
      { name: 'Next.js', tag: 'Full-Stack' },
      { name: 'React Native', tag: 'Mobile' },
      { name: 'Expo', tag: 'Mobile SDK' },
      { name: 'Tailwind CSS', tag: 'Styling' },
      { name: 'Material UI', tag: 'Design Sys' },
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Layout' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & APIs',
    subtitle: 'High-throughput server-side services, validation pipelines, and modular API architectures.',
    icon: <DnsOutlined sx={{ fontSize: '1.05rem' }} />,
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST' },
      { name: 'NestJS', tag: 'Enterprise' },
      { name: 'JWT Auth', tag: 'Security' },
      { name: 'Nodemailer', tag: 'Automation' },
      { name: 'Gemini API', tag: 'AI / LLM' },
    ],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases & ORMs',
    subtitle: 'Relational and NoSQL data modeling with type-safe query layers and cloud Postgres hosting.',
    icon: <StorageOutlined sx={{ fontSize: '1.05rem' }} />,
    items: [
      { name: 'PostgreSQL', tag: 'Relational' },
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'MySQL', tag: 'Relational' },
      { name: 'Supabase', tag: 'BaaS' },
      { name: 'Firebase / Firestore', tag: 'Realtime' },
      { name: 'Neon', tag: 'Serverless PG' },
      { name: 'Prisma', tag: 'ORM' },
      { name: 'Drizzle', tag: 'ORM' },
      { name: 'Mongoose', tag: 'ODM' },
    ],
  },
  {
    id: 'security',
    index: '05',
    title: 'Security & Auditing',
    subtitle: 'Hands-on vulnerability scanning, web app penetration testing, and SOC endpoint triage.',
    icon: <ShieldOutlined sx={{ fontSize: '1.05rem' }} />,
    items: [
      { name: 'Nmap', tag: 'Recon' },
      { name: 'Nessus', tag: 'Vuln Scan' },
      { name: 'Qualys', tag: 'Vuln Mgmt' },
      { name: 'OpenVAS', tag: 'Scanner' },
      { name: 'Burp Suite Pro', tag: 'Web Sec' },
      { name: 'OWASP ZAP', tag: 'DAST' },
      { name: 'VMware Carbon Black', tag: 'EDR / SOC' },
      { name: 'SIEM Logs', tag: 'Triage' },
    ],
  },
  {
    id: 'cloud',
    index: '06',
    title: 'Cloud, DevOps & Tools',
    subtitle: 'Containerization, cloud primitives, API debugging, and zero-downtime edge deployments.',
    icon: <CloudQueueOutlined sx={{ fontSize: '1.05rem' }} />,
    items: [
      { name: 'AWS EC2 / S3 / IAM', tag: 'Cloud' },
      { name: 'AWS VPC / Lambda', tag: 'Serverless' },
      { name: 'Docker', tag: 'Containers' },
      { name: 'Vercel', tag: 'Deploy' },
      { name: 'Cloudflare Pages', tag: 'Edge' },
      { name: 'Git & GitHub', tag: 'VCS' },
      { name: 'Postman', tag: 'API Test' },
      { name: 'HTTPie', tag: 'CLI' },
      { name: 'Figma', tag: 'UI Design' },
    ],
  },
];

const marqueeItems = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'NestJS',
  'React Native',
  'PostgreSQL',
  'MongoDB',
  'Prisma',
  'Docker',
  'AWS',
  'Burp Suite Pro',
  'OWASP ZAP',
  'Tailwind CSS',
];

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const [viewAll, setViewAll] = useState(false);

  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const activeCategory = skillCategories.find((c) => c.id === activeId) || skillCategories[0];

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <Box
      id="skills"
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
        {/* Top Editorial Header + View Mode Toggle */}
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
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1.8 }}>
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
                03 &nbsp;//&nbsp; Technical Arsenal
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
              Capabilities &amp; Stack
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          {/* Interactive View Switcher (Focus Index vs All Matrix) */}
          <Stack direction="row" spacing={1}>
            <Box
              component="button"
              type="button"
              onClick={() => setViewAll(false)}
              sx={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.9,
                px: 1.8,
                py: 0.9,
                fontFamily: heroFont,
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                backgroundColor: !viewAll ? '#242830' : 'transparent',
                color: !viewAll ? '#F5EFE6' : '#8E95A2',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderBottom: !viewAll ? '2px solid #F26430' : '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.2s ease',
                '&:hover': { color: '#F5EFE6' },
              }}
            >
              <ViewSidebarOutlined sx={{ fontSize: '0.95rem', color: !viewAll ? '#F26430' : 'inherit' }} />
              <span>Interactive</span>
            </Box>
            <Box
              component="button"
              type="button"
              onClick={() => setViewAll(true)}
              sx={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.9,
                px: 1.8,
                py: 0.9,
                fontFamily: heroFont,
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                backgroundColor: viewAll ? '#242830' : 'transparent',
                color: viewAll ? '#F5EFE6' : '#8E95A2',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderBottom: viewAll ? '2px solid #F26430' : '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.2s ease',
                '&:hover': { color: '#F5EFE6' },
              }}
            >
              <GridViewOutlined sx={{ fontSize: '0.95rem', color: viewAll ? '#F26430' : 'inherit' }} />
              <span>All Matrix</span>
            </Box>
          </Stack>
        </Box>

        {/* MODE 1: UNIQUE INTERACTIVE ARCHITECTURAL INDEX CONSOLE */}
        {!viewAll ? (
          <Box
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.1 }}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '0.85fr 1.35fr' },
              border: '1px solid rgba(255, 255, 255, 0.08)',
              backgroundColor: '#1D2025',
            }}
          >
            {/* LEFT: Numbered Domain Index (Horizontal Wrap Pills on Mobile/Tablet, Vertical Console List on Desktop) */}
            <Box
              sx={{
                borderRight: { xs: 'none', lg: '1px solid rgba(255, 255, 255, 0.07)' },
                borderBottom: { xs: '1px solid rgba(255, 255, 255, 0.07)', lg: 'none' },
                backgroundColor: '#15171B',
                display: { xs: 'grid', lg: 'flex' },
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
                flexDirection: { lg: 'column' },
              }}
            >
              {skillCategories.map((cat, idx) => {
                const isActive = cat.id === activeId;
                return (
                  <Box
                    key={cat.id}
                    component="button"
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 1200) setActiveId(cat.id);
                    }}
                    sx={{
                      cursor: 'pointer',
                      position: 'relative',
                      width: '100%',
                      textAlign: 'left',
                      px: { xs: 1.8, sm: 2.2, lg: 3.5 },
                      py: { xs: 1.8, sm: 2.1, lg: 2.5 },
                      border: 'none',
                      borderBottom: {
                        xs: '1px solid rgba(255, 255, 255, 0.06)',
                        lg: idx < skillCategories.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                      },
                      borderRight: {
                        xs: '1px solid rgba(255, 255, 255, 0.06)',
                        lg: 'none',
                      },
                      backgroundColor: isActive ? '#1D2025' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.5,
                      transition: 'background-color 0.2s ease',
                      '&:hover': {
                        backgroundColor: isActive ? '#1D2025' : 'rgba(255, 255, 255, 0.02)',
                      },
                    }}
                  >
                    {/* Animated Burnt-Orange Active Rail */}
                    {isActive && (
                      <Box
                        component={motion.div}
                        layoutId="activeSkillRail"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        sx={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: { xs: 'auto', lg: 0 },
                          right: { xs: 0, lg: 'auto' },
                          width: { xs: '100%', lg: '3px' },
                          height: { xs: '2px', lg: '100%' },
                          backgroundColor: '#F26430',
                        }}
                      />
                    )}

                    <Stack direction="row" alignItems="center" spacing={{ xs: 1.1, lg: 2 }}>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          letterSpacing: '0.12em',
                          color: isActive ? '#F26430' : '#5E6470',
                        }}
                      >
                        {cat.index}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: { xs: '0.78rem', sm: '0.84rem', lg: '0.96rem' },
                          fontWeight: isActive ? 700 : 600,
                          color: isActive ? '#F5EFE6' : '#8E95A2',
                          transition: 'color 0.2s ease',
                        }}
                      >
                        {cat.title}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        display: { xs: 'none', sm: 'block' },
                        fontFamily: heroFont,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: isActive ? '#F5EFE6' : '#5E6470',
                        px: 0.9,
                        py: 0.25,
                        backgroundColor: isActive ? 'rgba(242, 100, 48, 0.14)' : 'rgba(255, 255, 255, 0.03)',
                        border: isActive
                          ? '1px solid rgba(242, 100, 48, 0.35)'
                          : '1px solid rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      0{cat.items.length}
                    </Typography>
                  </Box>
                );
              })}
            </Box>

            {/* RIGHT: Live Animated Precision Inspection Deck */}
            <Box
              sx={{
                position: 'relative',
                p: { xs: 2.5, sm: 3.5, md: 4.5, lg: 5 },
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: { lg: '460px' },
              }}
            >
              {/* Oversized Subtle Index Watermark */}
              <Typography
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  top: { xs: '8px', md: '14px' },
                  right: { xs: '14px', md: '28px' },
                  fontFamily: heroFont,
                  fontWeight: 900,
                  fontSize: { xs: '5.5rem', md: '8.5rem' },
                  lineHeight: 0.9,
                  letterSpacing: '-0.05em',
                  color: 'rgba(255, 255, 255, 0.025)',
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              >
                {activeCategory.index}
              </Typography>

              <AnimatePresence mode="wait">
                <Box
                  key={activeCategory.id}
                  component={motion.div}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  sx={{ position: 'relative', zIndex: 1 }}
                >
                  {/* Deck Header */}
                  <Stack direction="row" alignItems="center" spacing={1.2} sx={{ mb: 1.5 }}>
                    <Box sx={{ color: '#F26430', display: 'flex' }}>{activeCategory.icon}</Box>
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: '#949AA6',
                      }}
                    >
                      Domain {activeCategory.index}
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontWeight: 800,
                      fontSize: { xs: '1.35rem', sm: '1.65rem' },
                      color: '#F5EFE6',
                      letterSpacing: '-0.02em',
                      mb: 1,
                    }}
                  >
                    {activeCategory.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: { xs: '0.85rem', sm: '0.92rem' },
                      color: '#8E95A2',
                      lineHeight: 1.6,
                      maxWidth: '560px',
                      mb: 3.5,
                    }}
                  >
                    {activeCategory.subtitle}
                  </Typography>

                  {/* Hardware-Style Matte Skill Tiles */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: {
                        xs: 'repeat(2, 1fr)',
                        sm: 'repeat(3, 1fr)',
                      },
                      gap: { xs: 1.2, sm: 1.5 },
                    }}
                  >
                    {activeCategory.items.map((skill, sIdx) => (
                      <Box
                        key={skill.name}
                        component={motion.div}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: sIdx * 0.03 }}
                        sx={{
                          p: { xs: 1.6, sm: 2 },
                          backgroundColor: '#15171B',
                          border: '1px solid rgba(255, 255, 255, 0.07)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: 1.2,
                          transition: 'all 0.22s ease',
                          '&:hover': {
                            borderColor: 'rgba(242, 100, 48, 0.6)',
                            backgroundColor: '#191C21',
                            transform: 'translateY(-2px)',
                            '& .skill-dot': {
                              backgroundColor: '#F26430',
                              boxShadow: '0 0 8px rgba(242, 100, 48, 0.7)',
                            },
                          },
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Box
                            className="skill-dot"
                            sx={{
                              width: 5,
                              height: 5,
                              borderRadius: '50%',
                              backgroundColor: 'rgba(255, 255, 255, 0.2)',
                              transition: 'all 0.22s ease',
                            }}
                          />
                          <Typography
                            sx={{
                              fontFamily: heroFont,
                              fontSize: '0.64rem',
                              fontWeight: 700,
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: '#6E7582',
                            }}
                          >
                            {skill.tag}
                          </Typography>
                        </Stack>

                        <Typography
                          sx={{
                            fontFamily: heroFont,
                            fontSize: { xs: '0.84rem', sm: '0.92rem' },
                            fontWeight: 700,
                            color: '#F5EFE6',
                            letterSpacing: '-0.01em',
                          }}
                        >
                          {skill.name}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </AnimatePresence>
            </Box>
          </Box>
        ) : (
          /* MODE 2: COMPACT FULL MATRIX VIEW (All 6 Domains Visible At Once) */
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
              gap: 2.5,
            }}
          >
            {skillCategories.map((cat) => (
              <Box
                key={cat.id}
                sx={{
                  p: { xs: 2.5, sm: 3 },
                  backgroundColor: '#1D2025',
                  border: '1px solid rgba(255, 255, 255, 0.07)',
                  borderTop: '2px solid rgba(255, 255, 255, 0.1)',
                  transition: 'border-color 0.25s ease',
                  '&:hover': { borderTopColor: '#F26430' },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography sx={{ fontFamily: heroFont, fontSize: '0.72rem', fontWeight: 800, color: '#F26430' }}>
                      {cat.index}
                    </Typography>
                    <Typography sx={{ fontFamily: heroFont, fontSize: '0.96rem', fontWeight: 700, color: '#F5EFE6' }}>
                      {cat.title}
                    </Typography>
                  </Stack>
                  <Box sx={{ color: '#6E7582', display: 'flex' }}>{cat.icon}</Box>
                </Stack>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.85 }}>
                  {cat.items.map((skill) => (
                    <Box
                      key={skill.name}
                      sx={{
                        px: 1.3,
                        py: 0.5,
                        backgroundColor: '#15171B',
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        color: '#D1D5DB',
                        fontFamily: heroFont,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    >
                      {skill.name}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {/* Subtle Architectural Ticker Tape Strip at Bottom */}
        <Box
          sx={{
            mt: { xs: 4, md: 5 },
            py: 1.8,
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            overflow: 'hidden',
            position: 'relative',
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              width: 'max-content',
              gap: 4,
              animation: 'skillsMarquee 28s linear infinite',
              '&:hover': { animationPlayState: 'paused' },
              '@keyframes skillsMarquee': {
                '0%': { transform: 'translateX(0)' },
                '100%': { transform: 'translateX(-50%)' },
              },
            }}
          >
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <Stack key={`${item}-${i}`} direction="row" alignItems="center" spacing={4}>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#6E7582',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item}
                </Typography>
                <Box
                  sx={{
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    backgroundColor: '#F26430',
                    opacity: 0.75,
                  }}
                />
              </Stack>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Skills;
