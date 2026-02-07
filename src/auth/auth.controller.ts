import { Body, Controller, Get, Post, UsePipes } from '@nestjs/common';
import { ZodPipe } from '../common/pipes/zod.pipe';
import { createUserSchema } from './dto/createUser.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly AuthService: AuthService) {}
  @Post('/signup')
  singup(@Body() body: any) {
    return this.AuthService.signup(body);
  }
}
