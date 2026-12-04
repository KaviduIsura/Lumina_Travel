import React from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { destinations } from '../../../data/destinations';

const experiences = [
  ['Island escapes', 'Island', 'maldives'],
  ['Mountain journeys', 'Mountains', 'switzerland'],
  ['Cultural breaks', 'Culture', 'kyoto'],
  ['Coastal stays', 'Coast', 'amalfi-coast'],
];

export function ExperiencesSection({ onExplore }) {
  return (
    <Box component="section" id="experiences" sx={{ bgcolor: 'background.paper', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" gutterBottom>Travel your way</Typography>
        <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, mt: 3 }}>
          {experiences.map(([label, term, slug]) => (
            <Button key={slug} onClick={() => onExplore(term)} color="inherit"
              sx={{ position: 'relative', isolation: 'isolate', overflow: 'hidden', minHeight: { xs: 145, md: 185 }, justifyContent: 'space-between', alignItems: 'end', p: 2, color: 'white', bgcolor: 'primary.main', '&:hover img': { transform: 'scale(1.035)' } }}
            >
              <Box component="img" src={destinations.find(destination => destination.slug === slug).image} alt="" loading="lazy"
                sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: -2, transition: 'transform .25s' }} />
              <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, background: 'linear-gradient(0deg, rgba(16,42,67,.9), transparent 85%)' }} />
              <Typography component="span" variant="h3" sx={{ fontSize: '1.3rem', textAlign: 'left' }}>{label}</Typography>
              <ArrowOutwardIcon fontSize="small" />
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
