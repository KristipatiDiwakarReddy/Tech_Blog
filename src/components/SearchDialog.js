import React, { useState, useMemo, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  InputBase,
  List,
  ListItemButton,
  Typography,
  Divider,
  IconButton,
  Chip,
  alpha,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';
import { useNavigate } from 'react-router-dom';
import { sampleArticles } from '../data/articles';

export default function SearchDialog({ open, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sampleArticles.slice(0, 5);
    return sampleArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q) ||
        article.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [query]);

  const handleSelect = (slug) => {
    onClose();
    navigate(`/article/${slug}`);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          backgroundImage: 'none',
          overflow: 'hidden',
          mt: { xs: 4, sm: 10 },
          verticalAlign: 'top',
        },
      }}
      sx={{
        '& .MuiDialog-container': {
          alignItems: 'flex-start',
        },
        '& .MuiBackdrop-root': {
          backdropFilter: 'blur(6px)',
          backgroundColor: (theme) => alpha(theme.palette.common.black, 0.55),
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2.5,
          py: 1.75,
        }}
      >
        <SearchRoundedIcon sx={{ color: 'text.secondary', fontSize: 22 }} />
        <InputBase
          autoFocus
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles, topics, tools, or authors..."
          inputProps={{ 'aria-label': 'Search articles', id: 'global-search-input' }}
          sx={{
            fontSize: '0.98rem',
            color: 'text.primary',
          }}
        />
        <IconButton
          size="small"
          onClick={onClose}
          aria-label="Close search"
          sx={{ color: 'text.secondary' }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <Divider />

      <DialogContent sx={{ p: 1.5, maxHeight: 420 }}>
        <Typography
          variant="overline"
          sx={{ display: 'block', px: 1.5, py: 0.75, color: 'text.secondary' }}
        >
          {query.trim() ? `Results (${results.length})` : 'Quick Access'}
        </Typography>

        {results.length === 0 ? (
          <Box sx={{ py: 5, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              No articles matched &ldquo;{query}&rdquo;. Try searching for Android, laptops, or React.
            </Typography>
          </Box>
        ) : (
          <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            {results.map((article) => (
              <ListItemButton
                key={article.slug}
                onClick={() => handleSelect(article.slug)}
                sx={{
                  borderRadius: 2,
                  px: 1.5,
                  py: 1.25,
                  gap: 2,
                  alignItems: 'center',
                  '&:hover': {
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  },
                }}
              >
                <Box
                  component="img"
                  src={article.image}
                  alt={article.title}
                  sx={{
                    width: 64,
                    height: 44,
                    objectFit: 'cover',
                    borderRadius: 1.5,
                    flexShrink: 0,
                  }}
                />
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25 }}>
                    <Chip
                      label={article.category}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.65rem',
                        bgcolor: (theme) => alpha(theme.palette.text.primary, 0.06),
                      }}
                    />
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                    >
                      {article.readTime}
                    </Typography>
                  </Box>
                  <Typography
                    variant="subtitle2"
                    noWrap
                    sx={{ fontWeight: 600, color: 'text.primary' }}
                  >
                    {article.title}
                  </Typography>
                </Box>
                <NorthEastRoundedIcon sx={{ fontSize: 18, color: 'text.secondary', flexShrink: 0 }} />
              </ListItemButton>
            ))}
          </List>
        )}
      </DialogContent>

      <Divider />
      <Box
        sx={{
          px: 2.5,
          py: 1.25,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          bgcolor: (theme) => alpha(theme.palette.text.primary, 0.025),
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Tip: Press <strong>Esc</strong> to close
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontFamily: '"JetBrains Mono", monospace' }}
        >
          Ctrl / ⌘ + K
        </Typography>
      </Box>
    </Dialog>
  );
}
