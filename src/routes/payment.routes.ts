import { Router } from "express";
import { collect } from "../controllers/payment.controller";
import { authenticate, authorize } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { CollectPaymentDto } from "../validators/dtos";

const router = Router();
router.use(authenticate, authorize("DELIVERY", "ADMIN"));
router.post("/", validateBody(CollectPaymentDto), collect);
export default router;
