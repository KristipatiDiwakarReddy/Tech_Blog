import React, { useMemo, useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Stack,
  FormControl,
  Select,
  MenuItem,
  Button,
  Paper,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { useSearchParams } from 'react-router-dom';
import { sampleArticles, CATEGORIES } from '../data/articles';
import ArticleCard from '../components/ArticleCard';

export { sampleArticles };

const parseReadMinutes = (readTime) => {
  const match = String(readTime).match(/\d+/);
  return match ? Number(match[0]) : 5;
};

export default function Articles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');

  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    } else if (!paramCat) {
      setCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    if (nextCategory === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: nextCategory }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = sampleArticles.filter((article) => {
      const matchesCategory = category === 'All' || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q)) ||
        article.author.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'shortest') {
      return [...list].sort(
        (a, b) => parseReadMinutes(a.readTime) - parseReadMinutes(b.readTime)
      );
    }
    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [category, query, sortBy]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Box sx={{ maxWidth: 680, mb: { xs: 4, md: 5 } }}>
        <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1.25 }}>
          Archive
        </Typography>
        <Typography
          variant="h2"
          component="h1"
          sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 1.5 }}
        >
          All Articles
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Explore our complete library of tech tutorials, long-term hardware reviews, buying guides,
          and developer write-ups.
        </Typography>
      </Box>

      {/* Controls Bar */}
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 2, sm: 2.5 },
          mb: 4,
          borderRadius: 3,
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <TextField
              id="articles-filter-search"
              fullWidth
              size="small"
              placeholder="Filter by keyword, tag, or author..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 8, md: 5 }}>
            <Stack direction="row" flexWrap="wrap" gap={0.85}>
              {CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <Chip
                    key={item}
                    label={item}
                    clickable
                    onClick={() => handleCategoryChange(item)}
                    color={active ? 'primary' : 'default'}
                    variant={active ? 'filled' : 'outlined'}
                    sx={{ borderColor: active ? 'primary.main' : 'divider' }}
                  />
                );
              })}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 2 }}>
            <FormControl fullWidth size="small">
              <Select
                id="articles-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort articles"
              >
                <MenuItem value="newest">Newest</MenuItem>
                <MenuItem value="shortest">Quick Reads</MenuItem>
                <MenuItem value="alpha">A – Z</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mb: 2.5, fontFamily: '"JetBrains Mono", monospace' }}
      >
        Showing {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
      </Typography>

      {filtered.length === 0 ? (
        <Paper
          variant="outlined"
          sx={{
            p: 6,
            borderRadius: 4,
            textAlign: 'center',
            borderColor: 'divider',
            bgcolor: 'background.paper',
          }}
        >
          <Typography variant="h6" sx={{ mb: 1 }}>
            No matching articles found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
            Try adjusting your search keywords or clearing the category filter.
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              setQuery('');
              handleCategoryChange('All');
            }}
          >
            Reset Filters
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {filtered.map((article) => (
            <Grid key={article.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <ArticleCard article={article} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
