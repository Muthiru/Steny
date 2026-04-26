import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import {
  ChevronDownIcon,
  Cross2Icon,
  HamburgerMenuIcon,
} from '@radix-ui/react-icons';
import steneyLogo from '../../photos/favicon.png';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Faqs', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

const serviceLinks = [
  { label: 'Save and Build', path: '/save-and-build' },
];

const normalizePath = (path) => (path === '/' ? '/' : path.replace(/\/+$/, ''));

const Header = ({ currentPath, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const normalizedCurrentPath = normalizePath(currentPath);
  const isServicesGroupActive = ['/services', '/save-and-build'].includes(normalizedCurrentPath);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (path) => {
    onNavigate(path);
    setMobileOpen(false);
    setDesktopServicesOpen(false);
    setMobileServicesOpen(false);
  };

  const onNavClick = (event, path) => {
    event.preventDefault();
    goTo(path);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
        <div className="section-wrap header-row">
          <a href="/" className="brand" onClick={(event) => onNavClick(event, '/')}>
            <span className="brand-icon"><img src={steneyLogo} alt="Steny" className="brand-logo" /></span>
            <span>
              <strong>Steny Realtors Limited</strong>
            </span>
          </a>

          <nav className="desktop-nav">
            {navLinks.map((link) => {
              if (link.path === '/services') {
                return (
                  <div
                    key={link.path}
                    className={`nav-dropdown ${isServicesGroupActive ? 'active' : ''} ${desktopServicesOpen ? 'open' : ''}`}
                  >
                    <a
                      href={link.path}
                      onClick={(event) => onNavClick(event, link.path)}
                      className={isServicesGroupActive ? 'active' : ''}
                      aria-current={normalizedCurrentPath === normalizePath(link.path) ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                    <button
                      type="button"
                      className={`nav-dropdown-toggle ${desktopServicesOpen ? 'open' : ''}`}
                      aria-label="Toggle services menu"
                      aria-expanded={desktopServicesOpen}
                      onClick={() => setDesktopServicesOpen((value) => !value)}
                    >
                      <ChevronDownIcon width={16} height={16} />
                    </button>
                    <div className="nav-dropdown-menu" aria-label="Services submenu">
                      {serviceLinks.map((serviceLink) => (
                        <a
                          key={serviceLink.path}
                          href={serviceLink.path}
                          onClick={(event) => onNavClick(event, serviceLink.path)}
                          className={normalizedCurrentPath === normalizePath(serviceLink.path) ? 'active' : ''}
                          aria-current={normalizedCurrentPath === normalizePath(serviceLink.path) ? 'page' : undefined}
                        >
                          {serviceLink.label}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(event) => onNavClick(event, link.path)}
                  className={normalizedCurrentPath === normalizePath(link.path) ? 'active' : ''}
                  aria-current={normalizedCurrentPath === normalizePath(link.path) ? 'page' : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button type="button" className="menu-btn" aria-label="Menu" onClick={() => setMobileOpen((v) => !v)}>
            {mobileOpen ? <Cross2Icon width={18} height={18} /> : <HamburgerMenuIcon width={18} height={18} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-panel">
          <div className="section-wrap">
            {navLinks.map((link) => {
              if (link.path === '/services') {
                return (
                  <div key={link.path} className={`mobile-submenu ${mobileServicesOpen ? 'open' : ''}`}>
                    <div className="mobile-submenu-head">
                      <a
                        href={link.path}
                        onClick={(event) => onNavClick(event, link.path)}
                        className={isServicesGroupActive ? 'active' : ''}
                        aria-current={normalizedCurrentPath === normalizePath(link.path) ? 'page' : undefined}
                      >
                        {link.label}
                      </a>
                      <button
                        type="button"
                        className={`mobile-submenu-toggle ${mobileServicesOpen ? 'open' : ''}`}
                        aria-label="Toggle services submenu"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((value) => !value)}
                      >
                        <ChevronDownIcon width={16} height={16} />
                      </button>
                    </div>
                    <div className="mobile-submenu-links">
                      {serviceLinks.map((serviceLink) => (
                        <a
                          key={serviceLink.path}
                          href={serviceLink.path}
                          onClick={(event) => onNavClick(event, serviceLink.path)}
                          className={normalizedCurrentPath === normalizePath(serviceLink.path) ? 'active' : ''}
                          aria-current={normalizedCurrentPath === normalizePath(serviceLink.path) ? 'page' : undefined}
                        >
                          {serviceLink.label}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(event) => onNavClick(event, link.path)}
                  className={normalizedCurrentPath === normalizePath(link.path) ? 'active' : ''}
                  aria-current={normalizedCurrentPath === normalizePath(link.path) ? 'page' : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

Header.propTypes = {
  currentPath: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default Header;
