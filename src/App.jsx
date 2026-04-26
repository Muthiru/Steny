import { useCallback, useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import CtaSection from './components/sections/CtaSection';
import BuildingPartnerSection from './components/sections/BuildingPartnerSection';
import FaqSection from './components/sections/FaqSection';
import HeroSection from './components/sections/HeroSection';
import PortfolioSection from './components/sections/PortfolioSection';
import ProblemSection from './components/sections/ProblemSection';
import SaveBuildSection from './components/sections/SaveBuildSection';
import ServicePerformanceSection from './components/sections/ServicePerformanceSection';
import ServicesSection from './components/sections/ServicesSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import Footer from './components/Footer';
import SignUpModal from './components/SignUpModal';
import FloatingContactWidgets from './components/FloatingContactWidgets';
import AppCursor from './components/AppCursor';

const colors = {
  navy: '#1f2937',
  gold: '#d1a340',
};

const normalizePath = (value) => {
  if (!value) return '/';
  const trimmed = value.split('?')[0]?.split('#')[0] ?? value;
  return trimmed === '/' ? '/' : trimmed.replace(/\/+$/, '');
};

const getBrowserPathname = () => normalizePath(globalThis.location?.pathname ?? '/');

const App = () => {
  const [currentPath, setCurrentPath] = useState(() => getBrowserPathname());
  const [selectedTier, setSelectedTier] = useState(null);

  const onNavigate = useCallback(
    (path) => {
      const nextPath = normalizePath(path);
      if (nextPath === currentPath) return;
      globalThis.history?.pushState({}, '', nextPath);
      setCurrentPath(nextPath);
    },
    [currentPath]
  );

  useEffect(() => {
    const onPopState = () => setCurrentPath(getBrowserPathname());
    globalThis.addEventListener('popstate', onPopState);
    return () => globalThis.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'));
    if (!nodes.length) return undefined;

    nodes.forEach((node) => node.classList.remove('is-visible'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    globalThis.requestAnimationFrame(() => {
      nodes.forEach((node) => observer.observe(node));
    });
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    globalThis.scrollTo?.(0, 0);
  }, [currentPath]);

  const defaultTier = useMemo(
    () => ({
      id: 'phased-build-management',
      tier: 'Phased Build Management',
      monthly: 'KES 50,000+',
      timeline: 'Project-based milestones',
      home: 'Renovation, new build, permits, finishing',
      target: 'Managed scope with approvals and cost tracking',
    }),
    []
  );

  const openSignUp = useCallback((tier) => setSelectedTier(tier), []);

  const page = useMemo(() => {
    switch (normalizePath(currentPath)) {
      case '/services':
        return <ServicesSection />;
      case '/gallery':
        return <PortfolioSection />;
      case '/faq':
        return <FaqSection colors={colors} />;
      case '/contact':
        return <CtaSection colors={colors} variant="contact" onSignUp={() => openSignUp(defaultTier)} />;
      case '/save-and-build':
        return <SaveBuildSection />;
      case '/':
      default:
        return (
          <>
            <HeroSection onSignUp={() => openSignUp(defaultTier)} onSeeHowItWorks={() => onNavigate('/save-and-build')} />
            <ServicePerformanceSection />
            <BuildingPartnerSection />
            <ProblemSection colors={colors} />
            <TestimonialsSection variant="home" />
          </>
        );
    }
  }, [currentPath, defaultTier, onNavigate, openSignUp]);

  return (
    <div className="page-shell min-h-screen">
      <AppCursor />
      <Header currentPath={currentPath} onNavigate={onNavigate} />
      <main>
        {page}
      </main>
      <Footer onNavigate={onNavigate} />
      <FloatingContactWidgets />
      <Analytics />

      {selectedTier && (
        <SignUpModal tier={selectedTier} onClose={() => setSelectedTier(null)} />
      )}
    </div>
  );
};

export default App;
