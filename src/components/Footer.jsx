import { ChatBubbleIcon, MobileIcon } from '@radix-ui/react-icons';
import PropTypes from 'prop-types';

const Footer = ({ onNavigate }) => (
  <footer className="site-footer" id="footer">
    <div className="section-wrap footer-grid">
      <div className="footer-brand">
        <h3>Steny Realtors Limited</h3>
        <p>We are a real estate company committed to providing hustle free home ownership to an average Kenyan through our save and build plan. For more information about this, call us. we are always available and greatful to take you through the proccess.</p>
      </div>

      <div>
        <p className="footer-heading">Navigation</p>
        <div className="footer-links">
          <a href="/" onClick={(event) => { event.preventDefault(); onNavigate('/'); }}>Home</a>
          <a href="/services" onClick={(event) => { event.preventDefault(); onNavigate('/services'); }}>Services</a>
          <a href="/gallery" onClick={(event) => { event.preventDefault(); onNavigate('/gallery'); }}>Gallery</a>
          <a href="/save-and-build" onClick={(event) => { event.preventDefault(); onNavigate('/save-and-build'); }}>Save and Build</a>
        </div>
      </div>

      <div>
        <p className="footer-heading">Contact</p>
        <div className="footer-links">
          <a href="tel:+254140354543" className="footer-phone">
            <MobileIcon width={14} height={14} /> +254 140 354543
          </a>
          <a href="https://wa.me/254140354543?text=I have questions about Steny Realtors" className="footer-whatsapp">
            <ChatBubbleIcon width={14} height={14} /> WhatsApp
          </a>
        </div>
      </div>

    </div>

    <div className="section-wrap footer-bottom">
      <p>© 2026 Steny Realtors Limited. All rights reserved.</p>
      <div className="footer-legal">
        <span>Reg. PVT-PJUPPYR</span>
        <span>NCA Certified</span>
        <span>Website built by Tezzcomp Enterprices(0721981881).</span>
      </div>
    </div>
  </footer>
);

Footer.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

export default Footer;
