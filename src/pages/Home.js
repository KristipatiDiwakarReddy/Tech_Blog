import React, { useMemo, useRef, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  Avatar,
  Chip,
  Paper,
  Divider,
  IconButton,
  TextField,
  Snackbar,
  Alert,
  alpha,
} from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import { sampleArticles, CATEGORIES } from '../data/articles';
import { getMemberByName } from '../data/team';
import ArticleCard from '../components/ArticleCard';

const pillars = [
  {
    number: '01',
    title: 'Latest Tech News',
    description:
      'Signal over noise — concise coverage of mobile launches, OS updates, and hardware worth knowing about.',
  },
  {
    number: '02',
    title: 'Skill-Building Guides',
    description:
      'Hands-on developer notes covering VS Code workflows, React fundamentals, and smarter everyday setups.',
  },
  {
    number: '03',
    title: 'Tips & Installation Tutorials',
    description:
      'Step-by-step walkthroughs for phones, Android TV, custom ROMs, and practical gadget fixes that work.',
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState({ open: false, severity: 'success', message: '' });
  const sliderRef = useRef(null);

  const leadStory = sampleArticles[0];
  const leadAuthor = getMemberByName(leadStory.author);
  const dispatchStories = sampleArticles.slice(1, 5);
  const featuredStories = sampleArticles.filter((article) => article.featured);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return sampleArticles;
    return sampleArticles.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 550,
    autoplay: true,
    autoplaySpeed: 5500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setToast({
        open: true,
        severity: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }
    setEmail('');
    setToast({
      open: true,
      severity: 'success',
      message: "You're on the list! Thanks for following AIO TECH.",
    });
  };

  return (
    <Box>
      {/* Editorial Hero Section */}
      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 7 }, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ mb: { xs: 3.5, md: 5 }, maxWidth: 760 }}>
          <Typography
            variant="overline"
            color="primary.main"
            sx={{ display: 'block', mb: 1.5 }}
          >
            AIO TECH · Tech in Unique
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.35rem', sm: '3.2rem', md: '3.9rem' },
              mb: 2,
            }}
          >
            Practical tech, built for curious minds.
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: '1.02rem', md: '1.14rem' }, maxWidth: 590 }}
          >
            Deep-dive tutorials, long-term hardware reviews, and developer guides — written without
            the fluff.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">
          {/* Primary Lead Story */}
          <Grid size={{ xs: 12, lg: 7.5 }}>
            <Box
              component={Link}
              to={`/article/${leadStory.slug}`}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                textDecoration: 'none',
                color: 'inherit',
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                transition: 'border-color 0.25s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                '&:hover': {
                  borderColor: (theme) => alpha(theme.palette.primary.main, 0.5),
                  transform: 'translateY(-3px)',
                },
                '&:hover .lead-hero-img': {
                  transform: 'scale(1.04)',
                },
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  aspectRatio: '16 / 9',
                  overflow: 'hidden',
                  bgcolor: 'background.elevated',
                }}
              >
                <Box
                  className="lead-hero-img"
                  component="img"
                  src={leadStory.image}
                  alt={leadStory.title}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(12,14,17,0.0) 45%, rgba(12,14,17,0.68) 100%)',
                  }}
                />
                <Chip
                  label="Lead Story"
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    fontWeight: 600,
                    border: 'none',
                  }}
                />
              </Box>

              <Box
                sx={{
                  p: { xs: 2.75, sm: 3.5 },
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1,
                }}
              >
                <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 1.25 }}>
                  <Typography variant="overline" color="primary.main" sx={{ fontSize: '0.7rem' }}>
                    {leadStory.category}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    · {leadStory.readTime}
                  </Typography>
                </Stack>

                <Typography
                  variant="h3"
                  component="h2"
                  sx={{ fontSize: { xs: '1.55rem', sm: '2rem' }, mb: 1.25 }}
                >
                  {leadStory.title}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 3, maxWidth: 620, flexGrow: 1 }}
                >
                  {leadStory.description}
                </Typography>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pt: 2,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <Avatar src={leadAuthor.image} alt={leadAuthor.name} sx={{ width: 32, height: 32 }} />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                        {leadAuthor.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {leadStory.publishedAt}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: 'primary.main' }}>
                    <Typography variant="button" sx={{ fontSize: '0.88rem' }}>
                      Read Story
                    </Typography>
                    <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                  </Stack>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Latest Dispatch Sidebar List */}
          <Grid size={{ xs: 12, lg: 4.5 }}>
            <Paper
              variant="outlined"
              sx={{
                height: '100%',
                borderRadius: 4,
                p: { xs: 2.5, sm: 3.25 },
                display: 'flex',
                flexDirection: 'column',
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 2.5 }}
              >
                <Typography variant="overline" color="text.secondary">
                  Latest Dispatch
                </Typography>
                <Button
                  component={Link}
                  to="/articles"
                  size="small"
                  endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: 15 }} />}
                  sx={{ px: 1, py: 0.35, fontSize: '0.82rem', color: 'text.secondary' }}
                >
                  View all
                </Button>
              </Stack>

              <Stack divider={<Divider />} sx={{ flexGrow: 1, justifyContent: 'space-between' }}>
                {dispatchStories.map((article, idx) => (
                  <Box
                    key={article.slug}
                    component={Link}
                    to={`/article/${article.slug}`}
                    sx={{
                      py: 2,
                      display: 'flex',
                      gap: 2,
                      alignItems: 'flex-start',
                      textDecoration: 'none',
                      color: 'inherit',
                      '&:first-of-type': { pt: 0.5 },
                      '&:last-of-type': { pb: 0.5 },
                      '&:hover .dispatch-title': {
                        color: 'primary.main',
                      },
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 600,
                        color: 'primary.main',
                        fontSize: '0.78rem',
                        pt: 0.4,
                        flexShrink: 0,
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </Typography>
                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            textTransform: 'uppercase',
                            fontSize: '0.68rem',
                            letterSpacing: '0.06em',
                          }}
                        >
                          {article.category}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          · {article.readTime}
                        </Typography>
                      </Stack>
                      <Typography
                        className="dispatch-title"
                        variant="subtitle1"
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 600,
                          fontSize: '1.02rem',
                          lineHeight: 1.32,
                          transition: 'color 0.2s ease',
                        }}
                      >
                        {article.title}
                      </Typography>
                    </Box>
                    <Box
                      component="img"
                      src={article.image}
                      alt={article.title}
                      sx={{
                        width: 72,
                        height: 54,
                        borderRadius: 2,
                        objectFit: 'cover',
                        flexShrink: 0,
                        display: { xs: 'none', sm: 'block' },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Filterable Articles Grid */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            justifyContent: 'space-between',
            gap: 2.5,
            mb: 4,
          }}
        >
          <Box>
            <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1 }}>
              Explore the Archive
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.4rem' } }}>
              Recent Stories
            </Typography>
          </Box>

          <Stack direction="row" flexWrap="wrap" gap={1}>
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <Chip
                  key={category}
                  label={category}
                  clickable
                  onClick={() => setSelectedCategory(category)}
                  color={active ? 'primary' : 'default'}
                  variant={active ? 'filled' : 'outlined'}
                  sx={{
                    borderColor: active ? 'primary.main' : 'divider',
                    fontWeight: active ? 600 : 500,
                    px: 0.75,
                  }}
                />
              );
            })}
          </Stack>
        </Box>

        <Grid container spacing={3}>
          {filteredArticles.map((article) => (
            <Grid key={article.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <ArticleCard article={article} />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}>
          <Button
            component={Link}
            to="/articles"
            variant="outlined"
            size="large"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{ px: 3.5 }}
          >
            Browse Full Archive
          </Button>
        </Box>
      </Container>

      {/* Featured Spotlight Carousel */}
      <Box
        sx={{
          py: { xs: 6, md: 8 },
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: (theme) =>
            theme.palette.mode === 'dark'
              ? alpha('#FFFFFF', 0.015)
              : alpha('#111318', 0.018),
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction="row"
            alignItems="flex-end"
            justifyContent="space-between"
            sx={{ mb: 3.5 }}
          >
            <Box>
              <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1 }}>
                Editor&apos;s Picks
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.25rem' } }}>
                Spotlight Reads
              </Typography>
            </Box>

            <Stack direction="row" spacing={1}>
              <IconButton
                aria-label="Previous featured article"
                onClick={() => sliderRef.current?.slickPrev()}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                }}
              >
                <ChevronLeftRoundedIcon />
              </IconButton>
              <IconButton
                aria-label="Next featured article"
                onClick={() => sliderRef.current?.slickNext()}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                }}
              >
                <ChevronRightRoundedIcon />
              </IconButton>
            </Stack>
          </Stack>

          <Box
            sx={{
              pb: 4,
              '& .slick-dots li button::before': {
                color: 'text.primary',
                opacity: 0.32,
              },
              '& .slick-dots li button:hover::before': {
                opacity: 0.65,
              },
              '& .slick-dots li.slick-active button::before': {
                color: 'primary.main',
                opacity: 1,
              },
            }}
          >
            <Slider ref={sliderRef} {...sliderSettings}>
              {featuredStories.map((article) => (
                <Box key={article.slug} sx={{ px: 0.5 }}>
                  <Paper
                    variant="outlined"
                    sx={{
                      borderRadius: 4,
                      overflow: 'hidden',
                      borderColor: 'divider',
                      bgcolor: 'background.paper',
                    }}
                  >
                    <Grid container alignItems="stretch">
                      <Grid size={{ xs: 12, md: 6.5 }}>
                        <Box
                          sx={{
                            aspectRatio: { xs: '16 / 10', md: 'auto' },
                            height: { md: 360 },
                            width: '100%',
                            overflow: 'hidden',
                          }}
                        >
                          <Box
                            component="img"
                            src={article.image}
                            alt={article.title}
                            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, md: 5.5 }}>
                        <Box
                          sx={{
                            p: { xs: 3, md: 5 },
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                          }}
                        >
                          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 1.5 }}>
                            <Typography variant="overline" color="primary.main">
                              {article.category}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                            >
                              · {article.publishedAt}
                            </Typography>
                          </Stack>
                          <Typography
                            variant="h3"
                            sx={{ fontSize: { xs: '1.5rem', md: '1.95rem' }, mb: 1.5 }}
                          >
                            {article.title}
                          </Typography>
                          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                            {article.description}
                          </Typography>
                          <Box>
                            <Button
                              component={Link}
                              to={`/article/${article.slug}`}
                              variant="contained"
                              color="primary"
                              endIcon={<ArrowForwardRoundedIcon />}
                            >
                              Read Article
                            </Button>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Box>
              ))}
            </Slider>
          </Box>
        </Container>
      </Box>

      {/* What We Cover Pillars */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Grid container spacing={{ xs: 3, md: 5 }}>
          {pillars.map((pillar) => (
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
                <Typography variant="h5" sx={{ mb: 1.25 }}>
                  {pillar.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {pillar.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Newsletter Band */}
      <Container maxWidth="lg" sx={{ pb: { xs: 2, md: 4 } }}>
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 3.5, sm: 5, md: 6 },
            borderRadius: 4,
            borderColor: 'divider',
            bgcolor: (theme) =>
              theme.palette.mode === 'dark'
                ? alpha(theme.palette.background.paper, 0.95)
                : '#14171C',
            color: '#F3F4F6',
          }}
        >
          <Grid container spacing={{ xs: 3, md: 4 }} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="overline"
                sx={{ color: '#FF6B3D', display: 'block', mb: 1 }}
              >
                Weekly Digest
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontSize: { xs: '1.65rem', md: '2.1rem' }, mb: 1, color: '#F3F4F6' }}
              >
                Get fresh tech guides straight to your inbox.
              </Typography>
              <Typography variant="body2" sx={{ color: '#9BA3AF', maxWidth: 460 }}>
                Occasional dispatches on Android tricks, student hardware picks, and clean developer
                tooling. Zero spam.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                component="form"
                onSubmit={handleSubscribe}
                noValidate
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 1.5,
                }}
              >
                <TextField
                  id="newsletter-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  size="small"
                  inputProps={{ 'aria-label': 'Email address for newsletter' }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: 'rgba(255,255,255,0.06)',
                      color: '#F3F4F6',
                      py: 0.4,
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255,255,255,0.16)',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255,255,255,0.34)',
                      },
                    },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    bgcolor: '#FF6B3D',
                    color: '#0C0E11',
                    px: 3,
                    whiteSpace: 'nowrap',
                    '&:hover': { bgcolor: '#FF825B' },
                  }}
                >
                  Subscribe
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          sx={{ borderRadius: 2 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
