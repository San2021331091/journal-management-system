import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { StoreService } from '../common/store.service';

@Injectable()
export class ReviewsService {
  constructor(private readonly store: StoreService) {}
  /** Assignments for the demo reviewer (Dr. N. Hasan) + open invitations. */
  assignments() {
    return this.store.manuscripts.filter(m =>
      m.reviewer === 'Dr. N. Hasan' || m.inviteStatus === 'invited');
  }
  respond(id: string, accept: boolean) {
    const m = this.store.manuscripts.find(x => x.id === id);
    if (!m) throw new NotFoundException('Manuscript not found');
    m.inviteStatus = accept ? 'accepted' : 'declined';
    if (accept) { m.reviewer = 'Dr. N. Hasan'; if (m.stage !== 'Under Review') m.stage = 'Under Review'; }
    return m;
  }
  submitReview(id: string, dto: any) {
    const m = this.store.manuscripts.find(x => x.id === id);
    if (!m) throw new NotFoundException('Manuscript not found');
    if (!dto?.recommendation) throw new BadRequestException('Recommendation is required');
    if (!dto?.comments || dto.comments.trim().length < 20)
      throw new BadRequestException('Comments to the author must be at least 20 characters');
    const review = {
      reviewer: 'Dr. N. Hasan', recommendation: dto.recommendation,
      comments: dto.comments.trim(), confidential: dto.confidential || '',
      ratings: dto.ratings || {}, date: 'Today',
    };
    m.reviews.push(review);
    m.inviteStatus = 'completed';
    return { manuscript: m, review };
  }
}
