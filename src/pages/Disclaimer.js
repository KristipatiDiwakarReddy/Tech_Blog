import React from 'react';
import { Typography, Link as MuiLink } from '@mui/material';
import LegalLayout from '../components/LegalLayout';

const sections = [
  {
    id: 'questions',
    title: 'Questions & Contact',
    content: (
      <Typography paragraph>
        If you require any more information or have any questions about our site&apos;s disclaimer,
        please feel free to contact us by email at{' '}
        <MuiLink href="mailto:diwakar@aiotechkd.com" color="primary">
          diwakar@aiotechkd.com
        </MuiLink>
        .
      </Typography>
    ),
  },
  {
    id: 'general-disclaimers',
    title: 'Disclaimers for AIO TECH',
    content: (
      <>
        <Typography paragraph>
          All the information on this website &ndash;{' '}
          <MuiLink
            href="https://www.aiotechkd.com"
            target="_blank"
            rel="noopener noreferrer"
            color="primary"
          >
            www.aiotechkd.com
          </MuiLink>{' '}
          &ndash; is published in good faith and for general information purpose only. AIO TECH does
          not make any warranties about the completeness, reliability and accuracy of this
          information.
        </Typography>
        <Typography paragraph>
          Any action you take upon the information you find on this website (AIO TECH), is strictly
          at your own risk. AIO TECH will not be liable for any losses and/or damages in connection
          with the use of our website.
        </Typography>
      </>
    ),
  },
  {
    id: 'external-links',
    title: 'External Links',
    content: (
      <>
        <Typography paragraph>
          From our website, you can visit other websites by following hyperlinks to such external
          sites. While we strive to provide only quality links to useful and ethical websites, we
          have no control over the content and nature of these sites. These links to other websites
          do not imply a recommendation for all the content found on these sites. Site owners and
          content may change without notice and may occur before we have the opportunity to remove a
          link which may have gone &lsquo;bad&rsquo;.
        </Typography>
        <Typography paragraph>
          Please be also aware that when you leave our website, other sites may have different
          privacy policies and terms which are beyond our control. Please be sure to check the
          Privacy Policies of these sites as well as their &ldquo;Terms of Service&rdquo; before
          engaging in any business or uploading any information.
        </Typography>
      </>
    ),
  },
  {
    id: 'consent',
    title: 'Consent',
    content: (
      <Typography paragraph>
        By using our website, you hereby consent to our disclaimer and agree to its terms.
      </Typography>
    ),
  },
  {
    id: 'update',
    title: 'Update',
    content: (
      <Typography paragraph>
        If we update, amend or make any changes to this document, those changes will be prominently
        posted here.
      </Typography>
    ),
  },
];

export default function Disclaimer() {
  return (
    <LegalLayout
      overline="Legal"
      title="Disclaimer"
      subtitle="Important information regarding general content accuracy, external hyperlinks, and user responsibility on AIO TECH."
      updatedAt="2025"
      sections={sections}
    />
  );
}
