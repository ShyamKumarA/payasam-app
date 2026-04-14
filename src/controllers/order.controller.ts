import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";
import {
  createOrder, bulkCreateOrders, listOrders,
  getOrderById, assignOrders, getMyOrders, updateDeliveryStatus,
} from "../services/order.service";
import { sendSuccess, sendError } from "../utils/response";

export const create = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await createOrder(req.body), 201);
  } catch (err) { next(err); }
};

export const bulkCreate = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await bulkCreateOrders(req.body.orders), 201);
  } catch (err) { next(err); }
};

export const list = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await listOrders(req.query as Record<string, string>);
    sendSuccess(res, result.data, 200, {
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    });
  } catch (err) { next(err); }
};

export const getOne = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const order = await getOrderById(parseInt(req.params.id, 10));
    if (!order) { sendError(res, "Order not found", 404); return; }
    sendSuccess(res, order);
  } catch (err) { next(err); }
};

export const assign = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const affected = await assignOrders(req.body);
    sendSuccess(res, { affected });
  } catch (err) { next(err); }
};

export const myOrders = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    sendSuccess(res, await getMyOrders(req.user!.id));
  } catch (err) { next(err); }
};

export const updateStatus = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const order = await updateDeliveryStatus(
      parseInt(req.params.id, 10),
      req.user!.id,
      req.body
    );
    sendSuccess(res, order);
  } catch (err) { next(err); }
};
