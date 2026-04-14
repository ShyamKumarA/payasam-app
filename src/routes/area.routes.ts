import { Router } from "express";
import { create, list } from "../controllers/area.controller";
import { authenticate, authorize } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { CreateAreaDto } from "../validators/dtos";

const router = Router();
router.use(authenticate);
router.get("/", list);
router.post("/", authorize("ADMIN"), validateBody(CreateAreaDto), create);
export default router;
