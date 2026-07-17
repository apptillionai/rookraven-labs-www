import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductCard, type Product } from './components/ProductCard';
import { ContactForm } from './components/ContactForm';
import {
  Zap,
  Cpu,
  Layers,
  FastForward,
  Activity,
  ArrowRight,
  Mail,
  Shield,
  Workflow,
  Beer
} from 'lucide-react';

const PRODUCTS: Product[] = [
  {
    id: 'pipeline',
    name: 'RookRaven Pipeline',
    pitch: 'Flagship estimate-to-close software designed specifically for residential contractors.',
    status: 'Live',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    link: 'https://pipeline.rookraven.com',
    spoke: true,
    icon: Workflow
  },
  {
    id: 'axvyr',
    name: 'Axvyr',
    pitch: 'Weather wager intelligence comparing raw atmospheric models against betting lines on Kalshi, Polymarket, and Coinbase to locate statistical edges.',
    status: 'Beta',
    tags: ['FastAPI', 'Kalshi API', 'Polymarket', 'Coinbase'],
    link: 'https://beta.axvyr.com',
    spoke: true,
    icon: Zap
  },
  {
    id: 'jake-beer',
    name: "Jake's House Bar",
    pitch: "A cocktail management app to browse drinks, manage home bar inventory, and plan better hosting.",
    status: 'Live',
    tags: ['React', 'PWA', 'Tailwind', 'PostgreSQL'],
    link: 'https://jake.beer',
    spoke: true,
    icon: Beer
  },
  {
    id: 'intelligence',
    name: 'RookRaven Intelligence',
    pitch: 'Custom-built specialized LLM routers and secure distributed data broker pipelines.',
    status: 'In Development',
    tags: ['PyTorch', 'gRPC', 'PostgreSQL', 'Docker'],
    link: '#contact',
    spoke: false,
    icon: Cpu
  }
];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState<string>(() => {
    return localStorage.getItem('theme') || 'pipeline';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleObserver, {
      rootMargin: '-30% 0px -60% 0px'
    });

    const sections = ['hero', 'products', 'philosophy', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const scrollToSection = (id: string) => {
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
      <div className="page-background"></div>
      
      <Header activeSection={activeSection} theme={theme} setTheme={setTheme} />

      <main>
        {/* Hero Section */}
        <section id="hero" className="section container" style={{ paddingTop: '160px', paddingBottom: '120px' }}>
          <div className="hero-content">
            <div className="hero-badge">
              <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent-teal)', borderRadius: '50%', display: 'inline-block' }}></span>
              Introducing RookRaven Labs Hub
            </div>
            <h1 className="hero-title">
              Building intelligent tools and <br />
              <span className="gradient-text">workflow automations</span>.
            </h1>
            <p className="hero-subtitle">
              We design and construct high-performance digital products, specialized AI pipelines, and native enterprise integrations that operate on modular, independent architectures.
            </p>
            <div className="hero-actions">
              <button onClick={() => scrollToSection('products')} className="cta-button">
                Explore Our Products
              </button>
              <button onClick={() => scrollToSection('contact')} className="cta-button secondary">
                Collaborate with Us <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Product Grid Section */}
        <section id="products" className="section container">
          <div className="section-header">
            <span className="section-subtitle">Our Portfolio</span>
            <h2 className="section-title">The Product Grid</h2>
            <p>
              Explore our current applications. Built as decoupled spokes, each tool runs on its own optimized stack while unified under the RookRaven ecosystem.
            </p>
          </div>
          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* About/Philosophy Section */}
        <section id="philosophy" className="section container">
          <div className="about-grid">
            <div className="about-text">
              <span className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>Development Philosophy</span>
              <h2 className="about-title">A Hub-and-Spoke architectural model.</h2>
              <p>
                RookRaven Labs builds with agility in mind. Instead of binding distinct applications to a single massive monorepo or runtime stack, we separate them entirely.
              </p>
              <p>
                Our core website serves as a super-fast, static landing directory (Hub) while every product we construct operates on its own subdomain and stack (Spoke). This guarantees optimal performance, developer autonomy, and deployment safety.
              </p>
            </div>

            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon-wrapper">
                  <FastForward size={22} />
                </div>
                <div>
                  <h4 className="feature-title">Static-First Hub Speed</h4>
                  <p className="feature-desc">
                    Our storefront is statically generated using modern React engines. It loads instantaneously worldwide and acts as a gateway to our operations.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-wrapper" style={{ color: 'var(--accent-teal)' }}>
                  <Layers size={22} />
                </div>
                <div>
                  <h4 className="feature-title">Decoupled Stack Spokes</h4>
                  <p className="feature-desc">
                    Whether it's a Python-heavy ML pipeline, a lightweight web dashboard, or a Salesforce flow, each spoke is tailored to its engineering requirements.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-wrapper">
                  <Activity size={22} />
                </div>
                <div>
                  <h4 className="feature-title">Autonomous Deployments</h4>
                  <p className="feature-desc">
                    We connect each spoke to custom pipelines (Vercel, Docker, GCP) allowing independent releases without cross-application risk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact/Collaboration Section */}
        <section id="contact" className="section container">
          <div className="section-header">
            <span className="section-subtitle">Get In Touch</span>
            <h2 className="section-title">Build with RookRaven</h2>
            <p>
              Have a workflow bottle-neck or need custom model engineering? Reach out to collaborate with our engineering team.
            </p>
          </div>
          <div className="contact-container">
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="footer-wrapper">
        <div className="container footer-container">
          <div className="footer-logo">
            <img
              src="/logo.png"
              alt="RookRaven Labs Logo"
              className="logo-icon"
              style={{ width: '20px', height: '20px', objectFit: 'contain', borderRadius: '3px' }}
            />
            <span>RookRaven Labs <span>© 2026. All rights reserved.</span></span>
          </div>

          <div className="footer-links">
            <a href="https://github.com/rookraven-labs-www" target="_blank" rel="noopener noreferrer" className="footer-link">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ verticalAlign: 'middle', marginRight: '6px' }}
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </a>
            <a href="mailto:partners@rookraven.com" className="footer-link">
              <Mail size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> Contact
            </a>
            <a href="#" className="footer-link">
              <Shield size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default App;
