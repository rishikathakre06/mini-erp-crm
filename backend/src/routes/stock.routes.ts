import { Router } from "express";
import * as controller from "../controllers/stock.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post("/", controller.create);
router.get("/", controller.getAll);

export default router;