import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Box,
  Typography,
  TextField,
  IconButton,
  Container,
  Snackbar,
  Alert,
  Stack,
  CircularProgress,
} from '@mui/material';
import {
  LocationOnOutlined,
  PhoneOutlined,
  EmailOutlined,
  LinkedIn,
  GitHub,
  Twitter,
  WhatsApp,
  ArrowForward,
  NorthEast,
} from '@mui/icons-material';

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [isSending, setIsSending] = useState(false);

  const heroFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setSnackbarMessage('Please fill in all required fields.');
      setSnackbarSeverity('error');
      setOpenSnackbar(true);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setSnackbarMessage('Please enter a valid email address.');
      setSnackbarSeverity('error');
      setOpenSnackbar(true);
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch('https://formsubmit.co/ajax/tharanijayathura1@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _replyto: email.trim(),
          _subject: `Portfolio Inquiry: ${subject.trim()}`,
          subject: subject.trim(),
          message: message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Email delivery failed');
      }

      setSnackbarMessage('Email sent successfully! I will get back to you soon.');
      setSnackbarSeverity('success');
      setOpenSnackbar(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      setSnackbarMessage('Failed to send email. Please try again or email tharanijayathura1@gmail.com directly.');
      setSnackbarSeverity('error');
      setOpenSnackbar(true);
    } finally {
      setIsSending(false);
    }
  };

  const handleCloseSnackbar = () => setOpenSnackbar(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const textFieldStyles = {
    '& .MuiOutlinedInput-root': {
      fontFamily: heroFont,
      borderRadius: '2px',
      color: '#F5EFE6',
      backgroundColor: '#15171B',
      fontSize: '0.9rem',
      '& fieldset': {
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
      '&:hover fieldset': {
        borderColor: 'rgba(255, 255, 255, 0.25)',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#F26430',
        borderWidth: '1.5px',
      },
    },
    '& .MuiInputLabel-root': {
      fontFamily: heroFont,
      color: '#7E8592',
      fontSize: '0.84rem',
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: '#F26430',
    },
  };

  const contactItems = [
    {
      icon: <EmailOutlined sx={{ fontSize: '1.1rem' }} />,
      label: 'Email',
      value: 'tharanijayathura1@gmail.com',
      href: 'mailto:tharanijayathura1@gmail.com',
    },
    {
      icon: <PhoneOutlined sx={{ fontSize: '1.1rem' }} />,
      label: 'Phone / WhatsApp',
      value: '+94 71 259 9785',
      href: 'tel:+94712599785',
    },
    {
      icon: <LocationOnOutlined sx={{ fontSize: '1.1rem' }} />,
      label: 'Location',
      value: 'Sri Lanka',
      href: null,
    },
  ];

  const socials = [
    { icon: <GitHub sx={{ fontSize: '1.1rem' }} />, name: 'GitHub', url: 'https://github.com/tharanijayathura' },
    { icon: <LinkedIn sx={{ fontSize: '1.1rem' }} />, name: 'LinkedIn', url: 'https://www.linkedin.com/in/tharani-jayathura-96235226b/' },
    { icon: <Twitter sx={{ fontSize: '1.1rem' }} />, name: 'X / Twitter', url: 'https://x.com/mwgtharani' },
  ];

  return (
    <Box
      id="contact"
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
        {/* Top Editorial Header */}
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
            mb: { xs: 4.5, md: 6 },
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
                08 &nbsp;//&nbsp; Get In Touch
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
              Let&apos;s Build Together
              <Box component="span" sx={{ color: '#F26430' }}>
                .
              </Box>
            </Typography>
          </Box>

          <Stack direction="row" alignItems="center" spacing={1.2}>
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#F26430',
                boxShadow: '0 0 10px rgba(242, 100, 48, 0.75)',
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
              Available for Engineering Roles &amp; Projects
            </Typography>
          </Stack>
        </Box>

        {/* Responsive 2-Column Editorial Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '0.95fr 1.05fr' },
            gap: { xs: 3, md: 4 },
            alignItems: 'stretch',
          }}
        >
          {/* LEFT COLUMN: Direct Channels & Socials */}
          <Box
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.1 }}
            sx={{
              backgroundColor: '#1D2025',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderLeft: '2px solid #F26430',
              p: { xs: 2.5, sm: 3.5, md: 4.5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 3.5,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: { xs: '1.25rem', sm: '1.5rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: '#F5EFE6',
                  mb: 1.2,
                }}
              >
                Direct Contact Channels
              </Typography>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: { xs: '0.88rem', sm: '0.93rem' },
                  lineHeight: 1.7,
                  color: '#949AA6',
                  mb: 3.5,
                }}
              >
                Whether you have a software engineering opportunity, full-stack web or mobile project, or cybersecurity inquiry, feel free to reach out directly.
              </Typography>

              {/* Architectural Contact Rows */}
              <Box sx={{ borderTop: '1px solid rgba(255, 255, 255, 0.07)' }}>
                {contactItems.map((item) => {
                  const content = (
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      spacing={2}
                      sx={{
                        py: 2.2,
                        borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                        transition: 'all 0.2s ease',
                        ...(item.href && {
                          '&:hover': {
                            pl: 1,
                            '& .contact-val': { color: '#F26430' },
                          },
                        }),
                      }}
                    >
                      <Stack direction="row" alignItems="center" spacing={2} sx={{ minWidth: 0 }}>
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            flexShrink: 0,
                            backgroundColor: '#15171B',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            color: '#F26430',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {item.icon}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontFamily: heroFont,
                              fontSize: '0.68rem',
                              fontWeight: 700,
                              letterSpacing: '0.16em',
                              textTransform: 'uppercase',
                              color: '#6E7582',
                              mb: 0.3,
                            }}
                          >
                            {item.label}
                          </Typography>
                          <Typography
                            className="contact-val"
                            sx={{
                              fontFamily: heroFont,
                              fontSize: { xs: '0.86rem', sm: '0.95rem' },
                              fontWeight: 700,
                              color: '#F5EFE6',
                              wordBreak: 'break-word',
                              transition: 'color 0.2s ease',
                            }}
                          >
                            {item.value}
                          </Typography>
                        </Box>
                      </Stack>

                      {item.href && (
                        <NorthEast sx={{ fontSize: '0.95rem', color: '#5E6470', flexShrink: 0 }} />
                      )}
                    </Stack>
                  );

                  return item.href ? (
                    <Box
                      key={item.label}
                      component="a"
                      href={item.href}
                      sx={{ textDecoration: 'none', display: 'block' }}
                    >
                      {content}
                    </Box>
                  ) : (
                    <Box key={item.label}>{content}</Box>
                  );
                })}
              </Box>
            </Box>

            {/* Bottom Socials & Direct WhatsApp Row */}
            <Box>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#6E7582',
                  mb: 1.5,
                }}
              >
                Profiles &amp; Instant Chat
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'stretch', sm: 'center' }}
                justifyContent="space-between"
                spacing={1.5}
              >
                <Stack direction="row" spacing={1.2}>
                  {socials.map((s) => (
                    <IconButton
                      key={s.name}
                      component="a"
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '2px',
                        backgroundColor: '#15171B',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#C7CCD6',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          borderColor: '#F26430',
                          color: '#F26430',
                          backgroundColor: 'rgba(242, 100, 48, 0.08)',
                        },
                      }}
                    >
                      {s.icon}
                    </IconButton>
                  ))}
                </Stack>

                <Box
                  component="a"
                  href="https://wa.me/94712599785?text=Hi%20Tharani,%20I%20saw%20your%20portfolio!"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                    px: 2.4,
                    py: 1.1,
                    backgroundColor: '#15171B',
                    border: '1px solid rgba(242, 100, 48, 0.45)',
                    color: '#F5EFE6',
                    textDecoration: 'none',
                    fontFamily: heroFont,
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    transition: 'all 0.22s ease',
                    '&:hover': {
                      backgroundColor: '#F26430',
                      borderColor: '#F26430',
                      color: '#FFFFFF',
                    },
                  }}
                >
                  <WhatsApp sx={{ fontSize: '1.05rem' }} />
                  <span>WhatsApp Chat</span>
                </Box>
              </Stack>
            </Box>
          </Box>

          {/* RIGHT COLUMN: Matte Architectural Inquiry Form */}
          <Box
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ duration: 0.55, delay: 0.18 }}
            sx={{
              backgroundColor: '#1D2025',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderTop: '2px solid #F26430',
              p: { xs: 2.5, sm: 3.5, md: 4.5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: { xs: '1.25rem', sm: '1.5rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: '#F5EFE6',
                  mb: 1,
                }}
              >
                Send a Message
              </Typography>
              <Typography
                sx={{
                  fontFamily: heroFont,
                  fontSize: { xs: '0.86rem', sm: '0.92rem' },
                  lineHeight: 1.65,
                  color: '#949AA6',
                  mb: 3,
                }}
              >
                Send me an email directly through this form — I typically reply within 24 hours.
              </Typography>

              <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
              >
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                    gap: 2,
                  }}
                >
                  <TextField
                    fullWidth
                    name="name"
                    label="Your Name"
                    size="small"
                    value={formData.name}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    sx={textFieldStyles}
                  />
                  <TextField
                    fullWidth
                    name="email"
                    label="Your Email"
                    size="small"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    sx={textFieldStyles}
                  />
                </Box>

                <TextField
                  fullWidth
                  name="subject"
                  label="Subject"
                  size="small"
                  value={formData.subject}
                  onChange={handleChange}
                  variant="outlined"
                  required
                  sx={textFieldStyles}
                />

                <TextField
                  fullWidth
                  name="message"
                  label="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  variant="outlined"
                  multiline
                  rows={4}
                  required
                  sx={textFieldStyles}
                />

                <Box
                  component="button"
                  type="submit"
                  disabled={isSending}
                  sx={{
                    cursor: isSending ? 'not-allowed' : 'pointer',
                    opacity: isSending ? 0.75 : 1,
                    mt: 1,
                    width: '100%',
                    py: 1.5,
                    px: 3,
                    border: 'none',
                    backgroundColor: '#F26430',
                    color: '#FFFFFF',
                    fontFamily: heroFont,
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1.2,
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      backgroundColor: isSending ? '#F26430' : '#D94E1F',
                      '& .send-arrow': { transform: isSending ? 'none' : 'translateX(4px)' },
                    },
                  }}
                >
                  {isSending ? (
                    <>
                      <CircularProgress size={16} sx={{ color: '#FFFFFF' }} />
                      <span>Sending Email...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Email</span>
                      <ArrowForward className="send-arrow" sx={{ fontSize: '1rem', transition: 'transform 0.2s ease' }} />
                    </>
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Matte Toast Notification */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{
            fontFamily: heroFont,
            width: '100%',
            backgroundColor: snackbarSeverity === 'success' ? '#1D2025' : '#991B1B',
            color: '#F5EFE6',
            border: snackbarSeverity === 'success' ? '1px solid #F26430' : '1px solid #EF4444',
            borderRadius: '2px',
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Sleek Matte-Black & Burnt-Orange Floating WhatsApp Button */}
      <Box
        component={motion.a}
        href="https://wa.me/94712599785?text=Hi%20Tharani,%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect!"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 22 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
        sx={{
          position: 'fixed',
          bottom: { xs: 18, md: 28 },
          right: { xs: 18, md: 28 },
          width: { xs: 48, sm: 52 },
          height: { xs: 48, sm: 52 },
          borderRadius: '50%',
          backgroundColor: '#1D2025',
          border: '1.5px solid #F26430',
          color: '#F5EFE6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 28px rgba(0, 0, 0, 0.55)',
          zIndex: 1000,
          transition: 'all 0.25s ease',
          '&:hover': {
            backgroundColor: '#F26430',
            color: '#FFFFFF',
          },
        }}
      >
        <WhatsApp sx={{ fontSize: { xs: '1.45rem', sm: '1.6rem' } }} />
      </Box>
    </Box>
  );
};

export default Contact;
