import { AppDataSource } from "../config/data-source";
import { Order, DeliveryStatus, PaymentStatus } from "../entities/Order";
import { DeliveryLog, LogStatus } from "../entities/DeliveryLog";
import { CreateOrderDto, AssignOrdersDto, UpdateDeliveryStatusDto } from "../validators/dtos";

const repo = () => AppDataSource.getRepository(Order);
const logRepo = () => AppDataSource.getRepository(DeliveryLog);

const buildBalance = (total: number, advance: number) =>
  parseFloat((total - advance).toFixed(2));

export const createOrder = async (dto: CreateOrderDto) => {
  const advance = dto.advance_paid ?? 0;
  const balance = buildBalance(dto.total_amount, advance);
  const order = repo().create({
    ...dto,
    advance_paid: advance,
    balance_amount: balance,
    leaf_no: dto.leaf_no ?? "",
    remarks: dto.remarks ?? null,
  });
  return repo().save(order);
};

export const bulkCreateOrders = async (orders: CreateOrderDto[]) => {
  const entities = orders.map((dto) => {
    const advance = dto.advance_paid ?? 0;
    return repo().create({
      ...dto,
      advance_paid: advance,
      balance_amount: buildBalance(dto.total_amount, advance),
      leaf_no: dto.leaf_no ?? "",
      remarks: dto.remarks ?? null,
    });
  });
  return repo().save(entities);
};

export const listOrders = async (query: {
  area_id?: string;
  delivery_status?: string;
  payment_status?: string;
  assigned_to?: string;
  page?: string;
  limit?: string;
}) => {
  const page = parseInt(query.page || "1", 10);
  const limit = parseInt(query.limit || "20", 10);
  const skip = (page - 1) * limit;

  const qb = repo()
    .createQueryBuilder("order")
    .leftJoinAndSelect("order.area", "area")
    .leftJoinAndSelect("order.assignedUser", "assignedUser")
    .orderBy("order.created_at", "DESC")
    .skip(skip)
    .take(limit);

  if (query.area_id) qb.andWhere("order.area_id = :area_id", { area_id: query.area_id });
  if (query.delivery_status) qb.andWhere("order.delivery_status = :ds", { ds: query.delivery_status });
  if (query.payment_status) qb.andWhere("order.payment_status = :ps", { ps: query.payment_status });
  if (query.assigned_to) qb.andWhere("order.assigned_to = :at", { at: query.assigned_to });

  const [data, total] = await qb.getManyAndCount();
  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

export const getOrderById = (id: number) =>
  repo().findOne({
    where: { id },
    relations: ["area", "assignedUser", "payments", "deliveryLogs"],
  });

export const assignOrders = async (dto: AssignOrdersDto) => {
  const result = await repo()
    .createQueryBuilder()
    .update(Order)
    .set({ assigned_to: dto.user_id })
    .whereInIds(dto.order_ids)
    .execute();
  return result.affected;
};

export const getMyOrders = (userId: number) =>
  repo().find({
    where: { assigned_to: userId },
    relations: ["area"],
    order: { created_at: "DESC" },
  });

export const updateDeliveryStatus = async (
  orderId: number,
  userId: number,
  dto: UpdateDeliveryStatusDto
) => {
  const order = await repo().findOneBy({ id: orderId });
  if (!order) throw new Error("Order not found");

  order.delivery_status = dto.status as DeliveryStatus;
  await repo().save(order);

  await logRepo().save(
    logRepo().create({
      order_id: orderId,
      status: dto.status as LogStatus,
      reason: dto.reason ?? null,
      updated_by: userId,
    })
  );
  return order;
};

export const recalculatePaymentStatus = async (orderId: number) => {
  const order = await repo().findOne({
    where: { id: orderId },
    relations: ["payments"],
  });
  if (!order) return;

  const totalPaid = order.payments.reduce((sum, p) => sum + parseFloat(p.amount as unknown as string), 0);
  const totalAmount = parseFloat(order.total_amount as unknown as string);
  const advance = parseFloat(order.advance_paid as unknown as string);
  const totalReceived = totalPaid + advance;

  order.balance_amount = parseFloat((totalAmount - totalReceived).toFixed(2));

  if (totalReceived <= 0) order.payment_status = PaymentStatus.PENDING;
  else if (totalReceived >= totalAmount) order.payment_status = PaymentStatus.PAID;
  else order.payment_status = PaymentStatus.PARTIAL;

  await repo().save(order);
};
