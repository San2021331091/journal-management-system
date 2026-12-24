import { Body, Controller, Get, Post } from '@nestjs/common';
import { SubmissionsService } from './submissions.service';

@Controller('submissions')
export class SubmissionsController {
  constructor(private readonly submissions: SubmissionsService) {}
  @Get() findMine() { return this.submissions.findMine(); }
  @Post() create(@Body() dto: any) { return this.submissions.create(dto); }
}
