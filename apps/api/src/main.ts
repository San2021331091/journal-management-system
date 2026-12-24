import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Demo CORS: allow the Next.js frontend (and any origin) to call the API.
  app.enableCors({ origin: true, credentials: true });
  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`Journal API running on http://localhost:${port}`);
}
bootstrap();
