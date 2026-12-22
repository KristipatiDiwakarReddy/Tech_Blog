import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Avatar,
  Chip,
  Divider,
  LinearProgress,
  Paper,
  Grid,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  alpha,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import SportsEsportsRoundedIcon from '@mui/icons-material/SportsEsportsRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { getArticleBySlug, sampleArticles } from '../data/articles';
import { getMemberByName } from '../data/team';
import ArticleCard from '../components/ArticleCard';

export default function ArticlePage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  if (!article) {
    return (
      <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1.5 }}>
          404 · Not Found
        </Typography>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          We couldn&apos;t find that article.
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          The link may have moved or the article may no longer be published.
        </Typography>
        <Button component={Link} to="/articles" variant="contained" startIcon={<ArrowBackRoundedIcon />}>
          Back to Articles
        </Button>
      </Container>
    );
  }

  const author = getMemberByName(article.author);
  const related = sampleArticles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => (a.category === article.category ? -1 : b.category === article.category ? 1 : 0))
    .slice(0, 3);

  return (
    <Box>
      {/* Reading Progress Bar */}
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          position: 'fixed',
          top: { xs: 64, md: 72 },
          left: 0,
          right: 0,
          height: 3,
          zIndex: (theme) => theme.zIndex.appBar - 1,
          bgcolor: 'transparent',
          '& .MuiLinearProgress-bar': {
            bgcolor: 'primary.main',
            transition: 'none',
          },
        }}
      />

      <Container maxWidth="md" sx={{ pt: { xs: 4, md: 7 }, pb: { xs: 5, md: 7 } }}>
        <Button
          component={Link}
          to="/articles"
          size="small"
          startIcon={<ArrowBackRoundedIcon sx={{ fontSize: 18 }} />}
          sx={{ color: 'text.secondary', mb: 3, px: 1 }}
        >
          Back to Articles
        </Button>

        <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 2 }}>
          <Chip
            label={article.category}
            component={Link}
            to={`/articles?category=${encodeURIComponent(article.category)}`}
            clickable
            size="small"
            sx={{
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.14),
              color: 'primary.main',
              fontWeight: 600,
            }}
          />
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            {article.readTime}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            · {article.publishedAt}
          </Typography>
        </Stack>

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2rem', sm: '2.7rem', md: '3.1rem' },
            mb: 2,
          }}
        >
          {article.title}
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: '1.05rem', md: '1.16rem' }, mb: 3.5, lineHeight: 1.65 }}
        >
          {article.description}
        </Typography>

        {/* Author + Share Row */}
        <Box
          sx={{
            py: 2,
            mb: 4,
            borderTop: '1px solid',
            borderBottom: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src={author.image} alt={author.name} sx={{ width: 42, height: 42 }} />
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {author.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {author.role} · AIO TECH
              </Typography>
            </Box>
          </Stack>

          <Tooltip title={copied ? 'Link copied!' : 'Copy article link'}>
            <IconButton
              id="copy-article-link-btn"
              onClick={handleShare}
              aria-label="Copy article link"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                color: copied ? 'secondary.main' : 'text.secondary',
              }}
            >
              {copied ? <CheckRoundedIcon fontSize="small" /> : <ShareRoundedIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Cover Image */}
        <Box
          sx={{
            mb: { xs: 4, md: 5 },
            borderRadius: 4,
            overflow: 'hidden',
            border: '1px solid',
            borderColor: 'divider',
            aspectRatio: '16 / 9',
            bgcolor: 'background.elevated',
          }}
        >
          <Box
            component="img"
            src={article.image}
            alt={article.title}
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>

        {/* Optional App Download CTA */}
        {article.appCta && (
          <Paper
            variant="outlined"
            sx={{
              maxWidth: '68ch',
              mx: 'auto',
              mb: { xs: 4, md: 5 },
              p: { xs: 2.5, sm: 3 },
              borderRadius: 3.5,
              borderColor: (theme) => alpha(theme.palette.primary.main, 0.35),
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.06),
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2.5,
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center" sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <SportsEsportsRoundedIcon />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="overline"
                  color="primary.main"
                  sx={{ fontSize: '0.66rem', display: 'block', lineHeight: 1.2 }}
                >
                  {article.appCta.badge}
                </Typography>
                <Typography variant="h6" sx={{ fontSize: '1.12rem', lineHeight: 1.3 }}>
                  {article.appCta.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                  {article.appCta.subtitle}
                </Typography>
              </Box>
            </Stack>

            <Button
              component="a"
              href={article.appCta.url}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              color="primary"
              endIcon={<OpenInNewRoundedIcon sx={{ fontSize: 17 }} />}
              sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
            >
              {article.appCta.buttonLabel}
            </Button>
          </Paper>
        )}

        {/* Article Prose */}
        <Box
          className="aio-prose"
          sx={{
            maxWidth: '68ch',
            mx: 'auto',
            color: 'text.primary',
            '& p, & li': { color: 'text.secondary' },
            '& strong': { color: 'text.primary', fontWeight: 600 },
            '& h2, & h3': { color: 'text.primary' },
            '& blockquote': {
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              color: 'text.primary',
            },
            '& code': {
              bgcolor: (theme) => alpha(theme.palette.text.primary, 0.08),
              color: 'primary.main',
            },
            '& a': {
              color: 'primary.main',
              '&:hover': { color: 'primary.light' },
            },
          }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Tags */}
        <Stack direction="row" flexWrap="wrap" gap={1} sx={{ maxWidth: '68ch', mx: 'auto', mt: 5 }}>
          {article.tags.map((tag) => (
            <Chip
              key={tag}
              label={`#${tag}`}
              variant="outlined"
              size="small"
              sx={{ borderColor: 'divider', color: 'text.secondary' }}
            />
          ))}
        </Stack>

        {/* Author Card */}
        <Paper
          variant="outlined"
          sx={{
            maxWidth: '68ch',
            mx: 'auto',
            mt: 5,
            p: { xs: 2.5, sm: 3.25 },
            borderRadius: 3,
            borderColor: 'divider',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2.5,
            alignItems: { xs: 'flex-start', sm: 'center' },
            bgcolor: 'background.paper',
          }}
        >
          <Avatar src={author.image} alt={author.name} sx={{ width: 64, height: 64 }} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="overline" color="primary.main" sx={{ fontSize: '0.68rem' }}>
              Written by
            </Typography>
            <Typography variant="h6" sx={{ mb: 0.5 }}>
              {author.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {author.bio}
            </Typography>
          </Box>
        </Paper>
      </Container>

      <Divider />

      {/* Related Stories */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1 }}>
          Keep Reading
        </Typography>
        <Typography variant="h3" sx={{ mb: 3.5 }}>
          More from AIO TECH
        </Typography>
        <Grid container spacing={3}>
          {related.map((item) => (
            <Grid key={item.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <ArticleCard article={item} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Snackbar
        open={copied}
        autoHideDuration={2500}
        onClose={() => setCopied(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: 2 }}>
          Article link copied to clipboard!
        </Alert>
      </Snackbar>
    </Box>
  );
}
