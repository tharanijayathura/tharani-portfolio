import React, { useState, useEffect } from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import getTheme from './theme';
import Achievements from "./components/Achievements";
import Stats from "./components/Stats";
import GitHubContributions from "./components/GitHubContributions";

function App() {
  // Default to matte-black dark theme
  const [mode, setMode] = useState(() => {
    const savedMode = localStorage.getItem('portfolioThemeMode');
    return savedMode || 'dark';
  });

  const theme = React.useMemo(() => getTheme(mode), [mode]);

  const toggleTheme = () => {
    const newMode = mode === 'dark' ? 'light' : 'dark';
    setMode(newMode);
    localStorage.setItem('portfolioThemeMode', newMode);
  };

  // Sync mobile browser status bar color
  useEffect(() => {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#181A1E' : '#F4F3F1');
    }
  }, [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ width: '100%', minHeight: '100vh', overflowX: 'clip' }}>
        <Navbar mode={mode} toggleTheme={toggleTheme} />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <GitHubContributions />
        <Achievements />
        <Stats />
        <Contact />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
