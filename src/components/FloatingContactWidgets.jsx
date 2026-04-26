import { ChatBubbleIcon, Cross2Icon } from '@radix-ui/react-icons';
import { useState } from 'react';
import PropTypes from 'prop-types';

const WHATSAPP_URL = 'https://wa.me/254140354543?text=Hi%20Steny%20team%2C%20I%20want%20to%20discuss%20my%20project.';
const CALENDLY_URL = 'https://calendly.com/stenylimited';

const WhatsAppMark = ({ className = '' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16.02 4.8C9.87 4.8 4.9 9.77 4.9 15.92c0 1.96.52 3.9 1.5 5.6L4.8 27.2l5.84-1.53a11.06 11.06 0 0 0 5.38 1.38h.01c6.15 0 11.12-4.97 11.12-11.12 0-2.96-1.15-5.74-3.24-7.83a11.05 11.05 0 0 0-7.89-3.3Z"
      fill="#25D366"
    />
    <path
      d="M16.03 6.64c5.1 0 9.26 4.14 9.26 9.24 0 5.1-4.16 9.25-9.26 9.25-1.72 0-3.4-.48-4.85-1.38l-.35-.2-3.45.9.92-3.37-.23-.36a9.15 9.15 0 0 1-1.42-4.95c0-5.1 4.16-9.24 9.27-9.24Z"
      fill="#fff"
    />
    <path
      d="M12.2 10.86c-.2-.44-.42-.45-.62-.46h-.53c-.19 0-.5.07-.75.34-.26.27-.98.96-.98 2.33 0 1.37 1 2.69 1.15 2.88.14.19 1.97 3.16 4.86 4.3 2.4.95 2.9.77 3.42.72.52-.06 1.68-.69 1.91-1.36.24-.67.24-1.24.17-1.36-.07-.12-.27-.19-.57-.34-.29-.15-1.71-.85-1.98-.95-.26-.1-.46-.14-.65.15-.19.3-.75.95-.92 1.14-.17.2-.34.22-.63.08-.29-.15-1.25-.46-2.37-1.46-.88-.79-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.61.13-.13.29-.34.43-.51.14-.17.2-.3.3-.49.1-.2.05-.37-.03-.52-.07-.15-.66-1.64-.9-2.16Z"
      fill="#25D366"
    />
  </svg>
);

WhatsAppMark.propTypes = {
  className: PropTypes.string,
};

const FloatingContactWidgets = () => {
  const [open, setOpen] = useState(false);
  const openWhatsApp = () => {
    window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="floating-action-bar" aria-label="Quick contact options">
        <div className="wa-widget-wrap">
          <button type="button" className="wa-trigger" onClick={openWhatsApp} aria-label="Open WhatsApp chat">
            <span className="wa-icon"><WhatsAppMark className="wa-logo" /></span>
            <span className="wa-pill">Need Help? <strong>Chat with us</strong></span>
          </button>

          <div id="wa-chat-panel" className={`wa-chat-panel${open ? ' is-open' : ''}`} data-chat-panel>
            <div className="wa-chat-head">
              <div className="wa-chat-title-wrap">
                <span className="wa-chat-logo"><WhatsAppMark className="wa-chat-logo-mark" /></span>
                <div>
                  <h3>Start a Conversation</h3>
                  <p>Click below to chat with our team on WhatsApp.</p>
                </div>
              </div>
              <button type="button" className="wa-close" onClick={() => setOpen(false)} aria-label="Close chat panel">
                <Cross2Icon width={16} height={16} />
              </button>
            </div>

            <p className="wa-chat-note">The team typically replies within a few minutes.</p>

            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wa-chat-agent" onClick={() => setOpen(false)}>
              <span className="wa-agent-icon"><WhatsAppMark className="wa-agent-logo-mark" /></span>
              <span>Steny Team</span>
              <ChatBubbleIcon width={17} height={17} />
            </a>
          </div>
        </div>

        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="meeting-trigger">
          <span>Schedule A Meeting</span>
          <small>powered by Calendly</small>
        </a>
      </div>
      {open && <button type="button" className="wa-overlay is-open" onClick={() => setOpen(false)} aria-label="Close chat" />}
    </>
  );
};

export default FloatingContactWidgets;
