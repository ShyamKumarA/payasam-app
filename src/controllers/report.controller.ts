import { Request, Response, NextFunction } from "express";
import { getDashboard, getAreaReport, getUserReport } from "../services/report.service";
import { sendSuccess } from "../utils/response";

export const dashboard = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await getDashboard());
  } catch (err) { next(err); }
};

export const areaReport = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await getAreaReport());
  } catch (err) { next(err); }
};

export const userReport = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await getUserReport());
  } catch (err) { next(err); }
};
