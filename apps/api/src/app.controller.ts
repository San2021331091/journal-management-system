import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  root() {
    return {
      service: 'Journal Management System API',
      status: 'ok',
      version: '1.0.0',
      endpoints: [
        'GET /articles',
        'GET /articles/:id',
        'GET /issues',
        'POST /auth/demo-login',
        'GET /submissions',
        'POST /submissions',
        'GET /reviewer/assignments',
        'GET /editor/submissions',
        'GET /editor/stats',
      ],
    };
  }
}
