import { Injectable } from '@nestjs/common';
import { StoreService } from '../common/store.service';

@Injectable()
export class IssuesService {
  constructor(private readonly store: StoreService) {}
  findAll() { return this.store.listIssues(); }
}
