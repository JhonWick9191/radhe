import { useEffect } from 'react';
import { SEO_META, SITE_INFO } from '../data/siteContent';

function setMetaTag(selector, attrName, attrValue, content) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function SeoHead({ path = '/' }) {
  const meta = SEO_META[path] || SEO_META['/'];

  useEffect(() => {
    document.title = meta.title;

    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', meta.canonical);

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', meta.ogImage);

    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', meta.ogImage);

    const schemaId = 'trust-structured-data';
    let scriptEl = document.getElementById(schemaId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': meta.schemaType === 'NGO' ? 'NGO' : 'Organization',
      name: SITE_INFO.name,
      url: SITE_INFO.domain,
      description: meta.description,
      email: SITE_INFO.email,
      areaServed: {
        '@type': 'Place',
        name: 'Vrindavan, Braj, Uttar Pradesh, India',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Seva Kutir Lane, Near Parikrama Marg',
        addressLocality: 'Vrindavan',
        addressRegion: 'Uttar Pradesh',
        postalCode: '281121',
        addressCountry: 'IN',
      },
    };

    scriptEl.textContent = JSON.stringify(structuredData);
  }, [meta]);

  return null;
}
