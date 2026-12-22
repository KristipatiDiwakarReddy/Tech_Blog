import React from 'react';
import { Box, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function BrandMark({ size = 'md' }) {
  const iconSize = size === 'sm' ? 28 : 34;
  const fontSize = size === 'sm' ? '0.98rem' : '1.08rem';

  return (
    <Box
      component={Link}
      to="/"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        textDecoration: 'none',
        color: 'text.primary',
        '&:hover .brand-logo-img': {
          transform: 'scale(1.06)',
        },
      }}
    >
      <Box
        sx={{
          width: iconSize,
          height: iconSize,
          borderRadius: '8px',
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: '#2A2A2A',
          flexShrink: 0,
          display: 'flex',
        }}
      >
        <Box
          className="brand-logo-img"
          component="img"
          src="/images/aio-tech-logo.jpg"
          alt="AIO TECH logo"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.2s ease',
          }}
        />
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.6 }}>
        <Typography
          component="span"
          sx={{
            fontFamily: '"Space Grotesk", sans-serif',
            fontWeight: 700,
            fontSize,
            letterSpacing: '-0.03em',
            lineHeight: 1,
          }}
        >
          AIO
        </Typography>
        <Typography
          component="span"
          sx={{
            fontFamily: '"JetBrains Mono", monospace',
            fontWeight: 600,
            fontSize: size === 'sm' ? '0.72rem' : '0.78rem',
            letterSpacing: '0.08em',
            color: 'text.secondary',
            lineHeight: 1,
          }}
        >
          TECH
        </Typography>
      </Box>
    </Box>
  );
}
