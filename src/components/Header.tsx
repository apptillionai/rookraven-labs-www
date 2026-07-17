import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  theme: string;
  setTheme: (theme: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, theme, setTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header className={`header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <a href="#" className="logo-link" onClick={(e) => handleLinkClick(e, 'hero')}>
            <img
              src="/logo.png"
              alt="RookRaven Labs Logo"
              className="logo-icon"
              style={{ width: '28px', height: '28px', objectFit: 'contain', borderRadius: '4px' }}
            />
            <span>RookRaven <span style={{ color: 'var(--accent-teal)' }}>Labs</span></span>
          </a>

          {/* Desktop Navigation */}
          <nav className="nav-links">
            <a
              href="#products"
              className={`nav-link ${activeSection === 'products' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'products')}
            >
              Products
            </a>
            <a
              href="#philosophy"
              className={`nav-link ${activeSection === 'philosophy' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'philosophy')}
            >
              Philosophy
            </a>
            <a
              href="#contact"
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              Contact
            </a>
            {/* Theme Picker */}
            <div className="theme-picker">
              <button 
                className={`theme-chip cyber ${theme === 'cyber' ? 'active' : ''}`} 
                onClick={() => setTheme('cyber')}
                title="Cyber Theme (Default)"
                aria-label="Switch to Cyber Theme"
              />
              <button 
                className={`theme-chip pipeline ${theme === 'pipeline' ? 'active' : ''}`} 
                onClick={() => setTheme('pipeline')}
                title="Pipeline Theme (Mint & Copper)"
                aria-label="Switch to Pipeline Theme"
              />
              <button 
                className={`theme-chip hybrid ${theme === 'hybrid' ? 'active' : ''}`} 
                onClick={() => setTheme('hybrid')}
                title="Hybrid Theme (Purple & Mint)"
                aria-label="Switch to Hybrid Theme"
              />
            </div>

            <a
              href="#contact"
              className="cta-button"
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              Build with Us <ArrowUpRight size={16} />
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <div
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <a
          href="#products"
          className={`nav-link ${activeSection === 'products' ? 'active' : ''}`}
          onClick={(e) => handleLinkClick(e, 'products')}
        >
          Products
        </a>
        <a
          href="#philosophy"
          className={`nav-link ${activeSection === 'philosophy' ? 'active' : ''}`}
          onClick={(e) => handleLinkClick(e, 'philosophy')}
        >
          Philosophy
        </a>
        <a
          href="#contact"
          className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
          onClick={(e) => handleLinkClick(e, 'contact')}
        >
          Contact
        </a>
        <a
          href="#contact"
          className="cta-button"
          onClick={(e) => handleLinkClick(e, 'contact')}
          style={{ marginTop: '16px' }}
        >
          Build with Us <ArrowUpRight size={16} />
        </a>

        {/* Mobile Theme Selector */}
        <div className="mobile-theme-selector">
          <span className="mobile-theme-title">Theme Option</span>
          <div className="mobile-theme-options">
            <button 
              className={`mobile-theme-btn ${theme === 'cyber' ? 'active' : ''}`} 
              onClick={() => setTheme('cyber')}
            >
              Cyber
            </button>
            <button 
              className={`mobile-theme-btn ${theme === 'pipeline' ? 'active' : ''}`} 
              onClick={() => setTheme('pipeline')}
            >
              Pipeline
            </button>
            <button 
              className={`mobile-theme-btn ${theme === 'hybrid' ? 'active' : ''}`} 
              onClick={() => setTheme('hybrid')}
            >
              Hybrid
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
