import React from 'react';
import {
  Box, Button, Card, CardContent, CardMedia, Container, Typography,
} from '@mui/material';

import { Link } from "react-router-dom";
import { tripIdeas } from "../../../data/tripIdeas";

export function ToursSection() {

  return (
    <Box component="section" id="tours" sx={{ bgcolor: 'background.paper', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" gutterBottom>Trip ideas</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Sample itineraries to help you plan an independent trip.</Typography>
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' } }}>
          {tripIdeas.map(idea => (
            <Card key={idea.title} sx={{ bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
              <CardMedia component="img" alt="" loading="lazy"
                image={`https://images.unsplash.com/photo-${idea.photo}?auto=format&fit=crop&q=80&w=800`}
                sx={{ aspectRatio: '16 / 10', objectFit: 'cover', bgcolor: 'divider' }}
              />
              <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 1.5, alignItems: 'flex-start' }}>
                <Typography variant="caption" color="text.secondary">{idea.destination}</Typography>
                <Typography variant="h3">{idea.title}</Typography>
                <Typography color="text.secondary">{idea.description}</Typography>
                <Button component={Link} to={`/trip-ideas/${idea.slug}`} aria-label={`View itinerary for ${idea.title}`} sx={{ mt: 'auto', px: 2 }}>
                  View itinerary
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
