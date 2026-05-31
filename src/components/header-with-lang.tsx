'use client';

import {useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from 'next/navigation';
import {useEffect, useRef} from 'react';

export default function HeaderWithLanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations('languageSwitcher');
  const pathname = usePathname();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  };

  useEffect(() => {
    // Find the placeholder div and replace it with the actual switcher
    const container = document.querySelector('.language-switcher-wrapper');
    if (container) {
      container.innerHTML = `
        <select class="pq-language-select" style="
          background: transparent;
          border: 1px solid rgba(255,255,255,0.3);
          color: white;
          padding: 5px 10px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
        ">
          <option value="en" ${locale === 'en' ? 'selected' : ''}>🇺🇸 EN</option>
          <option value="es" ${locale === 'es' ? 'selected' : ''}>🇪🇸 ES</option>
        </select>
      `;
      
      const select = container.querySelector('select');
      if (select) {
        select.addEventListener('change', (e) => {
          switchLocale((e.target as HTMLSelectElement).value);
        });
      }
    }
  }, [locale, pathname, router]);

  return <div ref={containerRef} style={{display: 'none'}}></div>;
}