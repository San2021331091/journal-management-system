import { Injectable, NotFoundException } from '@nestjs/common';
import { StoreService } from '../common/store.service';

@Injectable()
export class ArticlesService {
  constructor(private readonly store: StoreService) {}
  findAll(q?: string, cat?: string, year?: string) {
    return this.store.articles.filter(a =>
      (!cat || a.cat === cat) &&
      (!year || a.year === Number(year)) &&
      (!q || (a.title + ' ' + a.authors + ' ' + a.kw.join(' ') + ' ' + a.abs).toLowerCase().includes(q.toLowerCase())));
  }
  findOne(id: number) {
    const a = this.store.articles.find(x => x.id === id);
    if (!a) throw new NotFoundException('Article not found');
    a.views += 1;
    return a;
  }
}
