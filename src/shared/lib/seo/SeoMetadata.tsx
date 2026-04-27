import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { defaultSeo, seoRoutes, siteUrl } from './seo';

const upsertMeta = (selector: string, attribute: 'content' | 'href', value: string) => {
  const element = document.head.querySelector(selector);

  if (element) {
    element.setAttribute(attribute, value);
  }
};

export const SeoMetadata = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const routeSeo = seoRoutes[pathname] ?? defaultSeo;
    const url = `${siteUrl}${pathname === '/' ? '' : pathname}`;

    document.title = routeSeo.title;
    upsertMeta('meta[name="description"]', 'content', routeSeo.description);
    upsertMeta('link[rel="canonical"]', 'href', routeSeo.canonical);
    upsertMeta('meta[property="og:title"]', 'content', routeSeo.title);
    upsertMeta('meta[property="og:description"]', 'content', routeSeo.description);
    upsertMeta('meta[property="og:url"]', 'content', url);
    upsertMeta('meta[name="twitter:title"]', 'content', routeSeo.title);
    upsertMeta('meta[name="twitter:description"]', 'content', routeSeo.description);
  }, [pathname]);

  return null;
};
