import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Box, Typography, Container, Stack } from '@mui/material';
import {
  SecurityOutlined,
  SchoolOutlined,
  CalendarTodayOutlined,
  LocationOnOutlined,
} from '@mui/icons-material';

const experiences = [
  {
    role: 'Cybersecurity Intern',
    company: 'AION Cyber Security',
    type: '6-Month Industry Internship',
    period: 'Feb 2026 – Aug 2026',
    location: 'Sri Lanka',
    highlights: [
      'Conducted vulnerability scans on Windows and Linux hosts and intentionally vulnerable web applications using Nmap, Nessus, Qualys, OpenVAS, Burp Suite Professional, and OWASP ZAP. Identified five vulnerabilities during a Windows Server assessment and documented proof-of-concept commands and mitigation recommendations.',
      'Applied hardening measures to DVWA and Metasploitable lab environments and performed follow-up scans to verify remediation. Configured and documented 15 intentionally vulnerable Windows 10 security misconfigurations in a controlled lab.',
      'Practised SOC monitoring activities, including SIEM log searches, firewall and DNS log analysis, phishing email review, alert triage exercises, and endpoint alert review using VMware Carbon Black.',
    ],
    skills: [
      'Nmap',
      'Nessus',
      'Qualys',
      'OpenVAS',
      'Burp Suite Pro',
      'OWASP ZAP',
      'VMware Carbon Black',
      'SIEM Logs',
      'DVWA',
      'Metasploitable',
      'Windows Server',
      'Linux Hardening',
    ],
  },
];

const education = [
  {
    degree: 'BSc (Hons) in Information Technology & Management',
    institution: 'University of Moratuwa',
    period: '2023 – Present',
    gradYear: 'Expected Graduation: 2027',
    gpa: 'Cumulative GPA: 3.10 / 4.00',
    description:
      'Rigorous coursework in software engineering, full-stack application development, backend APIs, database systems, cybersecurity, and reliable system design.',
    badges: [
      'Final-Year Undergraduate',
      'Class of 2027',
      'IEEE Student Branch Member',
      'Software Engineering',
    ],
  },
];

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <Box
      id="experience"
      component="section"
      ref={ref}
      sx={{
        position: 'relative',
        py: { xs: 7, sm: 9, md: 11, lg: 13 },
        backgroundColor: '#14161A',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        overflow: 'hidden',
      }}
    >
      {/* Custom Matte-Black & Orange Geometric Background Image */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("/assets/Gemini_Generated_Image_664waw664waw664w.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.42,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Matte Atmospheric Scrim for Crisp Text Contrast */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(20, 22, 26, 0.92) 0%, rgba(20, 22, 26, 0.72) 50%, rgba(20, 22, 26, 0.94) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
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
        {/* Section Header */}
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
            mb: { xs: 4.5, md: 6.5 },
            pb: 3,
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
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
                02 &nbsp;//&nbsp; Experience &amp; Education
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
              Experience &amp; Academia
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          <Typography
            sx={{
              fontFamily: heroFont,
              color: '#949AA6',
              fontSize: { xs: '0.86rem', sm: '0.92rem' },
              maxWidth: '460px',
              lineHeight: 1.65,
            }}
          >
            Hands-on cybersecurity industry internship paired with a strong software engineering foundation at the University of Moratuwa.
          </Typography>
        </Box>

        {/* Responsive Asymmetric 2-Column Layout */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.35fr 0.85fr' },
            gap: { xs: 3, md: 3.5 },
            alignItems: 'stretch',
          }}
        >
          {/* LEFT COLUMN: Professional Experience */}
          <Box
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.1 }}
            sx={{
              backgroundColor: 'rgba(22, 24, 29, 0.86)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderLeft: '2px solid #F26430',
              p: { xs: 2.5, sm: 3.5, md: 4.5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {experiences.map((exp, idx) => (
              <Box key={idx} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Top Meta Row */}
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={1.5}
                  sx={{ mb: 2.5 }}
                >
                  <Stack direction="row" alignItems="center" spacing={1.2}>
                    <SecurityOutlined sx={{ fontSize: '1.1rem', color: '#F26430' }} />
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: '#949AA6',
                      }}
                    >
                      {exp.type}
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.45,
                      backgroundColor: '#15171B',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#F5EFE6',
                      fontFamily: heroFont,
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {exp.period}
                  </Box>
                </Stack>

                {/* Role & Company */}
                <Box sx={{ mb: 3, pb: 2.5, borderBottom: '1px solid rgba(255, 255, 255, 0.07)' }}>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontWeight: 800,
                      fontSize: { xs: '1.35rem', sm: '1.6rem', md: '1.75rem' },
                      color: '#F5EFE6',
                      lineHeight: 1.2,
                      letterSpacing: '-0.02em',
                      mb: 0.8,
                    }}
                  >
                    {exp.role}
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    flexWrap="wrap"
                    useFlexGap
                  >
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontWeight: 700,
                        fontSize: { xs: '0.92rem', sm: '1rem' },
                        color: '#F26430',
                      }}
                    >
                      {exp.company}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: '#8E95A2' }}>
                      <LocationOnOutlined sx={{ fontSize: '0.9rem' }} />
                      <Typography sx={{ fontFamily: heroFont, fontSize: '0.82rem' }}>
                        {exp.location}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                {/* Numbered Editorial Highlights */}
                <Stack spacing={2.2} sx={{ mb: 3.5 }}>
                  {exp.highlights.map((point, pIdx) => (
                    <Box
                      key={pIdx}
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: { xs: 1.5, sm: 2 },
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          letterSpacing: '0.12em',
                          color: '#F26430',
                          mt: 0.35,
                          flexShrink: 0,
                        }}
                      >
                        0{pIdx + 1}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: heroFont,
                          color: '#C7CCD6',
                          fontSize: { xs: '0.86rem', sm: '0.91rem' },
                          lineHeight: 1.7,
                        }}
                      >
                        {point}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                {/* Security Tools & Environments */}
                <Box sx={{ mt: 'auto', pt: 2.5, borderTop: '1px solid rgba(255, 255, 255, 0.07)' }}>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#6E7582',
                      mb: 1.4,
                    }}
                  >
                    Tools &amp; Environments
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.85 }}>
                    {exp.skills.map((tool) => (
                      <Box
                        key={tool}
                        sx={{
                          px: 1.35,
                          py: 0.5,
                          backgroundColor: '#15171B',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          color: '#D1D5DB',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          fontFamily: heroFont,
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            borderColor: 'rgba(242, 100, 48, 0.55)',
                            color: '#F5EFE6',
                          },
                        }}
                      >
                        {tool}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          {/* RIGHT COLUMN: Academic Background */}
          <Box
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.18 }}
            sx={{
              backgroundColor: 'rgba(22, 24, 29, 0.86)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderTop: '2px solid rgba(255, 255, 255, 0.16)',
              p: { xs: 2.5, sm: 3.5, md: 4.5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {education.map((edu, idx) => (
              <Box key={idx} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Top Label */}
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 2.5 }}
                >
                  <Stack direction="row" alignItems="center" spacing={1.2}>
                    <SchoolOutlined sx={{ fontSize: '1.1rem', color: '#F26430' }} />
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: '#949AA6',
                      }}
                    >
                      Academic Degree
                    </Typography>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={0.7} sx={{ color: '#C7CCD6' }}>
                    <CalendarTodayOutlined sx={{ fontSize: '0.82rem', color: '#F26430' }} />
                    <Typography
                      sx={{
                        fontFamily: heroFont,
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                      }}
                    >
                      {edu.period}
                    </Typography>
                  </Stack>
                </Stack>

                {/* Degree & Institution */}
                <Box sx={{ mb: 3, pb: 2.5, borderBottom: '1px solid rgba(255, 255, 255, 0.07)' }}>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontWeight: 800,
                      fontSize: { xs: '1.25rem', sm: '1.45rem' },
                      color: '#F5EFE6',
                      lineHeight: 1.25,
                      letterSpacing: '-0.02em',
                      mb: 1,
                    }}
                  >
                    {edu.degree}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontWeight: 600,
                      fontSize: '0.96rem',
                      color: '#C7CCD6',
                      mb: 0.8,
                    }}
                  >
                    {edu.institution}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.82rem',
                      color: '#8E95A2',
                    }}
                  >
                    {edu.gpa} &nbsp;&bull;&nbsp; {edu.gradYear}
                  </Typography>
                </Box>

                {/* Description */}
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    color: '#949AA6',
                    fontSize: { xs: '0.86rem', sm: '0.91rem' },
                    lineHeight: 1.72,
                    mb: 3.5,
                  }}
                >
                  {edu.description}
                </Typography>

                {/* Academic Focus Tags */}
                <Box sx={{ mt: 'auto', pt: 2.5, borderTop: '1px solid rgba(255, 255, 255, 0.07)' }}>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#6E7582',
                      mb: 1.4,
                    }}
                  >
                    Highlights
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.85 }}>
                    {edu.badges.map((badge) => (
                      <Box
                        key={badge}
                        sx={{
                          px: 1.35,
                          py: 0.5,
                          backgroundColor: '#15171B',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          color: '#D1D5DB',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          fontFamily: heroFont,
                        }}
                      >
                        {badge}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
