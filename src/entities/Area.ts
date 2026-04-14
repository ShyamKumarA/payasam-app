import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Order } from "./Order";
import { User } from "./User";

@Entity("areas")
export class Area {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @OneToMany(() => Order, (order) => order.area)
  orders!: Order[];

  @OneToMany(() => User, (user) => user.area)
  users!: User[];
}
