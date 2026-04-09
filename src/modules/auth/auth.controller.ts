import { Request, Response } from "express";
import * as service from "./auth.service";
import { AuthRequest } from "./auth.types";


export const signup = async (req: Request, res: Response) => {
  const data = await service.signupUser(
    req.body.name,
    req.body.email,
    req.body.password
  );
  res.json(data);
};

export const login = async (req: Request, res: Response) => {
  const data = await service.loginUser(
    req.body.email,
    req.body.password
  );
  res.json(data);
};

export const verify = async (req: Request, res: Response) => {
  const data = await service.verifyEmail(req.query.token as string);
  res.json(data);
};

export const refreshToken = async (req: Request, res: Response) => {
  const data = await service.refreshAccessToken(req.body.refreshToken);
  res.json(data);
};

export const forgot = async (req: Request, res: Response) => {
  const data = await service.forgotPassword(req.body.email);
  res.json(data);
};

export const reset = async (req: Request, res: Response) => {
  const data = await service.resetPassword(
    req.body.token,
    req.body.password
  );
  res.json(data);
};

export const logout = async (req: AuthRequest, res: Response) => {
  const data = await service.logoutUser(req.user!.userId);
  res.json(data);
};