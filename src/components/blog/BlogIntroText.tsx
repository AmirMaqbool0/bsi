'use client';

import { useContent } from '@/components/common/ContentProvider';
import { blogIntro } from '@/content/blog';

/** One part of the blog page's introduction. */
export function BlogIntroText({
  part,
}: {
  part: 'eyebrow' | 'title' | 'accent' | 'copy';
}) {
  const { eyebrow, title, copy } = useContent('blog.blogIntro', blogIntro);
  return <>{{ eyebrow, title: title[0], accent: title[1], copy }[part]}</>;
}
