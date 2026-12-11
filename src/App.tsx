import { useState } from 'react';
import { DemoBookingSection } from './components/DemoBookingSection';
import { DeploymentsView } from './components/DeploymentsView';
import { DetectionView } from './components/DetectionView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { IntegrationsView } from './components/IntegrationsView';
import {
  AccessKeyModal,
  InfoModal,
  StepDetailModal,
  WatchDemoModal,
} from './components/Modals';
import { FOOTER_INFO_ARTICLES, HERO_HORIZON_BG } from './data/motoguardData';
import type { FootageVolumeTier, HowItWorksStep, InfoArticle, NavSection } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<NavSection>('overview');
  const [isAccessUnlocked, setIsAccessUnlocked] = useState(false);
  const [activeAccessKey, setActiveAccessKey] = useState<string | null>(null);

  const [selectedStep, setSelectedStep] = useState<HowItWorksStep | null>(null);
  const [watchDemoOpen, setWatchDemoOpen] = useState(false);
  const [accessKeyModalOpen, setAccessKeyModalOpen] = useState(false);
  const [infoArticle, setInfoArticle] = useState<InfoArticle | null>(null);
  const [preselectedVolumeTier, setPreselectedVolumeTier] = useState<
    FootageVolumeTier | undefined
  >(undefined);

  const scrollToElement = (id: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigate = (section: NavSection) => {
    if (section === 'how-it-works') {
      setActiveView('overview');
      setTimeout(() => scrollToElement('how-it-works'), 40);
      return;
    }

    if (section === 'request-access') {
      handleRequestAccess();
      return;
    }

    setActiveView(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestAccess = (volumeTier?: FootageVolumeTier) => {
    if (volumeTier) {
      setPreselectedVolumeTier(volumeTier);
    }
    setActiveView('overview');
    setTimeout(() => scrollToElement('demo'), 60);
  };

  const handleUnlockWithKey = (key: string) => {
    setActiveAccessKey(key);
    setIsAccessUnlocked(true);
    setAccessKeyModalOpen(false);
    setActiveView('detection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInfo = (articleId: string) => {
    const article = FOOTER_INFO_ARTICLES[articleId];
    if (article) {
      setInfoArticle(article);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 md:p-6 lg:p-8 selection:bg-fir-green selection:text-kiwi-green">
      {/* Outer rounded application canvas reflecting desktop presentation */}
      <div className="viewport-frame relative w-full max-w-[1440px] bg-canvas-tint rounded-[32px] overflow-hidden border border-frosted-green/60 px-6 sm:px-10 lg:px-14 pt-8 pb-10 flex flex-col justify-between min-h-[920px]">
        {/* Atmospheric misty morning boulevard backdrop behind hero */}
        {activeView === 'overview' && (
          <div className="absolute inset-x-0 top-0 h-[920px] pointer-events-none z-0 overflow-hidden">
            <img
              src={HERO_HORIZON_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-35 saturate-50 contrast-95"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#f1fcf7]/65 via-[#f1fcf7]/75 to-canvas-tint" />
          </div>
        )}

        {/* Delicate SVG wire overlay connecting the floating cards across the centerpiece */}
        {activeView === 'overview' && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10 hidden lg:block"
            preserveAspectRatio="none"
            viewBox="0 0 1440 920"
            aria-hidden="true"
          >
            <path className="wire-path" d="M 270 390 C 330 460, 480 500, 680 520" />
            <path className="wire-path" d="M 1120 495 C 1040 580, 880 590, 750 560" />
          </svg>
        )}

        {/* Top Navigation Bar */}
        <Header
          activeSection={activeView}
          onNavigate={handleNavigate}
          onRequestAccess={() => handleRequestAccess()}
        />

        {/* Dynamic Main Content */}
        {activeView === 'overview' && (
          <>
            <HeroSection
              isAccessUnlocked={isAccessUnlocked}
              onOpenAccessKeyModal={() => setAccessKeyModalOpen(true)}
              onWatchDemo={() => setWatchDemoOpen(true)}
              onOpenDetectionLab={() => handleNavigate('detection')}
              onScrollToHowItWorks={() => scrollToElement('how-it-works')}
            />
            <HowItWorksSection onSelectStep={(step) => setSelectedStep(step)} />
            <DemoBookingSection
              preselectedVolumeTier={preselectedVolumeTier}
              onOpenAccessKeyModal={() => setAccessKeyModalOpen(true)}
            />
          </>
        )}

        {activeView === 'detection' && (
          <DetectionView
            isAccessUnlocked={isAccessUnlocked}
            activeAccessKey={activeAccessKey}
            onUnlock={handleUnlockWithKey}
            onBackOverview={() => handleNavigate('overview')}
            onRequestAccess={() => handleRequestAccess()}
          />
        )}

        {activeView === 'integrations' && (
          <IntegrationsView
            onBackOverview={() => handleNavigate('overview')}
            onRequestAccess={() => handleRequestAccess()}
          />
        )}

        {activeView === 'deployments' && (
          <DeploymentsView
            onBackOverview={() => handleNavigate('overview')}
            onRequestPilotForVolume={(tier) => handleRequestAccess(tier)}
          />
        )}

        {/* Rich Botanical Mountain Footer */}
        <Footer
          onNavigate={handleNavigate}
          onRequestAccess={() => handleRequestAccess()}
          onOpenAccessKeyModal={() => setAccessKeyModalOpen(true)}
          onOpenInfo={handleOpenInfo}
        />
      </div>

      {/* Interactive Modals */}
      <AccessKeyModal
        open={accessKeyModalOpen}
        onClose={() => setAccessKeyModalOpen(false)}
        onUnlock={handleUnlockWithKey}
        onRequestAccess={() => handleRequestAccess()}
      />
      <StepDetailModal
        step={selectedStep}
        onClose={() => setSelectedStep(null)}
        onSelectStep={(step) => setSelectedStep(step)}
        onOpenLabOrAccess={() => {
          if (isAccessUnlocked) {
            handleNavigate('detection');
          } else {
            setAccessKeyModalOpen(true);
          }
        }}
      />
      <WatchDemoModal
        open={watchDemoOpen}
        onClose={() => setWatchDemoOpen(false)}
        onOpenAccessKey={() => {
          if (isAccessUnlocked) {
            handleNavigate('detection');
          } else {
            setAccessKeyModalOpen(true);
          }
        }}
        onRequestAccess={() => handleRequestAccess()}
      />
      <InfoModal article={infoArticle} onClose={() => setInfoArticle(null)} />
    </div>
  );
}
