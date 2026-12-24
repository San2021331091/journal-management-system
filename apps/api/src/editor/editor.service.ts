import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { StoreService } from '../common/store.service';

const STAGES = ['Submitted', 'Screening', 'Under Review', 'Revision Required', 'Accepted', 'Published', 'Rejected'];

@Injectable()
export class EditorService {
  constructor(private readonly store: StoreService) {}
  private async find(id: string) {
    const m = await this.store.getManuscript(id);
    if (!m) throw new NotFoundException('Manuscript not found');
    return m;
  }
  findAll() { return this.store.listManuscripts(); }
  async stats() {
    const manuscripts = await this.store.listManuscripts();
    const n = (s: string) => manuscripts.filter(m => m.stage === s).length;
    return {
      total: manuscripts.length, submitted: n('Submitted'), screening: n('Screening'),
      underReview: n('Under Review'), revision: n('Revision Required'),
      accepted: n('Accepted'), published: n('Published'),
      byMonth: [
        { month: 'Jul', value: 9 }, { month: 'Aug', value: 12 }, { month: 'Sep', value: 15 },
        { month: 'Oct', value: 11 }, { month: 'Nov', value: 17 }, { month: 'Dec', value: 21 },
      ],
    };
  }
  async setStage(id: string, stage: string) {
    if (!STAGES.includes(stage)) throw new BadRequestException('Invalid stage');
    await this.find(id);
    return this.store.updateManuscript(id, { stage });
  }
  async assignReviewer(id: string, reviewer: string) {
    if (!this.store.reviewers.includes(reviewer)) throw new BadRequestException('Unknown reviewer');
    const m = await this.find(id);
    const patch: any = { reviewer, inviteStatus: 'invited' };
    if (m.stage === 'Submitted' || m.stage === 'Screening') patch.stage = 'Under Review';
    return this.store.updateManuscript(id, patch);
  }
  async decision(id: string, decision: string) {
    const map: any = { accept: 'Accepted', revise: 'Revision Required', reject: 'Rejected' };
    if (!map[decision]) throw new BadRequestException('decision must be accept, revise or reject');
    await this.find(id);
    return this.store.updateManuscript(id, { stage: map[decision], decision });
  }
  async publish(id: string) {
    const m = await this.find(id);
    if (m.stage !== 'Accepted') throw new BadRequestException('Only accepted manuscripts can be published');
    const manuscript = await this.store.updateManuscript(id, { stage: 'Published' });
    const suffix = await this.store.nextArticleDoiSuffix();
    const article = await this.store.createArticle({
      type: 'Research Article', cat: m.cat, year: 2026, vol: 12, issue: 2,
      pages: '87–98', doi: `10.0000/jst.2026.12.2.${String(suffix).padStart(2, '0')}`,
      title: m.title, authors: m.authors, aff: 'Sample University', kw: [m.cat],
      abs: m.abstract, received: m.date, accepted: 'Today', published: 'Today',
      views: 0, downloads: 0, citations: 0,
    }, id);
    return { manuscript, article };
  }
}
