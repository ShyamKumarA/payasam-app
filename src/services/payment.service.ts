import { AppDataSource } from "../config/data-source";
import { Payment } from "../entities/Payment";
import { CollectPaymentDto } from "../validators/dtos";
import { recalculatePaymentStatus, getOrderById } from "./order.service";

const repo = () => AppDataSource.getRepository(Payment);

export const collectPayment = async (dto: CollectPaymentDto, collectorId: number) => {
  const order = await getOrderById(dto.order_id);
  if (!order) throw new Error("Order not found");

  const payment = repo().create({
    order_id: dto.order_id,
    amount: dto.amount,
    method: dto.method,
    collected_by: collectorId,
  });
  const saved = await repo().save(payment);
  await recalculatePaymentStatus(dto.order_id);
  return saved;
};
