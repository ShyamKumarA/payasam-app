import { Request, Response, NextFunction } from "express";
import { createUser, listUsers } from "../services/user.service";
import { sendSuccess } from "../utils/response";

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await createUser(req.body), 201);
  } catch (err) {
    next(err);
  }
};

export const list = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await listUsers());
  } catch (err) {
    next(err);
  }
};
