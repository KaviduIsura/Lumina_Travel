import React, { useState } from 'react';
import {
  Box, Button, Card, CardContent, CardMedia, Chip, Container, MenuItem, Stack, TextField, Typography,
} from '@mui/material';

import { Link } from "react-router-dom";
import { destinations } from "../../../data/destinations";

export function DestinationsSection({ query, onQueryChange }) {
  const [region, setRegion] = useState('all');
  const [sort, setSort] = useState('featured');
  const terms = query.trim().toLowerCase().split(/\s+/);
  const results = destinations.filter((destination) => {
    const searchable = [destination.title, destination.region, destination.landscape, destination.description].join(' ').toLowerCase();
    return (region === 'all' || region === destination.region) && terms.every(term => searchable.includes(term));
  });
  if (sort !== 'featured') {
    results.sort((a, b) => sort === 'ascending' ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title));
  }

  function reset() {
    onQueryChange('');
    setRegion('all');
    setSort('featured');
  }

  return (
    <Box component="section" id="destinations" sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography id="destination-results" tabIndex={-1} variant="h2" gutterBottom>Explore destinations</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ my: 3 }}>
          <TextField label="Search destinations" value={query} onChange={event => onQueryChange(event.target.value)} fullWidth />
          <TextField select label="Region" value={region} onChange={event => setRegion(event.target.value)} sx={{ minWidth: 150 }}>
            <MenuItem value="all">All regions</MenuItem>
            <MenuItem value="Asia">Asia</MenuItem>
            <MenuItem value="Europe">Europe</MenuItem>
          </TextField>
          <TextField select label="Sort by" value={sort} onChange={event => setSort(event.target.value)} sx={{ minWidth: 160 }}>
            <MenuItem value="featured">Featured</MenuItem>
            <MenuItem value="ascending">Name (A–Z)</MenuItem>
            <MenuItem value="descending">Name (Z–A)</MenuItem>
          </TextField>
        </Stack>
        <Typography role="status" color="text.secondary" sx={{ mb: 2 }}>
          {results.length ? `${results.length} ${results.length === 1 ? 'destination' : 'destinations'}` : 'No destinations match your search.'}
        </Typography>
        {!results.length && <Button variant="outlined" onClick={reset}>Clear filters</Button>}
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: `repeat(${results.length === 6 ? 4 : 3}, minmax(0, 1fr))` } }}>
          {results.map((destination, index) => (
            <Card key={destination.slug} sx={{
              display: 'flex', flexDirection: 'column',
              gridColumn: { md: (results.length === 6 && index < 2) || (index === 0 && results.length % 3 === 2) ? 'span 2' : 'auto' },
            }}>
              <CardMedia component="img" image={destination.image} alt="" loading="lazy" decoding="async" sx={{ height: { xs: 235, md: 290 }, objectFit: 'cover', bgcolor: 'divider' }} />
              <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, alignItems: 'flex-start', gap: 1.5 }}>
                <Chip size="small" label={`${destination.region} · ${destination.landscape}`} />
                <Typography variant="h3">{destination.title}</Typography>
                <Typography color="text.secondary">{destination.description}</Typography>
                <Button component={Link} to={`/destinations/${destination.slug}`} aria-label={`Explore ${destination.title}`} sx={{ mt: 'auto', px: 2 }}>
                  Explore destination
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
