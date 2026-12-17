import { MagneticButton } from '@/components/ui/MagneticButton';

/** The quiet "Start a Project" panel that closes blog pages. */
export function BlogCta({
  title,
  copy,
  reveal = false,
}: {
  title: string;
  copy: string;
  reveal?: boolean;
}) {
  return (
    <div className="blog-cta" data-reveal={reveal || undefined}>
      <div>
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <MagneticButton href="/start-project">Start a Project</MagneticButton>
    </div>
  );
}
