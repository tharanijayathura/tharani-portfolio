import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Paper, 
  Grid, 
  IconButton, 
  Link, 
  Container,
  Snackbar,
  Alert,
  Stack,
  useTheme,
  Avatar,
} from '@mui/material';
import {
  Send as SendIcon,
  LocationOn,
  Phone,
  Email,
  LinkedIn,
  GitHub,
  Twitter,
  WhatsApp,
} from '@mui/icons-material';

const Contact = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  const accentColor = isDark ? '#64ffda' : '#1976d2';
  const headingStyle = {
    background: isDark ? 'linear-gradient(90deg, #64ffda, #3b82f6)' : 'none',
    WebkitBackgroundClip: isDark ? 'text' : 'initial',
    WebkitTextFillColor: isDark ? 'transparent' : 'initial',
    color: isDark ? 'transparent' : '#000000',
  };

  const glassPaper = {
    p: { xs: 2.5, md: 3.5 },
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: isDark ? 'rgba(17, 34, 64, 0.4)' : 'rgba(255, 255, 255, 0.45)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    borderRadius: '16px',
    border: isDark ? '1px solid rgba(100, 255, 218, 0.12)' : '1px solid rgba(255, 255, 255, 0.5)',
    boxShadow: isDark ? '0 12px 40px rgba(0, 0, 0, 0.35)' : '0 12px 40px rgba(0, 0, 0, 0.06)',
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setSnackbarMessage('Please fill in all required fields.');
      setSnackbarSeverity('error');
      setOpenSnackbar(true);
      return;
    }
    
    // Create WhatsApp message link
    const messageText = `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
    const encodedMessage = encodeURIComponent(messageText);
    const whatsappURL = `https://wa.me/94712599785?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    
    setSnackbarMessage('Redirecting to WhatsApp...');
    setSnackbarSeverity('success');
    setOpenSnackbar(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleCloseSnackbar = () => setOpenSnackbar(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    show: { opacity: 1, y: 0 },
  };

  const textFieldStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '12px',
      color: isDark ? '#e6f1ff' : '#0f172a',
      '& fieldset': { 
        borderColor: isDark ? 'rgba(100, 255, 218, 0.2)' : 'rgba(25, 118, 210, 0.2)',
        transition: 'border-color 0.2s ease',
      },
      '&:hover fieldset': { borderColor: accentColor },
      '&.Mui-focused fieldset': { borderColor: accentColor },
    },
    '& .MuiInputLabel-root': { 
      color: isDark ? '#8892b0' : '#475569',
      fontSize: '0.9rem',
    },
    '& .MuiInputLabel-root.Mui-focused': { color: accentColor },
  };

  return (
    <Box
      id="contact"
      ref={ref}
      sx={{
        py: { xs: 8, md: 14 },
        position: 'relative',
        overflow: 'hidden',
        background: isDark ? '#0a192f' : '#f8fafc',
        transition: 'background 0.3s ease',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box
          component={motion.div}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ duration: 0.55 }}
          sx={{ mb: 7, textAlign: 'center' }}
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
            Get In Touch
          </Typography>
          <Box sx={{
            width: 56, height: 4, borderRadius: 2,
            mx: 'auto',
            background: isDark
              ? 'linear-gradient(90deg, #64ffda, #1976d2)'
              : 'linear-gradient(90deg, #1976d2, #64ffda)',
          }} />
        </Box>

        {/* Contact Info and Form Grid */}
        <Grid container spacing={4} alignItems="stretch">
          
          {/* Left Column: Contact Information */}
          <Grid item xs={12} md={5}>
            <Box
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              transition={{ delay: 0.1, duration: 0.55 }}
              sx={{ height: '100%' }}
            >
              <Paper elevation={0} sx={glassPaper}>
                <Typography
                  variant="h5"
                  sx={{ 
                    color: isDark ? '#ffffff' : '#0f172a', 
                    fontWeight: 700, 
                    fontSize: '1.15rem',
                    mb: 2.2 
                  }}
                >
                  Contact Information
                </Typography>

                <Stack spacing={2.5} sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={2.5} alignItems="flex-start">
                    <Avatar sx={{ bgcolor: `${accentColor}15`, color: accentColor, width: 44, height: 44 }}>
                      <Email fontSize="small" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ color: isDark ? '#8892b0' : '#475569', fontWeight: 500 }}>Email</Typography>
                      <Link 
                        href="mailto:tharanijayathura1@gmail.com" 
                        underline="hover" 
                        sx={{ color: isDark ? '#ccd6f6' : '#0f172a', fontWeight: 600, fontSize: '0.95rem', '&:hover': { color: accentColor } }}
                      >
                        tharanijayathura1@gmail.com
                      </Link>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2.5} alignItems="flex-start">
                    <Avatar sx={{ bgcolor: `${accentColor}15`, color: accentColor, width: 44, height: 44 }}>
                      <LocationOn fontSize="small" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ color: isDark ? '#8892b0' : '#475569', fontWeight: 500 }}>Location</Typography>
                      <Typography sx={{ color: isDark ? '#ccd6f6' : '#0f172a', fontWeight: 600, fontSize: '0.95rem' }}>
                        Matara, Sri Lanka
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2.5} alignItems="flex-start">
                    <Avatar sx={{ bgcolor: `${accentColor}15`, color: accentColor, width: 44, height: 44 }}>
                      <Phone fontSize="small" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ color: isDark ? '#8892b0' : '#475569', fontWeight: 500 }}>Phone / WhatsApp</Typography>
                      <Link 
                        href="tel:+94712599785" 
                        underline="hover" 
                        sx={{ color: isDark ? '#ccd6f6' : '#0f172a', fontWeight: 600, fontSize: '0.95rem', '&:hover': { color: accentColor } }}
                      >
                        +94 71 259 9785
                      </Link>
                    </Box>
                  </Stack>
                </Stack>

                <Box sx={{ mt: 'auto' }}>
                  <Typography variant="body2" sx={{ color: isDark ? '#8892b0' : '#475569', mb: 2, fontWeight: 500 }}>
                    Connect with me:
                  </Typography>
                  <Stack direction="row" spacing={1.5}>
                    {[
                      { icon: <LinkedIn fontSize="small" />, url: 'https://www.linkedin.com/in/tharani-jayathura-96235226b/' },
                      { icon: <GitHub fontSize="small" />, url: 'https://github.com/tharanijayathura' },
                      { icon: <Twitter fontSize="small" />, url: 'https://x.com/mwgtharani' }
                    ].map((item, idx) => (
                      <IconButton 
                        key={idx}
                        href={item.url} 
                        target="_blank"
                        sx={{ 
                          color: isDark ? '#ccd6f6' : '#0f172a',
                          backgroundColor: isDark ? 'rgba(100, 255, 218, 0.08)' : 'rgba(25, 118, 210, 0.06)',
                          border: `1px solid ${isDark ? 'rgba(100, 255, 218, 0.15)' : 'rgba(25, 118, 210, 0.1)'}`,
                          '&:hover': { 
                            color: isDark ? '#0a192f' : '#ffffff', 
                            backgroundColor: accentColor,
                            borderColor: accentColor,
                          },
                          transition: 'all 0.25s ease',
                        }}
                      >
                        {item.icon}
                      </IconButton>
                    ))}
                  </Stack>
                </Box>
              </Paper>
            </Box>
          </Grid>

          {/* Right Column: Contact Form */}
          <Grid item xs={12} md={7}>
            <Box
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              transition={{ delay: 0.2, duration: 0.55 }}
              sx={{ height: '100%' }}
            >
              <Paper elevation={0} sx={glassPaper}>
                <Typography
                  variant="h5"
                  sx={{ 
                    color: isDark ? '#ffffff' : '#0f172a', 
                    fontWeight: 700, 
                    fontSize: '1.15rem',
                    mb: 2.2 
                  }}
                >
                  Send Me a Message
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    fullWidth
                    name="name"
                    label="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    size="small"
                    sx={textFieldStyles}
                    InputProps={{
                      sx: {
                        height: 42,
                        '& .MuiInputBase-input': { fontSize: '0.85rem' },
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    name="email"
                    label="Your Email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    size="small"
                    sx={textFieldStyles}
                    InputProps={{
                      sx: {
                        height: 42,
                        '& .MuiInputBase-input': { fontSize: '0.85rem' },
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    name="subject"
                    label="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    variant="outlined"
                    required
                    size="small"
                    sx={textFieldStyles}
                    InputProps={{
                      sx: {
                        height: 42,
                        '& .MuiInputBase-input': { fontSize: '0.85rem' },
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    name="message"
                    label="Message"
                    value={formData.message}
                    onChange={handleChange}
                    variant="outlined"
                    multiline
                    rows={4}
                    required
                    sx={textFieldStyles}
                    InputProps={{
                      sx: {
                        '& textarea': {
                          fontSize: '0.85rem',
                          lineHeight: 1.6,
                        },
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<SendIcon />}
                    sx={{
                      mt: 1,
                      background: isDark
                        ? 'linear-gradient(135deg, #64ffda, #3b82f6)'
                        : 'linear-gradient(135deg, #1976d2, #0d47a1)',
                      color: isDark ? '#0a192f' : '#ffffff',
                      fontWeight: 700,
                      py: 1.4,
                      px: 4,
                      borderRadius: '12px',
                      textTransform: 'none',
                      fontSize: '0.95rem',
                      boxShadow: 'none',
                      alignSelf: 'flex-start',
                      '&:hover': {
                        opacity: 0.9,
                        boxShadow: isDark
                          ? '0 4px 20px rgba(100, 255, 218, 0.25)'
                          : '0 4px 20px rgba(25, 118, 210, 0.25)',
                      },
                    }}
                  >
                    Send Message
                  </Button>
                </Box>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Alert popup notifications */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ 
            width: '100%',
            backgroundColor: snackbarSeverity === 'success' 
              ? (isDark ? 'rgba(100, 255, 218, 0.25)' : 'rgba(25, 118, 210, 0.95)')
              : (isDark ? 'rgba(239, 68, 68, 0.25)' : 'rgba(239, 68, 68, 0.95)'),
            color: '#ffffff',
            border: `1px solid ${snackbarSeverity === 'success' ? accentColor : '#ef4444'}`,
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Floating WhatsApp Chat Button */}
      <Box
        component={motion.a}
        href="https://wa.me/94712599785?text=Hi%20Tharani,%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect!"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08, boxShadow: '0 8px 25px rgba(37, 211, 102, 0.35)' }}
        whileTap={{ scale: 0.95 }}
        sx={{
          position: 'fixed',
          bottom: { xs: 20, md: 30 },
          right: { xs: 20, md: 30 },
          width: { xs: 48, sm: 54 },
          height: { xs: 48, sm: 54 },
          borderRadius: '50%',
          backgroundColor: isDark ? 'rgba(10, 25, 47, 0.85)' : 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1.5px solid rgba(37, 211, 102, 0.4)',
          color: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isDark
            ? '0 10px 30px rgba(0, 0, 0, 0.4)'
            : '0 10px 30px rgba(0, 0, 0, 0.08)',
          zIndex: 9999,
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: isDark ? 'rgba(10, 25, 47, 0.95)' : '#ffffff',
            borderColor: '#25D366',
          }
        }}
        aria-label="Chat on WhatsApp"
      >
        <WhatsApp sx={{ fontSize: { xs: '1.4rem', sm: '1.65rem' }, color: '#25D366' }} />
      </Box>
    </Box>
  );
};

export default Contact;
