import PropTypes from 'prop-types';
import { ArrowRightIcon } from '@radix-ui/react-icons';
import homeBg from '../../../photos/home.png';

const HeroSection = ({ onSignUp, onSeeHowItWorks }) => (
  <section className="hero-light pt-32 pb-16">
    <div className="section-wrap">
      <div className="hero-showcase reveal reveal-up transition-all duration-500 ease-out" style={{ backgroundImage: `url(${homeBg})` }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-kicker">Construction Delivery, Simplified</p>
          <h1 className="hero-title">Project oversight and execution you can trust</h1>
          <p className="hero-copy">
            Plan, build, and complete your project with one coordinated team handling the moving parts from permits to final handover.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={onSignUp} className="site-btn site-btn-primary">
              Start Your Project <ArrowRightIcon width={14} height={14} />
            </button>
            <button type="button" onClick={onSeeHowItWorks} className="site-btn site-btn-soft hero-btn-ghost">
              Explore Save and Build
            </button>
          </div>
          <span className="hero-scroll-indicator" aria-hidden="true" />
        </div>
      </div>
    </div>
  </section>
);

HeroSection.propTypes = {
  onSignUp: PropTypes.func.isRequired,
  onSeeHowItWorks: PropTypes.func.isRequired,
};

export default HeroSection;
