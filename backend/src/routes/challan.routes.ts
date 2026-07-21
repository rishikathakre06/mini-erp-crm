import { Router } from "express";
import * as controller from "../controllers/challan.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  authorize("ADMIN", "SALES"),
  controller.create
);

router.get(
  "/",
  authorize("ADMIN", "SALES", "ACCOUNTS"),
  controller.getAll
);

export default router;