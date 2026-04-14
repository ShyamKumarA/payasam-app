import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, ManyToOne, JoinColumn,
} from "typeorm";
import { Order } from "./Order";
import { User } from "./User";

export enum PaymentMethod {
  CASH = "CASH",
  GPAY = "GPAY",
}

@Entity("payments")
export class Payment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  order_id!: number;

  @ManyToOne(() => Order, (order) => order.payments, { onDelete: "CASCADE" })
  @JoinColumn({ name: "order_id" })
  order!: Order;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  amount!: number;

  @Column({ type: "enum", enum: PaymentMethod })
  method!: PaymentMethod;

  @Column()
  collected_by!: number;

  @ManyToOne(() => User, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "collected_by" })
  collector!: User;

  @CreateDateColumn()
  created_at!: Date;
}
