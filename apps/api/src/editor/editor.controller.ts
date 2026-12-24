import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { EditorService } from './editor.service';

@Controller('editor')
export class EditorController {
  constructor(private readonly editor: EditorService) {}
  @Get('submissions') findAll() { return this.editor.findAll(); }
  @Get('stats') stats() { return this.editor.stats(); }
  @Patch('submissions/:id/stage') setStage(@Param('id') id: string, @Body() body: { stage: string }) {
    return this.editor.setStage(id, body.stage);
  }
  @Post('submissions/:id/assign-reviewer') assign(@Param('id') id: string, @Body() body: { reviewer: string }) {
    return this.editor.assignReviewer(id, body.reviewer);
  }
  @Post('submissions/:id/decision') decision(@Param('id') id: string, @Body() body: { decision: string }) {
    return this.editor.decision(id, body.decision);
  }
  @Post('submissions/:id/publish') publish(@Param('id') id: string) { return this.editor.publish(id); }
}
