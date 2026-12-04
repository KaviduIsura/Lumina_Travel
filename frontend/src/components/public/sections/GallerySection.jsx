import React from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Link } from 'react-router-dom';
import { destinations } from '../../../data/destinations';

const gallery = ['amalfi-coast', 'kyoto', 'maldives'].map(slug =>
  destinations.find(destination => destination.slug === slug)
);

export function GallerySection() {
  return (
    <Box component="section" id="gallery" sx={{ py: { xs: 7, md: 11 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" gutterBottom>Postcards from the collection</Typography>
        <Box sx={{
          display: 'grid', gap: 2, mt: 3,
          gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' },
          gridTemplateRows: { md: '220px 220px' },
        }}>
          {gallery.map((destination, index) => (
            <Button
              component={Link}
              to={`/destinations/${destination.slug}`}
              key={destination.slug}
              endIcon={<ArrowOutwardIcon />}
              sx={{
                isolation: 'isolate', position: 'relative', overflow: 'hidden',
                gridRow: { md: index === 0 ? 'span 2' : 'auto' },
                minHeight: { xs: index === 0 ? 240 : 190, md: 0 },
                justifyContent: 'space-between', alignItems: 'end', textAlign: 'left',
                p: { xs: 2, md: 3 }, bgcolor: 'primary.main', color: 'white',
                '&:hover': { bgcolor: 'primary.main' },
                '&:hover img': { transform: 'scale(1.04)' },
              }}
            >
              <Box component="img" src={destination.image} alt="" loading="lazy" decoding="async"
                sx={{ position: 'absolute', inset: 0, zIndex: -2, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .3s' }}
              />
              <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, background: 'linear-gradient(0deg, rgba(16,42,67,.92), transparent 70%)' }} />
              <Typography component="span" variant="h3">{destination.title}</Typography>
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
