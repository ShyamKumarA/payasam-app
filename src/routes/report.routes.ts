import { Router } from "express";
import { dashboard, areaReport, userReport } from "../controllers/report.controller";
import { authenticate, authorize } from "../middleware/auth";

const router = Router();
router.use(authenticate, authorize("ADMIN"));
router.get("/dashboard", dashboard);
router.get("/reports/area", areaReport);
router.get("/reports/users", userReport);
export default router;
