import { Injectable } from '@nestjs/common';
import { StoreService } from '../common/store.service';

@Injectable()
export class IssuesService {
  constructor(private readonly store: StoreService) {}
  findAll() {
    const map = new Map<string, any>();
    for (const a of this.store.articles) {
      const key = `${a.vol}-${a.issue}`;
      if (!map.has(key)) map.set(key, { vol: a.vol, issue: a.issue, year: a.year, articles: [] });
      map.get(key).articles.push(a);
    }
    // Archive volumes that have no seeded articles yet (counts are sample data)
    const extra = [
      { vol: 12, issue: 1, year: 2026, count: 8 }, { vol: 11, issue: 2, year: 2025, count: 9 },
      { vol: 10, issue: 1, year: 2024, count: 8 }, { vol: 9, issue: 2, year: 2023, count: 7 },
      { vol: 9, issue: 1, year: 2023, count: 6 },
    ];
    for (const e of extra) {
      const key = `${e.vol}-${e.issue}`;
      if (!map.has(key)) map.set(key, { ...e, articles: [] });
    }
    return [...map.values()].sort((a, b) => b.vol - a.vol || b.issue - a.issue)
      .map(i => ({ ...i, count: i.count ?? i.articles.length }));
  }
}
