import PropTypes from 'prop-types';
import { Users, Hammer, Coffee } from 'lucide-react';

const highlights = [
  { label: 'Customers', value: '5', icon: Users },
  { label: 'Finished Projects', value: '3', icon: Hammer },
  { label: 'Cups of Coffee', value: '10', icon: Coffee },
];

const ProblemSection = () => (
  <section className="why-choose-section" id="problem">
    <div className="section-wrap">
      <div className="why-choose-shell reveal reveal-up transition-all duration-500 ease-out">
        <p className="why-choose-kicker">Why Choose Us</p>
        <p className="why-choose-copy">
          Steny Realtors is committed to delivering hassle-free project execution through structured planning, licensed oversight, and dependable communication from start to handover.
        </p>

        <div className="why-choose-grid">
          {highlights.map(({ label, value, icon: Icon }, idx) => (
            <article
              key={label}
              className={`why-choose-card reveal reveal-up transition-all duration-500 ease-out delay-${Math.min(idx + 1, 4)}`}
            >
              <span className="why-choose-icon">
                <Icon size={38} strokeWidth={2.3} />
              </span>
              <strong>{value}</strong>
              <p>{label}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

ProblemSection.propTypes = {
  colors: PropTypes.shape({ navy: PropTypes.string, gold: PropTypes.string }),
};

export default ProblemSection;
