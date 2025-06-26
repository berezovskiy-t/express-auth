import { IsEmail, IsString, Length } from 'class-validator';

export class RegistrationDto {
  @IsEmail({}, { message: 'Not an email' })
  email: string;

  @IsString({ message: 'Not a string' })
  firstName: string;

  @IsString({ message: 'Not a string' })
  lastName: string;

  @Length(4, 16, { message: 'Password must be between 4 and 16 characters' })
  password: string;
}

export class UserDto {
  email: string;
  id: number;
  isActivated: boolean;
  firstName: string;
  lastName: string;

  constructor(user) {
    this.email = user.email;
    this.id = user.id;
    this.isActivated = user.isActivated;
    this.firstName = user.firstName;
    this.lastName = user.lastName;
  }
}
