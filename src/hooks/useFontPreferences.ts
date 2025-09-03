import { useEffect } from 'react';
import { useAppData } from '../contexts/AppDataContext';

export const useFontPreferences = () => {
  const { fontPreferences, fontLoading, refreshFonts } = useAppData();

  useEffect(() => {
    // Apply fonts when preferences change
    if (fontPreferences.length > 0) {
      applyFonts();
    }
  }, [fontPreferences]);

  const applyFonts = () => {
    // Remove existing font manager links
    const existingLinks = document.querySelectorAll('link[data-font-manager]');
    existingLinks.forEach(link => link.remove());

    // Collect all unique Google Fonts links
    const fontLinks = new Set<string>();
    fontPreferences.forEach(pref => {
      if (pref.google_fonts_link) {
        fontLinks.add(pref.google_fonts_link);
      }
    });

    // Add preconnect links
    if (fontLinks.size > 0) {
      const preconnect1 = document.createElement('link');
      preconnect1.rel = 'preconnect';
      preconnect1.href = 'https://fonts.googleapis.com';
      preconnect1.setAttribute('data-font-manager', 'true');
      document.head.appendChild(preconnect1);

      const preconnect2 = document.createElement('link');
      preconnect2.rel = 'preconnect';
      preconnect2.href = 'https://fonts.gstatic.com';
      preconnect2.crossOrigin = 'anonymous';
      preconnect2.setAttribute('data-font-manager', 'true');
      document.head.appendChild(preconnect2);
    }

    // Add font links
    fontLinks.forEach(link => {
      const fontLink = document.createElement('link');
      fontLink.rel = 'stylesheet';
      fontLink.href = link;
      fontLink.setAttribute('data-font-manager', 'true');
      document.head.appendChild(fontLink);
    });

    // Apply CSS custom properties
    const root = document.documentElement;
    fontPreferences.forEach(pref => {
      root.style.setProperty(`--font-${pref.section}`, `"${pref.font_family}"`);
    });
  };

  return {
    fontPreferences,
    fontLoading,
    refreshFonts,
    applyFonts
  };
};