'use client';

import { useEffect, useState } from 'react';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#ai' },
  { label: 'About', href: '#about' },
  { label: 'Insights', href: '#process' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="BSi Innovation home">
            <span className="brand-mark">BSi</span>
            <span>
              INNOVATION<small>Turning Ideas Into Innovation</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" data-cursor="Start a project" href="#contact">
            Start a Project
          </a>
          <button
            className="nav-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? '×' : '≡'}
          </button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
          <nav>
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#contact" onClick={() => setOpen(false)}>
            Start a Project
          </a>
        </div>
      )}
    </>
  );
}
