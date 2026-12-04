import React from 'react';
import { Box, Typography, IconButton, Container, Stack } from '@mui/material';
import { GitHub, LinkedIn, EmailOutlined, WhatsApp, North } from '@mui/icons-material';

const CV_PATH = '/images/Tharani_Jayathura_Software_Engineer_CV.pdf';

const Footer = () => {
  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Credentials', href: '#awards' },
    { label: 'CV', href: CV_PATH, external: true },
  ];

  const socials = [
    { icon: <GitHub sx={{ fontSize: '1.05rem' }} />, url: 'https://github.com/tharanijayathura', label: 'GitHub' },
    { icon: <LinkedIn sx={{ fontSize: '1.05rem' }} />, url: 'https://www.linkedin.com/in/tharani-jayathura-96235226b/', label: 'LinkedIn' },
    { icon: <EmailOutlined sx={{ fontSize: '1.05rem' }} />, url: 'mailto:tharanijayathura1@gmail.com', label: 'Email' },
    { icon: <WhatsApp sx={{ fontSize: '1.05rem' }} />, url: 'https://wa.me/94712599785', label: 'WhatsApp' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 5, md: 6 },
        backgroundColor: '#111317',
        borderTop: '1px solid rgba(255, 255, 255, 0.07)',
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: '1400px',
          mx: 'auto',
          px: { xs: 2, sm: 3.5, md: 4.5, lg: 6 },
        }}
      >
        {/* Top Row: Brand Mark, Quick Nav Links, Back to Top */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: 3,
            pb: 4,
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          {/* Brand */}
          <Box
            component="a"
            href="#home"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
            }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#F26430',
              }}
            />
            <Typography
              sx={{
                fontFamily: heroFont,
                fontWeight: 800,
                fontSize: '0.92rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#F5EFE6',
              }}
            >
              THARANI JAYATHURA
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          {/* Quick Navigation Links */}
          <Stack
            direction="row"
            spacing={{ xs: 2, sm: 3 }}
            flexWrap="wrap"
            useFlexGap
          >
            {quickLinks.map((link) => (
              <Box
                key={link.label}
                component="a"
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#8E95A2',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  '&:hover': { color: '#F26430' },
                }}
              >
                {link.label}
              </Box>
            ))}
          </Stack>

          {/* Back to Top Button */}
          <Box
            component="a"
            href="#home"
            aria-label="Back to top"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.8,
              px: 1.8,
              py: 0.8,
              backgroundColor: '#181A1E',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#C7CCD6',
              textDecoration: 'none',
              fontFamily: heroFont,
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: '#F26430',
                color: '#F26430',
              },
            }}
          >
            <span>Top</span>
            <North sx={{ fontSize: '0.88rem' }} />
          </Box>
        </Box>

        {/* Bottom Row: Copyright & Social Icons */}
        <Box
          sx={{
            pt: 3,
            display: 'flex',
            flexDirection: { xs: 'column-reverse', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: heroFont,
              color: '#6E7582',
              fontSize: '0.78rem',
              fontWeight: 500,
            }}
          >
            &copy; {new Date().getFullYear()} <Box component="span" sx={{ color: '#C7CCD6', fontWeight: 600 }}>Tharani Jayathura</Box> &nbsp;&bull;&nbsp; Software Engineer, Sri Lanka
          </Typography>

          <Stack direction="row" spacing={1}>
            {socials.map((item) => (
              <IconButton
                key={item.label}
                component="a"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '2px',
                  color: '#8E95A2',
                  backgroundColor: '#181A1E',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: '#F26430',
                    borderColor: '#F26430',
                  },
                }}
              >
                {item.icon}
              </IconButton>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
