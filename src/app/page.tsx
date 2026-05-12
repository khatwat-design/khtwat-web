'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useScrollSection } from '@/hooks/useScrollSection';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProblemsSection from '@/components/ProblemsSection';
import SolutionSection from '@/components/SolutionSection';
import PromiseSection from '@/components/PromiseSection';
import AboutSection from '@/components/AboutSection';
import MissionSection from '@/components/MissionSection';
import ComparisonSection from '@/components/ComparisonSection';
import ResultsSection from '@/components/ResultsSection';
import StorySection from '@/components/StorySection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';
import FloatingCtaButton from '@/components/FloatingCtaButton';

export default function HomePage() {
  const [storyUnlocked, setStoryUnlocked] = useState(false);
  const prevSectionRef = useRef(1);

  const { currentSection, totalSections, navigateToSection } =
    useScrollSection(storyUnlocked);

  useEffect(() => {
    if (currentSection === 8 && prevSectionRef.current === 7) {
      setStoryUnlocked(false);
    }
    prevSectionRef.current = currentSection;
  }, [currentSection]);

  const openStory = useCallback(() => {
    setStoryUnlocked(true);
    navigateToSection(9);
  }, [navigateToSection]);

  useEffect(() => {
    document.querySelectorAll('.section').forEach((el) => el.classList.remove('active'));
    const activeEl = document.getElementById(`section-${currentSection}`);
    if (activeEl) {
      activeEl.classList.add('active');
      if (currentSection === 9) {
        activeEl.scrollTop = 0;
        document.getElementById('story-section-scroll')?.scrollTo({ top: 0 });
      } else if (currentSection === 10) {
        activeEl.scrollTop = 0;
      }
    }
  }, [currentSection]);

  return (
    <>
      <Header
        currentSection={currentSection}
        totalSections={totalSections}
        onGoToSection={navigateToSection}
      />
      <main>
        <HeroSection active={currentSection === 1} />
        <ProblemsSection active={currentSection === 2} currentSection={currentSection} />
        <SolutionSection active={currentSection === 3} />
        <PromiseSection active={currentSection === 4} />
        <AboutSection active={currentSection === 5} />
        <MissionSection active={currentSection === 6} />
        <ComparisonSection active={currentSection === 7} />
        <ResultsSection active={currentSection === 8} onOpenStory={openStory} />
        <StorySection active={currentSection === 9} />
        <ServicesSection active={currentSection === 10} />
        <ContactSection active={currentSection === 11} />
      </main>
      <FloatingCtaButton onClick={() => navigateToSection(11)} />
    </>
  );
}
