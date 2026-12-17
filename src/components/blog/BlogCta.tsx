'use client';

import { useContent } from '@/components/common/ContentProvider';
import { articleCtaCopy, blogCtaCopy } from '@/content/copy/blog';
import { MagneticButton } from '@/components/ui/MagneticButton';

/** The quiet "Start a Project" panel that closes blog pages. */
export function BlogCta({
  place,
  reveal = false,
}: {
  place: 'blog' | 'article';
  reveal?: boolean;
}) {
  const blog = useContent('copy.blog.cta', blogCtaCopy);
  const article = useContent('copy.blog.articleCta', articleCtaCopy);
  const copy = place === 'blog' ? blog : article;
  return (
    <div className="blog-cta" data-reveal={reveal || undefined}>
      <div>
        <h2>{copy.heading}</h2>
        <p>{copy.text}</p>
      </div>
      <MagneticButton href="/start-project">{copy.button}</MagneticButton>
    </div>
  );
}
