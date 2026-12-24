import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Post('demo-login')
  demoLogin(@Body() body: { role: string }) { return this.auth.demoLogin(body?.role); }
}
