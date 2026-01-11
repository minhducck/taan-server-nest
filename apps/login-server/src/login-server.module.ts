import { Module } from '@nestjs/common';
import { LoginServerController } from './login-server.controller';
import { LoginServerService } from './login-server.service';

@Module({
  imports: [],
  controllers: [LoginServerController],
  providers: [LoginServerService],
})
export class LoginServerModule {}
