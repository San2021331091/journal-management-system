import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { StoreService } from '../common/store.service';

const STAGES = ['Submitted', 'Screening', 'Under Review', 'Revision Required', 'Accepted', 'Published', 'Rejected'];

@Injectable()
export class EditorService {
  constructor(private readonly store: StoreService) {}
  private find(id: string) {
    const m = this.store.manuscripts.find(x => x.id === id);
    if (!m) throw new NotFoundException('Manuscript not found');
    return m;
  }
  findAll() { return this.store.manuscripts; }
  stats() {
    const n = (s: string) => this.store.manuscripts.filter(m => m.stage === s).length;
    return {
      total: this.store.manuscripts.length, submitted: n('Submitted'), screening: n('Screening'),
      underReview: n('Under Review'), revision: n('Revision Required'),
      accepted: n('Accepted'), published: n('Published'),
      byMonth: [
        { month: 'Jul', value: 9 }, { month: 'Aug', value: 12 }, { month: 'Sep', value: 15 },
        { month: 'Oct', value: 11 }, { month: 'Nov', value: 17 }, { month: 'Dec', value: 21 },
      ],
    };
  }
  setStage(id: string, stage: string) {
    if (!STAGES.includes(stage)) throw new BadRequestException('Invalid stage');
    const m = this.find(id); m.stage = stage; return m;
  }
  assignReviewer(id: string, reviewer: string) {
    if (!this.store.reviewers.includes(reviewer)) throw new BadRequestException('Unknown reviewer');
    const m = this.find(id);
    m.reviewer = reviewer; m.inviteStatus = 'invited';
    if (m.stage === 'Submitted' || m.stage === 'Screening') m.stage = 'Under Review';
    return m;
  }
  decision(id: string, decision: string) {
    const map: any = { accept: 'Accepted', revise: 'Revision Required', reject: 'Rejected' };
    if (!map[decision]) throw new BadRequestException('decision must be accept, revise or reject');
    const m = this.find(id); m.stage = map[decision]; m.decision = decision; return m;
  }
  publish(id: string) {
    const m = this.find(id);
    if (m.stage !== 'Accepted') throw new BadRequestException('Only accepted manuscripts can be published');
    m.stage = 'Published';
    const article = {
      id: Math.max(...this.store.articles.map(a => a.id)) + 1, cat: m.cat, year: 2026, vol: 12, issue: 2,
      pages: '87–98', doi: `10.0000/jst.2026.12.2.${String(this.store.articles.length + 1).padStart(2, '0')}`,
      title: m.title, authors: m.authors, aff: 'Sample University', kw: [m.cat],
      abs: m.abstract, received: m.date, accepted: 'Today', published: 'Today',
      views: 0, downloads: 0, citations: 0,
    };
    this.store.articles.unshift(article as any);
    return { manuscript: m, article };
  }
}
