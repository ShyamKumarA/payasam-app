import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { signToken } from "../utils/jwt";

const userRepo = () => AppDataSource.getRepository(User);

export const loginService = async (phone: string, password: string) => {
  const user = await userRepo().findOne({
    where: { phone },
    select: ["id", "name", "phone", "password", "role", "area_id"],
  });
  if (!user) throw new Error("Invalid credentials");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  const token = signToken({ id: user.id, role: user.role, phone: user.phone });
  const { password: _, ...userWithoutPassword } = user;
  return { token, user: userWithoutPassword };
};
