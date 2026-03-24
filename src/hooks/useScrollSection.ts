'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const TOTAL_SECTIONS = 11;
/** 8 نتائج، 9 قصة (تمرير داخلي)، 10 خدمات */
const SECTIONS_WITH_INNER_SCROLL = [8, 9, 10];
const SCROLL_EDGE_THRESHOLD = 18;
const WHEEL_SCROLL_MAX_STEP = 100;
const TOUCH_SWIPE_MIN = 45;
const TOUCH_SCROLL_MIN = 80;
const TOUCH_SCROLL_MAX = 220;
const KEYBOARD_SCROLL_STEP = 140;

export function useScrollSection(storyUnlocked: boolean) {
  const [currentSection, setCurrentSection] = useState(1);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getScrollableSection = useCallback(() => {
    if (!SECTIONS_WITH_INNER_SCROLL.includes(currentSection)) return null;
    if (currentSection === 8) return document.getElementById('section-8');
    if (currentSection === 9) return document.getElementById('story-section-scroll');
    if (currentSection === 10) return document.getElementById('section-10');
    return null;
  }, [currentSection]);

  const getSectionScrollState = useCallback((section: HTMLElement | null) => {
    if (!section)
      return { canScroll: false, atTop: true, atBottom: true, maxScroll: 0 };
    const canScroll = section.scrollHeight > section.clientHeight;
    const maxScroll = section.scrollHeight - section.clientHeight;
    const atTop = section.scrollTop <= SCROLL_EDGE_THRESHOLD;
    const atBottom =
      maxScroll <= SCROLL_EDGE_THRESHOLD ||
      section.scrollTop + section.clientHeight >=
        section.scrollHeight - SCROLL_EDGE_THRESHOLD;
    return { canScroll, atTop, atBottom, maxScroll };
  }, []);

  const navigateToSection = useCallback((sectionNumber: number) => {
    if (
      isScrollingRef.current ||
      sectionNumber < 1 ||
      sectionNumber > TOTAL_SECTIONS
    )
      return;
    isScrollingRef.current = true;
    setCurrentSection(sectionNumber);
    const el = document.getElementById(`section-${sectionNumber}`);
    if (el) {
      el.scrollTop = 0;
      if (sectionNumber === 9) {
        document.getElementById('story-section-scroll')?.scrollTo({ top: 0 });
      }
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 1200);
  }, []);

  const goNextSection = useCallback(() => {
    if (currentSection === 8 && !storyUnlocked) {
      navigateToSection(10);
      return;
    }
    if (currentSection < TOTAL_SECTIONS) navigateToSection(currentSection + 1);
  }, [currentSection, storyUnlocked, navigateToSection]);

  const goPrevSection = useCallback(() => {
    if (currentSection === 10 && !storyUnlocked) {
      navigateToSection(8);
      return;
    }
    if (currentSection > 1) navigateToSection(currentSection - 1);
  }, [currentSection, storyUnlocked, navigateToSection]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const section = getScrollableSection();
      const state = getSectionScrollState(section);

      if (section && state.canScroll) {
        if (e.deltaY > 0) {
          if (!state.atBottom) {
            e.preventDefault();
            const step = Math.min(e.deltaY, WHEEL_SCROLL_MAX_STEP);
            section.scrollTop = Math.min(
              section.scrollTop + step,
              state.maxScroll
            );
            return;
          }
        } else {
          if (!state.atTop) {
            e.preventDefault();
            const stepUp = Math.min(-e.deltaY, WHEEL_SCROLL_MAX_STEP);
            section.scrollTop = Math.max(section.scrollTop - stepUp, 0);
            return;
          }
        }
      }

      e.preventDefault();
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        if (e.deltaY > 0 && currentSection < TOTAL_SECTIONS) {
          goNextSection();
        } else if (e.deltaY < 0 && currentSection > 1) {
          goPrevSection();
        }
      }, 50);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [
    currentSection,
    getScrollableSection,
    getSectionScrollState,
    goNextSection,
    goPrevSection,
  ]);

  useEffect(() => {
    let touchStartY = 0;
    let touchEndY = 0;

    const touchStart = (e: TouchEvent) => {
      touchStartY = e.changedTouches[0].screenY;
    };
    const touchEnd = (e: TouchEvent) => {
      touchEndY = e.changedTouches[0].screenY;
      const deltaY = touchStartY - touchEndY;
      const section = getScrollableSection();
      const state = getSectionScrollState(section);

      if (section && state.canScroll) {
        if (deltaY > TOUCH_SWIPE_MIN) {
          if (!state.atBottom) {
            const step = Math.max(
              TOUCH_SCROLL_MIN,
              Math.min(TOUCH_SCROLL_MAX, deltaY)
            );
            section.scrollTop = Math.min(
              section.scrollTop + step,
              state.maxScroll
            );
            return;
          }
          if (currentSection < TOTAL_SECTIONS) goNextSection();
        } else if (deltaY < -TOUCH_SWIPE_MIN) {
          if (!state.atTop) {
            const stepUp = Math.max(
              TOUCH_SCROLL_MIN,
              Math.min(TOUCH_SCROLL_MAX, -deltaY)
            );
            section.scrollTop = Math.max(section.scrollTop - stepUp, 0);
            return;
          }
          if (currentSection > 1) goPrevSection();
        }
        return;
      }

      if (deltaY > TOUCH_SWIPE_MIN && currentSection < TOTAL_SECTIONS) {
        goNextSection();
      } else if (deltaY < -TOUCH_SWIPE_MIN && currentSection > 1) {
        goPrevSection();
      }
    };

    document.addEventListener('touchstart', touchStart, { passive: true });
    document.addEventListener('touchend', touchEnd, { passive: true });
    return () => {
      document.removeEventListener('touchstart', touchStart);
      document.removeEventListener('touchend', touchEnd);
    };
  }, [
    currentSection,
    getScrollableSection,
    getSectionScrollState,
    goNextSection,
    goPrevSection,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const section = getScrollableSection();
      const state = getSectionScrollState(section);

      if (section && state.canScroll) {
        if (e.key === 'ArrowDown') {
          if (!state.atBottom) {
            section.scrollTop = Math.min(
              section.scrollTop + KEYBOARD_SCROLL_STEP,
              state.maxScroll
            );
            e.preventDefault();
            return;
          }
          if (currentSection < TOTAL_SECTIONS) goNextSection();
        } else {
          if (!state.atTop) {
            section.scrollTop = Math.max(
              section.scrollTop - KEYBOARD_SCROLL_STEP,
              0
            );
            e.preventDefault();
            return;
          }
          if (currentSection > 1) goPrevSection();
        }
        e.preventDefault();
        return;
      }

      if (e.key === 'ArrowDown' && currentSection < TOTAL_SECTIONS) {
        goNextSection();
        e.preventDefault();
      } else if (e.key === 'ArrowUp' && currentSection > 1) {
        goPrevSection();
        e.preventDefault();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [
    currentSection,
    getScrollableSection,
    getSectionScrollState,
    goNextSection,
    goPrevSection,
  ]);

  return { currentSection, totalSections: TOTAL_SECTIONS, navigateToSection };
}
