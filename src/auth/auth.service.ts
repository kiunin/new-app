import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HUserDocument, User } from 'src/DB/models/user.model';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<HUserDocument>,
  ) {}
  async signup(body: any) {
    const { firstName, lastName, email, password, confirmPassword } = body;
    const checkUser = await this.userModel.findOne({ email });
    if (checkUser) throw new ConflictException('User already Exists');
    const user = this.userModel.create({
      firstName,
      lastName,
      email,
      password,
    });
    return { message: 'User created successfully', user };
  }
}
