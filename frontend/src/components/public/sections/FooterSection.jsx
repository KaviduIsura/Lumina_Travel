import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Link, Stack, Typography } from '@mui/material';

export function FooterSection() {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', py: 5 }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }} justifyContent="space-between" gap={2}>
          <Typography fontWeight={800}>Lumina Travel</Typography>
          <Stack component="nav" aria-label="Footer navigation" direction="row" gap={2} useFlexGap flexWrap="wrap">
            <Link color="inherit" href="#destinations">Destinations</Link>
            <Link color="inherit" href="#tours">Trip ideas</Link>
            <Link color="inherit" component={RouterLink} to="/planner">AI Trip Planner</Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
