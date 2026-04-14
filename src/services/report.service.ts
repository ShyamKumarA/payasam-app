import { AppDataSource } from "../config/data-source";
import { Order, DeliveryStatus } from "../entities/Order";
import { Payment, PaymentMethod } from "../entities/Payment";

export const getDashboard = async () => {
  const orderRepo = AppDataSource.getRepository(Order);
  const paymentRepo = AppDataSource.getRepository(Payment);

  const [totalOrders, delivered, pending, failed] = await Promise.all([
    orderRepo.count(),
    orderRepo.countBy({ delivery_status: DeliveryStatus.DELIVERED }),
    orderRepo.countBy({ delivery_status: DeliveryStatus.PENDING }),
    orderRepo.countBy({ delivery_status: DeliveryStatus.FAILED }),
  ]);

  const totalAmountResult = await orderRepo
    .createQueryBuilder("o")
    .select("SUM(o.total_amount)", "total")
    .getRawOne();

  const cashResult = await paymentRepo
    .createQueryBuilder("p")
    .select("SUM(p.amount)", "total")
    .where("p.method = :method", { method: PaymentMethod.CASH })
    .getRawOne();

  const gpayResult = await paymentRepo
    .createQueryBuilder("p")
    .select("SUM(p.amount)", "total")
    .where("p.method = :method", { method: PaymentMethod.GPAY })
    .getRawOne();

  const pendingAmountResult = await orderRepo
    .createQueryBuilder("o")
    .select("SUM(o.balance_amount)", "total")
    .getRawOne();

  return {
    totalOrders,
    delivered,
    pending,
    failed,
    totalAmount: parseFloat(totalAmountResult?.total || "0"),
    totalCash: parseFloat(cashResult?.total || "0"),
    totalGpay: parseFloat(gpayResult?.total || "0"),
    pendingAmount: parseFloat(pendingAmountResult?.total || "0"),
  };
};

export const getAreaReport = async () => {
  return AppDataSource.getRepository(Order)
    .createQueryBuilder("o")
    .leftJoin("o.area", "area")
    .select("area.id", "area_id")
    .addSelect("area.name", "area_name")
    .addSelect("COUNT(o.id)", "total_orders")
    .addSelect("SUM(CASE WHEN o.delivery_status = 'DELIVERED' THEN 1 ELSE 0 END)", "delivered")
    .addSelect("SUM(CASE WHEN o.delivery_status = 'PENDING' THEN 1 ELSE 0 END)", "pending")
    .addSelect("SUM(CASE WHEN o.delivery_status = 'FAILED' THEN 1 ELSE 0 END)", "failed")
    .addSelect("SUM(o.total_amount)", "total_amount")
    .addSelect("SUM(o.balance_amount)", "pending_amount")
    .groupBy("area.id")
    .addGroupBy("area.name")
    .orderBy("area.name", "ASC")
    .getRawMany();
};

export const getUserReport = async () => {
  return AppDataSource.getRepository(Order)
    .createQueryBuilder("o")
    .leftJoin("o.assignedUser", "u")
    .select("u.id", "user_id")
    .addSelect("u.name", "user_name")
    .addSelect("u.phone", "user_phone")
    .addSelect("COUNT(o.id)", "total_assigned")
    .addSelect("SUM(CASE WHEN o.delivery_status = 'DELIVERED' THEN 1 ELSE 0 END)", "delivered")
    .addSelect("SUM(CASE WHEN o.delivery_status = 'PENDING' THEN 1 ELSE 0 END)", "pending")
    .addSelect("SUM(CASE WHEN o.delivery_status = 'FAILED' THEN 1 ELSE 0 END)", "failed")
    .where("o.assigned_to IS NOT NULL")
    .groupBy("u.id")
    .addGroupBy("u.name")
    .addGroupBy("u.phone")
    .orderBy("delivered", "DESC")
    .getRawMany();
};
