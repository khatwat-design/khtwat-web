'use client';

import { useEffect } from 'react';
import ContactSection from '@/components/ContactSection';

export default function ContactPage() {
  useEffect(() => {
    const el = document.getElementById('section-11');
    el?.classList.add('active');
  }, []);

  return (
    <main>
      <ContactSection active={true} />
    </main>
  );
}
