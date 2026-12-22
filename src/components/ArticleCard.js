import React from 'react';
import {
  Card,
  CardActionArea,
  CardContent,
  Box,
  Typography,
  Avatar,
  Stack,
  alpha,
} from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { Link } from 'react-router-dom';
import { getMemberByName } from '../data/team';

export default function ArticleCard({ article }) {
  const author = getMemberByName(article.author);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-4px)',
          borderColor: (theme) => alpha(theme.palette.primary.main, 0.45),
          boxShadow: (theme) =>
            theme.palette.mode === 'dark'
              ? '0 22px 44px -24px rgba(0, 0, 0, 0.85)'
              : '0 20px 38px -22px rgba(17, 19, 24, 0.18)',
        },
        '&:hover .article-card-img': {
          transform: 'scale(1.045)',
        },
        '&:hover .article-card-arrow': {
          transform: 'translate(2px, -2px)',
          color: 'primary.main',
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/article/${article.slug}`}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          height: '100%',
          justifyContent: 'flex-start',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            aspectRatio: '16 / 10',
            width: '100%',
            overflow: 'hidden',
            bgcolor: 'background.elevated',
          }}
        >
          <Box
            className="article-card-img"
            component="img"
            src={article.image}
            alt={article.title}
            loading="lazy"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </Box>

        <CardContent
          sx={{
            p: 2.75,
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1.25} sx={{ mb: 1.5 }}>
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontSize: '0.68rem' }}
            >
              {article.category}
            </Typography>
            <Box
              component="span"
              sx={{ width: 3, height: 3, borderRadius: '50%', bgcolor: 'text.secondary', opacity: 0.5 }}
            />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem' }}
            >
              {article.readTime}
            </Typography>
          </Stack>

          <Typography
            variant="h6"
            component="h3"
            sx={{
              mb: 1,
              fontSize: '1.14rem',
              lineHeight: 1.32,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {article.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2.5,
              flexGrow: 1,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {article.description}
          </Typography>

          <Box
            sx={{
              pt: 2,
              mt: 'auto',
              borderTop: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1.2} sx={{ minWidth: 0 }}>
              <Avatar
                src={author.image}
                alt={author.name}
                sx={{ width: 26, height: 26, fontSize: '0.75rem' }}
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="caption" sx={{ display: 'block', fontWeight: 600, color: 'text.primary' }} noWrap>
                  {author.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.7rem', lineHeight: 1.2 }}>
                  {article.publishedAt}
                </Typography>
              </Box>
            </Stack>
            <ArrowOutwardRoundedIcon
              className="article-card-arrow"
              sx={{
                fontSize: 18,
                color: 'text.secondary',
                transition: 'transform 0.22s ease, color 0.22s ease',
                flexShrink: 0,
              }}
            />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
