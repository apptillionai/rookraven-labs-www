import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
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
      </div>
    </>
  );
};
