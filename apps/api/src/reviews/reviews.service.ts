import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { StoreService } from '../common/store.service';

@Injectable()
export class ReviewsService {
  constructor(private readonly store: StoreService) {}
  /** Assignments for the demo reviewer (Dr. N. Hasan) + open invitations. */
  async assignments() {
    const all = await this.store.listManuscripts();
    return all.filter(m => m.reviewer === 'Dr. N. Hasan' || m.inviteStatus === 'invited');
  }
  async respond(id: string, accept: boolean) {
    const m = await this.store.getManuscript(id);
    if (!m) throw new NotFoundException('Manuscript not found');
    const patch: any = { inviteStatus: accept ? 'accepted' : 'declined' };
    if (accept) {
      patch.reviewer = 'Dr. N. Hasan';
      if (m.stage !== 'Under Review') patch.stage = 'Under Review';
    }
    return this.store.updateManuscript(id, patch);
  }
  async submitReview(id: string, dto: any) {
    const m = await this.store.getManuscript(id);
    if (!m) throw new NotFoundException('Manuscript not found');
    if (!dto?.recommendation) throw new BadRequestException('Recommendation is required');
    if (!dto?.comments || dto.comments.trim().length < 20)
      throw new BadRequestException('Comments to the author must be at least 20 characters');
    const review = {
      reviewer: 'Dr. N. Hasan', recommendation: dto.recommendation,
      comments: dto.comments.trim(), confidential: dto.confidential || '',
      ratings: dto.ratings || {}, date: 'Today',
    };
    const manuscript = await this.store.addReview(id, review);
    return { manuscript, review };
  }
}
