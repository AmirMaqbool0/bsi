import Link from 'next/link';
import { navigation, siteConfig, activeSocials } from '@/config/site';
import { services } from '@/content/services';
import { BrandLogo } from '@/components/ui/BrandMark';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { startProjectHref } from '@/content/inquiry';

export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone, location } = siteConfig.contact;
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="container">
        <div className="footer__top">
          <div className="footer__lead">
            <p className="eyebrow">
              <span>Have something in mind?</span>
            </p>
            <h2 id="footer-title" className="footer__headline">
              Let&rsquo;s turn it into
              <br />
              <span className="text-silver">something real.</span>
            </h2>
            <MagneticButton href={startProjectHref({ from: 'footer' })}>
              Start a Project
            </MagneticButton>
          </div>

          <div className="footer__cols">
            <div>
              <h3 className="footer__label">Navigate</h3>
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
                <li>
                  <Link
                    href="/work"
                    className="footer__link"
                    data-cursor="link"
                  >
                    All work
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="footer__label">Services</h3>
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
              <h3 className="footer__label">Contact</h3>
              <ul>
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="footer__link"
                    data-cursor="link"
                  >
                    {email}
                  </a>
                </li>
                {phone && (
                  <li>
                    <a
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="footer__link"
                      data-cursor="link"
                    >
                      {phone}
                    </a>
                  </li>
                )}
                {location && <li className="footer__muted">{location}</li>}
              </ul>
              {activeSocials.length > 0 && (
                <>
                  <h3 className="footer__label footer__label--spaced">
                    Social
                  </h3>
                  <ul>
                    {activeSocials.map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="footer__link"
                          data-cursor="link"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="footer__brand" aria-hidden="true">
          <BrandLogo size={360} tone="silver" className="footer__logo" />
        </div>

        <div className="footer__bottom">
          <p>Digital solutions · AI · Web · Growth</p>
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
