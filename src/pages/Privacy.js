import React from 'react';
import { Typography, Link as MuiLink } from '@mui/material';
import LegalLayout from '../components/LegalLayout';

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    content: (
      <Typography paragraph>
        This Privacy Policy describes how your personal information is collected, used, and shared
        when you visit or make a purchase from{' '}
        <MuiLink href="https://www.aiotechkd.com" target="_blank" rel="noopener noreferrer" color="primary">
          www.aiotechkd.com
        </MuiLink>{' '}
        (the &ldquo;Site&rdquo;).
      </Typography>
    ),
  },
  {
    id: 'information-collected',
    title: 'Personal Information We Collect',
    content: (
      <Typography paragraph>
        When you visit the Site, we automatically collect certain information about your device,
        including information about your web browser, IP address, time zone, and some of the cookies
        that are installed on your device. Additionally, as you browse the Site, we collect
        information about how you interact with the Site. We refer to this automatically-collected
        information as &ldquo;Device Information.&rdquo;
      </Typography>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How Do We Use Your Personal Information?',
    content: (
      <>
        <Typography paragraph>
          We use this information to communicate with you, and when in line with the preferences you
          have shared with us, provide you with information or advertising relating to our products
          or services.
        </Typography>
        <Typography paragraph>
          We use the Device Information that we collect to help us screen for potential risk and
          fraud (in particular, your IP address), and more generally to improve and optimize our Site
          (for example, by generating analytics about how our customers browse and interact with the
          Site, and to assess the success of our marketing and advertising campaigns).
        </Typography>
        <Typography paragraph>
          Finally, we may also share your Personal Information to comply with applicable laws and
          regulations, to respond to a subpoena, search warrant or other lawful request for
          information we receive, or to otherwise protect our rights.
        </Typography>
      </>
    ),
  },
  {
    id: 'behavioural-advertising',
    title: 'Behavioural Advertising',
    content: (
      <Typography paragraph>
        As described above, we use your Personal Information to provide you with targeted
        advertisements or marketing communications we believe may be of interest to you. For more
        information about how targeted advertising works, you can visit the Network Advertising
        Initiative&apos;s educational page at{' '}
        <MuiLink
          href="http://www.networkadvertising.org/understanding-online-advertising/how-does-it-work"
          target="_blank"
          rel="noopener noreferrer"
          color="primary"
        >
          www.networkadvertising.org
        </MuiLink>
        .
      </Typography>
    ),
  },
  {
    id: 'do-not-track',
    title: 'Do Not Track',
    content: (
      <Typography paragraph>
        Please note that we do not alter our Site&apos;s data collection and use practices when we
        see a Do Not Track signal from your browser.
      </Typography>
    ),
  },
  {
    id: 'changes',
    title: 'Changes',
    content: (
      <Typography paragraph>
        We may update this privacy policy from time to time in order to reflect, for example,
        changes to our practices or for other operational, legal or regulatory reasons.
      </Typography>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content: (
      <Typography paragraph>
        For more information about our privacy practices, if you have questions, or if you would
        like to make a complaint, please contact us by email at{' '}
        <MuiLink href="mailto:diwakar@aiotechkd.com" color="primary">
          diwakar@aiotechkd.com
        </MuiLink>
        .
      </Typography>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalLayout
      overline="Legal"
      title="Privacy Policy"
      subtitle="How AIO TECH handles device information, analytics, advertising, and inquiries across www.aiotechkd.com."
      updatedAt="2025"
      sections={sections}
    />
  );
}
