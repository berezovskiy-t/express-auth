import { NextFunction, Request, Response } from 'express';

import ApiError from '../error/ApiError';
import TokenService from '../service/TokenService';

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader) {
      return next(ApiError.Unauthorized());
    }

    const accessToken = authorizationHeader.split(' ')[1];
    if (!accessToken) {
      return next(ApiError.Unauthorized());
    }

    const userData = TokenService.validateAccessToken(accessToken);
    if (!userData) {
      return next(ApiError.Unauthorized());
    }
    req.user = userData;
    next();
  } catch {
    return next(ApiError.Unauthorized());
  }
};
