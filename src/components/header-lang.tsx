'use client';

import {useEffect} from 'react';

export default function HeaderLangWrapper() {
  useEffect(() => {
    const container = document.getElementById('lang-switch-mount');
    if (!container) return;

    const locale = window.location.pathname.startsWith('/es') ? 'es' : 'en';
    
    const toggleLanguage = () => {
      if (locale === 'en') {
        window.location.href = '/es' + window.location.pathname.replace(/^\/en/, '');
      } else {
        window.location.href = window.location.pathname.replace(/^\/es/, '');
      }
    };

    container.innerHTML = `
      <button
        id="lang-toggle-btn"
        style="
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.3);
          color: white;
          padding: 5px 15px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 13px;
          font-weight: bold;
          min-width: 60px;
        "
      >
        ${locale === 'en' ? '🇺🇸 EN' : '🇪🇸 ES'}
      </button>
    `;

    const btn = document.getElementById('lang-toggle-btn');
    if (btn) {
      btn.addEventListener('click', toggleLanguage);
    }
  }, []);

  return null;
}