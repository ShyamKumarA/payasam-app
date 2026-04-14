import express from "express";
import authRoutes from "./routes/auth.routes";
import areaRoutes from "./routes/area.routes";
import userRoutes from "./routes/user.routes";
import orderRoutes from "./routes/order.routes";
import paymentRoutes from "./routes/payment.routes";
import reportRoutes from "./routes/report.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/auth", authRoutes);
app.use("/areas", areaRoutes);
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);
app.use("/payments", paymentRoutes);
app.use("/", reportRoutes);

app.use(errorHandler);

export default app;
