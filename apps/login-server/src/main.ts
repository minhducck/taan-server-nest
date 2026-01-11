import { NestFactory } from '@nestjs/core';
import { LoginServerModule } from './login-server.module';

async function bootstrap() {
  const app = await NestFactory.create(LoginServerModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
