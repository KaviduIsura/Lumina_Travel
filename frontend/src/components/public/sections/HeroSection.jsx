import React from 'react';
import { Box, Button, Container, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import { brand } from '../../../theme/publicTheme';

const heroPhoto = 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=82';

export function HeroSection({ onSearch }) {
  function search(event) {
    event.preventDefault();
    onSearch(new FormData(event.currentTarget).get('destination').trim());
  }

  return (
    <Box component="section" id="hero">
      <Box sx={{
        position: 'relative', isolation: 'isolate', display: 'grid', alignItems: 'end',
        minHeight: { xs: 'max(560px, 88svh)', md: 'max(650px, 92svh)' }, bgcolor: brand.navy, color: 'white', overflow: 'hidden',
      }}>
        <Box component="img" alt="" fetchPriority="high" src={`${heroPhoto}&w=1600`}
          srcSet={`${heroPhoto}&w=800 800w, ${heroPhoto}&w=1600 1600w, ${heroPhoto}&w=2200 2200w`}
          sizes="100vw" sx={{ position: 'absolute', width: '100%', height: '100%', inset: 0, objectFit: 'cover', zIndex: -2 }}
        />
        <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, background: 'linear-gradient(90deg, rgba(16,42,67,.87), rgba(16,42,67,.26)), linear-gradient(0deg, rgba(16,42,67,.40), transparent 55%), linear-gradient(180deg, rgba(16,42,67,.70), transparent 28%)' }} />
        <Container maxWidth="lg" sx={{ pt: { xs: 12, md: 15 }, pb: { xs: 5, md: 8 } }}>
          <Typography variant="h1" sx={{ maxWidth: 890, fontSize: 'clamp(2.75rem, 7.2vw, 7.3rem)' }}>
            Discover the world.<br />Travel beyond ordinary.
          </Typography>
          <Typography sx={{ maxWidth: 490, mt: 2.5, mb: 3.5, color: '#f7f4ed' }}>
            Browse destinations, find itinerary ideas, and plan your next trip.
          </Typography>
          <Stack direction="row" gap={1.5} flexWrap="wrap" sx={{ mb: 4 }}>
            <Button href="#destinations" endIcon={<ArrowForwardIcon />} sx={{ bgcolor: brand.sand, color: brand.navy, '&:hover': { bgcolor: brand.ivory } }}>Explore destinations</Button>
            <Button component={Link} to="/planner" variant="outlined" color="inherit">Plan with AI</Button>
          </Stack>
          <Stack component="form" role="search" aria-label="Search the destination catalog" onSubmit={search}
            direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ bgcolor: brand.ivory, borderRadius: 1, p: 1, maxWidth: 560 }}
          >
            <TextField name="destination" label="Where would you like to go?" fullWidth
              slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchOutlinedIcon /></InputAdornment> } }}
            />
            <Button type="submit" variant="contained" sx={{ flexShrink: 0 }}>Find destinations</Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
