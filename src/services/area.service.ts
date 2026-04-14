import { AppDataSource } from "../config/data-source";
import { Area } from "../entities/Area";

const repo = () => AppDataSource.getRepository(Area);

export const createArea = async (name: string) => {
  const existing = await repo().findOneBy({ name });
  if (existing) throw new Error("Area already exists");
  return repo().save(repo().create({ name }));
};

export const listAreas = () => repo().find({ order: { name: "ASC" } });
