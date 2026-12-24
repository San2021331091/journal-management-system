import { Injectable, BadRequestException } from '@nestjs/common';
import { StoreService } from '../common/store.service';

@Injectable()
export class SubmissionsService {
  constructor(private readonly store: StoreService) {}
  /** Author's own submissions (demo author). */
  async findMine() {
    const all = await this.store.listManuscripts();
    return all.filter(m => m.mine);
  }
  async create(dto: any) {
    if (!dto?.title || dto.title.trim().length < 10) throw new BadRequestException('Title is too short');
    if (!dto?.authors) throw new BadRequestException('Authors are required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dto.email || '')) throw new BadRequestException('Valid email is required');
    if (!dto?.cat) throw new BadRequestException('Category is required');
    if (!dto?.abstract || dto.abstract.trim().length < 50) throw new BadRequestException('Abstract must be at least 50 characters');
    return this.store.createManuscript({
      title: dto.title.trim(), authors: dto.authors.trim(),
      email: dto.email.trim(), cat: dto.cat, abstract: dto.abstract.trim(),
      date: 'Today', stage: 'Submitted', reviewer: '', mine: true,
    });
  }
}
