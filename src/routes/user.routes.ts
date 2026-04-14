import { Router } from "express";
import { create, list } from "../controllers/user.controller";
import { authenticate, authorize } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { CreateUserDto } from "../validators/dtos";

const router = Router();
router.use(authenticate, authorize("ADMIN"));
router.post("/", validateBody(CreateUserDto), create);
router.get("/", list);
export default router;
