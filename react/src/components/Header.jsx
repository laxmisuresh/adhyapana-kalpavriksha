import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#programs', label: 'Programs' },
    { href: '#facilities', label: 'Facilities' },
    { href: '#faculty', label: 'Faculty' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    document.body.style.overflow = !menuOpen ? 'hidden' : '';
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav container">
        <a href="#home" className="nav__logo">
          <div className="logo-icon">AK</div>
          <div className="logo-text">
            <span className="logo-name">Adhyapana Kalpavriksha</span>
            <span className="logo-tagline">Nurturing Knowledge, Growing Futures</span>
          </div>
        </a>
        <ul className={`nav__menu ${menuOpen ? 'open' : ''}`}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="nav__link" onClick={handleLinkClick}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav__link btn-nav" onClick={handleLinkClick}>Enroll Now</a>
          </li>
        </ul>
        <button
          className={`nav__toggle ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </header>
  );
}
