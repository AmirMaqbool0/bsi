'use client';

import { proofSectionCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import Image from 'next/image';
import { Fragment } from 'react';
import {
  clientLogos as clientLogosDefault,
  recentClients as recentClientsDefault,
} from '@/content/about';
import { Impact } from '@/components/sections/Impact';

/**
 * ABOUT · 14 — Proof. Reuses the Home impact counters (same data, same animation) and adds
 * a client logo wall that renders only when real logos exist in content/about.ts.
 */
export function ProofSection() {
  const copy = useContent('copy.about.proofSection', proofSectionCopy);
  const clientLogos = useContent('about.clientLogos', clientLogosDefault);
  const recentClients = useContent('about.recentClients', recentClientsDefault);
  return (
    <Impact
      index="12"
      eyebrow={copy.smallLabel}
      className="ab-proof"
      title={
        <>
          {copy.heading}{' '}
          <span className="text-silver">{copy.headingAccent}</span>
        </>
      }
      intro={copy.introText}
    >
      {recentClients.length > 0 && (
        <p className="ab-proof__clients">
          {copy.text}{' '}
          {recentClients.map((client, i) => (
            <Fragment key={client.name}>
              {i > 0 &&
                (i === recentClients.length - 1 ? ` ${copy.text2} ` : ', ')}
              {client.url ? (
                <a href={client.url} target="_blank" rel="nofollow noopener">
                  {client.name}
                </a>
              ) : (
                client.name
              )}
              {client.place && ` (${client.place})`}
            </Fragment>
          ))}
          .
        </p>
      )}
      {clientLogos.length > 0 && (
        <ul className="ab-logos" aria-label="Clients and partners">
          {clientLogos.map((l) => (
            <li key={l.name}>
              <Image src={l.src} alt={l.name} width={160} height={60} />
            </li>
          ))}
        </ul>
      )}
    </Impact>
  );
}
