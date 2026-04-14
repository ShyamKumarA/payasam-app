import "reflect-metadata";
import "dotenv/config";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/data-source";
import { User, UserRole } from "../entities/User";

async function seed() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(User);

  const existing = await repo.findOneBy({ phone: "9999999999" });
  if (existing) {
    console.log("Admin already exists");
    process.exit(0);
  }

  const admin = repo.create({
    name: "Admin",
    phone: "9999999999",
    password: await bcrypt.hash("admin123", 10),
    role: UserRole.ADMIN,
  });
  await repo.save(admin);
  console.log("✅ Admin created — phone: 9999999999, password: admin123");
  process.exit(0);
}

seed().catch((err) => { console.error(err); process.exit(1); });
