import { Controller, Get } from '@nestjs/common';
import { IssuesService } from './issues.service';
@Controller('issues')
export class IssuesController {
  constructor(private readonly issues: IssuesService) {}
  @Get() findAll() { return this.issues.findAll(); }
}
