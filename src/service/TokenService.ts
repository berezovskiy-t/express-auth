import jwt from 'jsonwebtoken';

import { env } from '../../env';
import { AppDataSource } from '../data-source';
import { RefreshToken } from '../entity/Token';
import { ITokenPayload } from '../types/token.types';

export class TokenService {
  private tokenRepo = AppDataSource.getRepository(RefreshToken);

  generateTokens(payload: ITokenPayload) {
    const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, {
      expiresIn: '30m',
    });
    const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
      expiresIn: '30d',
    });
    return {
      accessToken,
      refreshToken,
    };
  }

  async saveToken(userId: number, refreshToken: string) {
    const tokenData = await this.tokenRepo.findOne({
      where: { user: { id: userId } },
    });

    if (tokenData) {
      tokenData.refreshToken = refreshToken;
      return this.tokenRepo.save(tokenData);
    }
    const token = this.tokenRepo.create({ user: { id: userId }, refreshToken });
    await this.tokenRepo.save(token);
    return token;
  }

  async removeToken(refreshToken: string) {
    return await this.tokenRepo.delete({ refreshToken });
  }

  validateAccessToken(token: string): ITokenPayload | null {
    try {
      return jwt.verify(token, env.JWT_ACCESS_SECRET) as ITokenPayload;
    } catch {
      return null;
    }
  }

  validateRefreshToken(token: string): ITokenPayload | null {
    try {
      return jwt.verify(token, env.JWT_REFRESH_SECRET) as ITokenPayload;
    } catch {
      return null;
    }
  }

  async findToken(refreshToken: string) {
    return await this.tokenRepo.findOne({ where: { refreshToken } });
  }
}

export default new TokenService();
