import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { destinations } from '../../data/destinations';
import { tripIdeas } from '../../data/tripIdeas';
import { brand } from '../../theme/publicTheme';

export function DetailPage({ type }) {
  const { slug } = useParams();
  const isDestination = type === 'destination';
  const entry = (isDestination ? destinations : tripIdeas).find(item => item.slug === slug);
  const back = isDestination ? '/#destinations' : '/#tours';

  if (!entry) {
    return (
      <Container sx={{ py: 10 }}>
        <Typography variant="h1" sx={{ fontSize: '3rem' }}>Page unavailable</Typography>
        <Button component={Link} to={back}>Return to the collection</Button>
      </Container>
    );
  }

  const related = isDestination && tripIdeas.find(idea => idea.destinationSlug === entry.slug);
  const image = entry.image ?? `https://images.unsplash.com/photo-${entry.photo}?auto=format&fit=crop&q=80&w=1600`;

  return (
    <>
      <Box sx={{ position: 'relative', bgcolor: brand.navy, color: 'white', minHeight: { xs: 380, md: 550 }, display: 'grid', alignItems: 'end', isolation: 'isolate' }}>
        <Box component="img" src={image} alt="" fetchPriority="high" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: -2 }} />
        <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, background: 'linear-gradient(0deg, rgba(16,42,67,.92), rgba(16,42,67,.1))' }} />
        <Container maxWidth="lg" sx={{ py: 5 }}>
          <Typography component="p" sx={{ color: brand.sand, mb: 1 }}>{isDestination ? entry.region + ' · ' + entry.landscape : entry.destination}</Typography>
          <Typography variant="h1">{entry.title}</Typography>
        </Container>
      </Box>
      <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
        <Button component={Link} to={back} sx={{ mb: 3 }}>← Back to {isDestination ? 'destinations' : 'trip ideas'}</Button>
        <Typography variant="h2" gutterBottom>{isDestination ? 'Planning your visit' : 'Sample itinerary'}</Typography>
        <Typography variant="body1">{entry.description}</Typography>
        {isDestination ? <Typography sx={{ mt: 2 }}>{entry.idea}</Typography> : (
          <Stack component="ol" spacing={2} sx={{ pl: 3, my: 3 }}>
            {entry.stops.map(stop => <Typography component="li" key={stop}>{stop}</Typography>)}
          </Stack>
        )}
        <Stack direction={{ xs: 'column', sm: 'row' }} gap={2} sx={{ mt: 4 }}>
          <Button component={Link} to="/planner" variant="contained">Ask the trip planner</Button>
          {related && <Button component={Link} to={`/trip-ideas/${related.slug}`} variant="outlined">View {related.title}</Button>}
          {!isDestination && <Button component={Link} to={`/destinations/${entry.destinationSlug}`} variant="outlined">Explore destination</Button>}
        </Stack>
      </Container>
    </>
  );
}
