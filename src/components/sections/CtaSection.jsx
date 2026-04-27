import PropTypes from 'prop-types';
import { useState } from 'react';
import {
  ArrowRightIcon,
  ChatBubbleIcon,
  EnvelopeClosedIcon,
  MobileIcon,
} from '@radix-ui/react-icons';
import contactBg from '../../../photos/contact.jpg';
import handshakeBg from '../../../photos/handshake.jpg';

const CONTACT_EMAIL = 'info@stenyrealtorsltd.co.ke';
const CONTACT_PHONE_DISPLAY = '+254 140 354543';
const CONTACT_PHONE_TEL = '+254140354543';
const CONTACT_PHONE_WHATSAPP = '254140354543';

const CtaSection = ({ onSignUp, variant }) => {
  const [inquiry, setInquiry] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleInquiryChange = (e) => {
    setInquiry((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const message = [
      '*New Steny Contact Inquiry*',
      `Name: ${inquiry.firstName} ${inquiry.lastName}`.trim(),
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone}`,
      `Subject: ${inquiry.subject}`,
      `Message: ${inquiry.message}`,
    ].join('\n');

    const url = `https://wa.me/${CONTACT_PHONE_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (variant === 'contact') {
    return (
      <section id="contact" className="py-24 bg-white">
        <div className="section-wrap">
          <div
            className="hero-showcase contact-showcase reveal reveal-up transition-all duration-500 ease-out"
            style={{ backgroundImage: `url(${contactBg})` }}
          >
            <div className="hero-overlay contact-overlay" />
            <div className="hero-content contact-content">
              <h2 className="hero-title contact-title">
                Let&apos;s discuss
                <br />
                Your great project
              </h2>

              <div className="contact-cards-grid floating-card reveal reveal-up transition-all duration-500 ease-out delay-2">
                <article className="contact-panel-item reveal reveal-left transition-all duration-500 ease-out delay-2">
                  <span className="contact-panel-icon" aria-hidden="true">
                    <EnvelopeClosedIcon width={18} height={18} />
                  </span>
                  <strong>Email</strong>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="contact-panel-link">
                    {CONTACT_EMAIL}
                  </a>
                </article>

                <article className="contact-panel-item reveal reveal-right transition-all duration-500 ease-out delay-3">
                  <span className="contact-panel-icon" aria-hidden="true">
                    <MobileIcon width={18} height={18} />
                  </span>
                  <strong>Phone</strong>
                  <a href={`tel:${CONTACT_PHONE_TEL}`} className="contact-panel-link">
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </article>
              </div>
            </div>
          </div>

          <div className="contact-inquiry reveal reveal-up transition-all duration-500 ease-out">
            <div className="contact-inquiry-head">
              <h2 className="contact-inquiry-title">Have any questions?</h2>
              <p className="contact-inquiry-subtitle">
                Tell us a bit about yourself, and we&apos;ll get in touch as soon as we can.
              </p>
            </div>

            <div className="contact-inquiry-grid">
              <div
                className="contact-inquiry-photo reveal reveal-left transition-all duration-500 ease-out delay-1"
                style={{ backgroundImage: `url(${handshakeBg})` }}
                aria-hidden="true"
              />

              <form
                className="contact-inquiry-form reveal reveal-right transition-all duration-500 ease-out delay-2"
                onSubmit={handleInquirySubmit}
              >
                <div className="contact-inquiry-row">
                  <div>
                    <label className="contact-inquiry-label" htmlFor="firstName">
                      Name <span className="contact-inquiry-required">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="First"
                      required
                      value={inquiry.firstName}
                      onChange={handleInquiryChange}
                      className="contact-inquiry-field"
                    />
                  </div>
                  <div>
                    <label className="contact-inquiry-label contact-inquiry-label-ghost" htmlFor="lastName">
                      Last name <span className="contact-inquiry-required">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Last"
                      required
                      value={inquiry.lastName}
                      onChange={handleInquiryChange}
                      className="contact-inquiry-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="contact-inquiry-label" htmlFor="email">
                    Email <span className="contact-inquiry-required">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={inquiry.email}
                    onChange={handleInquiryChange}
                    className="contact-inquiry-field"
                  />
                </div>

                <div>
                  <label className="contact-inquiry-label" htmlFor="phone">
                    Phone <span className="contact-inquiry-required">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={inquiry.phone}
                    onChange={handleInquiryChange}
                    className="contact-inquiry-field"
                    placeholder="+254..."
                  />
                </div>

                <div>
                  <label className="contact-inquiry-label" htmlFor="subject">
                    Subject <span className="contact-inquiry-required">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={inquiry.subject}
                    onChange={handleInquiryChange}
                    className="contact-inquiry-field"
                  />
                </div>

                <div>
                  <label className="contact-inquiry-label" htmlFor="message">
                    Message <span className="contact-inquiry-required">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    value={inquiry.message}
                    onChange={handleInquiryChange}
                    className="contact-inquiry-field contact-inquiry-textarea"
                  />
                </div>

                <button type="submit" className="site-btn contact-inquiry-submit">
                  Submit <ArrowRightIcon width={14} height={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cta" className="py-24">
      <div className="section-wrap">
        <div className="surface-card px-6 sm:px-10 py-14 text-center reveal reveal-zoom transition-all duration-500 ease-out">
          <p className="section-label">Next step</p>
          <h2 className="section-title mt-4">Start your project assessment now</h2>
          <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-relaxed">
            Share your project goals and site context. Steny will define the first phase clearly before any funds move.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={onSignUp} className="site-btn site-btn-primary">
              Book Project Assessment <ArrowRightIcon width={14} height={14} />
            </button>
            <a
              href="https://wa.me/254140354543?text=I have questions about Steny"
              target="_blank"
              rel="noopener noreferrer"
              className="site-btn site-btn-soft"
            >
              <ChatBubbleIcon width={14} height={14} /> WhatsApp +254 140 354543
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

CtaSection.propTypes = {
  colors: PropTypes.shape({ navy: PropTypes.string, gold: PropTypes.string }),
  onSignUp: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(['default', 'contact']),
};

CtaSection.defaultProps = {
  variant: 'default',
};

export default CtaSection;
