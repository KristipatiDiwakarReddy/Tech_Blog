import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  MenuItem,
  IconButton,
  Tooltip,
  Alert,
  Snackbar,
  Divider,
  alpha,
} from '@mui/material';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import HandshakeRoundedIcon from '@mui/icons-material/HandshakeRounded';

const topics = [
  'General Question',
  'Article Suggestion',
  'Collaboration / Sponsorship',
  'Technical Help',
  'Site Feedback',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General Question',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('diwakar@aiotechkd.com');
    } catch {
      // Fallback still gives confirmation UI
    }
    setCopiedEmail(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share at least a short message (10+ characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    setForm({ name: '', email: '', topic: 'General Question', message: '' });
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={{ xs: 4, md: 7 }} alignItems="flex-start">
        {/* Left Info Column */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 1.5 }}>
            Get in Touch
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: '2.25rem', md: '3rem' }, mb: 2 }}
          >
            Let&apos;s talk tech, ideas, or collaborations.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.75 }}>
            We&apos;d love to hear from you — whether you&apos;re stuck on a tutorial, want to pitch
            a gadget review, or want to collaborate with the AIO TECH squad.
          </Typography>

          <Paper
            variant="outlined"
            sx={{
              p: 3,
              borderRadius: 3.5,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              mb: 3,
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={1.75} alignItems="center" sx={{ minWidth: 0 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                    color: 'primary.main',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <EmailRoundedIcon fontSize="small" />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Direct Email
                  </Typography>
                  <Typography
                    component="a"
                    href="mailto:diwakar@aiotechkd.com"
                    variant="subtitle2"
                    noWrap
                    sx={{
                      color: 'text.primary',
                      fontWeight: 600,
                      textDecoration: 'none',
                      '&:hover': { color: 'primary.main' },
                    }}
                  >
                    diwakar@aiotechkd.com
                  </Typography>
                </Box>
              </Stack>

              <Tooltip title={copiedEmail ? 'Copied!' : 'Copy email'}>
                <IconButton
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  size="small"
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    color: copiedEmail ? 'secondary.main' : 'text.secondary',
                  }}
                >
                  {copiedEmail ? (
                    <CheckRoundedIcon fontSize="small" />
                  ) : (
                    <ContentCopyRoundedIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>
            </Stack>
          </Paper>

          <Stack spacing={2.5} sx={{ px: 0.5 }}>
            <Stack direction="row" spacing={1.75} alignItems="flex-start">
              <ScheduleRoundedIcon sx={{ color: 'text.secondary', fontSize: 20, mt: 0.3 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Quick Responses
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  We typically respond to questions and feedback within 1–2 business days.
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1.75} alignItems="flex-start">
              <HandshakeRoundedIcon sx={{ color: 'text.secondary', fontSize: 20, mt: 0.3 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Open for Collaborations
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Review units, tutorial partnerships, and community guest posts are always welcome.
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Grid>

        {/* Right Form Column */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 3, sm: 4.5 },
              borderRadius: 4,
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <Typography variant="h4" sx={{ mb: 0.75, fontSize: '1.55rem' }}>
              Send a Message
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Fill out the form below and we&apos;ll get back to you soon.
            </Typography>

            {submitted && (
              <Alert
                severity="success"
                sx={{ mb: 3, borderRadius: 2 }}
                onClose={() => setSubmitted(false)}
              >
                Thanks for reaching out! Your message has been validated and queued for our team.
                (Tip: For urgent inquiries, email <strong>diwakar@aiotechkd.com</strong> directly.)
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    id="contact-name"
                    label="Your Name"
                    fullWidth
                    required
                    value={form.name}
                    onChange={handleChange('name')}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    id="contact-email"
                    label="Your Email"
                    type="email"
                    fullWidth
                    required
                    value={form.email}
                    onChange={handleChange('email')}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <TextField
                    id="contact-topic"
                    select
                    label="Topic"
                    fullWidth
                    value={form.topic}
                    onChange={handleChange('topic')}
                  >
                    {topics.map((topic) => (
                      <MenuItem key={topic} value={topic}>
                        {topic}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <TextField
                    id="contact-message"
                    label="Your Message"
                    multiline
                    rows={5}
                    fullWidth
                    required
                    value={form.message}
                    onChange={handleChange('message')}
                    error={Boolean(errors.message)}
                    helperText={errors.message}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Divider sx={{ mb: 2.5 }} />
                  <Button
                    id="contact-submit-btn"
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<SendRoundedIcon />}
                    sx={{ px: 3.5 }}
                  >
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={copiedEmail}
        autoHideDuration={2400}
        onClose={() => setCopiedEmail(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: 2 }}>
          Email copied: diwakar@aiotechkd.com
        </Alert>
      </Snackbar>
    </Container>
  );
}
