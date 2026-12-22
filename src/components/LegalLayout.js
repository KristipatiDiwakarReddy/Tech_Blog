import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Stack,
  Link as MuiLink,
  Divider,
  alpha,
} from '@mui/material';

export default function LegalLayout({ overline, title, subtitle, updatedAt, sections }) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Box sx={{ maxWidth: 720, mb: { xs: 4, md: 6 } }}>
        <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1.5 }}>
          {overline}
        </Typography>
        <Typography
          variant="h2"
          component="h1"
          sx={{ fontSize: { xs: '2.1rem', md: '2.9rem' }, mb: 2 }}
        >
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
          {subtitle}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontFamily: '"JetBrains Mono", monospace' }}
        >
          Last updated: {updatedAt}
        </Typography>
      </Box>

      <Divider sx={{ mb: { xs: 4, md: 6 } }} />

      <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-start">
        <Grid size={{ xs: 12, md: 3.5 }} sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: 96 }}>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            On this page
          </Typography>
          <Stack spacing={1.25} component="nav" aria-label="Document sections">
            {sections.map((section, idx) => (
              <MuiLink
                key={section.id}
                href={`#${section.id}`}
                underline="none"
                color="text.secondary"
                sx={{
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 1.25,
                  transition: 'color 0.18s ease',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <Box
                  component="span"
                  sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem', opacity: 0.65 }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </Box>
                <span>{section.title}</span>
              </MuiLink>
            ))}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 8.5 }}>
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              borderRadius: 4,
              borderColor: 'divider',
              bgcolor: (theme) =>
                theme.palette.mode === 'dark'
                  ? alpha(theme.palette.background.paper, 0.85)
                  : theme.palette.background.paper,
            }}
          >
            <Stack spacing={4.5} divider={<Divider />}>
              {sections.map((section, idx) => (
                <Box key={section.id} id={section.id} sx={{ scrollMarginTop: 100 }}>
                  <Stack direction="row" spacing={1.5} alignItems="baseline" sx={{ mb: 1.5 }}>
                    <Typography
                      variant="caption"
                      color="primary.main"
                      sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </Typography>
                    <Typography variant="h5" component="h2" sx={{ fontSize: '1.28rem' }}>
                      {section.title}
                    </Typography>
                  </Stack>
                  <Box sx={{ color: 'text.secondary', '& p:last-of-type': { mb: 0 } }}>
                    {section.content}
                  </Box>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
