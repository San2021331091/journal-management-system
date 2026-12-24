import { Controller, Get, Param, Query } from '@nestjs/common';
import { ArticlesService } from './articles.service';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articles: ArticlesService) {}
  @Get() findAll(@Query('q') q?: string, @Query('cat') cat?: string, @Query('year') year?: string) {
    return this.articles.findAll(q, cat, year);
  }
  @Get(':id') findOne(@Param('id') id: string) { return this.articles.findOne(Number(id)); }
}
