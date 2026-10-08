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
      intro="We only publish what we can verify. These figures update as projects are completed and clients approve publication."
    >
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
