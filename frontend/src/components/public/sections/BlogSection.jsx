import React from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const entries = [
  ['Choose a home base', 'List the places you most want to visit and group them by area. Pick a base that keeps the trips between them manageable.'],
  ['Build a trip budget', 'Set aside separate amounts for transport, accommodation, meals, and activities. Leave a buffer for changes during the trip.'],
  ['Pack around your itinerary', 'Start with the activities you have planned. Pack layers you can reuse, and check your carrier’s bag allowance before you leave.'],
];

export function BlogSection() {
  return (
    <Box component="section" id="blog" sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Typography variant="h2" gutterBottom sx={{ mb: 3 }}>Travel journal</Typography>
        {entries.map(([title, detail], index) => (
          <Accordion key={title} disableGutters>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} id={`journal-${index}`} aria-controls={`journal-details-${index}`}>
              <Typography component="span" fontWeight={600}>{title}</Typography>
            </AccordionSummary>
            <AccordionDetails><Typography color="text.secondary">{detail}</Typography></AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}
