import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientBackground } from './components/effects/AmbientBackground';
import { FloatingNav } from './components/layout/FloatingNav';
import { TopBar } from './components/layout/TopBar';
import { AboutSection } from './components/sections/AboutSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ResumeSection } from './components/sections/ResumeSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { portfolioData } from './data/portfolioData';

/**
 * Root SPA entry keeping the landing page locked to Home (non-scrollable page).
 * Navigation is available ONLY on the Home page; entering any section pushes a
 * browser history state so the browser Back button returns to Home cleanly
 * instead of closing or leaving the tab.
 */
export function App() {
  const validSectionIds = useRef(
    new Set((portfolioData.navigation?.sections || []).map((s) => s.id))
  );

  const getHashSectionId = () => {
    const hashId = window.location.hash.replace(/^#/, '').trim();
    return hashId && hashId !== 'home' && validSectionIds.current.has(hashId)
      ? hashId
      : null;
  };

  const initialHashSection = useRef(
    typeof window !== 'undefined' ? getHashSectionId() : null
  );
  const canNavigateBackRef = useRef(false);

  const [fontsReady, setFontsReady] = useState(Boolean(initialHashSection.current));
  const [introStage, setIntroStage] = useState(
    initialHashSection.current ? 'complete' : 'idle'
  );
  const [activeSection, setActiveSection] = useState(
    initialHashSection.current || 'home'
  );
  const [displayedSection, setDisplayedSection] = useState(
    initialHashSection.current || 'home'
  );
  const [sectionVisible, setSectionVisible] = useState(
    Boolean(initialHashSection.current)
  );

  const introTimersRef = useRef([]);
  const navTimersRef = useRef([]);
  const stageRef = useRef(null);

  const clearNavTimers = useCallback(() => {
    navTimersRef.current.forEach((id) => window.clearTimeout(id));
    navTimersRef.current = [];
  }, []);

  const applySectionView = useCallback(
    (targetId) => {
      clearNavTimers();

      if (targetId === 'home') {
        setActiveSection('home');
        setSectionVisible(false);
        navTimersRef.current = [
          window.setTimeout(() => {
            setDisplayedSection('home');
          }, 280),
        ];
        return;
      }

      setActiveSection(targetId);
      setDisplayedSection(targetId);
      stageRef.current?.scrollTo({ top: 0 });
      navTimersRef.current = [
        window.setTimeout(() => {
          setSectionVisible(true);
        }, 24),
      ];
    },
    [clearNavTimers]
  );

  // Initialize history state (preserving direct #section deep links) & handle Back/Forward
  useEffect(() => {
    const startSection = initialHashSection.current || 'home';
    if (!window.history.state?.section) {
      window.history.replaceState(
        { section: startSection },
        '',
        startSection === 'home'
          ? window.location.pathname + window.location.search
          : `${window.location.pathname}${window.location.search}#${startSection}`
      );
    }

    const handlePopState = (event) => {
      const hashTarget = getHashSectionId();
      const targetId = event.state?.section || hashTarget || 'home';
      if (targetId === 'home') {
        canNavigateBackRef.current = false;
      }
      applySectionView(targetId);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [applySectionView]);

  // Opening ARTIST -> ART -> KARTHIKEYAN intro sequence (skipped if deep-linked directly to a section)
  useEffect(() => {
    if (initialHashSection.current) {
      return () => {
        clearNavTimers();
      };
    }

    let cancelled = false;

    const startSequence = () => {
      if (cancelled) return;
      setFontsReady(true);
      setIntroStage('artist');

      introTimersRef.current = [
        window.setTimeout(() => setIntroStage('flicker'), 860),
        window.setTimeout(() => setIntroStage('hold-art'), 1360),
        window.setTimeout(() => setIntroStage('reveal'), 1640),
        window.setTimeout(() => setIntroStage('complete'), 2420),
      ];
    };

    const fallbackId = window.setTimeout(startSequence, 250);

    if (document.fonts?.load && document.fonts?.ready) {
      Promise.all([
        document.fonts.load('800 1em Syne'),
        document.fonts.ready,
      ])
        .then(() => {
          window.clearTimeout(fallbackId);
          window.requestAnimationFrame(startSequence);
        })
        .catch(() => {
          window.clearTimeout(fallbackId);
          startSequence();
        });
    } else {
      window.clearTimeout(fallbackId);
      startSequence();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackId);
      introTimersRef.current.forEach((id) => window.clearTimeout(id));
      introTimersRef.current = [];
      clearNavTimers();
    };
  }, [clearNavTimers]);

  const navigateToSection = useCallback(
    (targetId) => {
      if (introStage !== 'complete') return;
      if (targetId === activeSection && (targetId === 'home' || displayedSection === targetId)) {
        return;
      }

      if (targetId === 'home') {
        if (
          canNavigateBackRef.current &&
          window.history.state?.section &&
          window.history.state.section !== 'home'
        ) {
          canNavigateBackRef.current = false;
          window.history.back();
        } else {
          window.history.replaceState(
            { section: 'home' },
            '',
            window.location.pathname + window.location.search
          );
          applySectionView('home');
        }
        return;
      }

      canNavigateBackRef.current = true;
      window.history.pushState({ section: targetId }, '', `#${targetId}`);
      applySectionView(targetId);
    },
    [activeSection, applySectionView, displayedSection, introStage]
  );

  // Allow Escape key to return cleanly to Home
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && activeSection !== 'home') {
        navigateToSection('home');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, navigateToSection]);

  const sections = portfolioData.navigation?.sections || [];
  const sectionMap = Object.fromEntries(sections.map((section) => [section.id, section]));
  const dockSections = sections.filter((section) => section.placement === 'dock');
  const topActions = sections.filter((section) => section.placement === 'top');
  const heroAction = topActions.find((section) => section.edgeSlot === 'hero-cta') || null;

  // Keep document title synchronized with portfolioData.site.title
  useEffect(() => {
    if (portfolioData.site?.title) {
      document.title = portfolioData.site.title;
    }
  }, []);

  const isOnHomePage =
    introStage === 'complete' &&
    activeSection === 'home' &&
    displayedSection === 'home';
  const isHomeVisible = displayedSection === 'home' || !sectionVisible;

  const renderSection = () => {
    const meta = sectionMap[displayedSection];

    switch (displayedSection) {
      case 'about':
        return <AboutSection sectionMeta={meta} about={portfolioData.about} />;
      case 'skills':
        return <SkillsSection sectionMeta={meta} skillsData={portfolioData.skills} />;
      case 'projects':
        return <ProjectsSection sectionMeta={meta} projectsData={portfolioData.projects} />;
      case 'experience':
        return <ExperienceSection sectionMeta={meta} experienceData={portfolioData.experience} />;
      case 'education':
        return <EducationSection sectionMeta={meta} educationData={portfolioData.education} />;
      case 'achievements':
        return (
          <AchievementsSection
            sectionMeta={meta}
            achievementsData={portfolioData.achievements}
          />
        );
      case 'resume':
        return <ResumeSection sectionMeta={meta} resumeData={portfolioData.resume} />;
      case 'contact':
        return <ContactSection sectionMeta={meta} contactData={portfolioData.contact} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative h-screen h-[100dvh] w-full overflow-hidden bg-black text-white">
      <AmbientBackground introStage={introStage} />

      <TopBar
        introStage={introStage}
        showHomeNav={isOnHomePage}
        brandName={portfolioData.site?.brandName}
        brandLogo={portfolioData.site?.brandLogo}
        brandLogoAlt={portfolioData.site?.brandLogoAlt}
        backHomeLabel={portfolioData.site?.backHomeLabel}
        logo={portfolioData.site?.logo}
        logoAlt={portfolioData.site?.logoAlt}
        topActions={topActions}
        onNavigate={navigateToSection}
      />

      <main className="relative z-10 h-full w-full">
        {/* Always-anchored Home centerpiece */}
        <HeroSection
          fontsReady={fontsReady}
          introStage={introStage}
          isVisible={isHomeVisible}
          hero={portfolioData.hero}
          heroAction={heroAction}
          onNavigate={navigateToSection}
        />

        {/* Active Section Stage positioned below TopBar with smooth top-edge scroll fade */}
        {displayedSection !== 'home' && (
          <div
            className={`absolute inset-x-0 top-14 bottom-0 z-20 sm:top-16 lg:top-18 ${
              sectionVisible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.35) 16px, #000000 44px, #000000 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.35) 16px, #000000 44px, #000000 100%)',
            }}
          >
            <div
              ref={stageRef}
              className={`h-full w-full overflow-y-auto px-4 pt-9 pb-10 transition-[opacity,translate,scale] duration-300 ease-out sm:px-8 sm:pt-11 sm:pb-12 ${
                sectionVisible
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'translate-y-4 scale-[0.98] opacity-0'
              }`}
            >
              <div className="flex min-h-full flex-col">
                <div className="my-auto w-full py-2">
                  {renderSection()}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Universal Home perimeter navigation visible ONLY on Home */}
      <FloatingNav
        sections={dockSections}
        visible={isOnHomePage}
        onNavigate={navigateToSection}
      />
    </div>
  );
}

export default App;
