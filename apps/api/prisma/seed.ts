/**
 * Seed PostgreSQL with the same demo data the in-memory store uses.
 * Run: npm run db:seed   (requires DATABASE_URL, see .env.example)
 * Idempotent: upserts by id/unique keys, safe to re-run.
 */
import { PrismaClient } from '@prisma/client';
import {
  seedArticles,
  seedIssues,
  seedManuscripts,
  seedUsers,
} from '../src/common/seed-data';

const prisma = new PrismaClient();

async function main() {
  for (const u of seedUsers) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, role: u.role as any, affiliation: u.affiliation },
      create: { id: u.id, name: u.name, email: u.email, role: u.role as any, affiliation: u.affiliation },
    });
  }

  const issueId = new Map<string, number>();
  for (const i of seedIssues) {
    const row = await prisma.issue.upsert({
      where: { volume_number: { volume: i.vol, number: i.issue } },
      update: { year: i.year, count: i.count },
      create: { volume: i.vol, number: i.issue, year: i.year, count: i.count },
    });
    issueId.set(`${i.vol}-${i.issue}`, row.id);
  }

  for (const a of seedArticles) {
    const data = {
      type: a.type, category: a.cat, pages: a.pages, doi: a.doi, title: a.title,
      authors: a.authors, affiliation: a.aff, keywords: a.kw, abstract: a.abs,
      received: a.received, accepted: a.accepted, published: a.published,
      views: a.views, downloads: a.downloads, citations: a.citations,
      issueId: issueId.get(`${a.vol}-${a.issue}`)!,
    };
    await prisma.article.upsert({
      where: { id: a.id },
      update: data,
      create: { id: a.id, ...data },
    });
  }

  const author = seedUsers[0];
  for (const m of seedManuscripts) {
    const data = {
      title: m.title, authors: m.authors, email: m.email, category: m.cat,
      abstract: m.abstract, date: m.date, stage: m.stage, reviewer: m.reviewer,
      mine: m.mine, decision: m.decision ?? null,
      inviteStatus: m.inviteStatus ?? null,
      authorId: m.mine ? author.id : null,
    };
    await prisma.submission.upsert({
      where: { id: m.id },
      update: data,
      create: { id: m.id, ...data },
    });
    // Replace seeded reviews so re-running the seed does not duplicate them.
    await prisma.review.deleteMany({ where: { submissionId: m.id } });
    for (const r of m.reviews) {
      await prisma.review.create({
        data: {
          submissionId: m.id,
          reviewer: r.reviewer,
          recommendation: r.recommendation,
          comments: r.comments,
          confidential: r.confidential ?? '',
          ratings: (r.ratings ?? {}) as any,
          date: r.date ?? 'Today',
        },
      });
    }
  }

  // Keep autoincrement sequences ahead of the explicitly seeded ids.
  await prisma.$executeRawUnsafe(
    `SELECT setval(pg_get_serial_sequence('"Article"', 'id'), (SELECT MAX(id) FROM "Article"))`,
  );
  await prisma.$executeRawUnsafe(
    `SELECT setval(pg_get_serial_sequence('"User"', 'id'), (SELECT MAX(id) FROM "User"))`,
  );

  const [users, issues, articles, submissions, reviews] = await Promise.all([
    prisma.user.count(), prisma.issue.count(), prisma.article.count(),
    prisma.submission.count(), prisma.review.count(),
  ]);
  console.log(`Seeded: ${users} users, ${issues} issues, ${articles} articles, ${submissions} submissions, ${reviews} reviews.`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
