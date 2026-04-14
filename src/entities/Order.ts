import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, ManyToOne, JoinColumn, OneToMany,
} from "typeorm";
import { Area } from "./Area";
import { User } from "./User";
import { Payment } from "./Payment";
import { DeliveryLog } from "./DeliveryLog";

export enum DeliveryStatus {
  PENDING = "PENDING",
  DELIVERED = "DELIVERED",
  FAILED = "FAILED",
}

export enum PaymentStatus {
  PENDING = "PENDING",
  PARTIAL = "PARTIAL",
  PAID = "PAID",
}

export enum QuantityType {
  ONE_LITRE = "1L",
  HALF_LITRE = "500ml",
}

@Entity("orders")
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  sl_no!: number;

  @Column()
  customer_name!: string;

  @Column()
  phone!: string;

  @Column()
  house_number!: string;

  @Column()
  area_id!: number;

  @ManyToOne(() => Area, (area) => area.orders, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "area_id" })
  area!: Area;

  @Column({ nullable: true })
  leaf_no!: string;

  @Column({ type: "enum", enum: QuantityType })
  quantity!: QuantityType;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  total_amount!: number;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  advance_paid!: number;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  balance_amount!: number;

  @Column({ nullable: true, type: "text" })
  remarks!: string | null;

  @Column({ type: "enum", enum: DeliveryStatus, default: DeliveryStatus.PENDING })
  delivery_status!: DeliveryStatus;

  @Column({ type: "enum", enum: PaymentStatus, default: PaymentStatus.PENDING })
  payment_status!: PaymentStatus;

  @Column({ nullable: true })
  assigned_to!: number | null;

  @ManyToOne(() => User, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "assigned_to" })
  assignedUser!: User | null;

  @OneToMany(() => Payment, (payment) => payment.order)
  payments!: Payment[];

  @OneToMany(() => DeliveryLog, (log) => log.order)
  deliveryLogs!: DeliveryLog[];

  @CreateDateColumn()
  created_at!: Date;
}
