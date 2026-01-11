import { Controller, Get } from '@nestjs/common';
import { LoginServerService } from './login-server.service';

@Controller()
export class LoginServerController {
  constructor(private readonly loginServerService: LoginServerService) {}

  @Get()
  getHello(): string {
    return this.loginServerService.getHello();
  }
}
