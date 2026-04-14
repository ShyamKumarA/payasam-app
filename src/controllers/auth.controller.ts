import { Request, Response, NextFunction } from "express";
import { loginService } from "../services/auth.service";
import { sendSuccess } from "../utils/response";

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await loginService(req.body.phone, req.body.password);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
};
