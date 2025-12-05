import express from 'express';
import authRoutes from "./routes/auth-routes.js";
import candidateRoutes from "./routes/candidate-routes.js";

const router = express.Router();

router.use("/user", authRoutes);
router.use("/candidate" , candidateRoutes);

export default router;