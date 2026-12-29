'use client';

import { useEffect } from 'react';

// Runs the page script after hydration, because it edits the markup directly.
export default function RevenueOsScript() {
  useEffect(() => {
    // The script guards against running twice. Clear that on each fresh mount.
    delete window.__jzlLeadsInit;
    const script = document.createElement('script');
    script.src = '/revenue-os/app.js';
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return null;
}
