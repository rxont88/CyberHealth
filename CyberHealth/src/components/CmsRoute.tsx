import { CmsBlocks } from './CmsBlocks';

interface CmsRouteProps {
  pageSlug: string;
  children: React.ReactNode;
}

export function CmsRoute({ pageSlug, children }: CmsRouteProps) {
  return (
    <CmsBlocks
      pageSlug={pageSlug}
      fallback={children}
      className="max-w-4xl mx-auto px-4 py-8 lg:py-12"
    />
  );
}
