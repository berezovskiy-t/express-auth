import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

import { env } from '../../env';
import { AppDataSource } from '../data-source';
import MailService from './MailService';
import TokenService from './TokenService';
import { LoginDto } from '../dto/login.dto';
import { RegistrationDto, UserDto } from '../dto/registration.dto';
import { User } from '../entity/User';
import ApiError from '../error/ApiError';

class UserService {
  private userRepo = AppDataSource.getRepository(User);

  async registration(dto: RegistrationDto): Promise<any> {
    const { email, firstName, lastName, password } = dto;

    const exists = await this.userRepo.findOne({ where: { email } });
    if (exists) {
      throw ApiError.BadRequest('User with this email already exists');
    }

    const hash = await bcrypt.hash(password, 10);

    const activationLink = uuidv4();

    const user = this.userRepo.create({
      email,
      firstName,
      lastName,
      password: hash,
      activationLink,
      isActivated: false,
    });
    await this.userRepo.save(user);

    await MailService.sendActivationMail(
      email,
      `${env.API_URL}/api/activate/${activationLink}`,
    );

    return this._getTokensForUser(user);
  }

  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user) {
      throw ApiError.BadRequest('User with this email not found');
    }
    if (!user.isActivated) {
      throw ApiError.BadRequest(
        'Account is not activated. Please check your email for the activation link.',
      );
    }
    const isPassEquals = await bcrypt.compare(dto.password, user.password);
    if (!isPassEquals) {
      throw ApiError.BadRequest('Wrong password');
    }
    return this._getTokensForUser(user);
  }

  async logout(refreshToken: string) {
    return await TokenService.removeToken(refreshToken);
  }

  async activate(activationLink: string) {
    const user = await this.userRepo.findOne({ where: { activationLink } });
    if (!user) {
      throw ApiError.BadRequest('Incorrect activation link');
    }
    user.isActivated = true;
    await this.userRepo.save(user);
  }

  async refresh(refreshToken: string) {
    if (!refreshToken) {
      throw ApiError.Unauthorized();
    }
    const userData = TokenService.validateRefreshToken(refreshToken);
    const tokenFromDb = await TokenService.findToken(refreshToken);
    if (!userData || !tokenFromDb) {
      throw ApiError.Unauthorized();
    }

    const user = await this.userRepo.findOne({ where: { id: userData.id } });
    if (!user) {
      throw ApiError.Unauthorized();
    }
    return this._getTokensForUser(user);
  }

  async getUsers() {
    return await this.userRepo.find();
  }

  private async _getTokensForUser(user: User) {
    const userDto = new UserDto(user);
    const tokens = TokenService.generateTokens({ ...userDto });
    await TokenService.saveToken(userDto.id, tokens.refreshToken);

    return { ...tokens, user: userDto };
  }
}
export default new UserService();
