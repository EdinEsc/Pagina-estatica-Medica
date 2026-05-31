'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
}

export default function GoogleTranslate() {
  useEffect(() => {
    // Force translation to Spanish unconditionally
    document.cookie = "googtrans=/en/es; path=/;";
    document.cookie = "googtrans=/en/es; path=/; domain=" + window.location.hostname;
    
    if (!document.getElementById('google_translate_element')) {
      const div = document.createElement('div');
      div.id = 'google_translate_element';
      div.style.display = 'none';
      document.body.appendChild(div);

      window.googleTranslateElementInit = function() {
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          autoDisplay: false
        }, 'google_translate_element');
      };

      const style = document.createElement('style');
      style.innerHTML = `
        body { top: 0 !important; }
        .skiptranslate { display: none !important; }
        .goog-te-banner-frame { display: none !important; }
      `;
      document.head.appendChild(style);

      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return null;
}
