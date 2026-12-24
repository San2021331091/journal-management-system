import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

@Controller('reviewer')
export class ReviewsController {
  constructor(private readonly reviews: ReviewsService) {}
  @Get('assignments') assignments() { return this.reviews.assignments(); }
  @Post('assignments/:id/respond') respond(@Param('id') id: string, @Body() body: { accept: boolean }) {
    return this.reviews.respond(id, !!body.accept);
  }
  @Post('assignments/:id/review') review(@Param('id') id: string, @Body() dto: any) {
    return this.reviews.submitReview(id, dto);
  }
}
