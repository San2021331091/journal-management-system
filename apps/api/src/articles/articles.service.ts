import { Injectable, NotFoundException } from '@nestjs/common';
import { StoreService } from '../common/store.service';

@Injectable()
export class ArticlesService {
  constructor(private readonly store: StoreService) {}
  async findAll(q?: string, cat?: string, year?: string) {
    const articles = await this.store.listArticles();
    return articles.filter(a =>
      (!cat || a.cat === cat) &&
      (!year || a.year === Number(year)) &&
      (!q || (a.title + ' ' + a.authors + ' ' + a.kw.join(' ') + ' ' + a.abs).toLowerCase().includes(q.toLowerCase())));
  }
  async findOne(id: number) {
    const a = await this.store.getArticle(id);
    if (!a) throw new NotFoundException('Article not found');
    return a;
  }
}
