import { Router } from "express";
import { login } from "../controllers/auth.controller";
import { validateBody } from "../middleware/validate";
import { LoginDto } from "../validators/dtos";

const router = Router();
router.post("/login", validateBody(LoginDto), login);
export default router;
