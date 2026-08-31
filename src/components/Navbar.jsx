import { useState, useEffect } from 'react';
import { personalInfo } from '../data/resumeData';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'About',       href: '#hero' },
  { label: 'Skills',      href: '#skills' },
  { label: 'Experience',  href: '#experience' },
  { label: 'Projects',    href: '#projects' },
  { label: 'Education',   href: '#education' },
  { label: 'Achievements',href: '#achievements' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setActiveLink(href);
    setOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.logo} onClick={() => handleNav('#hero')}>
          <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
          <span className={styles.dot}>.</span>
        </a>

        {/* Desktop links */}
        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`${styles.link} ${activeLink === link.href ? styles.active : ''}`}
                onClick={() => handleNav(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger for mobile */}
        <button
          className={styles.hamburger}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={open ? styles.bar1Open : ''} />
          <span className={open ? styles.bar2Open : ''} />
          <span className={open ? styles.bar3Open : ''} />
        </button>
      </div>
    </nav>
  );
}
