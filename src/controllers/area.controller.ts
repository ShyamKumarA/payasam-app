import { Request, Response, NextFunction } from "express";
import { createArea, listAreas } from "../services/area.service";
import { sendSuccess } from "../utils/response";

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const area = await createArea(req.body.name);
    sendSuccess(res, area, 201);
  } catch (err) {
    next(err);
  }
};

export const list = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await listAreas());
  } catch (err) {
    next(err);
  }
};
