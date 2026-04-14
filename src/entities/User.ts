import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, ManyToOne, JoinColumn, OneToMany,
} from "typeorm";
import { Area } from "./Area";

export enum UserRole {
  ADMIN = "ADMIN",
  DELIVERY = "DELIVERY",
}

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  phone!: string;

  @Column({ select: false })
  password!: string;

  @Column({ type: "enum", enum: UserRole, default: UserRole.DELIVERY })
  role!: UserRole;

  @Column({ nullable: true })
  area_id!: number | null;

  @ManyToOne(() => Area, (area) => area.users, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "area_id" })
  area!: Area | null;

  @CreateDateColumn()
  created_at!: Date;
}
