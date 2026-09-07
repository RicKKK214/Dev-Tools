import { useEffect } from 'react';

interface SeoMeta {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
}

export function useSeo(meta: SeoMeta) {
  useEffect(() => {
    const fullTitle = `${meta.title} | Developer Toolbox`;
    document.title = fullTitle;

    // Set meta description
    let descEl = document.querySelector('meta[name="description"]');
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', meta.description);

    // Set meta keywords
    if (meta.keywords) {
      let kwEl = document.querySelector('meta[name="keywords"]');
      if (!kwEl) {
        kwEl = document.createElement('meta');
        kwEl.setAttribute('name', 'keywords');
        document.head.appendChild(kwEl);
      }
      kwEl.setAttribute('content', meta.keywords.join(', '));
    }

    // Set canonical
    let canonEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonEl) {
      canonEl = document.createElement('link');
      canonEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonEl);
    }
    canonEl.href = meta.canonical || window.location.href;

    // Open Graph
    setMetaTag('og:title', fullTitle);
    setMetaTag('og:description', meta.description);
    setMetaTag('og:type', 'website');
    setMetaTag('og:url', meta.canonical || window.location.href);

    // Twitter
    setMetaTag('twitter:card', 'summary');
    setMetaTag('twitter:title', fullTitle);
    setMetaTag('twitter:description', meta.description);
  }, [meta.title, meta.description, meta.keywords, meta.canonical]);
}

function setMetaTag(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`) || 
           document.querySelector(`meta[name="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    if (property.startsWith('og:') || property.startsWith('twitter:')) {
      el.setAttribute('property', property);
    } else {
      el.setAttribute('name', property);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}
