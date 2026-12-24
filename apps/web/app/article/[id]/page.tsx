import ArticleClient from './ArticleClient';
import { seedArticles } from '@/lib/seed';

// Pre-render one static page per seeded article so the site can be
// exported (output: 'export') and hosted on any static host.
export function generateStaticParams() {
  return seedArticles.map((a: any) => ({ id: String(a.id) }));
}

export default function ArticlePage() {
  return <ArticleClient />;
}
