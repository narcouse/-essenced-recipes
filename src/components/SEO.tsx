import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY_INFO } from '../lib/constants';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
}

export const SEO = ({ title, description, canonical }: SEOProps) => {
  const fullTitle = `${title} | ${COMPANY_INFO.name}`;
  const url = `https://${COMPANY_INFO.domain}${canonical || ''}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={COMPANY_INFO.name} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": COMPANY_INFO.name,
          "url": `https://${COMPANY_INFO.domain}`,
          "logo": `https://${COMPANY_INFO.domain}/logo.png`,
          "contactPoint": {
            "@type": "ContactPoint",
            "email": COMPANY_INFO.email,
            "contactType": "customer service"
          },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1001 S MAIN ST, STE 600",
            "addressLocality": "KALISPELL",
            "addressRegion": "MT",
            "postalCode": "59901-1498",
            "addressCountry": "US"
          }
        })}
      </script>
    </Helmet>
  );
};
