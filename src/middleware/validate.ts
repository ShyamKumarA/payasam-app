import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { Request, Response, NextFunction } from "express";
import { sendError } from "../utils/response";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const validateBody = (DtoClass: new () => any) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const instance = plainToInstance(DtoClass, req.body);
    const errors = await validate(instance, { whitelist: true, forbidNonWhitelisted: false });
    if (errors.length > 0) {
      const messages = errors.map((e) => Object.values(e.constraints || {}).join(", ")).join("; ");
      sendError(res, messages, 422);
      return;
    }
    req.body = instance;
    next();
  };
