import React, { useEffect, useState } from 'react';
import { HeroSection } from './sections/HeroSection';
import { DestinationsSection } from './sections/DestinationsSection';
import { ExperiencesSection } from './sections/ExperiencesSection';
import { ToursSection } from './sections/ToursSection';
import { GallerySection } from './sections/GallerySection';
import { BlogSection } from './sections/BlogSection';
import { FooterSection } from './sections/FooterSection';
import { Box, Button, Container, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import { brand } from '../../theme/publicTheme';

export function Home() {
  const [query, setQuery] = useState('');
  const [searchVersion, setSearchVersion] = useState(0);

  function searchDestinations(value) {
    setQuery(value);
    setSearchVersion(version => version + 1);
  }

  useEffect(() => {
    if (!searchVersion) return;
    const results = document.getElementById('destination-results');
    results.focus({ preventScroll: true });
    results.scrollIntoView({ block: 'start' });
  }, [searchVersion]);

  return (
    <>
      <HeroSection onSearch={searchDestinations} />
      <DestinationsSection key={searchVersion} query={query} onQueryChange={setQuery} />
      <ExperiencesSection onExplore={searchDestinations} />
      <ToursSection />
      <Box component="section" aria-labelledby="home-planner-title" sx={{ py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
          <Box sx={{
            display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 1fr' },
            gap: { xs: 4, md: 7 }, alignItems: 'center',
            bgcolor: brand.navy, color: brand.ivory, borderRadius: 1,
            p: { xs: 3, sm: 5, md: 7 },
          }}>
            <Box>
              <ExploreOutlinedIcon sx={{ color: brand.sand, mb: 2 }} />
              <Typography id="home-planner-title" variant="h2">Start with a question</Typography>
              <Typography sx={{ mt: 2, color: '#e5e2da', maxWidth: 430 }}>
                Use the AI Trip Planner to explore a destination or sketch an itinerary from available travel guides.
              </Typography>
              <Button component={Link} to="/planner" endIcon={<ArrowOutwardIcon />}
                sx={{ mt: 3, bgcolor: brand.sand, color: brand.navy, '&:hover': { bgcolor: brand.ivory } }}>
                Open the AI Trip Planner
              </Button>
            </Box>
            <Stack spacing={0} sx={{ p: { xs: 2, sm: 3 }, bgcolor: brand.ivory, color: brand.ink, borderRadius: 1 }}>
              <Typography component="h3" fontWeight={600} sx={{ mb: 1 }}>Try asking</Typography>
              {['Help me sketch a trip to Bali.', 'What can I learn about the Maldives from the travel guides?'].map(prompt => (
                <MuiLink component={Link} to={{ pathname: '/planner', search: new URLSearchParams({ prompt }).toString() }}
                  key={prompt} underline="hover" sx={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2,
                    minHeight: 56, py: 1, borderTop: '1px solid', borderColor: 'divider',
                  }}>
                  {prompt}<ArrowOutwardIcon fontSize="small" sx={{ flexShrink: 0 }} />
                </MuiLink>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>
      <GallerySection />
      <BlogSection />
      <Box component="section" id="about" sx={{ py: { xs: 6, md: 9 }, bgcolor: brand.white }}>
        <Container maxWidth="md">
          <Typography variant="h2" gutterBottom>About Lumina Travel</Typography>
          <Typography color="text.secondary">Lumina Travel brings destination discovery, independent trip ideas, and a source-backed AI assistant into one place.</Typography>
        </Container>
      </Box>
      <FooterSection />
    </>
  );
}
