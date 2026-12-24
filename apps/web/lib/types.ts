export interface Article {
  id: number; cat: string; year: number; vol: number; issue: number;
  pages: string; doi: string; title: string; authors: string; aff: string;
  kw: string[]; abs: string; received: string; accepted: string; published: string;
  views: number; downloads: number; citations: number;
}
export interface Manuscript {
  id: string; title: string; authors: string; email: string; cat: string;
  abstract: string; date: string; stage: string; reviewer: string;
  mine: boolean; decision?: string; reviews: any[]; inviteStatus?: string;
}
export interface DemoUser { id: number; name: string; email: string; role: string; affiliation: string; }
export const CATEGORIES = ['Computer Science & AI', 'Engineering', 'Environmental Science', 'Health & Life Science', 'Physics & Materials', 'Social Science'];
export const STAGES = ['Submitted', 'Screening', 'Under Review', 'Revision Required', 'Accepted', 'Published'];
export const REVIEWERS = ['Dr. N. Hasan', 'Prof. Dr. S. Karim', 'Dr. F. Tanvir', 'Prof. Dr. A. Rahman'];
export const pillClass = (stage: string) =>
  ({ Submitted: 'p-submitted', Screening: 'p-screening', 'Under Review': 'p-review', 'Revision Required': 'p-revision', Accepted: 'p-accepted', Published: 'p-published', Rejected: 'p-rejected' } as any)[stage] || 'p-submitted';
