'use client';

import { footerCopy } from '@/content/copy/shared';
import { useContent } from '@/components/common/ContentProvider';
import Link from 'next/link';
import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  navigation as navigationDefault,
  siteConfig,
  siteDetails,
  phoneHref,
  whatsappHref,
} from '@/config/site';
import { services as servicesDefault } from '@/content/services';
import { BrandLogo } from '@/components/ui/BrandMark';
import { MagneticButton } from '@/components/ui/MagneticButton';

function SocialIcon({ label }: { label: string }) {
  if (label === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.7" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (label === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.4 8.2H3.2V20h3.2V8.2ZM4.8 3A1.9 1.9 0 1 0 4.8 6.8 1.9 1.9 0 0 0 4.8 3ZM20.8 13.2c0-3.5-1.9-5.2-4.5-5.2-2.1 0-3 1.1-3.5 1.9V8.2H9.6V20h3.2v-5.8c0-1.5.3-3 2.2-3 1.9 0 1.9 1.7 1.9 3.1V20H20v-6.8h.8Z" />
      </svg>
    );
  }

  if (label === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.7 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.7-1.6H17V3.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.8v3h2.7v8h3.2Z" />
      </svg>
    );
  }

  return null;
}

const KNOWN_ICONS = ['Instagram', 'LinkedIn', 'Facebook'];

export function Footer() {
  const copy = useContent('copy.shared.footer', footerCopy);
  const services = useContent('services.services', servicesDefault);
  const year = new Date().getFullYear();
  const navigation = useContent('site.navigation', navigationDefault);
  const { contact, googleBusiness, socials } = useContent(
    'site.details',
    siteDetails
  );
  const { email, phone, whatsapp, location } = contact;
  const activeSocials = socials.filter((s) => s.url);
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="container">
        <div className="footer__top">
          <div className="footer__lead">
            <div className="footer__brand" aria-hidden="true">
              <BrandLogo size={360} tone="silver" className="footer__logo" />
            </div>
            <p className="eyebrow">
              <span>{copy.smallLabel}</span>
            </p>
            <h2 id="footer-title" className="footer__headline">
              {copy.heading}
              <br />
              <span className="text-silver">{copy.headingAccent}</span>
            </h2>
            <p className="footer__muted">{copy.text}</p>
            <MagneticButton href="/start-project">{copy.button}</MagneticButton>
          </div>

          <div className="footer__cols">
            <div>
              <h3 className="footer__label">{copy.heading2}</h3>
              <ul>
                {navigation.map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className="footer__link"
                      data-cursor="link"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="footer__label">{copy.heading3}</h3>
              <ul>
                {services.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services#${s.id}`}
                      className="footer__link"
                      data-cursor="link"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="footer__label">{copy.heading4}</h3>
              <ul>
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="footer__link footer__contact-link"
                    data-cursor="link"
                  >
                    <span className="footer__contact-icon" aria-hidden="true">
                      <Mail />
                    </span>
                    {email}
                  </a>
                </li>
                {phone && (
                  <li>
                    <a
                      href={phoneHref(phone)}
                      className="footer__link footer__contact-link"
                      data-cursor="link"
                    >
                      <span className="footer__contact-icon" aria-hidden="true">
                        <Phone />
                      </span>
                      <span className="sr-only">{copy.button2} </span>
                      {phone}
                    </a>
                  </li>
                )}
                {whatsapp && (
                  <li>
                    <a
                      href={whatsappHref(whatsapp)}
                      target="_blank"
                      rel="noreferrer"
                      className="footer__link footer__contact-link"
                      data-cursor="link"
                    >
                      <span className="footer__contact-icon" aria-hidden="true">
                        <MessageCircle />
                      </span>
                      {whatsapp}{' '}
                      <span className="footer__muted">{copy.button3}</span>
                    </a>
                  </li>
                )}
                {location && (
                  <li>
                    <a
                      href={googleBusiness.url}
                      target="_blank"
                      rel="noreferrer"
                      className="footer__link footer__contact-link"
                      data-cursor="link"
                    >
                      <span className="footer__contact-icon" aria-hidden="true">
                        <MapPin />
                      </span>
                      {location}{' '}
                      <span className="footer__muted">{copy.button4}</span>
                    </a>
                  </li>
                )}
              </ul>
              {activeSocials.length > 0 && (
                <>
                  <h3 className="footer__label footer__label--spaced">
                    {copy.heading5}
                  </h3>
                  <ul>
                    {activeSocials.map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="footer__link footer__social-link"
                          data-cursor="link"
                        >
                          <span className="footer__social-icon">
                            {KNOWN_ICONS.includes(s.label) ? (
                              <SocialIcon label={s.label} />
                            ) : (
                              <Globe />
                            )}
                          </span>
                          <span>{s.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{copy.text2}</p>
          <p>
            © {year} {siteConfig.name}
            {copy.text3}
          </p>
        </div>
      </div>
    </footer>
  );
}
