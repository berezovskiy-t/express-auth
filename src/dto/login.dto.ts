import { IsEmail, Length } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Not an email' })
  email: string;

  @Length(4, 16, { message: 'Password must be between 4 and 16 characters' })
  password: string;
}
