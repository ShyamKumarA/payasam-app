import { Router } from "express";
import {
  create, bulkCreate, list, getOne,
  assign, myOrders, updateStatus,
} from "../controllers/order.controller";
import { authenticate, authorize } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import {
  CreateOrderDto, BulkCreateOrderDto,
  AssignOrdersDto, UpdateDeliveryStatusDto,
} from "../validators/dtos";

const router = Router();
router.use(authenticate);

// Static routes first (must be before /:id)
router.get("/my", myOrders);
router.get("/", authorize("ADMIN"), list);
router.post("/", authorize("ADMIN"), validateBody(CreateOrderDto), create);
router.post("/bulk", authorize("ADMIN"), validateBody(BulkCreateOrderDto), bulkCreate);
router.post("/assign", authorize("ADMIN"), validateBody(AssignOrdersDto), assign);

// Dynamic routes
router.get("/:id", getOne);
router.patch("/:id/status", authorize("DELIVERY", "ADMIN"), validateBody(UpdateDeliveryStatusDto), updateStatus);

export default router;
