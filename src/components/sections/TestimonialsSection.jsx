import PropTypes from 'prop-types';

import rebeccaAvatar from '../../../photos/rebecca.png';
import josephAvatar from '../../../photos/joseph.png';
import michaelAvatar from '../../../photos/michael.png';

const testimonials = [
  {
    title: 'Clear updates, no surprises',
    quote:
      'From the first site visit to the final walkthrough, the team kept everything documented and easy to follow. We always knew what was next and why.',
    name: 'Rebecca N.',
    role: 'Homeowner',
    avatar: rebeccaAvatar,
  },
  {
    title: 'Professional and responsive',
    quote:
      'They were quick to answer calls, patient with our changes, and consistent with progress updates. The process felt structured and calm.',
    name: 'Joseph A.',
    role: 'Client',
    avatar: josephAvatar,
  },
  {
    title: 'Quality finishing and accountability',
    quote:
      'What stood out was the attention to detail and how issues were handled early. We got a solid finish and a clear record of decisions and costs.',
    name: 'Michael M.',
    role: 'Client',
    avatar: michaelAvatar,
  },
];

const initialsFromName = (value) => {
  if (!value) return '';
  const parts = value
    .replaceAll('&', ' ')
    .split(' ')
    .map((part) => part.trim())
    .filter(Boolean);
  const initials = parts.slice(0, 2).map((part) => part[0].toUpperCase());
  return initials.join('');
};

const TestimonialsSection = ({ variant }) => {
  const cardReveal = ['reveal-left', 'reveal-up', 'reveal-right'];

  return (
    <section id="testimonials" className={variant === 'home' ? 'testimonials-section py-24' : 'py-24'}>
      <div className="section-wrap">
        <div className="testimonials-head reveal reveal-up transition-all duration-500 ease-out">
          <p className="testimonials-kicker">Testimonials</p>
          <h2 className="testimonials-title">Trusted by clients who value clarity</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className={`testimonials-card reveal ${cardReveal[index] || 'reveal-up'} transition-all duration-500 ease-out delay-${Math.min(index + 1, 4)}`}
            >
              <div className="testimonials-avatar" aria-hidden="true">
                {item.avatar ? <img src={item.avatar} alt="" loading="lazy" /> : initialsFromName(item.name)}
              </div>
              <h3 className="testimonials-card-title">{item.title}</h3>
              <p className="testimonials-quote">{item.quote}</p>
              <p className="testimonials-client">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

TestimonialsSection.propTypes = {
  variant: PropTypes.oneOf(['home', 'standalone']),
};

TestimonialsSection.defaultProps = {
  variant: 'standalone',
};

export default TestimonialsSection;
