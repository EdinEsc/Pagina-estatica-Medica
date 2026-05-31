'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function GlobalLinkInterceptor() {
  const params = useParams();
  const locale = params?.locale as string;
  const router = useRouter();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      // Intercept local relative paths starting with /
      if (href && href.startsWith('/') && !href.startsWith('//')) {
        e.preventDefault();
        
        let targetHref = href;
        if (locale === 'es') {
          if (href === '/') {
            targetHref = '/es';
          } else if (!href.startsWith('/es/') && href !== '/es') {
            targetHref = '/es' + href;
          }
        }

        router.push(targetHref);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [locale, router]);

  return null;
}
