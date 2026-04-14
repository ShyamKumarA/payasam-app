import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, ManyToOne, JoinColumn,
} from "typeorm";
import { Order } from "./Order";
import { User } from "./User";

export enum LogStatus {
  DELIVERED = "DELIVERED",
  FAILED = "FAILED",
}

@Entity("delivery_logs")
export class DeliveryLog {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  order_id!: number;

  @ManyToOne(() => Order, (order) => order.deliveryLogs, { onDelete: "CASCADE" })
  @JoinColumn({ name: "order_id" })
  order!: Order;

  @Column({ type: "enum", enum: LogStatus })
  status!: LogStatus;

  @Column({ nullable: true, type: "text" })
  reason!: string | null;

  @Column()
  updated_by!: number;

  @ManyToOne(() => User, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "updated_by" })
  updatedByUser!: User;

  @CreateDateColumn()
  created_at!: Date;
}
