import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Project, ProjectVisual } from '@/content/projects';
import type { ServiceVisualKey } from '@/content/services';
import { ServiceVisual } from './ServiceVisual';

const sceneFor: Record<ProjectVisual, ServiceVisualKey> = {
  'ai-reception': 'ai',
  commerce: 'marketing',
  health: 'web',
  saas: 'saas',
  restaurant: 'mobile',
};

const backdropFor: Record<ProjectVisual, string> = {
  'ai-reception': '/images/optimized/ai-orchestration',
  commerce: '/images/optimized/signal-architecture',
  health: '/images/optimized/ai-orchestration',
  saas: '/images/optimized/signal-architecture',
  restaurant: '/images/optimized/ai-orchestration',
};

/**
 * Project media. Uses a real screenshot when `project.cover` is set; otherwise composes a
 * product-style interface over an atmospheric backdrop so placeholder studies still look intentional.
 */
export function ProjectShowcase({
  project,
  priority = false,
  sizes = '(max-width: 679px) 92vw, 60vw',
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className="showcase"
      style={{ '--accent': project.accent } as CSSProperties}
    >
      <div className="showcase__bg" data-parallax-x>
        <Image
          src={project.cover ?? backdropFor[project.visual]}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
        />
      </div>
      <div className="showcase__tint" />
      {!project.cover && (
        <div className="showcase__ui">
          <ServiceVisual active={sceneFor[project.visual]} only />
        </div>
      )}
    </div>
  );
}
