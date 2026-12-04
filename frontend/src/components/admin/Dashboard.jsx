import React from 'react';
import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export function Dashboard() {
  return (
    <Box>
      <Typography variant="h4" component="h1" fontWeight={700} gutterBottom>Travel admin</Typography>
      <Card sx={{ maxWidth: 560, mt: 3 }}>
        <CardContent>
          <Typography variant="h6" component="h2" gutterBottom>Knowledge base</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Review uploaded documents and choose which new sources the public assistant can use.
          </Typography>
          <Button variant="contained" component={Link} to="knowledge-base">Manage documents</Button>
        </CardContent>
      </Card>
    </Box>
  );
}
