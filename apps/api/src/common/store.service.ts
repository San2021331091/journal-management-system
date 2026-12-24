import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import {
  Article,
  Manuscript,
  Review,
  seedArticles,
  seedIssues,
  seedManuscripts,
  seedReviewers,
} from './seed-data';

export type { Article, Manuscript, Review };

export interface IssueRow {
  vol: number; issue: number; year: number; count: number; articles: Article[];
}

/**
 * Data store with two modes behind one async interface:
 *
 * 1. PostgreSQL via Prisma — used when DATABASE_URL is set.
 *    Run `npm run db:push && npm run db:seed` once (see README / .env.example).
 * 2. In-memory seeded store — zero-setup demo mode when DATABASE_URL is unset.
 *    Data resets on restart; identical seed data in both modes.
 *
 * Services only talk to these methods, and both modes return the exact same
 * response shapes the frontend already consumes (cat, abs, kw, vol, ...).
 */
@Injectable()
export class StoreService implements OnModuleDestroy {
  private readonly logger = new Logger(StoreService.name);
  private prisma: any = null;
  readonly usingDatabase = !!process.env.DATABASE_URL;

  // In-memory mode state (deep copies so seed constants stay pristine).
  private memArticles: Article[] = structuredClone(seedArticles);
  private memManuscripts: Manuscript[] = structuredClone(seedManuscripts);
  private seq = 147;

  readonly reviewers = seedReviewers;

  constructor() {
    if (this.usingDatabase) {
      // Lazy require: the generated Prisma client is only needed in DB mode,
      // so the zero-setup demo never depends on `prisma generate` having run.
      const { PrismaClient } = require('@prisma/client');
      this.prisma = new PrismaClient();
      this.logger.log('Database mode: PostgreSQL via Prisma (DATABASE_URL set)');
    } else {
      this.logger.log('Demo mode: in-memory seeded store (set DATABASE_URL for PostgreSQL)');
    }
  }

  async onModuleDestroy() {
    if (this.prisma) await this.prisma.$disconnect();
  }

  // ---------- mapping: DB rows -> API shapes ----------
  private toArticle(row: any): Article {
    return {
      id: row.id, type: row.type, cat: row.category,
      year: row.issue.year, vol: row.issue.volume, issue: row.issue.number,
      pages: row.pages, doi: row.doi, title: row.title, authors: row.authors,
      aff: row.affiliation, kw: row.keywords, abs: row.abstract,
      received: row.received, accepted: row.accepted, published: row.published,
      views: row.views, downloads: row.downloads, citations: row.citations,
    };
  }

  private toManuscript(row: any): Manuscript {
    return {
      id: row.id, title: row.title, authors: row.authors, email: row.email,
      cat: row.category, abstract: row.abstract, date: row.date, stage: row.stage,
      reviewer: row.reviewer, mine: row.mine,
      decision: row.decision ?? undefined,
      inviteStatus: row.inviteStatus ?? undefined,
      reviews: (row.reviews ?? []).map((r: any) => ({
        reviewer: r.reviewer, recommendation: r.recommendation,
        comments: r.comments, confidential: r.confidential,
        ratings: r.ratings ?? {}, date: r.date,
      })),
    };
  }

  // ---------- articles ----------
  async listArticles(): Promise<Article[]> {
    if (!this.prisma) return this.memArticles;
    const rows = await this.prisma.article.findMany({
      include: { issue: true },
      orderBy: [{ issue: { volume: 'desc' } }, { issue: { number: 'desc' } }, { id: 'asc' }],
    });
    return rows.map((r: any) => this.toArticle(r));
  }

  async getArticle(id: number): Promise<Article | null> {
    if (!this.prisma) {
      const a = this.memArticles.find(x => x.id === id);
      if (a) a.views += 1;
      return a ?? null;
    }
    const row = await this.prisma.article.findUnique({
      where: { id }, include: { issue: true },
    });
    if (!row) return null;
    const updated = await this.prisma.article.update({
      where: { id }, data: { views: { increment: 1 } }, include: { issue: true },
    });
    return this.toArticle(updated);
  }

  async createArticle(data: Omit<Article, 'id'>, submissionId?: string): Promise<Article> {
    if (!this.prisma) {
      const article = { ...data, id: Math.max(...this.memArticles.map(a => a.id)) + 1 };
      this.memArticles.unshift(article);
      return article;
    }
    const issue = await this.prisma.issue.upsert({
      where: { volume_number: { volume: data.vol, number: data.issue } },
      update: {},
      create: { volume: data.vol, number: data.issue, year: data.year, count: 0 },
    });
    const row = await this.prisma.article.create({
      data: {
        type: data.type, category: data.cat, pages: data.pages, doi: data.doi,
        title: data.title, authors: data.authors, affiliation: data.aff,
        keywords: data.kw, abstract: data.abs, received: data.received,
        accepted: data.accepted, published: data.published,
        views: data.views, downloads: data.downloads, citations: data.citations,
        issueId: issue.id, submissionId: submissionId ?? null,
      },
      include: { issue: true },
    });
    return this.toArticle(row);
  }

  async nextArticleDoiSuffix(): Promise<number> {
    if (!this.prisma) return this.memArticles.length + 1;
    return (await this.prisma.article.count()) + 1;
  }

  // ---------- issues ----------
  async listIssues(): Promise<IssueRow[]> {
    if (!this.prisma) {
      const articles = this.memArticles;
      return seedIssues
        .map(i => ({
          ...i,
          articles: articles.filter(a => a.vol === i.vol && a.issue === i.issue),
        }))
        .sort((a, b) => b.vol - a.vol || b.issue - a.issue);
    }
    const rows = await this.prisma.issue.findMany({
      include: { articles: { orderBy: { id: 'asc' } } },
      orderBy: [{ volume: 'desc' }, { number: 'desc' }],
    });
    return rows.map((i: any) => ({
      vol: i.volume, issue: i.number, year: i.year,
      count: i.articles.length > 0 ? i.articles.length : i.count,
      articles: i.articles.map((a: any) => this.toArticle({ ...a, issue: i })),
    }));
  }

  // ---------- manuscripts / submissions ----------
  async listManuscripts(): Promise<Manuscript[]> {
    if (!this.prisma) return this.memManuscripts;
    const rows = await this.prisma.submission.findMany({
      include: { reviews: { orderBy: { id: 'asc' } } },
      orderBy: { createdAt: 'desc' },
    });
    return rows.map((r: any) => this.toManuscript(r));
  }

  async getManuscript(id: string): Promise<Manuscript | null> {
    if (!this.prisma) return this.memManuscripts.find(m => m.id === id) ?? null;
    const row = await this.prisma.submission.findUnique({
      where: { id }, include: { reviews: { orderBy: { id: 'asc' } } },
    });
    return row ? this.toManuscript(row) : null;
  }

  async createManuscript(
    data: Omit<Manuscript, 'id' | 'reviews'>,
  ): Promise<Manuscript> {
    const id = await this.nextManuscriptId();
    if (!this.prisma) {
      const ms: Manuscript = { ...data, id, reviews: [] };
      this.memManuscripts.unshift(ms);
      return ms;
    }
    const row = await this.prisma.submission.create({
      data: {
        id, title: data.title, authors: data.authors, email: data.email,
        category: data.cat, abstract: data.abstract, date: data.date,
        stage: data.stage, reviewer: data.reviewer, mine: data.mine,
        decision: data.decision ?? null, inviteStatus: data.inviteStatus ?? null,
        authorId: data.mine ? 1 : null,
      },
      include: { reviews: true },
    });
    return this.toManuscript(row);
  }

  async updateManuscript(
    id: string,
    patch: Partial<Pick<Manuscript, 'stage' | 'reviewer' | 'decision' | 'inviteStatus'>>,
  ): Promise<Manuscript | null> {
    if (!this.prisma) {
      const m = this.memManuscripts.find(x => x.id === id);
      if (!m) return null;
      Object.assign(m, patch);
      return m;
    }
    const row = await this.prisma.submission.update({
      where: { id },
      data: {
        ...(patch.stage !== undefined ? { stage: patch.stage } : {}),
        ...(patch.reviewer !== undefined ? { reviewer: patch.reviewer } : {}),
        ...(patch.decision !== undefined ? { decision: patch.decision } : {}),
        ...(patch.inviteStatus !== undefined ? { inviteStatus: patch.inviteStatus } : {}),
      },
      include: { reviews: { orderBy: { id: 'asc' } } },
    }).catch(() => null);
    return row ? this.toManuscript(row) : null;
  }

  async addReview(manuscriptId: string, review: Review): Promise<Manuscript | null> {
    if (!this.prisma) {
      const m = this.memManuscripts.find(x => x.id === manuscriptId);
      if (!m) return null;
      m.reviews.push(review);
      m.inviteStatus = 'completed';
      return m;
    }
    await this.prisma.review.create({
      data: {
        submissionId: manuscriptId, reviewer: review.reviewer,
        recommendation: review.recommendation, comments: review.comments,
        confidential: review.confidential ?? '',
        ratings: review.ratings ?? {}, date: review.date ?? 'Today',
      },
    });
    return this.updateManuscript(manuscriptId, { inviteStatus: 'completed' });
  }

  async nextManuscriptId(): Promise<string> {
    if (!this.prisma) return 'JST-2026-' + String(this.seq++).padStart(4, '0');
    const last = await this.prisma.submission.findFirst({
      orderBy: { id: 'desc' }, select: { id: true },
    });
    const n = last ? parseInt(last.id.split('-').pop() ?? '146', 10) + 1 : 147;
    return 'JST-2026-' + String(n).padStart(4, '0');
  }
}
