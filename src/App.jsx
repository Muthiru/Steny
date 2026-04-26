import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/sections/Hero';
import ProblemSection from './components/sections/ProblemSection';
import SolutionSection from './components/sections/SolutionSection';
import PortfolioSection from './components/sections/PortfolioSection';
import HowItWorks from './components/sections/HowItWorks';
import Pricing from './components/sections/Pricing';
import TrustSafety from './components/sections/TrustSafety';
import FaqSection from './components/sections/FaqSection';
import CtaSection from './components/sections/CtaSection';
import Footer from './components/Footer';
import SignUpModal from './components/SignUpModal';

const colors = {
  navy: '#1f2937',
  gold: '#d1a340',
};

const App = () => {
  const [selectedTier, setSelectedTier] = useState(null);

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
      { threshold: 0.01, rootMargin: '0px 0px -12% 0px' }
    );

    window.requestAnimationFrame(() => {
      nodes.forEach((node) => observer.observe(node));
    });
    return () => observer.disconnect();
  }, []);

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

  const openSignUp = (tier) => setSelectedTier(tier);

  return (
    <div className="page-shell min-h-screen">
      <Header />
      <main>
        <section id="overview">
          <Hero colors={colors} onSignUp={() => openSignUp(defaultTier)} />
        </section>
        <ProblemSection colors={colors} />
        <SolutionSection colors={colors} />
        <PortfolioSection colors={colors} />
        <HowItWorks colors={colors} />
        <Pricing colors={colors} onSignUp={openSignUp} />
        <TrustSafety colors={colors} />
        <FaqSection colors={colors} />
        <CtaSection colors={colors} onSignUp={() => openSignUp(defaultTier)} />
      </main>
      <Footer />

      {selectedTier && (
        <SignUpModal tier={selectedTier} onClose={() => setSelectedTier(null)} colors={colors} />
      )}
    </div>
  );
};

export default App;
