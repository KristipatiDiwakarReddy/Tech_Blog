import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
  Stack,
  Button,
  IconButton,
  Divider,
  alpha,
} from '@mui/material';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import InstagramIcon from '@mui/icons-material/Instagram';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { Link } from 'react-router-dom';
import { team } from '../data/team';

const contentPillars = [
  {
    number: '01',
    title: 'Latest Tech News',
    description:
      'Straightforward breakdowns of software updates, hardware launches, and shifts across phones and computing.',
  },
  {
    number: '02',
    title: 'Knowledge to Enhance Tech Skills',
    description:
      'Clear developer notes and practical concepts designed to sharpen how you build, debug, and work with technology.',
  },
  {
    number: '03',
    title: 'Installation Guides, Tricks & Tips',
    description:
      'Tested walkthroughs for Android phones, computers, and everyday gadgets — written to solve real problems fast.',
  },
];

export default function About() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      {/* Editorial Mission Header */}
      <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-end" sx={{ mb: { xs: 6, md: 9 } }}>
        <Grid size={{ xs: 12, md: 7.5 }}>
          <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1.5 }}>
            About AIO TECH
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' }, mb: 2 }}
          >
            Built to solve everyday tech problems clearly.
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: '1.02rem', md: '1.12rem' }, maxWidth: 620, lineHeight: 1.75 }}
          >
            We aim to serve people by resolving their tech problems. Across AIO TECH, we publish
            hands-on content — tips, tricks, reviews, and step-by-step tutorials — focused primarily
            on phones, computers, developer tools, and everyday gadgets.
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 4.5 }}>
          <Box
            sx={{
              p: 3.5,
              borderRadius: 4,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 6 }}>
                <Typography
                  variant="h3"
                  sx={{ fontFamily: '"Space Grotesk", sans-serif', color: 'primary.main' }}
                >
                  {team.length}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Squad Members
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography
                  variant="h3"
                  sx={{ fontFamily: '"Space Grotesk", sans-serif', color: 'primary.main' }}
                >
                  3
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Content Pillars
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Divider sx={{ mb: 2 }} />
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Have a topic suggestion or collaboration idea for the squad?
                </Typography>
                <Button
                  component={Link}
                  to="/contact"
                  variant="contained"
                  size="small"
                  endIcon={<ArrowForwardRoundedIcon />}
                >
                  Get in Touch
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>

      {/* Three Content Pillars */}
      <Box sx={{ mb: { xs: 7, md: 10 } }}>
        <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1 }}>
          What We Publish
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' }, mb: 4 }}>
          Three kinds of content, zero filler.
        </Typography>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {contentPillars.map((pillar) => (
            <Grid key={pillar.number} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  pt: 3,
                  borderTop: '2px solid',
                  borderColor: 'divider',
                  height: '100%',
                  transition: 'border-color 0.25s ease',
                  '&:hover': { borderColor: 'primary.main' },
                }}
              >
                <Typography
                  variant="overline"
                  color="primary.main"
                  sx={{ display: 'block', mb: 1.5 }}
                >
                  {pillar.number}
                </Typography>
                <Typography variant="h5" sx={{ mb: 1 }}>
                  {pillar.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {pillar.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Our Squad Grid */}
      <Box>
        <Box sx={{ mb: 4 }}>
          <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1 }}>
            The People Behind AIO TECH
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.45rem' } }}>
            Our Squad
          </Typography>
        </Box>

        <Grid container spacing={3} justifyContent="center">
          {team.map((member) => (
            <Grid key={member.email} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: (theme) => alpha(theme.palette.primary.main, 0.45),
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: 3.25,
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2.25 }}>
                    <Avatar
                      alt={member.name}
                      src={member.image}
                      sx={{
                        width: 68,
                        height: 68,
                        border: '2px solid',
                        borderColor: 'divider',
                      }}
                    />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="h6" sx={{ fontSize: '1.1rem', lineHeight: 1.25 }}>
                        {member.name}
                      </Typography>
                      <Typography
                        variant="overline"
                        color="primary.main"
                        sx={{ fontSize: '0.66rem', display: 'block', mt: 0.4 }}
                      >
                        {member.role}
                      </Typography>
                    </Box>
                  </Stack>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3, flexGrow: 1, lineHeight: 1.65 }}
                  >
                    {member.bio}
                  </Typography>

                  <Divider sx={{ mb: 2 }} />

                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                    <Typography
                      component="a"
                      href={`mailto:${member.email}`}
                      variant="caption"
                      color="text.secondary"
                      noWrap
                      sx={{
                        textDecoration: 'none',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {member.email}
                    </Typography>

                    <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
                      <IconButton
                        component="a"
                        href={`mailto:${member.email}`}
                        aria-label={`Email ${member.name}`}
                        size="small"
                        sx={{
                          color: 'text.secondary',
                          border: '1px solid',
                          borderColor: 'divider',
                          '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                        }}
                      >
                        <EmailRoundedIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                      <IconButton
                        component="a"
                        href={member.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on Instagram`}
                        size="small"
                        sx={{
                          color: 'text.secondary',
                          border: '1px solid',
                          borderColor: 'divider',
                          '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                        }}
                      >
                        <InstagramIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
