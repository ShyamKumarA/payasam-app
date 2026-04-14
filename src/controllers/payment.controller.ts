import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";
import { collectPayment } from "../services/payment.service";
import { sendSuccess } from "../utils/response";

export const collect = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await collectPayment(req.body, req.user!.id), 201);
  } catch (err) {
    next(err);
  }
};
