import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link as MuiLink,
  Divider,
  Stack,
  IconButton,
  alpha,
} from '@mui/material';
import { Link } from 'react-router-dom';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import InstagramIcon from '@mui/icons-material/Instagram';
import BrandMark from './BrandMark';
import { CATEGORIES } from '../data/articles';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Articles', path: '/articles' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Disclaimer', path: '/disclaimer' },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 8, md: 12 },
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: (theme) =>
          theme.palette.mode === 'dark'
            ? alpha('#000000', 0.28)
            : alpha('#111318', 0.02),
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <BrandMark />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 2, maxWidth: 320, lineHeight: 1.7 }}
            >
              Tech in Unique — practical tutorials, honest hardware reviews, and clear engineering
              guides crafted to solve everyday tech problems.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2.5 }}>
              <IconButton
                component="a"
                href="mailto:diwakar@aiotechkd.com"
                aria-label="Email AIO TECH"
                size="small"
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                }}
              >
                <EmailRoundedIcon fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.instagram.com/kristipatidiwakarreddy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AIO TECH on Instagram"
                size="small"
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
              Explore
            </Typography>
            <Stack spacing={1.2}>
              {quickLinks.map((item) => (
                <MuiLink
                  key={item.path}
                  component={Link}
                  to={item.path}
                  underline="none"
                  color="text.secondary"
                  sx={{
                    fontSize: '0.9rem',
                    width: 'fit-content',
                    transition: 'color 0.18s ease',
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  {item.label}
                </MuiLink>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
              Topics
            </Typography>
            <Stack spacing={1.2}>
              {CATEGORIES.filter((c) => c !== 'All').map((category) => (
                <MuiLink
                  key={category}
                  component={Link}
                  to={`/articles?category=${encodeURIComponent(category)}`}
                  underline="none"
                  color="text.secondary"
                  sx={{
                    fontSize: '0.9rem',
                    width: 'fit-content',
                    transition: 'color 0.18s ease',
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  {category}
                </MuiLink>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
              Legal &amp; Contact
            </Typography>
            <Stack spacing={1.2}>
              {legalLinks.map((item) => (
                <MuiLink
                  key={item.path}
                  component={Link}
                  to={item.path}
                  underline="none"
                  color="text.secondary"
                  sx={{
                    fontSize: '0.9rem',
                    width: 'fit-content',
                    transition: 'color 0.18s ease',
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  {item.label}
                </MuiLink>
              ))}
              <MuiLink
                href="mailto:diwakar@aiotechkd.com"
                underline="none"
                color="primary.main"
                sx={{ fontSize: '0.9rem', fontWeight: 500, width: 'fit-content', pt: 0.5 }}
              >
                diwakar@aiotechkd.com
              </MuiLink>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} AIO TECH (aiotechkd.com). All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
