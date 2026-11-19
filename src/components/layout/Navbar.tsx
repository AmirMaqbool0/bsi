'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  navigation,
  siteConfig,
  activeSocials,
  phoneHref,
  whatsappHref,
} from '@/config/site';
import { Logo } from '@/components/ui/Logo';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { gsap } from '@/lib/gsap';
import { useLenis } from './SmoothScroll';
import { startProjectHref } from '@/content/inquiry';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Page links (e.g. /about, /blog) are "current" on their own route; in-page anchors never are.
  const isCurrent = (href: string) =>
    !href.includes('#') &&
    (pathname === href || pathname.startsWith(`${href}/`));
  const lenis = useLenis();
  const menuRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Build the menu timeline once.
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'expo.out' } })
        .set(el, { visibility: 'visible' })
        .fromTo(
          el,
          { clipPath: 'circle(0% at calc(100% - 44px) 40px)' },
          {
            clipPath: 'circle(150% at calc(100% - 44px) 40px)',
            duration: 0.9,
            ease: 'power3.inOut',
          }
        )
        .from(
          '.mobile-menu__link',
          { yPercent: 110, duration: 0.8, stagger: 0.06 },
          '-=0.45'
        )
        .from(
          '.mobile-menu__meta > *',
          { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.05 },
          '-=0.5'
        )
        .from(
          '.mobile-menu__cta',
          { autoAlpha: 0, y: 20, duration: 0.6 },
          '-=0.35'
        );
    }, el);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!tl.current) return;
    if (open) {
      lenis?.stop();
      document.documentElement.classList.add('menu-open');
      tl.current.timeScale(1).play();
      menuRef.current
        ?.querySelector<HTMLElement>('a')
        ?.focus({ preventScroll: true });
    } else {
      lenis?.start();
      document.documentElement.classList.remove('menu-open');
      tl.current.timeScale(1.8).reverse();
    }
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
      >
        <div className="navbar__inner">
          <Logo />
          <nav className="navbar__links" aria-label="Primary">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isCurrent(item.href) ? 'is-active' : ''}`}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
                data-cursor="link"
              >
                <span data-text={item.label}>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="navbar__actions">
            <MagneticButton
              href={startProjectHref({ from: 'navbar' })}
              className="navbar__cta"
              strength={0.18}
            >
              Start a Project
            </MagneticButton>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false);
        }}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {navigation.map((item, i) => (
            <div className="mobile-menu__row" key={item.href}>
              <Link
                href={item.href}
                className={`mobile-menu__link ${isCurrent(item.href) ? 'is-active' : ''}`}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
              >
                <small>{String(i + 1).padStart(2, '0')}</small>
                {item.label}
              </Link>
            </div>
          ))}
        </nav>
        <div className="mobile-menu__meta">
          <a href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          {siteConfig.contact.phone && (
            <a href={phoneHref()}>Call {siteConfig.contact.phone}</a>
          )}
          {siteConfig.contact.whatsapp && (
            <a href={whatsappHref()} target="_blank" rel="noreferrer">
              WhatsApp {siteConfig.contact.whatsapp}
            </a>
          )}
          {siteConfig.contact.uae && (
            <a href={phoneHref(siteConfig.contact.uae)}>
              Call {siteConfig.contact.uae}
            </a>
          )}
          {siteConfig.contact.uae && (
            <a
              href={whatsappHref(siteConfig.contact.uae)}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp {siteConfig.contact.uae}
            </a>
          )}
          {activeSocials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
          <p>{siteConfig.tagline}</p>
        </div>
        <div className="mobile-menu__cta">
          <MagneticButton href={startProjectHref({ from: 'mobile-menu' })}>
            Start a Project
          </MagneticButton>
        </div>
      </div>
    </>
  );
}
