import { NextFunction, Request, Response } from 'express';

import { env } from '../../env';
import { AppDataSource } from '../data-source';
import { User } from '../entity/User';
import UserService from '../service/UserService';

class UserController {
  private repo = AppDataSource.getRepository(User);

  async registration(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, firstName, lastName } = req.body;
      const userData = await UserService.registration({
        email,
        password,
        firstName,
        lastName,
      });
      res.cookie('refreshToken', userData.refreshToken, {
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
      res.json(userData);
      return;
    } catch (err) {
      next(err);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const userData = await UserService.login({ password, email });
      res.cookie('refreshToken', userData.refreshToken, {
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
      res.json(userData);
      return;
    } catch (err) {
      next(err);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.cookies;
      const token = await UserService.logout(refreshToken);
      res.clearCookie('refreshToken');
      res.json(token);
      return;
    } catch (err) {
      next(err);
    }
  }

  async activateLink(req: Request, res: Response, next: NextFunction) {
    try {
      const activationLink = req.params.link;
      await UserService.activate(activationLink);
      return res.redirect(env.CLIENT_URL);
    } catch (err) {
      next(err);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.cookies;
      const userData = await UserService.refresh(refreshToken);
      res.cookie('refreshToken', userData.refreshToken, {
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
      res.json(userData);
      return;
    } catch (err) {
      next(err);
    }
  }

  async users(req: Request, res: Response, next: NextFunction) {
    try {
      const userList = await UserService.getUsers();

      res.json(userList);
      return;
    } catch (err) {
      next(err);
    }
  }
}

export default new UserController();
