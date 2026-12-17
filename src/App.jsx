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
  const [fontsReady, setFontsReady] = useState(false);
  const [introStage, setIntroStage] = useState('idle');
  const [activeSection, setActiveSection] = useState('home');
  const [displayedSection, setDisplayedSection] = useState('home');
  const [sectionVisible, setSectionVisible] = useState(false);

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
        setSectionVisible(false);
        navTimersRef.current = [
          window.setTimeout(() => {
            setDisplayedSection('home');
            setActiveSection('home');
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

  // Initialize base Home history state & handle browser Back/Forward buttons
  useEffect(() => {
    if (!window.history.state?.section) {
      window.history.replaceState(
        { section: 'home' },
        '',
        window.location.pathname + window.location.search
      );
    }

    const handlePopState = (event) => {
      const targetId = event.state?.section || 'home';
      applySectionView(targetId);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [applySectionView]);

  // Opening ARTIST -> ART -> KARTHIKEYAN intro sequence on initial load
  useEffect(() => {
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
      if (targetId === activeSection && displayedSection === targetId) return;

      if (targetId === 'home') {
        if (window.history.state?.section && window.history.state.section !== 'home') {
          window.history.back();
        } else {
          applySectionView('home');
        }
        return;
      }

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

  const dockSections = portfolioData.sections.filter(
    (section) => !['home', 'resume', 'contact'].includes(section.id)
  );

  const isOnHomePage =
    introStage === 'complete' &&
    activeSection === 'home' &&
    displayedSection === 'home';
  const isHomeVisible = displayedSection === 'home' || !sectionVisible;
  const handleBackHome = useCallback(
    () => navigateToSection('home'),
    [navigateToSection]
  );

  const renderSection = () => {
    switch (displayedSection) {
      case 'about':
        return (
          <AboutSection
            about={portfolioData.about}
            profileImage={portfolioData.identity.profileImage}
            name={portfolioData.identity.name}
            onBackHome={handleBackHome}
          />
        );
      case 'skills':
        return (
          <SkillsSection
            skills={portfolioData.skills}
            codingProfiles={portfolioData.codingProfiles}
            onBackHome={handleBackHome}
          />
        );
      case 'projects':
        return (
          <ProjectsSection
            projects={portfolioData.projects}
            onBackHome={handleBackHome}
          />
        );
      case 'experience':
        return (
          <ExperienceSection
            experience={portfolioData.experience}
            onBackHome={handleBackHome}
          />
        );
      case 'education':
        return (
          <EducationSection
            education={portfolioData.education}
            onBackHome={handleBackHome}
          />
        );
      case 'achievements':
        return (
          <AchievementsSection
            achievements={portfolioData.achievements}
            certifications={portfolioData.certifications}
            onBackHome={handleBackHome}
          />
        );
      case 'resume':
        return (
          <ResumeSection
            resume={portfolioData.resume}
            onBackHome={handleBackHome}
          />
        );
      case 'contact':
        return (
          <ContactSection
            contact={portfolioData.contact}
            onBackHome={handleBackHome}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative h-screen h-[100dvh] w-full overflow-hidden bg-[#05040A] text-white">
      <AmbientBackground />

      <TopBar
        introStage={introStage}
        showHomeNav={isOnHomePage}
        onNavigate={navigateToSection}
      />

      <main className="relative z-10 h-full w-full">
        {/* Always-anchored Home centerpiece */}
        <HeroSection
          fontsReady={fontsReady}
          introStage={introStage}
          isVisible={isHomeVisible}
          greeting={portfolioData.identity.greeting}
          roleTitle={portfolioData.identity.roleTitle}
          roles={portfolioData.identity.roles}
          tagline={portfolioData.identity.tagline}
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
              className={`h-full w-full overflow-y-auto px-4 pt-9 pb-10 transition-[opacity,transform] duration-300 ease-out sm:px-8 sm:pt-11 sm:pb-12 ${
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

      {/* Navigation dock visible ONLY on the Home page */}
      <FloatingNav
        sections={dockSections}
        visible={isOnHomePage}
        onNavigate={navigateToSection}
      />
    </div>
  );
}

export default App;
