import React from 'react';
import { Box, Typography, Container, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { ArrowForward, DescriptionOutlined } from '@mui/icons-material';

const CV_PATH = '/images/Tharani_Jayathura_Software_Engineer_CV.pdf';

const Hero = () => {
  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  return (
    <Box
      id="home"
      component="section"
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: { xs: 'auto', md: '100vh' },
        backgroundColor: '#181A1E',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        pt: { xs: 11, sm: 13, md: 12 },
        pb: { xs: 5, sm: 6, md: 5 },
      }}
    >
      {/* 50/50 Split Matte Background — Right Slate-Charcoal Half (Desktop & Tablet Landscape) */}
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: { md: '56%', lg: '55%' },
          height: '100%',
          backgroundColor: '#212429',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Giant Left-Aligned "Software Engineer" Typography behind the Portrait */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: { xs: '84px', sm: '96px', md: '14%' },
          left: { xs: '14px', sm: '28px', md: '28px', lg: '48px' },
          zIndex: 1,
          pointerEvents: 'none',
          userSelect: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
        }}
      >
        <Box
          component={motion.div}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
          }}
        >
          <Typography
            sx={{
              fontFamily: heroFont,
              fontWeight: 900,
              fontSize: { xs: '3.2rem', sm: '5rem', md: '6.2rem', lg: '8.2rem' },
              lineHeight: 0.9,
              letterSpacing: '-0.045em',
              color: 'rgba(255, 255, 255, 0.055)',
              whiteSpace: 'nowrap',
            }}
          >
            Software
          </Typography>
          <Typography
            sx={{
              fontFamily: heroFont,
              fontWeight: 900,
              fontSize: { xs: '3.2rem', sm: '5rem', md: '6.2rem', lg: '8.2rem' },
              lineHeight: 0.9,
              letterSpacing: '-0.045em',
              color: 'rgba(255, 255, 255, 0.055)',
              whiteSpace: 'nowrap',
            }}
          >
            Engineer
          </Typography>
        </Box>
      </Box>

      {/* Main 2-Column Editorial Grid: Portrait Left (Top on Mobile), Content Right */}
      <Container
        maxWidth={false}
        sx={{
          maxWidth: '1400px',
          mx: 'auto',
          px: { xs: 2, sm: 3.5, md: 4.5, lg: 6 },
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: '0.84fr 1.24fr',
              lg: '0.92fr 1.18fr',
            },
            alignItems: 'center',
            gap: { xs: 3, sm: 4, md: 4, lg: 8 },
            minHeight: { md: '72vh' },
            position: 'relative',
          }}
        >
          {/* LEFT COLUMN (Top on Mobile/Tablet): Portrait */}
          <Box
            sx={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-end',
              height: { xs: '290px', sm: '370px', md: '510px', lg: '610px' },
              order: 1,
              zIndex: 2,
            }}
          >
            {/* Tightly-coupled wrapper so frame is always dead-center behind the portrait */}
            <Box
              sx={{
                position: 'relative',
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
              }}
            >
              {/* Subtle dark radial floor grounding shadow */}
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  bottom: '2%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '88%',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0) 72%)',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />

              {/* Subtle warm studio rim glow behind silhouette */}
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  top: '20%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: { xs: '240px', md: '340px' },
                  height: { xs: '200px', md: '260px' },
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(242, 100, 48, 0.14) 0%, rgba(242, 100, 48, 0.03) 50%, transparent 72%)',
                  filter: 'blur(26px)',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />

              {/* Darkened Cutout Portrait */}
              <Box
                component={motion.img}
                src="/images/tharani_cutout.png"
                alt="Tharani Jayathura"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: 'easeOut' }}
                sx={{
                  position: 'relative',
                  zIndex: 2,
                  maxHeight: { xs: '285px', sm: '365px', md: '490px', lg: '585px' },
                  width: 'auto',
                  objectFit: 'contain',
                  filter: 'brightness(0.76) contrast(1.12) saturate(0.82) drop-shadow(0 28px 45px rgba(0, 0, 0, 0.72))',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                }}
              />
            </Box>
          </Box>

          {/* RIGHT COLUMN: Display Name, Bio Slab & Craft / CV Block */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              py: { xs: 1, md: 3, lg: 4 },
              pl: { md: 1, lg: 4 },
              order: 2,
              zIndex: 3,
              position: 'relative',
              minWidth: 0,
            }}
          >
            {/* Top Row: Eyebrow + Floating Arrow */}
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 2,
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1.2}>
                <Box sx={{ width: 24, height: 2, backgroundColor: '#F26430' }} />
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: '#949AA6',
                  }}
                >
                  Software Engineer
                </Typography>
              </Stack>

              <Box
                component="a"
                href="#projects"
                aria-label="Scroll to projects"
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F5EFE6',
                  opacity: 0.7,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    opacity: 1,
                    color: '#F26430',
                    transform: 'translateX(6px)',
                  },
                }}
              >
                <ArrowForward sx={{ fontSize: '1.5rem' }} />
              </Box>
            </Box>

            {/* Main Display Title */}
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              sx={{ mb: { xs: 3, md: 4.5 } }}
            >
              <Typography
                component="h1"
                sx={{
                  fontFamily: heroFont,
                  fontWeight: 800,
                  fontSize: 'clamp(1.85rem, 4.2vw, 3.7rem)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.035em',
                  color: '#F5EFE6',
                  whiteSpace: { sm: 'nowrap' },
                }}
              >
                Tharani Jayathura
              </Typography>
            </Box>

            {/* Editorial Info Slabs Grid */}
            <Box
              sx={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr', lg: '1fr 1fr' },
                gap: { xs: 2, md: 2, lg: 2.5 },
              }}
            >
              {/* Bio Slab */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  backgroundColor: 'rgba(18, 20, 24, 0.55)',
                  borderLeft: '2px solid rgba(242, 100, 48, 0.75)',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: '#F5EFE6',
                    mb: 1,
                    letterSpacing: '-0.01em',
                  }}
                >
                  Full-Stack &amp; Systems.
                </Typography>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.84rem',
                    lineHeight: 1.65,
                    color: '#8E95A2',
                  }}
                >
                  Final-year BSc (Hons) IT &amp; Management undergraduate at University of Moratuwa crafting scalable web and mobile applications, resilient APIs, and secure architectures.
                </Typography>
              </Box>

              {/* Craft & CV Action Slab */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  backgroundColor: 'rgba(18, 20, 24, 0.55)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      color: '#F5EFE6',
                      mb: 0.8,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    The craft.
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.82rem',
                      lineHeight: 1.6,
                      color: '#8E95A2',
                    }}
                  >
                    Clean React &amp; Node.js engineering, high-performance systems, and refined product design.
                  </Typography>
                </Box>

                {/* Circular Orange-Accented CV Button */}
                <Box
                  component="a"
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Tharani Jayathura CV PDF"
                  title="View CV (PDF)"
                  sx={{
                    flexShrink: 0,
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#F26430',
                    textDecoration: 'none',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: '#F26430',
                      backgroundColor: 'rgba(242, 100, 48, 0.12)',
                      transform: 'scale(1.06)',
                    },
                  }}
                >
                  <DescriptionOutlined sx={{ fontSize: '1.1rem' }} />
                </Box>
              </Box>
            </Box>

            {/* Internship Experience Strip */}
            <Box
              component={motion.a}
              href="#experience"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: 'easeOut' }}
              sx={{
                mt: 2.5,
                width: '100%',
                px: { xs: 2.5, md: 3 },
                py: 2,
                backgroundColor: 'rgba(18, 20, 24, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderLeft: '2px solid #F26430',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                gap: 1.5,
                textDecoration: 'none',
                transition: 'all 0.25s ease',
                '&:hover': {
                  backgroundColor: 'rgba(242, 100, 48, 0.06)',
                  borderColor: 'rgba(242, 100, 48, 0.35)',
                  '& .exp-arrow': {
                    color: '#F26430',
                    transform: 'translateX(4px)',
                  },
                },
              }}
            >
              <Box>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.4 }}>
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: '#F26430',
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: heroFont,
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#F26430',
                    }}
                  >
                    Industry Internship
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: '#F5EFE6',
                  }}
                >
                  Cybersecurity Intern{' '}
                  <Box component="span" sx={{ color: '#8E95A2', fontWeight: 500 }}>
                    &mdash; AION Cyber Security
                  </Box>
                </Typography>
              </Box>

              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Typography
                  sx={{
                    fontFamily: heroFont,
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: '#949AA6',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Feb 2026 – Aug 2026
                </Typography>
                <ArrowForward
                  className="exp-arrow"
                  sx={{
                    fontSize: '1rem',
                    color: '#6E7582',
                    transition: 'all 0.25s ease',
                  }}
                />
              </Stack>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Bottom Editorial Bar: Signature Orange CTA Bar (Left) & Meta Tag (Right) */}
      <Container
        maxWidth={false}
        sx={{
          maxWidth: '1400px',
          mx: 'auto',
          px: { xs: 2.5, sm: 4, md: 6 },
          pt: { xs: 3, md: 2 },
          position: 'relative',
          zIndex: 3,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2.5,
          }}
        >
          {/* Bottom-Left Signature Orange Bar CTA + Direct CV Download */}
          <Stack direction="row" alignItems="center" spacing={3.5} flexWrap="wrap" useFlexGap>
            <Box
              component="a"
              href="#projects"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.8,
                textDecoration: 'none',
                '&:hover .cta-bar': {
                  width: '74px',
                  backgroundColor: '#FF7D4D',
                },
                '&:hover .cta-label': {
                  color: '#FFFFFF',
                },
              }}
            >
              <Box
                className="cta-bar"
                sx={{
                  width: '54px',
                  height: '7px',
                  backgroundColor: '#F26430',
                  transition: 'width 0.3s ease, background-color 0.25s ease',
                }}
              />
              <Typography
                className="cta-label"
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#F5EFE6',
                  transition: 'color 0.25s ease',
                }}
              >
                Explore Projects
              </Typography>
            </Box>

            <Box
              component="a"
              href={CV_PATH}
              download="Tharani_Jayathura_Software_Engineer_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                fontFamily: heroFont,
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#8E95A2',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
                pb: 0.3,
                transition: 'all 0.25s ease',
                '&:hover': {
                  color: '#F26430',
                  borderBottomColor: '#F26430',
                },
              }}
            >
              Download CV
            </Box>
          </Stack>

          {/* Bottom-Right Subtle Micro-Label */}
          <Typography
            sx={{
              fontFamily: heroFont,
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#6E7582',
            }}
          >
            UOM &bull; SRI LANKA
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
