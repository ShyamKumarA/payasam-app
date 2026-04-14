import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/data-source";
import { User, UserRole } from "../entities/User";
import { CreateUserDto } from "../validators/dtos";

const repo = () => AppDataSource.getRepository(User);

export const createUser = async (dto: CreateUserDto) => {
  const existing = await repo().findOneBy({ phone: dto.phone });
  if (existing) throw new Error("Phone number already registered");

  const hashed = await bcrypt.hash(dto.password, 10);
  const user = repo().create({
    name: dto.name,
    phone: dto.phone,
    password: hashed,
    role: UserRole.DELIVERY,
    area_id: dto.area_id ?? null,
  });
  const saved = await repo().save(user);
  const { password: _, ...result } = saved as User & { password: string };
  return result;
};

export const listUsers = () =>
  repo().find({
    relations: ["area"],
    order: { created_at: "DESC" },
  });
