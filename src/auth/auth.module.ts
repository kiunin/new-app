import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { userModel } from 'src/DB/models/user.model';

@Module({
  imports: [userModel],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
