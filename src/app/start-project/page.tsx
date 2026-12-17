import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/content/pageMetadata';
import { PageContent } from '@/components/common/PageContent';
import { ProjectInquiry } from '@/components/inquiry/ProjectInquiry';

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata('seo.start-project', '/start-project');

/** The canonical project inquiry. Every project CTA on the site links here. */
export default function StartProjectPage() {
  return (
    <PageContent scope="start-project">
      <ProjectInquiry />
    </PageContent>
  );
}
