import Image from 'next/image';
import { clientLogos } from '@/content/about';
import { Impact } from '@/components/sections/Impact';

/**
 * ABOUT · 14 — Proof. Reuses the Home impact counters (same data, same animation) and adds
 * a client logo wall that renders only when real logos exist in content/about.ts.
 */
export function ProofSection() {
  return (
    <Impact
      index="12"
      eyebrow="Proof"
      className="ab-proof"
      title={
        <>
          Trust is built <span className="text-silver">in delivery.</span>
        </>
      }
      intro="We only share numbers we can prove. They update as we finish projects and as clients agree to be featured."
    >
      <p className="ab-proof__clients">
        Recent clients include{' '}
        <a
          href="https://merquryshipping.com/"
          target="_blank"
          rel="nofollow noopener"
        >
          Merqury Shipping
        </a>{' '}
        (Dubai) and{' '}
        <a
          href="https://4acesconsultancy.com/"
          target="_blank"
          rel="nofollow noopener"
        >
          4 Aces Consultancy
        </a>{' '}
        (Sharjah).
      </p>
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
